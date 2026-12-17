import test from 'node:test'
import assert from 'node:assert/strict'
import {
  PLANNER_ESTIMATE_STORAGE_KEY,
  buildPlannerEstimateRecord,
  savePlannerEstimate,
  readPlannerEstimate,
  clearPlannerEstimate
} from '../src/utils/plannerStorage.js'
import { parseRouteLocation } from '../src/utils/routing.js'
import { getNextSearchIndex, getSelectedSearchItem } from '../src/utils/searchNavigation.js'
import {
  getApiBaseUrl,
  submitProjectEnquiry,
  unsubscribeNewsletter,
  ApiError
} from '../src/services/api.js'

function createMemoryStorage() {
  const store = new Map()
  return {
    getItem(k) {
      return store.has(k) ? store.get(k) : null
    },
    setItem(k, v) {
      store.set(k, String(v))
    },
    removeItem(k) {
      store.delete(k)
    }
  }
}

test('plannerStorage saves valid estimate, matches exact brief, and rejects/clears stale estimates', () => {
  const storage = createMemoryStorage()
  const brief = 'Event Operations, Technical Solutions · 20–100 people · 3 months'
  const record = buildPlannerEstimateRecord({
    brief,
    selectedServices: ['Event Operations', 'Technical Solutions'],
    companySize: '20–100 people',
    durationMonths: 3,
    monthlyHours: 40,
    reductionPercent: 35
  })

  assert.equal(savePlannerEstimate(record, storage), true)

  // Valid matching Proposal route
  const loaded = readPlannerEstimate({ expectedBrief: brief, storage })
  assert.deepEqual(loaded, {
    selectedServices: ['Event Operations', 'Technical Solutions'],
    companySize: '20–100 people',
    durationMonths: 3,
    monthlyHours: 40,
    reductionPercent: 35
  })

  // Mismatched brief clears stale estimate
  const wrongBrief = readPlannerEstimate({ expectedBrief: 'Different brief', storage })
  assert.equal(wrongBrief, null)
  assert.equal(storage.getItem(PLANNER_ESTIMATE_STORAGE_KEY), null)

  // Manual Proposal selection without Planner brief (expectedBrief = '') rejects & clears stale estimate
  savePlannerEstimate(record, storage)
  const manualProposal = readPlannerEstimate({ expectedBrief: '', storage })
  assert.equal(manualProposal, null)
  assert.equal(storage.getItem(PLANNER_ESTIMATE_STORAGE_KEY), null)

  // Explicit clear works (reset / topic change / completion)
  savePlannerEstimate(record, storage)
  clearPlannerEstimate(storage)
  assert.equal(storage.getItem(PLANNER_ESTIMATE_STORAGE_KEY), null)
})

test('parseRouteLocation parses unsubscribe tokens and route aliases cleanly', () => {
  const token = 'a'.repeat(64)
  const q1 = parseRouteLocation(`#unsubscribe?token=${token}`)
  assert.equal(q1.page, 'unsubscribe')
  assert.equal(q1.unsubscribeToken, token)

  const q2 = parseRouteLocation(`#unsubscribe/${token}`)
  assert.equal(q2.page, 'unsubscribe')
  assert.equal(q2.unsubscribeToken, token)

  const q3 = parseRouteLocation('#unsubscribe', `?token=${token}`)
  assert.equal(q3.page, 'unsubscribe')
  assert.equal(q3.unsubscribeToken, token)

  const prop = parseRouteLocation('#contact/Proposal/Event%20Operations%20%C2%B7%203%20months')
  assert.equal(prop.page, 'contact')
  assert.equal(prop.id, 'Proposal')
  assert.equal(prop.brief, 'Event Operations · 3 months')

  assert.equal(parseRouteLocation('#opportunities').page, 'careers')
  assert.equal(parseRouteLocation('#blogs').page, 'journal')
  assert.equal(parseRouteLocation('#impact').page, 'about')
})

test('API client enforces configured baseUrl and supports unsubscribeNewsletter POST', async () => {
  assert.equal(getApiBaseUrl(''), '')
  await assert.rejects(
    () => unsubscribeNewsletter({ token: 'a'.repeat(64) }, { baseUrl: '' }),
    err => err instanceof ApiError && err.code === 'API_NOT_CONFIGURED'
  )

  const calls = []
  const mockFetch = async (url, init) => {
    calls.push({ url, init })
    return {
      ok: true,
      status: 200,
      headers: { get: () => 'application/json' },
      async json() {
        return { ok: true, status: 'unsubscribed', message: 'Unsubscribed.' }
      }
    }
  }

  const res = await unsubscribeNewsletter(
    { token: 'b'.repeat(64) },
    { baseUrl: 'http://localhost:5000/', fetchImpl: mockFetch }
  )
  assert.equal(res.status, 'unsubscribed')
  assert.equal(calls[0].url, 'http://localhost:5000/api/v1/newsletter/unsubscribe')
  assert.equal(calls[0].init.method, 'POST')

  const projRes = await submitProjectEnquiry(
    { name: 'Test', company: 'Co', email: 'a@example.com', phone: '9000000001', service: 'Proposal', message: 'Hi' },
    { baseUrl: 'http://localhost:5000', fetchImpl: mockFetch }
  )
  assert.equal(projRes.ok, true)
  assert.equal(calls[1].url, 'http://localhost:5000/api/v1/project-enquiries')
})

test('SearchModal arrow-key helpers navigate, wrap, and handle empty lists safely', () => {
  assert.equal(getNextSearchIndex(0, 'ArrowDown', 5), 1)
  assert.equal(getNextSearchIndex(4, 'ArrowDown', 5), 0)
  assert.equal(getNextSearchIndex(0, 'ArrowUp', 5), 4)
  assert.equal(getNextSearchIndex(3, 'ArrowUp', 5), 2)
  assert.equal(getNextSearchIndex(0, 'ArrowDown', 0), -1)

  const items = [{ id: 'a' }, { id: 'b' }]
  assert.deepEqual(getSelectedSearchItem(items, 1), { id: 'b' })
  assert.equal(getSelectedSearchItem(items, -1), null)
  assert.equal(getSelectedSearchItem([], 0), null)
})
