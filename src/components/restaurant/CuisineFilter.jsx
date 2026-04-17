import { memo, useCallback } from 'react'
import { CUISINE_FILTER_OPTIONS } from '../../data/cuisineFilters'
import { cn } from '../../utils/cn'

const pillBase =
  'shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-[background-color,border-color,color,box-shadow] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-zinc-500/40'

const pillInactive =
  'border-zinc-700/90 bg-zinc-900/80 text-zinc-300 hover:border-zinc-600 hover:bg-zinc-800/80'

const pillActive =
  'border-zinc-500/90 bg-zinc-100 text-zinc-900 shadow-sm shadow-black/20'

function CuisineFilter({ value, onChange }) {
  const handlePillClick = useCallback(
    (e) => {
      const id = e.currentTarget.dataset.cuisineId
      if (id != null) onChange(id)
    },
    [onChange],
  )

  return (
    <fieldset className="min-w-0 space-y-3">
      <div
        role="radiogroup"
        aria-label="Filter by cuisine"
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]"
      >
        <button
          type="button"
          role="radio"
          aria-checked={value === 'all'}
          data-cuisine-id="all"
          onClick={handlePillClick}
          className={cn(pillBase, value === 'all' ? pillActive : pillInactive)}
        >
          All
        </button>
        {CUISINE_FILTER_OPTIONS.map((opt) => {
          const selected = value === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={selected}
              data-cuisine-id={opt.id}
              onClick={handlePillClick}
              className={cn(pillBase, selected ? pillActive : pillInactive)}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export default memo(CuisineFilter)
