const FETCH_TIMEOUT_MS = 5000
const CACHE_TTL_MS = 15 * 60 * 1000
const MAX_CACHE_ENTRIES = 200
const externalCache = new Map()

function safeHttpUrl(url, fallback) {
  if (typeof url === 'string' && /^https?:\/\//i.test(url.trim())) {
    return url.trim()
  }
  return fallback
}

function decodeHtmlEntities(text = '') {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_match, dec) => {
      const code = Number.parseInt(dec, 10)
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : ''
    })
    .replace(/&#x([0-9a-f]+);/gi, (_match, hex) => {
      const code = Number.parseInt(hex, 16)
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : ''
    })
}

function stripHtml(raw = '') {
  const withoutTags = String(raw).replace(/<[^>]*>/g, ' ')
  return decodeHtmlEntities(withoutTags).replace(/\s+/g, ' ').trim()
}

async function fetchJsonWithTimeout(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'PineappleLearningApp/1.0',
        Accept: 'application/json',
      },
    })
    if (!response.ok) return null
    return await response.json()
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

async function searchMdn(query) {
  const url = `https://developer.mozilla.org/api/v1/search?q=${encodeURIComponent(query)}&locale=en-US`
  const data = await fetchJsonWithTimeout(url)
  const doc = data?.documents?.[0]
  if (!doc) return null

  return {
    provider: 'MDN Web Docs',
    title: doc.title || query,
    snippet: stripHtml(doc.summary || ''),
    url: safeHttpUrl(
      doc.mdn_url ? `https://developer.mozilla.org${doc.mdn_url}` : '',
      'https://developer.mozilla.org',
    ),
  }
}

async function searchWikipedia(query) {
  const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=1&format=json`
  const searchData = await fetchJsonWithTimeout(searchUrl)
  const hit = searchData?.query?.search?.[0]
  if (!hit?.title) return null

  const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(hit.title.replace(/ /g, '_'))}`
  const summaryData = await fetchJsonWithTimeout(summaryUrl)

  const snippet = summaryData?.extract || stripHtml(hit.snippet || '')
  if (!snippet) return null

  return {
    provider: 'Wikipedia',
    title: summaryData?.title || hit.title,
    snippet,
    url: safeHttpUrl(
      summaryData?.content_urls?.desktop?.page ||
        `https://en.wikipedia.org/wiki/${encodeURIComponent(hit.title.replace(/ /g, '_'))}`,
      'https://en.wikipedia.org',
    ),
  }
}

async function searchStackOverflow(query) {
  const url = `https://api.stackexchange.com/2.3/search/advanced?order=desc&sort=relevance&q=${encodeURIComponent(query)}&accepted=True&pagesize=2&site=stackoverflow&filter=withbody`
  const data = await fetchJsonWithTimeout(url)
  const item = data?.items?.[0]
  if (!item) return null

  const rawBody = stripHtml(item.body || '')
  const snippet =
    rawBody.length > 280 ? `${rawBody.slice(0, 277).trimEnd()}…` : rawBody

  return {
    provider: 'Stack Overflow',
    title: stripHtml(item.title || query),
    snippet,
    url: safeHttpUrl(item.link, 'https://stackoverflow.com'),
  }
}

/**
 * Queries public developer & encyclopedia APIs (MDN, Wikipedia, Stack Overflow)
 * for topics not present in the internal Learn library, with short-lived caching.
 */
export async function fetchExternalTopicInfo(query) {
  const cacheKey = String(query || '').trim().toLowerCase()
  const cached = externalCache.get(cacheKey)
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value
  }
  if (cached) {
    externalCache.delete(cacheKey)
  }

  const [mdnResult, wikiResult, soResult] = await Promise.allSettled([
    searchMdn(query),
    searchWikipedia(query),
    searchStackOverflow(query),
  ])

  const sources = [mdnResult, wikiResult, soResult]
    .filter((res) => res.status === 'fulfilled' && res.value)
    .map((res) => res.value)

  const primary = sources.find((src) => src.snippet) || sources[0] || null

  const payload = {
    query,
    summary:
      primary?.snippet ||
      `No instant article matched "${query}". Use the quick search links below to explore examples and solutions.`,
    sources,
    searchLinks: [
      {
        label: 'Google Search',
        url: `https://www.google.com/search?q=${encodeURIComponent(query)}`,
      },
      {
        label: 'MDN Search',
        url: `https://developer.mozilla.org/en-US/search?q=${encodeURIComponent(query)}`,
      },
      {
        label: 'YouTube Search',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      },
    ],
  }

  if (sources.length > 0 && cacheKey) {
    if (externalCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = externalCache.keys().next().value
      if (oldestKey) externalCache.delete(oldestKey)
    }
    externalCache.set(cacheKey, {
      value: payload,
      expiresAt: Date.now() + CACHE_TTL_MS,
    })
  }

  return payload
}
