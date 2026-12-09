const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')

/**
 * Fetches the study library (resources, videos, topics) for a module.
 */
export async function fetchModuleTopics(
  domainSlug,
  paperSlug,
  moduleSlug,
  { signal } = {},
) {
  const response = await fetch(
    `${API_BASE_URL}/api/v1/topics/${encodeURIComponent(domainSlug)}/${encodeURIComponent(paperSlug)}/${encodeURIComponent(moduleSlug)}`,
    { signal },
  )
  const payload = await response.json().catch(() => null)

  if (!response.ok || !payload?.success) {
    throw new Error(payload?.message || 'Failed to load module topics.')
  }

  return payload.data
}
