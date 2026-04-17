import { fetchRestaurantById } from '../services/restaurantApi'

export function restaurantByIdQueryKey(id) {
  return ['restaurant', id]
}

const STALE_MS = 5 * 60 * 1000
const GC_MS = 30 * 60 * 1000

export function restaurantByIdQueryOptions(id) {
  const safeId = id == null ? '' : String(id).trim()

  return {
    queryKey: restaurantByIdQueryKey(safeId),
    queryFn: () => fetchRestaurantById(safeId),
    enabled: safeId.length > 0,
    staleTime: STALE_MS,
    gcTime: GC_MS,
  }
}
