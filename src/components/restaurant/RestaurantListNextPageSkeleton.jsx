import { memo } from 'react'
import {
  CARD_STRETCH_CLASS,
  GRID_ITEM_CLASS,
  NEXT_PAGE_SKELETON_COUNT,
} from './constants'
import RestaurantCardSkeleton from './RestaurantCardSkeleton'
import RestaurantGrid from './RestaurantGrid'

function RestaurantListNextPageSkeleton() {
  return (
    <div role="status" aria-live="polite" className="pt-6">
      <span className="sr-only">Loading more restaurants</span>
      <RestaurantGrid>
        {Array.from({ length: NEXT_PAGE_SKELETON_COUNT }, (_, i) => (
          <li key={`next-page-skeleton-${i}`} className={GRID_ITEM_CLASS}>
            <RestaurantCardSkeleton className={CARD_STRETCH_CLASS} />
          </li>
        ))}
      </RestaurantGrid>
    </div>
  )
}

export default memo(RestaurantListNextPageSkeleton)
