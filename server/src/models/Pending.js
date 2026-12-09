import mongoose from 'mongoose'
import { SLUG_REGEX } from './Domain.js'

const pendingSchema = new mongoose.Schema(
  {
    domainId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Domain',
      required: [true, 'domainId is required.'],
      index: true,
    },
    paperId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'paperId is required.'],
      index: true,
    },
    moduleId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'moduleId is required.'],
      index: true,
    },
    domainSlug: {
      type: String,
      required: [true, 'domainSlug is required.'],
      trim: true,
      lowercase: true,
      match: [SLUG_REGEX, 'Invalid domainSlug format.'],
    },
    paperSlug: {
      type: String,
      required: [true, 'paperSlug is required.'],
      trim: true,
      lowercase: true,
      match: [SLUG_REGEX, 'Invalid paperSlug format.'],
    },
    moduleSlug: {
      type: String,
      required: [true, 'moduleSlug is required.'],
      trim: true,
      lowercase: true,
      match: [SLUG_REGEX, 'Invalid moduleSlug format.'],
    },
    items: {
      type: [
        {
          type: String,
          trim: true,
          minlength: [1, 'Pending item cannot be empty.'],
          maxlength: [500, 'Pending item cannot exceed 500 characters.'],
        },
      ],
      required: [true, 'items array is required.'],
      validate: [
        {
          validator: (arr) => Array.isArray(arr) && arr.length >= 1,
          message: 'At least one pending item is required.',
        },
        {
          validator: (arr) => Array.isArray(arr) && arr.length <= 100,
          message: 'Cannot store more than 100 pending items in one batch.',
        },
      ],
    },
    reviewDate: {
      type: Date,
      required: [true, 'reviewDate is required.'],
      index: true,
    },
  },
  {
    timestamps: true,
  },
)

pendingSchema.index({ paperId: 1, moduleId: 1, reviewDate: -1 })
pendingSchema.index({
  domainSlug: 1,
  paperSlug: 1,
  moduleSlug: 1,
  reviewDate: -1,
})

export const Pending = mongoose.model('Pending', pendingSchema)
