import { restaurants } from '../data/restaurants'
import { getRestaurantMenu } from '../data/restaurantMenus'

const MOCK_DELAY_MS = 1000

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * @param {{ page?: number, limit?: number }} params
 * @returns {Promise<{ restaurants: typeof restaurants, page: number, limit: number, hasMore: boolean }>}
 */
export async function fetchRestaurants({ page = 1, limit = 20 } = {}) {
  await delay(MOCK_DELAY_MS)

  const safePage = Number.isFinite(page) && page >= 1 ? Math.floor(page) : 1
  const safeLimit =
    Number.isFinite(limit) && limit >= 1 ? Math.floor(limit) : 20

  const total = restaurants.length
  const offset = (safePage - 1) * safeLimit
  const paginated = restaurants.slice(offset, offset + safeLimit)
  const hasMore = offset + paginated.length < total

  return {
    restaurants: paginated,
    page: safePage,
    limit: safeLimit,
    hasMore,
  }
}

/**
 * @param {string} id
 * @returns {Promise<(typeof restaurants)[number]>}
 */
export async function fetchRestaurantById(id) {
  await delay(MOCK_DELAY_MS)

  const normalized = id == null ? '' : String(id).trim()
  if (!normalized) {
    const err = new Error('Restaurant not found')
    err.code = 'NOT_FOUND'
    throw err
  }

  const restaurant = restaurants.find((r) => String(r.id) === normalized)
  if (!restaurant) {
    const err = new Error('Restaurant not found')
    err.code = 'NOT_FOUND'
    throw err
  }

  return restaurant
}

/**
 * @param {string} restaurantId
 * @returns {Promise<import('../data/restaurantMenus.js').RestaurantMenu>}
 */
export async function fetchRestaurantMenu(restaurantId) {
  await delay(MOCK_DELAY_MS)

  const normalized =
    restaurantId == null ? '' : String(restaurantId).trim()
  if (!normalized) {
    const err = new Error('Restaurant not found')
    err.code = 'NOT_FOUND'
    throw err
  }

  const exists = restaurants.some((r) => String(r.id) === normalized)
  if (!exists) {
    const err = new Error('Restaurant not found')
    err.code = 'NOT_FOUND'
    throw err
  }

  return getRestaurantMenu(normalized)
}
