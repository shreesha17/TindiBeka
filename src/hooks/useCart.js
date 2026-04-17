import { useContext, useMemo } from 'react'
import {
  CartActionsContext,
  CartItemCountContext,
  CartItemsContext,
} from '../context/cart-context.js'

function assertCtx(value, name) {
  if (value == null) {
    throw new Error(`${name} must be used within a CartProvider`)
  }
}

/**
 * Cart lines only — re-renders when `items` identity or contents drive a new array from setState.
 */
export function useCartItems() {
  const items = useContext(CartItemsContext)
  assertCtx(items, 'useCartItems')
  return /** @type {import('../context/cart-context.js').CartLine[]} */ (items)
}

/**
 * Total units in cart (sum of line quantities). Primitive context value skips re-renders when
 * the number is unchanged (Object.is), even if the `items` array reference changed.
 */
export function useCartItemCount() {
  const itemCount = useContext(CartItemCountContext)
  assertCtx(itemCount, 'useCartItemCount')
  return itemCount
}

/**
 * Stable action object — avoids coupling consumers to `items` updates.
 */
export function useCartActions() {
  const actions = useContext(CartActionsContext)
  assertCtx(actions, 'useCartActions')
  return /** @type {import('../context/cart-context.js').CartActionsValue} */ (actions)
}

/**
 * Full cart API. Subscribes to items, item count, and actions — re-renders whenever items or
 * derived count change. Prefer `useCartItemCount`, `useCartItems`, and `useCartActions` when
 * you need a subset.
 *
 * @returns {import('../context/cart-context.js').CartContextValue}
 */
export function useCart() {
  const items = useCartItems()
  const itemCount = useCartItemCount()
  const { addItem, decrementItem, removeItem, clearCart } = useCartActions()
  return useMemo(
    () => ({
      items,
      itemCount,
      addItem,
      decrementItem,
      removeItem,
      clearCart,
    }),
    [items, itemCount, addItem, decrementItem, removeItem, clearCart],
  )
}
