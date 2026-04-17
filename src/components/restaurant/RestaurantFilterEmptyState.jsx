import { memo } from 'react'

function SearchEmptyIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.25}
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 4.5l15 15"
      />
    </svg>
  )
}

function RestaurantFilterEmptyState({ description, onClearFilters }) {
  return (
    <div
      role="status"
      className="mx-auto flex w-full max-w-lg flex-col items-center rounded-2xl border border-zinc-800/90 bg-zinc-900/35 px-6 py-14 text-center shadow-inner shadow-black/20 sm:px-10"
    >
      <div
        className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-800/70 text-zinc-500 ring-1 ring-zinc-700/80"
        aria-hidden
      >
        <SearchEmptyIcon className="h-8 w-8" />
      </div>
      <h2 className="text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">
        No restaurants found
      </h2>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
        {description}
      </p>
      <button
        type="button"
        onClick={onClearFilters}
        className="mt-8 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm shadow-black/20 transition-[background-color,transform] duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
      >
        Clear all filters
      </button>
    </div>
  )
}

export default memo(RestaurantFilterEmptyState)
