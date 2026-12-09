import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { createPendings, getPendings } from '../controllers/pendingController.js'

const router = Router()

const writePendingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 40,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many pending submissions. Please wait a few minutes.',
  },
})

router.get('/', getPendings)
router.post('/', writePendingLimiter, createPendings)

export default router
