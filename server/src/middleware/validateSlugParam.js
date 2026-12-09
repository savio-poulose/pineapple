import { SLUG_REGEX } from '../models/Domain.js'

/**
 * Validates and normalizes the :slug route parameter.
 */
export function validateSlugParam(req, res, next) {
  const normalizedSlug =
    typeof req.params.slug === 'string' ? req.params.slug.trim().toLowerCase() : ''

  if (!SLUG_REGEX.test(normalizedSlug)) {
    return res.status(400).json({
      success: false,
      message:
        'Invalid domain slug. Use lowercase letters, numbers, and hyphens only.',
    })
  }

  req.params.slug = normalizedSlug
  return next()
}
