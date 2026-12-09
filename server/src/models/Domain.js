import mongoose from 'mongoose'

export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/**
 * Returns the first duplicate normalized slug found in a subdocument array, or null.
 */
function findDuplicateSlug(items = []) {
  const seen = new Set()

  for (const item of items) {
    const normalizedSlug = typeof item?.slug === 'string' ? item.slug.trim().toLowerCase() : ''
    if (!normalizedSlug) continue
    if (seen.has(normalizedSlug)) {
      return normalizedSlug
    }
    seen.add(normalizedSlug)
  }

  return null
}

const moduleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Module name is required.'],
    trim: true,
    minlength: [1, 'Module name cannot be empty.'],
    maxlength: [120, 'Module name cannot exceed 120 characters.'],
  },
  slug: {
    type: String,
    required: [true, 'Module slug is required.'],
    trim: true,
    lowercase: true,
    match: [
      SLUG_REGEX,
      'Module slug must contain lowercase letters, numbers, and hyphens only.',
    ],
  },
  description: {
    type: String,
    trim: true,
    default: '',
    maxlength: [1000, 'Module description cannot exceed 1000 characters.'],
  },
  order: {
    type: Number,
    default: 0,
    min: [0, 'Module order cannot be negative.'],
    validate: {
      validator: Number.isInteger,
      message: 'Module order must be an integer.',
    },
  },
})

function createUniqueModuleArrayField(label) {
  return {
    type: [moduleSchema],
    default: [],
    validate: {
      validator: (items) => findDuplicateSlug(items) === null,
      message: ({ value }) =>
        `Duplicate ${label} slug "${findDuplicateSlug(value)}" within paper.`,
    },
  }
}

const paperSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Paper name is required.'],
    trim: true,
    minlength: [1, 'Paper name cannot be empty.'],
    maxlength: [120, 'Paper name cannot exceed 120 characters.'],
  },
  slug: {
    type: String,
    required: [true, 'Paper slug is required.'],
    trim: true,
    lowercase: true,
    match: [
      SLUG_REGEX,
      'Paper slug must contain lowercase letters, numbers, and hyphens only.',
    ],
  },
  description: {
    type: String,
    trim: true,
    default: '',
    maxlength: [1000, 'Paper description cannot exceed 1000 characters.'],
  },
  order: {
    type: Number,
    default: 0,
    min: [0, 'Paper order cannot be negative.'],
    validate: {
      validator: Number.isInteger,
      message: 'Paper order must be an integer.',
    },
  },
  modules: createUniqueModuleArrayField('module'),
  pendingModules: createUniqueModuleArrayField('pending module'),
})

const domainSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Domain name is required.'],
      trim: true,
      minlength: [1, 'Domain name cannot be empty.'],
      maxlength: [120, 'Domain name cannot exceed 120 characters.'],
    },
    slug: {
      type: String,
      required: [true, 'Domain slug is required.'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        SLUG_REGEX,
        'Domain slug must contain lowercase letters, numbers, and hyphens only.',
      ],
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Domain description cannot exceed 1000 characters.'],
    },
    tags: {
      type: [
        {
          type: String,
          trim: true,
          maxlength: [24, 'Tag cannot exceed 24 characters.'],
        },
      ],
      default: [],
      validate: {
        validator: (tags) => tags.length <= 8,
        message: 'A domain cannot have more than 8 tags.',
      },
    },
    color: {
      type: String,
      trim: true,
      lowercase: true,
      enum: {
        values: ['green', 'blue', 'amber', 'violet', 'coral'],
        message: 'Color must be one of: green, blue, amber, violet, coral.',
      },
      default: null,
    },
    papers: {
      type: [paperSchema],
      default: [],
      validate: {
        validator: (papers) => findDuplicateSlug(papers) === null,
        message: ({ value }) =>
          `Duplicate paper slug "${findDuplicateSlug(value)}" within domain.`,
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
)

export const Domain = mongoose.model('Domain', domainSchema)
