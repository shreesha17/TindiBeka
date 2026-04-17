import {
  memo,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useNavigate } from 'react-router-dom'
import SafeImage from '../ui/SafeImage'
import { useCartActions, useCartItems } from '../../hooks/useCart.js'

const ORDER_REDIRECT_MS = 2200

const cartCounterBtnClass =
  'inline-flex h-6 min-w-[1.5rem] shrink-0 items-center justify-center rounded border border-amber-500/30 bg-amber-500/10 px-0.5 text-xs font-semibold leading-none text-amber-400/90 transition-colors hover:border-amber-400/45 hover:bg-amber-500/18 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-amber-400/50 active:bg-amber-500/22'

/**
 * @param {import('../../context/cart-context.js').CartLine} line
 */
function lineToProduct(line) {
  return {
    id: line.id,
    name: line.name,
    price: line.price,
    description: line.description,
    image: line.image,
  }
}

function formatPrice(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '—'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * @param {{
 *   line: import('../../context/cart-context.js').CartLine,
 *   decrementItem: import('../../context/cart-context.js').CartActionsValue['decrementItem'],
 *   addItem: import('../../context/cart-context.js').CartActionsValue['addItem'],
 *   removeItem: import('../../context/cart-context.js').CartActionsValue['removeItem'],
 * }} props
 */
const CartLineItem = memo(function CartLineItem({
  line,
  decrementItem,
  addItem,
  removeItem,
}) {
  const lineTotal = line.price * line.quantity
  const product = useMemo(() => lineToProduct(line), [line])

  const handleDecrement = useCallback(() => {
    decrementItem(line.id)
  }, [decrementItem, line.id])

  const handleAdd = useCallback(() => {
    addItem(product)
  }, [addItem, product])

  const handleRemove = useCallback(() => {
    removeItem(line.id)
  }, [removeItem, line.id])

  return (
    <li className="flex gap-3 border-b border-zinc-800/60 py-4 first:pt-0 last:border-b-0">
      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-zinc-800">
        {line.image ? (
          <SafeImage
            src={line.image}
            alt=""
            className="h-full w-full object-cover"
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            sizes="64px"
          />
        ) : null}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-medium leading-snug text-zinc-100">{line.name}</p>
        <p className="mt-1 text-sm text-zinc-500">
          {formatPrice(line.price)} each
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <div
            className="inline-flex items-center gap-0.5 rounded-md border border-amber-500/25 bg-amber-500/5 p-0.5"
            role="group"
            aria-label={`Quantity for ${line.name}`}
          >
            <button
              type="button"
              className={cartCounterBtnClass}
              onClick={handleDecrement}
              aria-label={`Decrease ${line.name} quantity`}
            >
              −
            </button>
            <span
              className="min-w-[1.25rem] select-none px-0.5 text-center text-xs font-medium tabular-nums text-amber-400/90"
              aria-live="polite"
            >
              {line.quantity}
            </span>
            <button
              type="button"
              className={cartCounterBtnClass}
              onClick={handleAdd}
              aria-label={`Increase ${line.name} quantity`}
            >
              +
            </button>
          </div>
          <span className="tabular-nums text-sm font-semibold text-amber-400/95">
            {formatPrice(lineTotal)}
          </span>
          <button
            type="button"
            onClick={handleRemove}
            className="rounded-md border border-zinc-700/90 bg-zinc-900/90 px-2.5 py-1 text-xs font-semibold text-zinc-400 transition-colors hover:border-red-500/45 hover:bg-red-950/35 hover:text-red-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500/40 active:bg-red-950/50"
            aria-label={`Remove ${line.name} from cart`}
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  )
})

/**
 * @param {{ open: boolean, onClose: () => void }} props
 */
function CartSidebar({ open, onClose }) {
  const navigate = useNavigate()
  const items = useCartItems()
  const { addItem, decrementItem, removeItem, clearCart } = useCartActions()
  const itemCount = useMemo(
    () => items.reduce((n, line) => n + line.quantity, 0),
    [items],
  )
  const titleId = useId()
  const closeBtnRef = useRef(null)
  const redirectTimeoutRef = useRef(/** @type {ReturnType<typeof setTimeout> | null} */ (null))
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [lastOrderTotal, setLastOrderTotal] = useState(/** @type {number | null} */ (null))

  const closeSidebar = useCallback(() => {
    if (redirectTimeoutRef.current != null) {
      clearTimeout(redirectTimeoutRef.current)
      redirectTimeoutRef.current = null
    }
    setOrderPlaced(false)
    setLastOrderTotal(null)
    onClose()
  }, [onClose])

  const total = items.reduce(
    (sum, line) => sum + line.price * line.quantity,
    0,
  )

  useEffect(() => {
    if (!open) {
      if (redirectTimeoutRef.current != null) {
        clearTimeout(redirectTimeoutRef.current)
        redirectTimeoutRef.current = null
      }
      return
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (!orderPlaced) {
      closeBtnRef.current?.focus()
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeSidebar()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, orderPlaced, closeSidebar])

  useEffect(() => {
    return () => {
      if (redirectTimeoutRef.current != null) {
        clearTimeout(redirectTimeoutRef.current)
        redirectTimeoutRef.current = null
      }
    }
  }, [])

  const handleOrderNow = useCallback(() => {
    if (items.length === 0 || orderPlaced) return
    setLastOrderTotal(total)
    setOrderPlaced(true)
    clearCart()
    redirectTimeoutRef.current = window.setTimeout(() => {
      redirectTimeoutRef.current = null
      navigate('/')
      setOrderPlaced(false)
      setLastOrderTotal(null)
      onClose()
    }, ORDER_REDIRECT_MS)
  }, [
    items.length,
    orderPlaced,
    total,
    clearCart,
    navigate,
    onClose,
  ])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px] transition-opacity"
        aria-label="Close cart"
        onClick={closeSidebar}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex h-full w-full max-w-md flex-col border-l border-zinc-800/90 bg-zinc-950 shadow-2xl shadow-black/50"
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-800/80 px-4 py-4 sm:px-5">
          <h2
            id={titleId}
            className="text-lg font-semibold tracking-tight text-zinc-50"
          >
            Your cart
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeSidebar}
            className="rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-3 py-1.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:bg-zinc-800 hover:text-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500/40"
          >
            Close
          </button>
        </div>

        {orderPlaced ? (
          <div
            className="flex flex-1 flex-col items-center justify-center gap-2 px-4 py-10 text-center sm:px-5"
            role="status"
            aria-live="polite"
          >
            <p className="text-lg font-semibold text-green-400">
              Order placed successfully
            </p>
            {lastOrderTotal != null ? (
              <p className="text-sm text-zinc-400">
                Total paid {formatPrice(lastOrderTotal)}
              </p>
            ) : null}
            <p className="text-sm text-zinc-500">Taking you home…</p>
          </div>
        ) : items.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-zinc-500 sm:px-5">
            No items yet. Add dishes from a restaurant menu.
          </p>
        ) : (
          <ul className="flex-1 overflow-y-auto px-4 pb-2 pt-4 sm:px-5">
            {items.map((line) => (
              <CartLineItem
                key={line.id}
                line={line}
                decrementItem={decrementItem}
                addItem={addItem}
                removeItem={removeItem}
              />
            ))}
          </ul>
        )}

        {items.length > 0 && !orderPlaced ? (
          <div className="-mt-2 border-t border-zinc-800/80 bg-zinc-950/95 px-4 pb-4 pt-2 sm:px-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-zinc-300">
                  Total amount
                </span>
                <span className="text-lg font-semibold tabular-nums text-amber-400/95">
                  {formatPrice(total)}
                </span>
              </div>
              <p className="text-xs text-zinc-500">
                {itemCount} {itemCount === 1 ? 'item' : 'items'} in cart
              </p>
              <button
                type="button"
                onClick={handleOrderNow}
                className="mt-1 w-full rounded-lg border border-emerald-600/50 bg-emerald-600/20 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:border-emerald-500/60 hover:bg-emerald-600/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500/50 active:bg-emerald-600/40"
              >
                Order now
              </button>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  )
}

export default memo(CartSidebar)
