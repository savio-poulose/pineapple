import { Router } from 'express'
import { getModuleTopics } from '../controllers/topicController.js'

const router = Router()

router.get('/:domainSlug/:paperSlug/:moduleSlug', getModuleTopics)

export default router
