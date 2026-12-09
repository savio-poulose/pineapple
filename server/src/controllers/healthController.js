import { getDatabaseStatus } from '../config/db.js'

/**
 * GET /api/v1/health
 * Reports server liveness and MongoDB connection status.
 */
export function getHealth(_req, res) {
  const db = getDatabaseStatus()
  const statusCode = db.isConnected ? 200 : 503

  return res.status(statusCode).json({
    success: db.isConnected,
    status: db.isConnected ? 'ok' : 'degraded',
    server: 'running',
    database: {
      status: db.status,
      readyState: db.readyState,
    },
    timestamp: new Date().toISOString(),
  })
}
