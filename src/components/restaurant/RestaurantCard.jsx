import { memo } from 'react'
import { Link } from 'react-router-dom'
import SafeImage from '../ui/SafeImage'
import { cn } from '../../utils/cn'
import { RESTAURANT_CARD_BASE_CLASS } from './constants'

const INTERACTIVE_CLASS =
  'group shadow-md shadow-black/30 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-zinc-600/90 hover:shadow-xl hover:shadow-black/40 hover:ring-zinc-600/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-md'

function formatRating(rating) {
  return typeof rating === 'number' && !Number.isNaN(rating)
    ? rating.toFixed(1)
    : '—'
}

function ratingAriaLabel(rating) {
  return typeof rating === 'number' && !Number.isNaN(rating)
    ? `${rating.toFixed(1)} out of 5`
    : 'Rating not available'
}

const LINK_FOCUS_CLASS =
  'text-inherit no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950'

function RestaurantCard({
  id,
  image,
  name,
  cuisine,
  rating,
  deliveryTime,
  vegOnly = false,
  className = '',
}) {
  const ratingLabel = ratingAriaLabel(rating)

  const shellClassName = cn(
    RESTAURANT_CARD_BASE_CLASS,
    INTERACTIVE_CLASS,
    className,
  )

  const inner = (
    <>
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-zinc-800">
        {vegOnly ? (
          <span
            className="absolute left-2 top-2 z-10 rounded-md border border-emerald-500/60 bg-emerald-950/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-200 shadow-sm shadow-black/40 ring-1 ring-emerald-500/30 sm:text-xs"
            aria-label="Pure vegetarian restaurant"
          >
            Pure veg
          </span>
        ) : null}
        <SafeImage
          src={image}
          alt={name}
          width={640}
          height={480}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          loading="lazy"
          decoding="async"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 p-5">
        <div className="min-h-0 flex-1 space-y-1.5">
          <h2 className="line-clamp-2 text-lg font-semibold leading-snug tracking-tight text-zinc-50">
            {name}
          </h2>
          <p className="line-clamp-2 text-sm leading-snug text-zinc-400">
            {cuisine}
          </p>
        </div>

        <div className="mt-auto flex shrink-0 items-center justify-between gap-4 border-t border-zinc-800/80 pt-3 text-sm">
          <span className="inline-flex items-center gap-1 text-zinc-300">
            <span className="text-amber-400" aria-hidden>
              ★
            </span>
            <span className="font-medium tabular-nums text-zinc-200">
              {formatRating(rating)}
            </span>
            <span className="sr-only">{ratingLabel}</span>
          </span>
          <span className="shrink-0 text-zinc-400">{deliveryTime}</span>
        </div>
      </div>
    </>
  )

  if (id != null && String(id).trim() !== '') {
    return (
      <Link
        to={`/restaurant/${id}`}
        aria-label={`${name}, view details`}
        className={cn(shellClassName, LINK_FOCUS_CLASS, 'group block')}
      >
        {inner}
      </Link>
    )
  }

  return (
    <article className={cn(shellClassName, 'group')}>
      {inner}
    </article>
  )
}

export default memo(RestaurantCard)
