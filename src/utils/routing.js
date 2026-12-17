function decodeParam(value) {
  if (!value) return ''
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export function parseRouteLocation(hashValue, searchValue = '') {
  const rawHash = String(hashValue || '').replace(/^#/, '')
  const [hashPath = '', hashQuery = ''] = rawHash.split('?')
  const [rawRoute = '', rawId = '', ...rawRest] = hashPath.split('/')
  const route = rawRoute.toLowerCase()
  const id = decodeParam(rawId)
  const brief = decodeParam(rawRest.join('/'))

  const page =
    ({
      solutions: 'work',
      'our-work': 'work',
      impact: 'about',
      opportunities: 'careers',
      blogs: 'journal',
      'how-we-work': 'work'
    })[route] || route

  const queryParams = new URLSearchParams(hashQuery || searchValue || '')
  const tokenParam = (queryParams.get('token') || '').trim()
  const unsubscribeToken = page === 'unsubscribe' ? tokenParam || id : ''

  return { route, id, brief, page, unsubscribeToken }
}
