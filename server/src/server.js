import mongoose from 'mongoose'
import app from './app.js'
import { connectDatabase } from './config/db.js'
import { env } from './config/env.js'

async function startServer() {
  try {
    await connectDatabase(env.mongodbUri)
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`)
  }

  const server = app.listen(env.port, () => {
    console.log(`Pineapple server listening on http://localhost:${env.port}`)
  })

  server.on('error', (error) => {
    console.error(`Server error: ${error.message}`)
    process.exit(1)
  })

  const shutdown = async (signal) => {
    console.log(`Received ${signal}, shutting down gracefully...`)
    server.close(async () => {
      try {
        await mongoose.disconnect()
      } finally {
        process.exit(0)
      }
    })
  }

  process.on('SIGINT', () => shutdown('SIGINT'))
  process.on('SIGTERM', () => shutdown('SIGTERM'))
  process.on('unhandledRejection', (reason) => {
    console.error('Unhandled Promise Rejection:', reason)
  })
}

startServer()
