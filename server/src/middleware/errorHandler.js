import { env } from '../config/env.js'

/**
 * Centralized Express error handler with appropriate HTTP status codes.
 */
export function errorHandler(err, _req, res, _next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Malformed JSON request body.',
    })
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      success: false,
      message: 'Request body exceeds the maximum allowed size (32kb).',
    })
  }

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((issue) => issue.message)
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors,
    })
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid value for ${err.path}.`,
    })
  }

  if (err.code === 11000) {
    const duplicatedFields = Object.keys(err.keyPattern || {})
    return res.status(409).json({
      success: false,
      message: `Duplicate value for unique field(s): ${duplicatedFields.join(', ') || 'unknown'}.`,
    })
  }

  const statusCode = err.statusCode || 500
  const message =
    statusCode === 500 && env.nodeEnv === 'production'
      ? 'Internal server error.'
      : err.message || 'Internal server error.'

  return res.status(statusCode).json({
    success: false,
    message,
  })
}
