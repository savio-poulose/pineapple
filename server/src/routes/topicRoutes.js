import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { getModuleTopics, lookupTopic } from '../controllers/topicController.js'

const router = Router()

const lookupLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  limit: 60,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many topic lookups. Please wait a moment before trying again.',
  },
})

router.get('/lookup', lookupLimiter, lookupTopic)
router.get('/:domainSlug/:paperSlug/:moduleSlug', getModuleTopics)

export default router
