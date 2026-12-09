import { getDatabaseStatus } from '../config/db.js'
import { Domain } from '../models/Domain.js'

function sortByOrder(items = []) {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
}

function ensureDatabaseConnected() {
  if (!getDatabaseStatus().isConnected) {
    const error = new Error('Database connection is unavailable.')
    error.statusCode = 503
    throw error
  }
}

/**
 * GET /api/v1/domains
 * Retrieves all active domains.
 */
export async function getActiveDomains(_req, res, next) {
  try {
    ensureDatabaseConnected()

    const domains = await Domain.find({ isActive: true })
      .select('name slug description tags color isActive createdAt updatedAt')
      .sort({ name: 1 })
      .lean()

    return res.status(200).json({
      success: true,
      count: domains.length,
      data: domains,
    })
  } catch (error) {
    return next(error)
  }
}

/**
 * GET /api/v1/domains/:slug
 * Retrieves a single active domain along with its ordered papers and modules.
 */
export async function getDomainBySlug(req, res, next) {
  try {
    ensureDatabaseConnected()

    const domain = await Domain.findOne({
      slug: req.params.slug,
      isActive: true,
    })
      .select('-__v')
      .lean()

    if (!domain) {
      return res.status(404).json({
        success: false,
        message: 'Domain not found.',
      })
    }

    const sortedPapers = sortByOrder(domain.papers).map((paper) => ({
      ...paper,
      modules: sortByOrder(paper.modules),
      pendingModules: sortByOrder(paper.pendingModules),
    }))

    return res.status(200).json({
      success: true,
      data: {
        ...domain,
        papers: sortedPapers,
      },
    })
  } catch (error) {
    return next(error)
  }
}
