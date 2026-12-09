const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')

/**
 * Saves one or more pending items to the pendings collection.
 */
export async function createPendings(payload) {
  const response = await fetch(`${API_BASE_URL}/api/v1/pendings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await response.json().catch(() => null)

  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Failed to save pendings.')
  }

  return data.data
}

/**
 * Fetches pendings filtered by paperId + moduleId (or slugs) sorted by reviewDate.
 */
export async function fetchModulePendings(
  { paperId, moduleId, domainSlug, paperSlug, moduleSlug, sort = 'newest' },
  { signal } = {},
) {
  const params = new URLSearchParams()
  if (paperId) params.set('paperId', paperId)
  if (moduleId) params.set('moduleId', moduleId)
  if (!paperId && domainSlug) params.set('domainSlug', domainSlug)
  if (!paperId && paperSlug) params.set('paperSlug', paperSlug)
  if (!moduleId && moduleSlug) params.set('moduleSlug', moduleSlug)
  params.set('sort', sort)

  const response = await fetch(
    `${API_BASE_URL}/api/v1/pendings?${params.toString()}`,
    { signal },
  )
  const data = await response.json().catch(() => null)

  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Failed to load pendings.')
  }

  return Array.isArray(data.data) ? data.data : []
}
