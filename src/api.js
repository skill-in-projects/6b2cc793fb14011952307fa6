// Calls to the app's backend. The address comes from config.js (CONFIG.API_URL).
const API_URL = window.CONFIG?.API_URL || ''

export class ApiError extends Error {
  constructor(message, code) {
    super(message)
    this.code = code
  }
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new ApiError(data.error || 'Something went wrong. Please try again.', data.code)
  }
  return data
}

export function getDeals() {
  return request('/api/deals')
}

export function createDeal(deal) {
  return request('/api/deals', { method: 'POST', body: JSON.stringify(deal) })
}

export function moveDeal(id, stage) {
  return request(`/api/deals/${id}/stage`, { method: 'PUT', body: JSON.stringify({ stage }) })
}
