const STORAGE_KEY = 'tindibeka:cart:v1'

/**
 * @param {unknown} row
 * @returns {import('./cart-context.js').CartLine | null}
 */
function parseLine(row) {
  if (row == null || typeof row !== 'object') return null
  const id = /** @type {{ id?: unknown }} */ (row).id
  const name = /** @type {{ name?: unknown }} */ (row).name
  const price = /** @type {{ price?: unknown }} */ (row).price
  const quantity = /** @type {{ quantity?: unknown }} */ (row).quantity
  if (typeof id !== 'string' || id.length === 0) return null
  if (typeof name !== 'string') return null
  if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) return null
  const q = Math.floor(Number(quantity))
  if (!Number.isFinite(q) || q < 1) return null

  /** @type {import('./cart-context.js').CartLine} */
  const line = { id, name, price, quantity: q }
  const description = /** @type {{ description?: unknown }} */ (row).description
  const image = /** @type {{ image?: unknown }} */ (row).image
  if (typeof description === 'string') line.description = description
  if (typeof image === 'string') line.image = image
  return line
}

/**
 * @returns {import('./cart-context.js').CartLine[]}
 */
export function loadCartFromStorage() {
  try {
    if (typeof localStorage === 'undefined') return []
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw == null || raw === '') return []
    const data = JSON.parse(raw)
    if (!Array.isArray(data)) return []
    const lines = []
    for (const row of data) {
      const line = parseLine(row)
      if (line) lines.push(line)
    }
    return lines
  } catch {
    return []
  }
}

/**
 * @param {import('./cart-context.js').CartLine[]} items
 */
export function saveCartToStorage(items) {
  try {
    if (typeof localStorage === 'undefined') return
    if (items.length === 0) {
      localStorage.removeItem(STORAGE_KEY)
      return
    }
    const minimal = items.map(
      ({ id, name, price, quantity, description, image }) => {
        /** @type {import('./cart-context.js').CartLine} */
        const o = { id, name, price, quantity }
        if (description != null && description !== '') o.description = description
        if (image != null && image !== '') o.image = image
        return o
      },
    )
    localStorage.setItem(STORAGE_KEY, JSON.stringify(minimal))
  } catch {
    // Quota, private mode, or blocked storage
  }
}
