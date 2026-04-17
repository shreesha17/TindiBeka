import { memo } from 'react'

function RestaurantMenuError({
  error,
  onRetry,
  isRetrying,
}) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="rounded-xl border border-red-900/50 bg-red-950/40 px-4 py-4 ring-1 ring-red-900/30 sm:px-5 sm:py-5"
    >
      <h3 className="text-sm font-semibold text-red-100">
        Couldn&apos;t load menu
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-red-200/90">
        {error?.message ?? 'Something went wrong while loading dishes.'}
      </p>
      <button
        type="button"
        disabled={isRetrying}
        onClick={onRetry}
        className="mt-4 rounded-lg bg-red-900/60 px-3 py-2 text-sm font-medium text-red-50 transition-colors hover:bg-red-800/70 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isRetrying ? 'Retrying…' : 'Try again'}
      </button>
    </div>
  )
}

export default memo(RestaurantMenuError)
