import { createContext } from 'react'

/**
 * @typedef {{ id: string, name: string, price: number, description?: string, image?: string, veg?: boolean }} CartProduct
 * @typedef {CartProduct & { quantity: number }} CartLine
 * @typedef {{
 *   addItem: (item: CartProduct, quantity?: number) => void,
 *   decrementItem: (itemId: string) => void,
 *   removeItem: (itemId: string) => void,
 *   clearCart: () => void,
 * }} CartActionsValue
 * @typedef {{
 *   items: CartLine[],
 *   itemCount: number,
 *   addItem: CartActionsValue['addItem'],
 *   decrementItem: CartActionsValue['decrementItem'],
 *   removeItem: CartActionsValue['removeItem'],
 *   clearCart: CartActionsValue['clearCart'],
 * }} CartContextValue
 */

/** @type {import('react').Context<CartLine[] | null>} */
export const CartItemsContext = createContext(null)

/** @type {import('react').Context<number | null>} */
export const CartItemCountContext = createContext(null)

/** @type {import('react').Context<CartActionsValue | null>} */
export const CartActionsContext = createContext(null)
