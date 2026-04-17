import SafeImage from './ui/SafeImage'
import { Link } from 'react-router-dom'

function formatPrice(n) {
  if (typeof n !== 'number' || Number.isNaN(n)) return '—'
  return `₹${n}`
}

/**
 * Only renders when there is something to show (AI loading, error, or dish results).
 * Filter summaries from search are shown on Home instead.
 *
 * @param {{
 *   smartSearch: {
 *     mode: string,
 *     filterSummary: string,
 *     error: string,
 *     explanation: string,
 *     results: { restaurant: object, item: object }[],
 *     loading: boolean,
 *   },
 * }} props
 */
export default function SmartSearchPanel({ smartSearch }) {
  const { error, explanation, results, loading } = smartSearch

  const hasDishResults = results.length > 0
  const showPanel = loading || Boolean(error) || hasDishResults

  if (!showPanel) {
    return null
  }

  const showDevGeminiHint =
    import.meta.env.DEV &&
    (Boolean(error) || loading || hasDishResults)

  return (
    <section
      className="space-y-4"
      aria-busy={loading || undefined}
      aria-label="Dish suggestions"
    >
      {loading ? (
        <div
          className="flex items-center gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/30 px-4 py-3"
          role="status"
        >
          <span
            className="size-4 shrink-0 animate-spin rounded-full border-2 border-zinc-600 border-t-amber-400 motion-reduce:animate-none"
            aria-hidden
          />
          <p className="text-sm text-zinc-300">Finding dishes that match…</p>
        </div>
      ) : null}

      {error ? (
        <div
          className="rounded-xl border border-red-900/40 bg-red-950/25 px-4 py-3 text-sm text-red-200/95"
          role="alert"
        >
          {error}
        </div>
      ) : null}

      {hasDishResults ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-zinc-800/80 pb-3">
            <h2 className="text-lg font-semibold tracking-tight text-zinc-50 sm:text-xl">
              Suggested dishes
            </h2>
            <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              From our menus
            </span>
          </div>
          {explanation ? (
            <p className="text-sm leading-relaxed text-zinc-400">{explanation}</p>
          ) : null}
          <ul className="grid gap-4 sm:grid-cols-2">
            {results.map(({ restaurant, item }) => (
              <li key={`${restaurant.id}-${item.id}`}>
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-950/50 shadow-md shadow-black/20 transition hover:border-zinc-600/70">
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-zinc-800">
                    <SafeImage
                      src={item.image}
                      alt=""
                      width={640}
                      height={480}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    {item.veg ? (
                      <span className="absolute left-2 top-2 rounded-md border border-emerald-500/50 bg-emerald-950/90 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-200">
                        Veg
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <div className="space-y-1">
                      <p className="text-xs font-medium uppercase tracking-wide text-amber-500/90">
                        {restaurant.name}
                      </p>
                      <h3 className="text-base font-semibold leading-snug text-zinc-50">
                        {item.name}
                      </h3>
                      <p className="line-clamp-2 text-sm text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-zinc-800/80 pt-3">
                      <span className="text-lg font-semibold tabular-nums text-zinc-100">
                        {formatPrice(item.price)}
                      </span>
                      <Link
                        to={`/restaurant/${restaurant.id}`}
                        className="text-sm font-medium text-amber-400 underline-offset-2 hover:text-amber-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                      >
                        View restaurant
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {showDevGeminiHint ? (
        <p className="text-xs text-zinc-600">
          Dev: set <code className="text-zinc-500">GEMINI_API_KEY</code> in{' '}
          <code className="text-zinc-500">.env</code> for live AI.
        </p>
      ) : null}
    </section>
  )
}
