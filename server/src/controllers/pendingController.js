import mongoose from 'mongoose'
import { getDatabaseStatus } from '../config/db.js'
import { Domain, SLUG_REGEX } from '../models/Domain.js'
import { Pending } from '../models/Pending.js'

const DATE_INPUT_REGEX = /^\d{4}-\d{2}-\d{2}$/
const MAX_PENDINGS_QUERY_LIMIT = 100

function isValidObjectIdString(value) {
  return typeof value === 'string' && mongoose.Types.ObjectId.isValid(value)
}

function parseReviewDate(rawDate) {
  if (typeof rawDate !== 'string' || !DATE_INPUT_REGEX.test(rawDate.trim())) {
    return null
  }
  const normalized = rawDate.trim()
  const [year, month, day] = normalized.split('-').map(Number)
  const parsed = new Date(`${normalized}T00:00:00.000Z`)
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() + 1 !== month ||
    parsed.getUTCDate() !== day
  ) {
    return null
  }
  return parsed
}

function ensureDatabaseConnected() {
  if (!getDatabaseStatus().isConnected) {
    const error = new Error('Database connection is unavailable.')
    error.statusCode = 503
    throw error
  }
}

function findMatchingSubdoc(items = [], id, slug) {
  if (id) {
    return items.find((item) => String(item._id) === String(id)) || null
  }
  if (slug) {
    return items.find((item) => item.slug === slug) || null
  }
  return null
}

/**
 * POST /api/v1/pendings
 * Stores one or more pending items for a verified domain paper & module.
 */
export async function createPendings(req, res, next) {
  try {
    ensureDatabaseConnected()

    const {
      domainId,
      paperId,
      moduleId,
      domainSlug,
      paperSlug,
      moduleSlug,
      reviewDate,
      items,
    } = req.body || {}

    const parsedDate = parseReviewDate(reviewDate)
    if (!parsedDate) {
      return res.status(400).json({
        success: false,
        message: 'Valid reviewDate (YYYY-MM-DD) is required.',
      })
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one pending item is required.',
      })
    }

    if (items.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Cannot submit more than 100 pending items at once.',
      })
    }

    const cleanedItems = items
      .map((item) => (typeof item === 'string' ? item.trim() : ''))
      .filter(Boolean)

    if (cleanedItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Pending items cannot be empty.',
      })
    }

    for (const idCandidate of [domainId, paperId, moduleId]) {
      if (idCandidate !== undefined && !isValidObjectIdString(idCandidate)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid ObjectId provided.',
        })
      }
    }

    const domainQuery = domainId
      ? { _id: domainId, isActive: true }
      : {
          slug: typeof domainSlug === 'string' ? domainSlug.trim().toLowerCase() : '',
          isActive: true,
        }

    const domain = await Domain.findOne(domainQuery).lean()
    if (!domain) {
      return res.status(404).json({
        success: false,
        message: 'Domain not found.',
      })
    }

    const normalizedPaperSlug =
      typeof paperSlug === 'string' ? paperSlug.trim().toLowerCase() : ''
    const paper = findMatchingSubdoc(domain.papers, paperId, normalizedPaperSlug)
    if (!paper) {
      return res.status(404).json({
        success: false,
        message: 'Paper not found in domain.',
      })
    }

    const normalizedModuleSlug =
      typeof moduleSlug === 'string' ? moduleSlug.trim().toLowerCase() : ''
    const mod =
      findMatchingSubdoc(paper.pendingModules, moduleId, normalizedModuleSlug) ||
      findMatchingSubdoc(paper.modules, moduleId, normalizedModuleSlug)

    if (!mod) {
      return res.status(404).json({
        success: false,
        message: 'Module not found in paper.',
      })
    }

    const created = await Pending.create({
      domainId: domain._id,
      paperId: paper._id,
      moduleId: mod._id,
      domainSlug: domain.slug,
      paperSlug: paper.slug,
      moduleSlug: mod.slug,
      items: cleanedItems,
      reviewDate: parsedDate,
    })

    return res.status(201).json({
      success: true,
      count: 1,
      data: created,
    })
  } catch (error) {
    return next(error)
  }
}

/**
 * GET /api/v1/pendings
 * Retrieves pendings filtered by paperId/moduleId or slugs, sorted by reviewDate.
 */
export async function getPendings(req, res, next) {
  try {
    ensureDatabaseConnected()

    const { paperId, moduleId, domainSlug, paperSlug, moduleSlug, sort, limit } =
      req.query

    const filter = {}

    if (paperId !== undefined || moduleId !== undefined) {
      if (paperId !== undefined) {
        if (!isValidObjectIdString(paperId)) {
          return res.status(400).json({
            success: false,
            message: 'Invalid paperId query parameter.',
          })
        }
        filter.paperId = paperId
      }
      if (moduleId !== undefined) {
        if (!isValidObjectIdString(moduleId)) {
          return res.status(400).json({
            success: false,
            message: 'Invalid moduleId query parameter.',
          })
        }
        filter.moduleId = moduleId
      }
    } else {
      for (const [key, raw] of [
        ['domainSlug', domainSlug],
        ['paperSlug', paperSlug],
        ['moduleSlug', moduleSlug],
      ]) {
        if (raw !== undefined) {
          if (typeof raw !== 'string') {
            return res.status(400).json({
              success: false,
              message: `Invalid ${key} query parameter.`,
            })
          }
          if (raw.trim()) {
            const normalized = raw.trim().toLowerCase()
            if (!SLUG_REGEX.test(normalized)) {
              return res.status(400).json({
                success: false,
                message: `Invalid ${key} query parameter.`,
              })
            }
            filter[key] = normalized
          }
        }
      }
    }

    const parsedLimit = Number.parseInt(limit, 10)
    const safeLimit =
      Number.isFinite(parsedLimit) && parsedLimit > 0
        ? Math.min(parsedLimit, MAX_PENDINGS_QUERY_LIMIT)
        : MAX_PENDINGS_QUERY_LIMIT

    const direction = sort === 'oldest' ? 1 : -1

    const pendings = await Pending.find(filter)
      .select('-__v')
      .sort({ reviewDate: direction, createdAt: direction })
      .limit(safeLimit)
      .lean()

    return res.status(200).json({
      success: true,
      count: pendings.length,
      data: pendings,
    })
  } catch (error) {
    return next(error)
  }
}
