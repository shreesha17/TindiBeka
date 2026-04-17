import { memo } from 'react'
import {
  CARD_STRETCH_CLASS,
  GRID_ITEM_CLASS,
  SKELETON_PLACEHOLDER_COUNT,
} from './constants'
import RestaurantCardSkeleton from './RestaurantCardSkeleton'
import RestaurantGrid from './RestaurantGrid'

function RestaurantListSkeleton() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading restaurants</span>
      <RestaurantGrid>
        {Array.from({ length: SKELETON_PLACEHOLDER_COUNT }, (_, i) => (
          <li key={`skeleton-${i}`} className={GRID_ITEM_CLASS}>
            <RestaurantCardSkeleton className={CARD_STRETCH_CLASS} />
          </li>
        ))}
      </RestaurantGrid>
    </div>
  )
}

export default memo(RestaurantListSkeleton)
