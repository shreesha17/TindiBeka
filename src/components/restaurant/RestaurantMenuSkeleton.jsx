import { memo } from 'react'
import { cn } from '../../utils/cn'

const PULSE =
  'animate-pulse motion-reduce:animate-none rounded-lg bg-zinc-800/90'

function DishRowSkeleton() {
  return (
    <div
      className="flex gap-4 rounded-xl border border-zinc-800/50 bg-zinc-900/30 p-3 sm:p-4"
      aria-hidden
    >
      <div className={cn(PULSE, 'size-20 shrink-0 sm:size-24')} />
      <div className="min-w-0 flex-1 space-y-2 py-0.5">
        <div className={cn(PULSE, 'h-4 w-[min(100%,14rem)]')} />
        <div className={cn(PULSE, 'h-3 w-full')} />
        <div className={cn(PULSE, 'h-3 w-4/5')} />
      </div>
      <div className={cn(PULSE, 'hidden h-5 w-14 shrink-0 self-start sm:block')} />
    </div>
  )
}

/**
 * @param {{ hideTitleRow?: boolean }} props
 */
function RestaurantMenuSkeleton({ hideTitleRow = false }) {
  return (
    <section
      className="space-y-10"
      aria-busy="true"
      aria-label="Loading menu"
    >
      {!hideTitleRow && <div className={cn(PULSE, 'h-7 w-24')} />}
      {[0, 1, 2].map((section) => (
        <div key={section} className="space-y-4">
          <div className={cn(PULSE, 'h-4 w-40')} />
          <ul className="space-y-3">
            {Array.from({ length: 5 }, (_, i) => (
              <li key={i}>
                <DishRowSkeleton />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export default memo(RestaurantMenuSkeleton)
