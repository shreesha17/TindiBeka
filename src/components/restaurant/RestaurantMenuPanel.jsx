import { memo } from 'react'
import RestaurantMenu from './RestaurantMenu'
import RestaurantMenuError from './RestaurantMenuError'
import RestaurantMenuSkeleton from './RestaurantMenuSkeleton'

function menuItemCount(menu) {
  if (!menu?.categories) return null
  return menu.categories.reduce((n, c) => n + c.items.length, 0)
}

const MenuSectionHeading = memo(function MenuSectionHeading({ mode, itemCount }) {
  return (
    <div className="flex flex-col gap-1 border-b border-zinc-800/80 pb-4 sm:flex-row sm:items-end sm:justify-between">
      <h2
        id="restaurant-menu-title"
        className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl"
      >
        Menu
      </h2>
      {mode === 'loading' && (
        <p
          className="flex items-center gap-2 text-sm text-zinc-500"
          role="status"
          aria-live="polite"
        >
          <span
            className="inline-block size-3.5 shrink-0 animate-spin rounded-full border-2 border-zinc-600 border-t-zinc-300 motion-reduce:animate-none motion-reduce:border-t-transparent"
            aria-hidden
          />
          Loading dishes…
        </p>
      )}
      {mode === 'error' && (
        <p className="text-sm text-zinc-600">Couldn&apos;t load</p>
      )}
      {mode === 'ready' && itemCount != null && (
        <p className="text-sm text-zinc-500">{itemCount} items</p>
      )}
    </div>
  )
})

/**
 * @param {{
 *   isLoading: boolean,
 *   error: Error | null,
 *   menu: import('../../data/restaurantMenus.js').RestaurantMenu | null | undefined,
 *   onRetry: () => void,
 *   isRetrying: boolean,
 * }} props
 */
function RestaurantMenuPanel({
  isLoading,
  error,
  menu,
  onRetry,
  isRetrying,
}) {
  const mode = error && !isLoading ? 'error' : isLoading ? 'loading' : 'ready'
  const count = menuItemCount(menu)

  return (
    <section
      className="space-y-6"
      aria-labelledby="restaurant-menu-title"
    >
      <MenuSectionHeading mode={mode} itemCount={count} />

      {isLoading && <RestaurantMenuSkeleton hideTitleRow />}

      {!isLoading && error && (
        <RestaurantMenuError
          error={error}
          onRetry={onRetry}
          isRetrying={isRetrying}
        />
      )}

      {!isLoading && !error && menu && (
        <RestaurantMenu categories={menu.categories} showHeader={false} />
      )}
    </section>
  )
}

export default memo(RestaurantMenuPanel)
