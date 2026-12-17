export function getNextSearchIndex(currentIndex, key, totalCount) {
  if (!Number.isInteger(totalCount) || totalCount <= 0) return -1
  if (key === 'ArrowDown') {
    if (currentIndex < 0 || currentIndex >= totalCount - 1) return 0
    return currentIndex + 1
  }
  if (key === 'ArrowUp') {
    if (currentIndex <= 0) return totalCount - 1
    return currentIndex - 1
  }
  return currentIndex
}

export function getSelectedSearchItem(results, activeIndex) {
  if (!Array.isArray(results) || results.length === 0) return null
  if (activeIndex < 0 || activeIndex >= results.length) return null
  return results[activeIndex] || null
}
