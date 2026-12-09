import { Router } from 'express'
import domainRoutes from './domainRoutes.js'
import healthRoutes from './healthRoutes.js'
import topicRoutes from './topicRoutes.js'

const router = Router()

router.use('/health', healthRoutes)
router.use('/domains', domainRoutes)
router.use('/topics', topicRoutes)

export default router
