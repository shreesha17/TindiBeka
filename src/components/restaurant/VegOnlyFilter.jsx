import { memo, useCallback } from 'react'
import { cn } from '../../utils/cn'

const chipBase =
  'shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-[background-color,border-color,color,box-shadow] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40'

const chipOff =
  'border-zinc-700/90 bg-zinc-900/80 text-zinc-300 hover:border-zinc-600 hover:bg-zinc-800/80'

const chipOn =
  'border-emerald-500/70 bg-emerald-950/50 text-emerald-200 shadow-sm shadow-black/20 ring-1 ring-emerald-500/25'

/**
 * @param {{ active: boolean, onChange: (active: boolean) => void }} props
 */
function VegOnlyFilter({ active, onChange }) {
  const toggle = useCallback(() => {
    onChange(!active)
  }, [active, onChange])

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
        Diet
      </span>
      <button
        type="button"
        aria-pressed={active}
        aria-label={
          active
            ? 'Veg only filter on — click to show all restaurants'
            : 'Veg only filter off — click to show only pure vegetarian restaurants'
        }
        onClick={toggle}
        className={cn(chipBase, active ? chipOn : chipOff)}
      >
        Pure veg
      </button>
    </div>
  )
}

export default memo(VegOnlyFilter)
