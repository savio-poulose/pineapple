import { getDatabaseStatus } from '../config/db.js'
import { SLUG_REGEX } from '../models/Domain.js'
import { Topic } from '../models/Topic.js'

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
