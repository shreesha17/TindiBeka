import { useQuery } from '@tanstack/react-query'
import { restaurantByIdQueryOptions } from './restaurantQuery'

export function useRestaurant(id) {
  return useQuery(restaurantByIdQueryOptions(id))
}
