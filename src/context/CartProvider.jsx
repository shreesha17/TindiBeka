import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  CartActionsContext,
  CartItemCountContext,
  CartItemsContext,
} from './cart-context.js'
import { loadCartFromStorage, saveCartToStorage } from './cart-storage.js'

/**
 * @param {{ children: import('react').ReactNode }} props
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState(
    () => loadCartFromStorage(),
  )

  useEffect(() => {
    saveCartToStorage(items)
  }, [items])

  const addItem = useCallback((item, quantity = 1) => {
    const q = Math.max(1, Math.floor(Number(quantity)) || 1)
    setItems((prev) => {
      const i = prev.findIndex((line) => line.id === item.id)
      if (i === -1) {
        return [...prev, { ...item, quantity: q }]
      }
      const next = [...prev]
      next[i] = { ...next[i], quantity: next[i].quantity + q }
      return next
    })
  }, [])

  const decrementItem = useCallback((itemId) => {
    setItems((prev) => {
      const i = prev.findIndex((line) => line.id === itemId)
      if (i === -1) return prev
      const line = prev[i]
      if (line.quantity <= 1) {
        return prev.filter((l) => l.id !== itemId)
      }
      const next = [...prev]
      next[i] = { ...line, quantity: line.quantity - 1 }
      return next
    })
  }, [])

  const removeItem = useCallback((itemId) => {
    setItems((prev) => prev.filter((line) => line.id !== itemId))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const actions = useMemo(
    () => ({
      addItem,
      decrementItem,
      removeItem,
      clearCart,
    }),
    [addItem, decrementItem, removeItem, clearCart],
  )

  const itemCount = useMemo(
    () => items.reduce((n, line) => n + line.quantity, 0),
    [items],
  )

  return (
    <CartActionsContext.Provider value={actions}>
      <CartItemsContext.Provider value={items}>
        <CartItemCountContext.Provider value={itemCount}>
          {children}
        </CartItemCountContext.Provider>
      </CartItemsContext.Provider>
    </CartActionsContext.Provider>
  )
}
