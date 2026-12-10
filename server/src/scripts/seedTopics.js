import mongoose from 'mongoose'
import { connectDatabase } from '../config/db.js'
import { env } from '../config/env.js'
import { Topic } from '../models/Topic.js'
import { dsaLibrary } from './data/dsaTopics.js'
import { jsAdvancedLibrary } from './data/jsAdvancedTopics.js'
import { jsLibrary } from './data/jsTopics.js'
import { mongodbLibrary } from './data/mongodbTopics.js'
import { nodeExpressLibrary } from './data/nodeExpressTopics.js'
import { reactAdvancedLibrary } from './data/reactAdvancedTopics.js'
import { reactLibrary } from './data/reactTopics.js'

const TOPIC_LIBRARIES = [
  jsLibrary,
  jsAdvancedLibrary,
  mongodbLibrary,
  nodeExpressLibrary,
  reactLibrary,
  reactAdvancedLibrary,
  dsaLibrary,
]

async function seedTopics() {
  try {
    await connectDatabase(env.mongodbUri)

    for (const libraryData of TOPIC_LIBRARIES) {
      const library = await Topic.findOneAndUpdate(
        {
          domainSlug: libraryData.domainSlug,
          paperSlug: libraryData.paperSlug,
          moduleSlug: libraryData.moduleSlug,
        },
        { $set: libraryData },
        { upsert: true, new: true, runValidators: true },
      )

      console.log(
        `Topics ready: ${library.title} (${library.domainSlug}/${library.paperSlug}/${library.moduleSlug}) [${library.topics.length} topics]`,
      )
    }
  } finally {
    await mongoose.disconnect()
  }
}

seedTopics().catch((error) => {
  console.error('Failed to seed topics:', error.message)
  process.exit(1)
})
