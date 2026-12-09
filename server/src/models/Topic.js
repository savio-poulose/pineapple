import mongoose from 'mongoose'
import { SLUG_REGEX } from './Domain.js'

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Resource title is required.'],
    trim: true,
    maxlength: [160, 'Resource title cannot exceed 160 characters.'],
  },
  url: {
    type: String,
    required: [true, 'Resource URL is required.'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
    default: '',
  },
})

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Video title is required.'],
    trim: true,
    maxlength: [160, 'Video title cannot exceed 160 characters.'],
  },
  url: {
    type: String,
    required: [true, 'Video URL is required.'],
    trim: true,
  },
  videoId: {
    type: String,
    trim: true,
    default: '',
  },
})

const topicItemSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Topic question is required.'],
    trim: true,
    maxlength: [300, 'Question cannot exceed 300 characters.'],
  },
  answer: {
    type: String,
    required: [true, 'Topic answer is required.'],
    trim: true,
  },
  videoUrl: {
    type: String,
    trim: true,
    default: '',
  },
  order: {
    type: Number,
    default: 0,
    min: [0, 'Topic order cannot be negative.'],
    validate: {
      validator: Number.isInteger,
      message: 'Topic order must be an integer.',
    },
  },
})

const topicLibrarySchema = new mongoose.Schema(
  {
    domainSlug: {
      type: String,
      required: [true, 'Domain slug is required.'],
      trim: true,
      lowercase: true,
      match: [SLUG_REGEX, 'Invalid domain slug format.'],
    },
    paperSlug: {
      type: String,
      required: [true, 'Paper slug is required.'],
      trim: true,
      lowercase: true,
      match: [SLUG_REGEX, 'Invalid paper slug format.'],
    },
    moduleSlug: {
      type: String,
      required: [true, 'Module slug is required.'],
      trim: true,
      lowercase: true,
      match: [SLUG_REGEX, 'Invalid module slug format.'],
    },
    title: {
      type: String,
      required: [true, 'Module title is required.'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters.'],
    },
    icon: {
      type: String,
      trim: true,
      default: '⌨️',
    },
    resources: {
      type: [resourceSchema],
      default: [],
    },
    videos: {
      type: [videoSchema],
      default: [],
    },
    topics: {
      type: [topicItemSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  },
)

topicLibrarySchema.index(
  { domainSlug: 1, paperSlug: 1, moduleSlug: 1 },
  { unique: true },
)

export const Topic = mongoose.model('Topic', topicLibrarySchema)
