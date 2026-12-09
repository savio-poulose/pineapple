import mongoose from 'mongoose'
import { connectDatabase } from '../config/db.js'
import { env } from '../config/env.js'
import { Domain } from '../models/Domain.js'

const INITIAL_DOMAINS = [
  {
    name: 'MERN',
    slug: 'mern',
    description: 'Mongo, Express, React, Node.',
    tags: ['Mongo', 'Express', 'React', 'Node'],
    color: 'green',
    isActive: true,
    papers: [
      {
        name: 'Paper 1',
        slug: 'paper-1',
        order: 1,
        modules: [
          {
            name: 'JS',
            slug: 'js',
            order: 1,
          },
          {
            name: 'JS Advanced',
            slug: 'js-advanced',
            order: 2,
          },
        ],
      },
      {
        name: 'Paper 2',
        slug: 'paper-2',
        order: 2,
        modules: [
          {
            name: 'MongoDB',
            slug: 'mongodb',
            order: 1,
          },
          {
            name: 'Node.js & Express',
            slug: 'nodejs-and-express',
            order: 2,
          },
        ],
      },
      {
        name: 'Paper 3',
        slug: 'paper-3',
        order: 3,
        modules: [],
      },
      {
        name: 'Paper 4',
        slug: 'paper-4',
        order: 4,
        modules: [],
      },
    ],
  },
]

async function seedDomains() {
  try {
    await connectDatabase(env.mongodbUri)

    for (const domainData of INITIAL_DOMAINS) {
      let domain = await Domain.findOne({ slug: domainData.slug })

      if (!domain) {
        domain = new Domain(domainData)
      } else {
        domain.name = domainData.name
        domain.description = domainData.description
        domain.tags = domainData.tags
        domain.color = domainData.color
        domain.isActive = domainData.isActive
        domain.papers = domainData.papers
      }

      await domain.save()
      console.log(
        `Domain ready: ${domain.name} (${domain.slug}) [${domain._id}] with ${domain.papers.length} papers`,
      )
    }
  } finally {
    await mongoose.disconnect()
  }
}

seedDomains().catch((error) => {
  console.error('Failed to seed domains:', error.message)
  process.exit(1)
})
