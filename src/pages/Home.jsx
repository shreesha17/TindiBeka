import { useCallback, useEffect, useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import CuisineFilter from '../components/restaurant/CuisineFilter'
import VegOnlyFilter from '../components/restaurant/VegOnlyFilter'
import RestaurantFilterEmptyState from '../components/restaurant/RestaurantFilterEmptyState'
import RestaurantFetchError from '../components/restaurant/RestaurantFetchError'
import RestaurantList from '../components/restaurant/RestaurantList'
import RestaurantListNextPageSkeleton from '../components/restaurant/RestaurantListNextPageSkeleton'
import RestaurantListSkeleton from '../components/restaurant/RestaurantListSkeleton'
import SmartSearchPanel from '../components/SmartSearchPanel'
import { useRestaurantInfiniteScroll } from '../hooks/useRestaurantInfiniteScroll'
import { useRestaurants } from '../hooks/useRestaurants'
import { CUISINE_FILTER_OPTIONS } from '../data/cuisineFilters'
import { filterRestaurants } from '../utils/filterRestaurants'
import { relaxFiltersUntilMatches } from '../utils/relaxFiltersUntilMatches'

export default function Home() {
  const ctx = useOutletContext() ?? {}
  const {
    searchQuery = '',
    selectedCuisineId = 'all',
    setSelectedCuisineId,
    vegOnlyFilter = false,
    setVegOnlyFilter,
    maxMenuPrice = null,
    smartSearch,
  } = ctx

  const {
    data,
    isLoading,
    error,
    refetch,
    isFetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useRestaurants({ limit: 20 })

  const loadMoreRef = useRestaurantInfiniteScroll({
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  })

  const trimmedSearch = searchQuery.trim()
  const hasPriceCap =
    typeof maxMenuPrice === 'number' &&
    Number.isFinite(maxMenuPrice) &&
    maxMenuPrice > 0
  const hasClientFilter =
    selectedCuisineId !== 'all' ||
    trimmedSearch.length > 0 ||
    vegOnlyFilter ||
    hasPriceCap

  useEffect(() => {
    if (!hasClientFilter) return
    if (!hasNextPage) return
    if (isFetchingNextPage) return
    void fetchNextPage()
  }, [
    hasClientFilter,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  ])

  const restaurants = useMemo(
    () => data?.pages.flatMap((p) => p.restaurants) ?? [],
    [data],
  )

  const {
    filteredRestaurants,
    displayRestaurants,
    filterFallbackBanner,
    showNoMatchesMessage,
    emptyStateDescription,
  } = useMemo(() => {
    const trimmed = searchQuery.trim()
    const hasActiveFilters =
      trimmed.length > 0 ||
      selectedCuisineId !== 'all' ||
      vegOnlyFilter ||
      hasPriceCap

    if (restaurants.length === 0) {
      return {
        filteredRestaurants: [],
        displayRestaurants: [],
        filterFallbackBanner: null,
        showNoMatchesMessage: false,
        emptyStateDescription: '',
      }
    }

    const filteredRestaurants = filterRestaurants(restaurants, {
      cuisineCategoryId: selectedCuisineId,
      searchQuery,
      vegOnly: vegOnlyFilter,
      maxMenuPrice: hasPriceCap ? maxMenuPrice : null,
    })

    const catalogExhausted = hasNextPage === false
    const strictEmpty = filteredRestaurants.length === 0

    let displayRestaurants = filteredRestaurants
    let filterFallbackBanner = null

    if (strictEmpty && hasActiveFilters && catalogExhausted) {
      const relaxed = relaxFiltersUntilMatches(restaurants, {
        cuisineCategoryId: selectedCuisineId,
        searchQuery,
        vegOnly: vegOnlyFilter,
        maxMenuPrice: hasPriceCap ? maxMenuPrice : null,
      })
      displayRestaurants = relaxed.list
      filterFallbackBanner =
        typeof relaxed.banner === 'string' && relaxed.banner.trim() !== ''
          ? relaxed.banner
          : null
    }

    const showNoMatchesMessage =
      strictEmpty &&
      hasActiveFilters &&
      catalogExhausted &&
      displayRestaurants.length === 0

    const cuisineLabel =
      selectedCuisineId === 'all'
        ? null
        : CUISINE_FILTER_OPTIONS.find((o) => o.id === selectedCuisineId)
            ?.label ?? null

    let emptyStateDescription = ''
    if (showNoMatchesMessage) {
      if (vegOnlyFilter && cuisineLabel) {
        emptyStateDescription = `No pure vegetarian restaurants in ${cuisineLabel} in the loaded list. Try another cuisine or turn off “Pure veg only”.`
      } else if (vegOnlyFilter && trimmed) {
        emptyStateDescription = `Nothing matched “${trimmed}” among pure vegetarian restaurants. Try different keywords or clear filters.`
      } else if (vegOnlyFilter) {
        emptyStateDescription =
          'No pure vegetarian restaurants in the loaded list yet. Try loading more or clear filters.'
      } else if (trimmed && cuisineLabel) {
        emptyStateDescription = `Nothing matched “${trimmed}” in ${cuisineLabel}. Try broader keywords or another cuisine.`
      } else if (trimmed) {
        emptyStateDescription = `Nothing matched “${trimmed}”. Try a shorter search or clear filters to see every restaurant.`
      } else if (cuisineLabel) {
        emptyStateDescription = `No restaurants listed under ${cuisineLabel} right now. Pick another cuisine or clear filters.`
      } else if (hasPriceCap) {
        emptyStateDescription = `Nothing in the loaded list matches a dish around ₹${maxMenuPrice} or less with your filters. Try a higher amount or clear filters.`
      }
    }

    return {
      filteredRestaurants,
      displayRestaurants,
      filterFallbackBanner,
      showNoMatchesMessage,
      emptyStateDescription,
    }
  }, [
    restaurants,
    selectedCuisineId,
    searchQuery,
    hasNextPage,
    vegOnlyFilter,
    maxMenuPrice,
    hasPriceCap,
  ])

  const handleClearFilters = useCallback(() => {
    smartSearch?.clear?.()
  }, [smartSearch])

  const handleRetryRestaurants = useCallback(() => {
    void refetch()
  }, [refetch])

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
        Restaurants
      </h1>

      <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-8">
        <div className="min-w-0 flex-1 space-y-3">
          <CuisineFilter
            value={selectedCuisineId}
            onChange={setSelectedCuisineId}
          />
        </div>
        <VegOnlyFilter
          active={vegOnlyFilter}
          onChange={setVegOnlyFilter}
        />
      </div>

      {smartSearch?.mode === 'filter' && smartSearch.filterSummary ? (
        <p
          className="rounded-lg border border-zinc-800/90 bg-zinc-900/40 px-3 py-2 text-sm text-zinc-300"
          role="status"
        >
          <span className="font-medium text-zinc-100">From your search: </span>
          {smartSearch.filterSummary}
        </p>
      ) : null}

      {smartSearch ? <SmartSearchPanel smartSearch={smartSearch} /> : null}

      {isLoading && <RestaurantListSkeleton />}

      {error && (
        <RestaurantFetchError
          error={error}
          isRetrying={isFetching}
          onRetry={handleRetryRestaurants}
        />
      )}

      {restaurants.length > 0 && displayRestaurants.length > 0 && (
        <>
          {filterFallbackBanner ? (
            <p
              className="rounded-xl border border-amber-500/30 bg-amber-950/35 px-4 py-3 text-sm leading-relaxed text-amber-100/95"
              role="status"
            >
              {filterFallbackBanner}
            </p>
          ) : null}
          <RestaurantList restaurants={displayRestaurants} />
          {isFetchingNextPage && <RestaurantListNextPageSkeleton />}
          {hasNextPage && (
            <div
              ref={loadMoreRef}
              aria-hidden
              className="h-1 w-full shrink-0"
            />
          )}
          {hasNextPage === false && !isFetchingNextPage && (
            <p
              className="pt-8 text-center text-sm text-zinc-500"
              role="status"
            >
              You&apos;ve reached the end — no more restaurants to load.
            </p>
          )}
        </>
      )}

      {restaurants.length > 0 &&
        hasClientFilter &&
        filteredRestaurants.length === 0 &&
        hasNextPage && (
          <div className="space-y-3">
            <p className="text-center text-sm text-zinc-400" role="status">
              Loading the full list to apply your filters…
            </p>
            <RestaurantListNextPageSkeleton />
          </div>
        )}

      {restaurants.length > 0 && showNoMatchesMessage && (
        <RestaurantFilterEmptyState
          description={emptyStateDescription}
          onClearFilters={handleClearFilters}
        />
      )}
    </div>
  )
}
