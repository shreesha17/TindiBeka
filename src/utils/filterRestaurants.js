import { getRestaurantMenu } from '../data/restaurantMenus'

/**
 * @param {typeof import('../data/restaurants').restaurants} restaurants
 * @param {{
 *   cuisineCategoryId?: string,
 *   searchQuery?: string,
 *   vegOnly?: boolean,
 *   maxMenuPrice?: number | null,
 * }} [options]
 */
export function filterRestaurants(
  restaurants,
  {
    cuisineCategoryId = 'all',
    searchQuery = '',
    vegOnly = false,
    maxMenuPrice = null,
  } = {},
) {
  const q = searchQuery.trim().toLowerCase()
  const cuisineActive = Boolean(cuisineCategoryId && cuisineCategoryId !== 'all')
  const priceCap =
    typeof maxMenuPrice === 'number' &&
    Number.isFinite(maxMenuPrice) &&
    maxMenuPrice > 0
      ? maxMenuPrice
      : null

  return restaurants.filter((r) => {
    if (vegOnly && !r.vegOnly) {
      return false
    }
    if (cuisineActive && r.cuisineCategory !== cuisineCategoryId) {
      return false
    }
    if (q) {
      const name = r.name.toLowerCase()
      const cuisine = r.cuisine.toLowerCase()
      if (!name.includes(q) && !cuisine.includes(q)) {
        return false
      }
    }
    if (priceCap != null) {
      const items = getRestaurantMenu(String(r.id)).categories.flatMap(
        (c) => c.items,
      )
      const hasAffordable = items.some(
        (item) =>
          item.price <= priceCap && (!vegOnly || item.veg),
      )
      if (!hasAffordable) return false
    }
    return true
  })
}
