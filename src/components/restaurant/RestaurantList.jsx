import { memo } from 'react'
import RestaurantCard from './RestaurantCard'
import { CARD_STRETCH_CLASS, GRID_ITEM_CLASS } from './constants'
import RestaurantGrid from './RestaurantGrid'

function RestaurantList({ restaurants }) {
  return (
    <RestaurantGrid>
      {restaurants.map((r) => (
        <li key={r.id} className={GRID_ITEM_CLASS}>
          <RestaurantCard
            id={r.id}
            className={CARD_STRETCH_CLASS}
            image={r.image}
            name={r.name}
            cuisine={r.cuisine}
            rating={r.rating}
            deliveryTime={r.deliveryTime}
            vegOnly={Boolean(r.vegOnly)}
          />
        </li>
      ))}
    </RestaurantGrid>
  )
}

export default memo(RestaurantList)
