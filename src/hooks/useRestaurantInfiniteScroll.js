import { useEffect, useRef } from 'react'

/**
 * Observes `sentinelRef` and calls `fetchNextPage` when it enters the viewport.
 */
export function useRestaurantInfiniteScroll({
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
}) {
  const sentinelRef = useRef(null)
  const stateRef = useRef({
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  })
  stateRef.current = { hasNextPage, isFetchingNextPage, fetchNextPage }

  useEffect(() => {
    if (!hasNextPage) return
    const el = sentinelRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (!entry?.isIntersecting) return
        const s = stateRef.current
        if (!s.hasNextPage || s.isFetchingNextPage) return
        void s.fetchNextPage()
      },
      { root: null, rootMargin: '280px 0px 0px 0px', threshold: 0 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [hasNextPage])

  return sentinelRef
}
