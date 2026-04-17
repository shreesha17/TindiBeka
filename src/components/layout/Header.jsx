import { memo, useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { APP_NAME } from '../../data/constants'
import { useCartItemCount } from '../../hooks/useCart.js'

const HEADER_LOGO_SRC = encodeURI('/TindiBeka food delivery logo design.png')

const SEARCH_PLACEHOLDERS = [
  'Try: spicy food under 200',
  'Try: pure veg below ₹150',
  'Try: biryani max ₹250',
  'Try: south indian vegetarian',
  'Try: what should I eat?',
  'Try: suggest spicy chicken',
]

const PLACEHOLDER_ROTATE_MS = 3800

/**
 * @param {{
 *   searchQuery: string,
 *   onSearchChange: (value: string) => void,
 *   onSmartSubmit: () => void | Promise<void>,
 *   onSearchClear: () => void,
 *   smartLoading: boolean,
 *   showClear: boolean,
 *   onCartOpen: () => void,
 * }} props
 */
function Header({
  searchQuery,
  onSearchChange,
  onSmartSubmit,
  onSearchClear,
  smartLoading,
  showClear,
  onCartOpen,
}) {
  const itemCount = useCartItemCount()
  const [placeholderIndex, setPlaceholderIndex] = useState(0)

  useEffect(() => {
    if (searchQuery.length > 0) return undefined
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }
    const id = window.setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % SEARCH_PLACEHOLDERS.length)
    }, PLACEHOLDER_ROTATE_MS)
    return () => window.clearInterval(id)
  }, [searchQuery.length])

  const handleSearchChange = useCallback(
    (e) => {
      onSearchChange(e.target.value)
    },
    [onSearchChange],
  )

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault()
      void onSmartSubmit()
    },
    [onSmartSubmit],
  )

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/90 shadow-lg shadow-black/30 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-row flex-wrap items-center gap-3 px-4 py-4 sm:gap-6 sm:px-6 sm:py-3">
        <Link
          to="/"
          className="inline-flex w-fit shrink-0 rounded-lg px-1 py-0.5 ring-1 ring-zinc-700/40 transition-all duration-200 hover:opacity-95 hover:ring-zinc-600/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40 motion-reduce:transition-none"
        >
          <img
            src={HEADER_LOGO_SRC}
            alt={APP_NAME}
            className="h-9 w-auto max-h-10 object-contain object-left sm:h-10 sm:max-h-11"
            width={220}
            height={56}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            sizes="(max-width: 640px) 200px, 240px"
          />
        </Link>

        <form
          className="flex min-w-0 flex-1 basis-[min(100%,20rem)] items-center gap-2 px-1 sm:px-4"
          onSubmit={handleSubmit}
          role="search"
        >
          <label htmlFor="header-search" className="sr-only">
            Search restaurants, filters, or ask for dish ideas. Press Go or Enter
            to run smart search.
          </label>
          <input
            id="header-search"
            type="search"
            name="q"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder={SEARCH_PLACEHOLDERS[placeholderIndex]}
            autoComplete="off"
            className="min-w-0 flex-1 rounded-lg border border-zinc-700/90 bg-zinc-900/90 px-3.5 py-2.5 text-sm text-zinc-100 shadow-inner shadow-black/20 placeholder:text-zinc-500 outline-none transition-[border-color,box-shadow,background-color] duration-200 hover:border-zinc-600 hover:bg-zinc-900 focus:border-zinc-500 focus:bg-zinc-900 focus:shadow-md focus:shadow-black/30 focus:ring-2 focus:ring-zinc-500/25"
          />
          <button
            type="submit"
            disabled={smartLoading}
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-amber-500 px-3 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
          >
            {smartLoading ? '…' : 'Go'}
          </button>
          {showClear ? (
            <button
              type="button"
              onClick={onSearchClear}
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-zinc-600/90 bg-zinc-800/70 px-3 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500/40"
            >
              Clear
            </button>
          ) : null}
        </form>

        <button
          type="button"
          onClick={onCartOpen}
          className="relative inline-flex shrink-0 items-center gap-2 rounded-lg border border-zinc-700/90 bg-zinc-900/90 px-3 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-800 hover:text-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500/40"
          aria-label={
            itemCount > 0
              ? `Open cart, ${itemCount} items`
              : 'Open cart'
          }
        >
          <span aria-hidden>Cart</span>
          {itemCount > 0 ? (
            <span className="flex min-w-[1.25rem] justify-center rounded-full bg-amber-500/20 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-amber-400/95 ring-1 ring-amber-500/35">
              {itemCount > 99 ? '99+' : itemCount}
            </span>
          ) : null}
        </button>
      </div>
    </header>
  )
}

export default memo(Header)
