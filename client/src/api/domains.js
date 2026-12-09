const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')

/**
 * Fetches all active domains from the backend API.
 */
export async function fetchActiveDomains({ signal } = {}) {
  const response = await fetch(`${API_BASE_URL}/api/v1/domains`, { signal })
  const payload = await response.json().catch(() => null)

  if (!response.ok || !payload?.success) {
    throw new Error(payload?.message || 'Failed to load domains.')
  }

  return Array.isArray(payload.data) ? payload.data : []
}

/**
 * Fetches a single active domain along with its ordered papers and modules.
 */
export async function fetchDomainBySlug(slug, { signal } = {}) {
  const response = await fetch(
    `${API_BASE_URL}/api/v1/domains/${encodeURIComponent(slug)}`,
    { signal },
  )
  const payload = await response.json().catch(() => null)

  if (!response.ok || !payload?.success) {
    throw new Error(payload?.message || 'Failed to load domain details.')
  }

  return payload.data
}
