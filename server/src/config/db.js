import mongoose from 'mongoose'

const READY_STATE_LABELS = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
}

/**
 * Connects Mongoose to MongoDB using the provided connection URI.
 */
export async function connectDatabase(mongodbUri) {
  if (!mongodbUri) {
    throw new Error('MONGODB_URI is not set in environment variables.')
  }

  const connection = await mongoose.connect(mongodbUri, {
    serverSelectionTimeoutMS: 5000,
  })

  console.log(`MongoDB connected: ${connection.connection.host}`)
  return connection
}

/**
 * Returns the current Mongoose connection status.
 */
export function getDatabaseStatus() {
  const readyState = mongoose.connection.readyState
  return {
    isConnected: readyState === 1,
    status: READY_STATE_LABELS[readyState] || 'unknown',
    readyState,
  }
}
