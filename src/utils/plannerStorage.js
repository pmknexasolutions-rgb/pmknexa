export const PLANNER_ESTIMATE_STORAGE_KEY = 'pmk_planner_estimate'

function getDefaultStorage() {
  try {
    return typeof sessionStorage !== 'undefined' ? sessionStorage : null
  } catch {
    return null
  }
}

export function isValidPlannerEstimate(candidate) {
  if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return false
  if (typeof candidate.brief !== 'string' || !candidate.brief.trim()) return false
  if (
    !Array.isArray(candidate.selectedServices) ||
    candidate.selectedServices.length === 0 ||
    candidate.selectedServices.length > 10
  ) {
    return false
  }
  if (
    candidate.selectedServices.some(s => typeof s !== 'string' || !s.trim() || s.trim().length > 120)
  ) {
    return false
  }
  if (typeof candidate.companySize !== 'string' || !candidate.companySize.trim()) return false
  const duration = Number(candidate.durationMonths)
  const monthlyHours = Number(candidate.monthlyHours)
  const reductionPercent = Number(candidate.reductionPercent)
  if (!Number.isInteger(duration) || duration < 1 || duration > 60) return false
  if (!Number.isFinite(monthlyHours) || monthlyHours < 0 || monthlyHours > 10000) return false
  if (!Number.isFinite(reductionPercent) || reductionPercent < 0 || reductionPercent > 100) {
    return false
  }
  return true
}

export function buildPlannerEstimateRecord({
  brief,
  selectedServices,
  companySize,
  durationMonths,
  monthlyHours,
  reductionPercent
}) {
  return {
    brief: String(brief || '').trim(),
    selectedServices: Array.isArray(selectedServices)
      ? selectedServices.map(s => String(s).trim()).filter(Boolean)
      : [],
    companySize: String(companySize || '').trim(),
    durationMonths: Number(durationMonths),
    monthlyHours: Number(monthlyHours) || 0,
    reductionPercent: Number(reductionPercent) || 0,
    createdAt: Date.now()
  }
}

export function savePlannerEstimate(record, storage = getDefaultStorage()) {
  if (!storage || !isValidPlannerEstimate(record)) return false
  try {
    storage.setItem(PLANNER_ESTIMATE_STORAGE_KEY, JSON.stringify(record))
    return true
  } catch {
    return false
  }
}

export function clearPlannerEstimate(storage = getDefaultStorage()) {
  if (!storage) return
  try {
    storage.removeItem(PLANNER_ESTIMATE_STORAGE_KEY)
  } catch {
    // ignore storage errors
  }
}

export function readPlannerEstimate({ expectedBrief = '', storage = getDefaultStorage() } = {}) {
  if (!storage || !expectedBrief) {
    clearPlannerEstimate(storage)
    return null
  }

  try {
    const raw = storage.getItem(PLANNER_ESTIMATE_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!isValidPlannerEstimate(parsed) || parsed.brief !== expectedBrief) {
      clearPlannerEstimate(storage)
      return null
    }
    return {
      selectedServices: parsed.selectedServices,
      companySize: parsed.companySize,
      durationMonths: parsed.durationMonths,
      monthlyHours: Number(parsed.monthlyHours) || 0,
      reductionPercent: Number(parsed.reductionPercent) || 0
    }
  } catch {
    clearPlannerEstimate(storage)
    return null
  }
}
