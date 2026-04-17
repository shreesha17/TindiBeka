import { useInfiniteQuery } from '@tanstack/react-query'
import { restaurantsInfiniteQueryOptions } from './restaurantsQuery'

export { restaurantsInfiniteQueryKey } from './restaurantsQuery'

export function useRestaurants({ limit = 20 } = {}) {
  const {
    data,
    isLoading,
    error,
    refetch,
    isFetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery(restaurantsInfiniteQueryOptions({ limit }))

  return {
    data,
    isLoading,
    error,
    refetch,
    isFetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  }
}
