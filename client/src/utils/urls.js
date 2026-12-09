const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/

/**
 * Returns a sanitized http/https URL string, or empty string if unsafe/invalid.
 */
export function safeHttpUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return ''
  const trimmed = rawUrl.trim()
  if (!trimmed) return ''

  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href
    }
  } catch {
    return ''
  }

  return ''
}

/**
 * Validates an 11-character YouTube video ID.
 */
export function isValidYouTubeId(id) {
  return typeof id === 'string' && YOUTUBE_ID_REGEX.test(id.trim())
}
