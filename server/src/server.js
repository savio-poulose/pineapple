import app from './app.js'
import { connectDatabase } from './config/db.js'
import { env } from './config/env.js'

async function startServer() {
  try {
    await connectDatabase(env.mongodbUri)
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`)
  }

  app.listen(env.port, () => {
    console.log(`Pineapple server listening on http://localhost:${env.port}`)
  })
}

startServer()
