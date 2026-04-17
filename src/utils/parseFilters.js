import { CUISINE_FILTER_OPTIONS } from '../data/cuisineFilters'

/**
 * @typedef {{
 *   searchQuery: string,
 *   cuisineCategoryId: string,
 *   vegOnly: boolean,
 *   maxMenuPrice: number | null,
 * }} ParsedFilters
 */

/**
 * @param {string} s
 */
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * @param {string} lower
 * @param {string} label
 */
function labelMatches(lower, label) {
  const parts = label
    .toLowerCase()
    .split(/[&,]+/)
    .map((x) => x.trim())
    .filter((x) => x.length >= 4)
  return parts.some((p) => lower.includes(p))
}

/**
 * @param {string} input
 * @returns {ParsedFilters}
 */
export function parseFilters(input) {
  const raw = String(input ?? '').trim()
  const lower = raw.toLowerCase()

  const vegOnly =
    /\b(veg|vegetarian|pure\s*veg|pure\s*vegetarian)\b/i.test(raw)

  let maxMenuPrice = null
  const priceMatch =
    lower.match(
      /\b(?:under|below|less\s+than|max|maximum)\s+₹?\s*(\d{2,4})\b/,
    ) || lower.match(/\b₹\s*(\d{2,4})\s*(?:or\s+less|max)?\b/)
  if (priceMatch) {
    const n = parseInt(priceMatch[1], 10)
    if (Number.isFinite(n) && n > 0) maxMenuPrice = n
  }

  /** @type {typeof CUISINE_FILTER_OPTIONS[number] | null} */
  let matchedCuisine = null
  for (const opt of CUISINE_FILTER_OPTIONS) {
    const slugAsWords = opt.id.replace(/-/g, ' ')
    if (
      lower.includes(opt.id) ||
      lower.includes(slugAsWords) ||
      labelMatches(lower, opt.label)
    ) {
      matchedCuisine = opt
      break
    }
  }

  const cuisineCategoryId = matchedCuisine?.id ?? 'all'

  let searchQuery = raw
  searchQuery = searchQuery.replace(/\b(veg|vegetarian|pure\s*veg|pure\s*vegetarian)\b/gi, ' ')
  searchQuery = searchQuery.replace(
    /\b(?:under|below|less\s+than|max|maximum)\s+₹?\s*\d{2,4}\b/gi,
    ' ',
  )
  searchQuery = searchQuery.replace(/\b₹\s*\d{2,4}\b/g, ' ')

  if (matchedCuisine) {
    searchQuery = searchQuery.replace(
      new RegExp(escapeRe(matchedCuisine.id), 'gi'),
      ' ',
    )
    searchQuery = searchQuery.replace(
      new RegExp(escapeRe(matchedCuisine.id.replace(/-/g, ' ')), 'gi'),
      ' ',
    )
    const labelParts = matchedCuisine.label
      .split(/[&,]+/)
      .map((x) => x.trim())
      .filter((x) => x.length >= 4)
    for (const part of labelParts) {
      searchQuery = searchQuery.replace(
        new RegExp(escapeRe(part), 'gi'),
        ' ',
      )
    }
  }

  searchQuery = searchQuery.replace(/\s+/g, ' ').trim()

  return {
    searchQuery,
    cuisineCategoryId,
    vegOnly,
    maxMenuPrice,
  }
}
