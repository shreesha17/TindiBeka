import { fetchRestaurantMenu } from '../services/restaurantApi'

export function restaurantMenuQueryKey(restaurantId) {
  return ['restaurant', restaurantId, 'menu']
}

const STALE_MS = 5 * 60 * 1000
const GC_MS = 30 * 60 * 1000

export function restaurantMenuQueryOptions(restaurantId) {
  const safeId =
    restaurantId == null ? '' : String(restaurantId).trim()

  return {
    queryKey: restaurantMenuQueryKey(safeId),
    queryFn: () => fetchRestaurantMenu(safeId),
    enabled: safeId.length > 0,
    staleTime: STALE_MS,
    gcTime: GC_MS,
  }
}
