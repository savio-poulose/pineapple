import { Router } from 'express'
import domainRoutes from './domainRoutes.js'
import healthRoutes from './healthRoutes.js'
import pendingRoutes from './pendingRoutes.js'
import topicRoutes from './topicRoutes.js'

const router = Router()

router.use('/health', healthRoutes)
router.use('/domains', domainRoutes)
router.use('/pendings', pendingRoutes)
router.use('/topics', topicRoutes)

export default router
