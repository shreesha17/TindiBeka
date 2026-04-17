import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import RestaurantFetchError from '../components/restaurant/RestaurantFetchError'
import RestaurantMenuPanel from '../components/restaurant/RestaurantMenuPanel'
import RestaurantMenuSkeleton from '../components/restaurant/RestaurantMenuSkeleton'
import { useRestaurant } from '../hooks/useRestaurant'
import { useRestaurantMenu } from '../hooks/useRestaurantMenu'
import SafeImage from '../components/ui/SafeImage'
import { cn } from '../utils/cn'

function formatRating(rating) {
  return typeof rating === 'number' && !Number.isNaN(rating)
    ? rating.toFixed(1)
    : '—'
}

function DetailsSkeleton() {
  const pulse =
    'animate-pulse motion-reduce:animate-none rounded-lg bg-zinc-800/90'

  return (
    <div className="space-y-8" aria-busy="true" aria-label="Loading restaurant">
      <div className={cn(pulse, 'h-5 w-32')} />
      <div className={cn(pulse, 'aspect-[16/9] w-full max-w-2xl rounded-xl')} />
      <div className="space-y-3">
        <div className={cn(pulse, 'h-9 w-[min(100%,20rem)]')} />
        <div className={cn(pulse, 'h-5 w-[min(100%,14rem)]')} />
        <div className={cn(pulse, 'h-4 w-24')} />
      </div>
      <div className="border-t border-zinc-800/80 pt-10">
        <RestaurantMenuSkeleton />
      </div>
    </div>
  )
}

export default function RestaurantDetails() {
  const { id } = useParams()
  const {
    data: restaurant,
    isLoading: isRestaurantLoading,
    error: restaurantError,
    refetch: refetchRestaurant,
    isFetching: isRestaurantFetching,
  } = useRestaurant(id)

  const {
    data: menu,
    isLoading: isMenuLoading,
    error: menuError,
    refetch: refetchMenu,
    isFetching: isMenuFetching,
  } = useRestaurantMenu(id)

  const handleRetryRestaurant = useCallback(() => {
    void refetchRestaurant()
  }, [refetchRestaurant])

  const handleRetryMenu = useCallback(() => {
    void refetchMenu()
  }, [refetchMenu])

  return (
    <div className="space-y-8">
      <Link
        to="/"
        className="inline-flex text-sm font-medium text-zinc-400 underline-offset-4 transition-colors hover:text-zinc-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
      >
        ← Back to restaurants
      </Link>

      {isRestaurantLoading && <DetailsSkeleton />}

      {!isRestaurantLoading && restaurantError && (
        <RestaurantFetchError
          error={restaurantError}
          isRetrying={isRestaurantFetching}
          onRetry={handleRetryRestaurant}
        />
      )}

      {!isRestaurantLoading && !restaurantError && restaurant && (
        <div className="space-y-12">
          <article className="space-y-8">
            <header className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
                  {restaurant.name}
                </h1>
                {restaurant.vegOnly ? (
                  <span className="rounded-md border border-emerald-500/55 bg-emerald-950/60 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-200 ring-1 ring-emerald-500/25">
                    Pure veg
                  </span>
                ) : null}
              </div>
              <p className="text-lg text-zinc-400">{restaurant.cuisine}</p>
            </header>

            <div className="overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-900/50 ring-1 ring-zinc-800/50">
              <div className="relative aspect-[16/9] w-full bg-zinc-800 sm:aspect-[2/1]">
                <SafeImage
                  src={restaurant.image}
                  alt={`${restaurant.name} — cover`}
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, min(896px, 100vw)"
                />
              </div>
            </div>

            <dl className="grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  Rating
                </dt>
                <dd className="mt-1 flex items-center gap-1 text-zinc-200">
                  <span className="text-amber-400" aria-hidden>
                    ★
                  </span>
                  <span className="text-lg font-medium tabular-nums">
                    {formatRating(restaurant.rating)}
                  </span>
                  <span className="sr-only">out of 5</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  Delivery
                </dt>
                <dd className="mt-1 text-lg font-medium text-zinc-200">
                  {restaurant.deliveryTime}
                </dd>
              </div>
            </dl>
          </article>

          <div className="border-t border-zinc-800/80 pt-8">
            <RestaurantMenuPanel
              isLoading={isMenuLoading}
              error={menuError}
              menu={menu}
              onRetry={handleRetryMenu}
              isRetrying={isMenuFetching}
            />
          </div>
        </div>
      )}
    </div>
  )
}
