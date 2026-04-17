import { memo } from 'react'
import { RESTAURANT_GRID_CLASS } from './constants'

function RestaurantGrid({ children }) {
  return <ul className={RESTAURANT_GRID_CLASS}>{children}</ul>
}

export default memo(RestaurantGrid)
