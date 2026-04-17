/**
 * @param {string} input
 * @returns {'recommendation' | 'filter'}
 */
export function detectIntent(input) {
  const text = String(input ?? '').toLowerCase()

  if (
    text.includes('what') ||
    text.includes('suggest') ||
    text.includes('recommend')
  ) {
    return 'recommendation'
  }

  return 'filter'
}
