import { Router } from 'express'
import {
  getActiveDomains,
  getDomainBySlug,
} from '../controllers/domainController.js'
import { validateSlugParam } from '../middleware/validateSlugParam.js'

const router = Router()

router.get('/', getActiveDomains)
router.get('/:slug', validateSlugParam, getDomainBySlug)

export default router
