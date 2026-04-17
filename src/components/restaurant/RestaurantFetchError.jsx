import { memo } from 'react'

function RestaurantFetchError({
  error,
  onRetry,
  isRetrying,
}) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-900/50 bg-red-950/40 px-4 py-3 text-sm text-red-200"
    >
      <p>{error?.message ?? 'Something went wrong.'}</p>
      <button
        type="button"
        disabled={isRetrying}
        onClick={onRetry}
        className="mt-3 rounded-lg bg-red-900/60 px-3 py-2 text-sm font-medium text-red-50 transition-colors hover:bg-red-800/70 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isRetrying ? 'Retrying…' : 'Try again'}
      </button>
    </div>
  )
}

export default memo(RestaurantFetchError)
