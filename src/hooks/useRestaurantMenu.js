import { useQuery } from '@tanstack/react-query'
import { restaurantMenuQueryOptions } from './restaurantMenuQuery'

export { restaurantMenuQueryKey } from './restaurantMenuQuery'

export function useRestaurantMenu(restaurantId) {
  return useQuery(restaurantMenuQueryOptions(restaurantId))
}
