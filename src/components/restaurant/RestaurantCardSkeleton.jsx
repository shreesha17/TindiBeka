import { memo } from 'react'
import { cn } from '../../utils/cn'
import { RESTAURANT_CARD_BASE_CLASS } from './constants'

const PULSE =
  'animate-pulse motion-reduce:animate-none rounded-md bg-zinc-800/90'

function RestaurantCardSkeleton({ className = '' }) {
  return (
    <article
      aria-hidden
      className={cn(RESTAURANT_CARD_BASE_CLASS, className)}
    >
      <div className={cn('aspect-[4/3] w-full shrink-0', PULSE)} />

      <div className="flex min-h-0 flex-1 flex-col gap-3 p-5">
        <div className="min-h-0 flex-1 space-y-2">
          <div className={cn('h-[1.125rem] w-[88%]', PULSE)} />
          <div className={cn('h-[1.125rem] w-[62%]', PULSE)} />
          <div className={cn('mt-1 h-4 w-full', PULSE)} />
          <div className={cn('h-4 w-[78%]', PULSE)} />
        </div>

        <div className="mt-auto flex shrink-0 items-center justify-between gap-4 border-t border-zinc-800/80 pt-3">
          <div className={cn('h-4 w-12', PULSE)} />
          <div className={cn('h-4 w-[4.5rem]', PULSE)} />
        </div>
      </div>
    </article>
  )
}

export default memo(RestaurantCardSkeleton)
