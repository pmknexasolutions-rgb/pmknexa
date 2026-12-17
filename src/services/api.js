const REQUEST_TIMEOUT_MS = 30000

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR', fields = {}, isNetworkError = false, isConfigError = false } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fields = fields
    this.isNetworkError = isNetworkError
    this.isConfigError = isConfigError
  }
}

export function getApiBaseUrl(overrideBase) {
  const raw =
    overrideBase !== undefined
      ? overrideBase
      : typeof import.meta !== 'undefined' && import.meta.env
        ? import.meta.env.VITE_API_BASE_URL
        : ''
  return String(raw || '').trim().replace(/\/+$/, '')
}

async function request(path, { method = 'POST', body, headers = {}, baseUrl, fetchImpl = globalThis.fetch } = {}) {
  const apiBase = getApiBaseUrl(baseUrl)
  if (!apiBase) {
    throw new ApiError(
      'Online submission service is not configured. Please try again later or use the email option below.',
      { code: 'API_NOT_CONFIGURED', isConfigError: true }
    )
  }

  if (typeof fetchImpl !== 'function') {
    throw new ApiError('Fetch API is unavailable in this environment.', {
      code: 'FETCH_UNAVAILABLE',
      isNetworkError: true
    })
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = controller ? setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS) : null

  let response
  try {
    response = await fetchImpl(`${apiBase}${path}`, {
      method,
      headers,
      body,
      ...(controller ? { signal: controller.signal } : {})
    })
  } catch (err) {
    if (timer) clearTimeout(timer)
    const timedOut = err?.name === 'AbortError'
    throw new ApiError(
      timedOut
        ? 'The request timed out. Please check your connection and try again.'
        : 'Unable to reach the submission server. Please try again shortly or send via email.',
      { code: timedOut ? 'TIMEOUT' : 'NETWORK_ERROR', isNetworkError: true }
    )
  }

  if (timer) clearTimeout(timer)

  let data = null
  const contentType = response.headers?.get?.('content-type') || ''
  if (contentType.includes('application/json')) {
    try {
      data = await response.json()
    } catch {
      data = null
    }
  }

  if (!response.ok || data?.ok === false) {
    const errPayload = data?.error || {}
    const status = response.status
    const fallbackMsg =
      status === 429
        ? 'Too many submissions. Please wait a few minutes before trying again.'
        : status === 413
          ? 'The uploaded file exceeds the 5 MB limit.'
          : status >= 500
            ? 'The server encountered an error. Please try again shortly.'
            : 'Please review your details and try again.'

    throw new ApiError(errPayload.message || fallbackMsg, {
      status,
      code: errPayload.code || `HTTP_${status}`,
      fields: errPayload.fields || {}
    })
  }

  return data
}

export function submitContactEnquiry(payload, options) {
  return request('/api/v1/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    ...options
  })
}

export function submitProjectEnquiry(payload, options) {
  return request('/api/v1/project-enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    ...options
  })
}

export function submitCareerApplication(formData, options) {
  // Never manually set Content-Type for FormData so the browser sets the multipart boundary
  return request('/api/v1/applications', {
    method: 'POST',
    body: formData,
    ...options
  })
}

export function subscribeNewsletter(payload, options) {
  return request('/api/v1/newsletter/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    ...options
  })
}

export function unsubscribeNewsletter(payload, options) {
  return request('/api/v1/newsletter/unsubscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    ...options
  })
}
