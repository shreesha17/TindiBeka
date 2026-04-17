import { fetchRestaurants } from '../services/restaurantApi'

export function restaurantsInfiniteQueryKey(limit) {
  return ['restaurants', 'infinite', limit]
}

const STALE_MS = 5 * 60 * 1000
const GC_MS = 30 * 60 * 1000

export function restaurantsInfiniteQueryOptions({ limit = 20 } = {}) {
  return {
    queryKey: restaurantsInfiniteQueryKey(limit),
    queryFn: ({ pageParam }) =>
      fetchRestaurants({ page: pageParam, limit }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.page + 1 : undefined,
    staleTime: STALE_MS,
    gcTime: GC_MS,
  }
}
