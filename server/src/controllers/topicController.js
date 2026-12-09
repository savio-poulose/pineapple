import { getDatabaseStatus } from '../config/db.js'
import { SLUG_REGEX } from '../models/Domain.js'
import { Topic } from '../models/Topic.js'
import { fetchExternalTopicInfo } from '../utils/externalLookup.js'
import { cleanPendingQuery, findBestLearnTopic } from '../utils/topicMatcher.js'

const MAX_LOOKUP_QUERY_LENGTH = 200

/**
 * GET /api/v1/topics/lookup?q=...&domainSlug=...
 * Checks if a pending line matches a topic in the Learn library; otherwise
 * fetches helpful answers/summaries from MDN, Wikipedia, and Stack Overflow.
 */
export async function lookupTopic(req, res, next) {
  try {
    if (!getDatabaseStatus().isConnected) {
      const error = new Error('Database connection is unavailable.')
      error.statusCode = 503
      throw error
    }

    const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : ''
    if (!rawQuery) {
      return res.status(400).json({
        success: false,
        message: 'Query parameter "q" is required.',
      })
    }

    if (rawQuery.length > MAX_LOOKUP_QUERY_LENGTH) {
      return res.status(400).json({
        success: false,
        message: `Query parameter "q" cannot exceed ${MAX_LOOKUP_QUERY_LENGTH} characters.`,
      })
    }

    const domainSlug =
      typeof req.query.domainSlug === 'string'
        ? req.query.domainSlug.trim().toLowerCase()
        : ''

    const filter = domainSlug && SLUG_REGEX.test(domainSlug) ? { domainSlug } : {}
    const libraries = await Topic.find(filter)
      .select('domainSlug paperSlug moduleSlug title topics')
      .lean()

    const learnMatch = findBestLearnTopic(rawQuery, libraries)
    if (learnMatch) {
      return res.status(200).json({
        success: true,
        source: 'learn',
        match: learnMatch,
      })
    }

    const cleanedQuery = cleanPendingQuery(rawQuery) || rawQuery
    const external = await fetchExternalTopicInfo(cleanedQuery)

    return res.status(200).json({
      success: true,
      source: 'external',
      external,
    })
  } catch (error) {
    return next(error)
  }
}

/**
 * GET /api/v1/topics/:domainSlug/:paperSlug/:moduleSlug
 * Retrieves the study library (resources, videos, and topics) for a module.
 */
export async function getModuleTopics(req, res, next) {
  try {
    if (!getDatabaseStatus().isConnected) {
      const error = new Error('Database connection is unavailable.')
      error.statusCode = 503
      throw error
    }

    const domainSlug = req.params.domainSlug?.trim().toLowerCase() || ''
    const paperSlug = req.params.paperSlug?.trim().toLowerCase() || ''
    const moduleSlug = req.params.moduleSlug?.trim().toLowerCase() || ''

    if (
      !SLUG_REGEX.test(domainSlug) ||
      !SLUG_REGEX.test(paperSlug) ||
      !SLUG_REGEX.test(moduleSlug)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid route slug parameter.',
      })
    }

    const library = await Topic.findOne({
      domainSlug,
      paperSlug,
      moduleSlug,
    })
      .select('-__v')
      .lean()

    if (!library) {
      return res.status(404).json({
        success: false,
        message: 'Topics library not found for this module.',
      })
    }

    const sortedTopics = [...(library.topics || [])].sort(
      (a, b) => (a.order ?? 0) - (b.order ?? 0),
    )

    return res.status(200).json({
      success: true,
      data: {
        ...library,
        topics: sortedTopics,
      },
    })
  } catch (error) {
    return next(error)
  }
}
