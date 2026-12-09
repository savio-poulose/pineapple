const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'was',
  'were',
  'be',
  'being',
  'been',
  'what',
  'which',
  'who',
  'whom',
  'where',
  'when',
  'why',
  'how',
  'to',
  'of',
  'in',
  'on',
  'at',
  'for',
  'with',
  'by',
  'from',
  'as',
  'and',
  'or',
  'vs',
  'between',
  'b',
  'w',
  'explain',
  'differentiate',
  'difference',
  'list',
  'define',
  'about',
  'using',
  'use',
  'used',
  'do',
  'does',
  'did',
  'can',
  'meant',
  'various',
  'different',
  'types',
  'some',
  'give',
  'brief',
  'overall',
  'need',
  'clarity',
  'refer',
  'reffer',
  'more',
  'issues',
  'issue',
  'syntax',
])

/**
 * Strips review tags like (P), -p, and extra punctuation from a pending line.
 */
export function cleanPendingQuery(rawLine = '') {
  return String(rawLine)
    .replace(/^[-*•\d.)\s]+/, '')
    .replace(/\(\s*p\s*\)/gi, ' ')
    .replace(/\(\s*(need clarity|reffer more|refer more)\s*\)/gi, ' ')
    .replace(/-\s*p\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokenize(text = '') {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+#]+/g, ' ')
    .split(/\s+/)
    .map((word) => word.replace(/^\.+|\.+$/g, ''))
    .filter((word) => word.length >= 2 && !STOP_WORDS.has(word))
}

function tokenizeAll(text = '') {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+#]+/g, ' ')
    .split(/\s+/)
    .map((word) => word.replace(/^\.+|\.+$/g, ''))
    .filter(Boolean)
}

function hasTokenMatch(token, words) {
  return words.some((word) => {
    if (word === token) return true
    if (token.length >= 4 && word.length >= 4) {
      return word.startsWith(token) || token.startsWith(word)
    }
    return false
  })
}

function normalizeCompact(text = '') {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '')
}

function scoreTopicMatch(query, queryTokens, topic) {
  const question = String(topic?.question || '')
  const answer = String(topic?.answer || '')
  const qLower = question.toLowerCase()
  const qWords = tokenizeAll(question)
  const aWords = tokenizeAll(answer)
  const queryLower = query.toLowerCase()

  if (queryTokens.length === 0) return 0

  const compactQuery = normalizeCompact(query)
  const compactQuestion = normalizeCompact(question)

  let score = 0

  if (compactQuery.length >= 4 && compactQuestion.includes(compactQuery)) {
    score += 120
  }
  if (queryLower.length >= 4 && qLower.includes(queryLower)) {
    score += 90
  }

  let matchedInQuestion = 0
  let matchedInAnswer = 0

  for (const token of queryTokens) {
    if (hasTokenMatch(token, qWords)) {
      matchedInQuestion += 1
      score += 35
    } else if (hasTokenMatch(token, aWords)) {
      matchedInAnswer += 1
      score += 10
    }
  }

  const questionCoverage = matchedInQuestion / queryTokens.length
  const totalCoverage =
    (matchedInQuestion + matchedInAnswer) / queryTokens.length

  if (questionCoverage === 1 && matchedInQuestion > 0) {
    score += 45
  } else if (totalCoverage < 0.65 || matchedInQuestion === 0) {
    return 0
  }

  // Require strong overlap for multi-word queries to avoid false positives
  if (queryTokens.length >= 3 && matchedInQuestion < 2 && score < 100) {
    return 0
  }

  // Slight boost if the query is short & specific (e.g. "Currying", "Weakset")
  if (queryTokens.length === 1 && matchedInQuestion === 1) {
    score += 30
  }

  return score
}

/**
 * Finds the best matching Learn topic across Topic documents, or returns null.
 */
export function findBestLearnTopic(rawLine, libraries = []) {
  const cleanedQuery = cleanPendingQuery(rawLine)
  const queryTokens = tokenize(cleanedQuery)
  if (!cleanedQuery || queryTokens.length === 0) return null

  let bestMatch = null
  let bestScore = 0

  for (const library of libraries) {
    for (const topic of library.topics || []) {
      const score = scoreTopicMatch(cleanedQuery, queryTokens, topic)
      if (score > bestScore) {
        bestScore = score
        bestMatch = {
          domainSlug: library.domainSlug,
          paperSlug: library.paperSlug,
          moduleSlug: library.moduleSlug,
          moduleTitle: library.title,
          topicId: String(topic._id),
          question: topic.question,
          score,
        }
      }
    }
  }

  return bestScore >= 60 ? bestMatch : null
}
