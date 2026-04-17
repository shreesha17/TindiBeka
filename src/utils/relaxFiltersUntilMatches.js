import { filterRestaurants } from './filterRestaurants'

/**
 * @param {{
 *   cuisineCategoryId: string,
 *   searchQuery: string,
 *   vegOnly: boolean,
 *   maxMenuPrice: number | null,
 * }} c
 */
function normalizeForFilter(c) {
  const mp =
    typeof c.maxMenuPrice === 'number' &&
    Number.isFinite(c.maxMenuPrice) &&
    c.maxMenuPrice > 0
      ? c.maxMenuPrice
      : null
  return {
    cuisineCategoryId: c.cuisineCategoryId ?? 'all',
    searchQuery: String(c.searchQuery ?? ''),
    vegOnly: Boolean(c.vegOnly),
    maxMenuPrice: mp,
  }
}

/**
 * After strict filters return no restaurants, relax them stepwise until something matches.
 *
 * @param {Parameters<typeof filterRestaurants>[0]} restaurants
 * @param {{
 *   cuisineCategoryId: string,
 *   searchQuery: string,
 *   vegOnly: boolean,
 *   maxMenuPrice: number | null,
 * }} strict
 * @returns {{ list: typeof restaurants, banner: string | null }}
 */
export function relaxFiltersUntilMatches(restaurants, strict) {
  if (restaurants.length === 0) {
    return {
      list: [],
      banner: null,
    }
  }

  const hasPrice =
    typeof strict.maxMenuPrice === 'number' &&
    Number.isFinite(strict.maxMenuPrice) &&
    strict.maxMenuPrice > 0

  let current = normalizeForFilter(strict)

  /** @type {{ message: string | null, apply: (c: typeof current) => typeof current }[]} */
  const sequence = []

  if (hasPrice) {
    sequence.push({
      message:
        'Nothing matched with your dish price limit. Showing results without that cap.',
      apply: (c) => ({ ...c, maxMenuPrice: null }),
    })
  }
  if (strict.vegOnly) {
    sequence.push({
      message:
        'Still nothing — including restaurants that are not pure veg-only.',
      apply: (c) => ({ ...c, vegOnly: false, maxMenuPrice: null }),
    })
  }
  if (strict.cuisineCategoryId !== 'all') {
    sequence.push({
      message: 'Still nothing — opened to all cuisines.',
      apply: (c) => ({
        ...c,
        cuisineCategoryId: 'all',
        vegOnly: false,
        maxMenuPrice: null,
      }),
    })
  }
  if (String(strict.searchQuery ?? '').trim()) {
    sequence.push({
      /** No banner: list no longer matches visible search / smart-search summary. */
      message: null,
      apply: () => ({
        cuisineCategoryId: 'all',
        searchQuery: '',
        vegOnly: false,
        maxMenuPrice: null,
      }),
    })
  }

  for (const step of sequence) {
    current = normalizeForFilter(step.apply(current))
    const list = filterRestaurants(restaurants, {
      cuisineCategoryId: current.cuisineCategoryId,
      searchQuery: current.searchQuery,
      vegOnly: current.vegOnly,
      maxMenuPrice: current.maxMenuPrice,
    })
    if (list.length > 0) {
      return { list, banner: step.message }
    }
  }

  return {
    list: restaurants.slice(0, 24),
    banner: null,
  }
}
