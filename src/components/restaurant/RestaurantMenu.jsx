import { memo, useCallback, useMemo } from 'react'
import SafeImage from '../ui/SafeImage'
import { useCartActions, useCartItems } from '../../hooks/useCart.js'

function formatPrice(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '—'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

const MENU_DISH_COUNTER_CLASS =
  'inline-flex h-9 min-w-[2.25rem] shrink-0 items-center justify-center rounded-md border border-amber-500/40 bg-amber-500/15 text-sm font-semibold text-amber-400/95 transition-colors hover:border-amber-400/55 hover:bg-amber-500/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400/70 disabled:pointer-events-none disabled:opacity-40 active:bg-amber-500/30'

/**
 * @param {{
 *   item: import('../../data/restaurantMenus.js').MenuItem,
 *   qty: number,
 *   addItem: import('../../context/cart-context.js').CartActionsValue['addItem'],
 *   decrementItem: import('../../context/cart-context.js').CartActionsValue['decrementItem'],
 * }} props
 */
const MenuDishRow = memo(function MenuDishRow({ item, qty, addItem, decrementItem }) {
  const handleDecrement = useCallback(() => {
    decrementItem(item.id)
  }, [decrementItem, item.id])

  const handleAdd = useCallback(() => {
    addItem(item)
  }, [addItem, item])

  return (
    <article className="flex gap-3 rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-3 ring-1 ring-zinc-800/40 transition-colors hover:border-zinc-700/90 hover:bg-zinc-900/60 sm:gap-4 sm:p-4">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-zinc-800 sm:size-24">
        <SafeImage
          src={item.image}
          alt=""
          width={96}
          height={96}
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
          sizes="(max-width: 640px) 80px, 96px"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0 flex-1 space-y-1">
          <h4 className="font-medium leading-snug text-zinc-100">{item.name}</h4>
          <p className="text-sm leading-relaxed text-zinc-400 line-clamp-2 sm:line-clamp-3">
            {item.description}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-2 sm:pt-0.5">
          <p className="text-center tabular-nums text-base font-semibold text-amber-400/95">
            {formatPrice(item.price)}
          </p>
          {qty > 0 ? (
            <div
              className="inline-flex items-center gap-1 rounded-lg border border-amber-500/35 bg-amber-500/10 p-1 sm:min-w-[7.5rem] sm:justify-between"
              role="group"
              aria-label={`${item.name} in cart`}
            >
              <button
                type="button"
                className={MENU_DISH_COUNTER_CLASS}
                onClick={handleDecrement}
                aria-label={`Remove one ${item.name} from cart`}
              >
                −
              </button>
              <span
                className="min-w-[2rem] select-none text-center text-sm font-semibold tabular-nums text-amber-400/95"
                aria-live="polite"
              >
                {qty}
              </span>
              <button
                type="button"
                className={MENU_DISH_COUNTER_CLASS}
                onClick={handleAdd}
                aria-label={`Add one more ${item.name} to cart`}
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs font-semibold tracking-wide text-amber-400/95 transition-colors hover:border-amber-400/50 hover:bg-amber-500/18 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400/70 active:bg-amber-500/25 sm:min-w-[7.5rem]"
              aria-label={`Add ${item.name} to cart`}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </article>
  )
})

/**
 * @param {{
 *   categories: import('../../data/restaurantMenus.js').MenuCategory[],
 *   showHeader?: boolean,
 * }} props
 */
function RestaurantMenu({ categories, showHeader = true }) {
  const items = useCartItems()
  const { addItem, decrementItem } = useCartActions()

  const qtyByItemId = useMemo(() => {
    const map = new Map()
    for (const line of items) {
      map.set(line.id, line.quantity)
    }
    return map
  }, [items])

  const categoryBlocks = categories.map((category) => (
    <div key={category.id}>
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
        {category.name}
      </h3>
      <ul className="space-y-3">
        {category.items.map((item) => (
          <li key={item.id}>
            <MenuDishRow
              item={item}
              qty={qtyByItemId.get(item.id) ?? 0}
              addItem={addItem}
              decrementItem={decrementItem}
            />
          </li>
        ))}
      </ul>
    </div>
  ))

  if (!showHeader) {
    return <div className="space-y-10">{categoryBlocks}</div>
  }

  return (
    <section className="space-y-10" aria-label="Menu">
      <div className="flex flex-col gap-1 border-b border-zinc-800/80 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
          Menu
        </h2>
        <p className="text-sm text-zinc-500">
          {categories.reduce((n, c) => n + c.items.length, 0)} items
        </p>
      </div>
      {categoryBlocks}
    </section>
  )
}

export default memo(RestaurantMenu)
