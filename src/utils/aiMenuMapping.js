import { restaurants } from '../data/restaurants'
import { CUISINE_FILTER_OPTIONS } from '../data/cuisineFilters'
import {
  MENU_DISH_CATALOG,
  getRestaurantMenu,
  catalogMenuItemForRestaurant,
  getDishKeysForCuisineCategory,
} from '../data/restaurantMenus'

/** @typedef {{ cuisine: string, dish: string, spicy: boolean, veg: boolean }} FoodIntent */

const SPICY_RE = /\b(spicy|spice|chilli|chili|chillies|mirch|hot|heat|masala|pepper)\b/i

/** @param {string} text */
function stripJsonFences(text) {
  const t = String(text).trim()
  const m = /^```(?:json)?\s*([\s\S]*?)```$/i.exec(t)
  return m ? m[1].trim() : t
}

/**
 * @param {string} rawContent
 * @returns {{ ok: true, value: FoodIntent } | { ok: false, error: string }}
 */
export function parseFoodIntentJson(rawContent) {
  let parsed
  try {
    parsed = JSON.parse(stripJsonFences(rawContent))
  } catch {
    return { ok: false, error: 'Could not read the assistant reply as JSON.' }
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Invalid JSON shape.' }
  }

  const cuisine =
    typeof parsed.cuisine === 'string' ? parsed.cuisine.trim() : ''
  const dish = typeof parsed.dish === 'string' ? parsed.dish.trim() : ''
  const spicy = Boolean(parsed.spicy)
  const veg = Boolean(parsed.veg)

  return { ok: true, value: { cuisine, dish, spicy, veg } }
}

const CUISINE_RULES = [
  { id: 'biryani', re: /\b(biryani|hyderabadi|dum\s*biryani)\b/i },
  { id: 'south-indian', re: /\b(south\s*indian|dosa|idli|uttapam|vada|sambar|tiffin)\b/i },
  { id: 'street-chaat', re: /\b(chaat|pani\s*puri|bhel|sev\s*puri|tikki|street)\b/i },
  { id: 'fast-food', re: /\b(burger|pizza|fried\s*chicken|wings|subway|fast\s*food|fries)\b/i },
  { id: 'north-indian', re: /\b(north\s*indian|mughlai|tandoor|naan|curry|paneer|dal\s*makhani|chole|rajma)\b/i },
  { id: 'bengali', re: /\b(bengali|kolkata|mach|mishti|luchi)\b/i },
  { id: 'rajasthani', re: /\b(rajasthani|dal\s*baati|gatte|thali)\b/i },
  { id: 'goan', re: /\b(goan|konkan|xacuti|sol\s*kadhi)\b/i },
]

/**
 * @param {FoodIntent} intent
 * @param {string} userInput
 * @returns {string | null} cuisineCategory slug or null = search all
 */
export function resolveCuisineCategorySlug(intent, userInput) {
  const blob = `${intent.cuisine} ${intent.dish} ${userInput}`.toLowerCase()

  for (const { id, re } of CUISINE_RULES) {
    if (re.test(blob)) return id
  }

  for (const opt of CUISINE_FILTER_OPTIONS) {
    const label = opt.label.toLowerCase()
    const short = opt.id.replace(/-/g, ' ')
    if (blob.includes(label) || blob.includes(short)) return opt.id
  }

  return null
}

/**
 * @param {string} name
 * @param {string} description
 */
function dishLooksSpicy(name, description) {
  return SPICY_RE.test(`${name} ${description}`)
}

/**
 * @param {FoodIntent} intent
 * @param {string} userInput
 * @param {string} name
 * @param {string} description
 * @param {boolean} itemVeg
 */
function scoreMenuLine(intent, userInput, name, description, itemVeg) {
  const n = name.toLowerCase()
  const d = description.toLowerCase()
  const dishQ = `${intent.dish} ${userInput}`.toLowerCase()
  const tokens = dishQ
    .split(/[^\p{L}\p{N}]+/u)
    .map((t) => t.trim())
    .filter((t) => t.length > 2)

  let score = 0
  for (const t of tokens) {
    if (n.includes(t)) score += 4
    if (d.includes(t)) score += 1
  }

  if (intent.dish && n.includes(intent.dish.toLowerCase())) score += 12

  if (/\bchicken\b/i.test(dishQ) && /\bchicken\b/i.test(n)) score += 14
  if (/\bbiryani\b/i.test(dishQ) && /\bbiryani\b/i.test(n)) score += 14
  if (/\bpaneer\b/i.test(dishQ) && /\bpaneer\b/i.test(n)) score += 10

  if (intent.veg && itemVeg) score += 3
  if (intent.spicy && dishLooksSpicy(n, d)) score += 5

  if (intent.spicy && /\b(chilli|chili|mirchi|hot|heat)\b/i.test(dishQ)) {
    if (dishLooksSpicy(n, d)) score += 4
  }

  return score
}

/**
 * @param {FoodIntent} intent
 * @param {string} userInput
 * @returns {{ results: { restaurant: typeof restaurants[0], item: object }[], explanation: string }}
 */
export function mapIntentToMenuResults(intent, userInput) {
  const slug = resolveCuisineCategorySlug(intent, userInput)
  const cuisineLabel =
    slug == null
      ? 'a mix of cuisines'
      : CUISINE_FILTER_OPTIONS.find((o) => o.id === slug)?.label ?? slug

  const candidates = slug
    ? restaurants.filter((r) => r.cuisineCategory === slug)
    : [...restaurants]

  /** @type {{ score: number, restaurant: (typeof restaurants)[0], item: object }[]} */
  const scored = []

  for (const restaurant of candidates) {
    const menu = getRestaurantMenu(String(restaurant.id))
    const flat = menu.categories.flatMap((c) => c.items)

    for (const item of flat) {
      if (intent.veg && !item.veg) continue

      const s = scoreMenuLine(
        intent,
        userInput,
        item.name,
        item.description ?? '',
        item.veg,
      )
      if (s <= 0) continue
      scored.push({ score: s, restaurant, item })
    }
  }

  const dishKeys = slug ? getDishKeysForCuisineCategory(slug) : null
  const keySet = dishKeys ? new Set(dishKeys) : null

  for (const restaurant of candidates) {
    const keys =
      keySet ?? getDishKeysForCuisineCategory(restaurant.cuisineCategory)
    for (const dishKey of keys) {
      const template = MENU_DISH_CATALOG[dishKey]
      if (!template) continue
      const item = catalogMenuItemForRestaurant(String(restaurant.id), dishKey)
      if (!item) continue
      if (intent.veg && !item.veg) continue

      const s = scoreMenuLine(
        intent,
        userInput,
        item.name,
        item.description ?? '',
        item.veg,
      )
      if (s <= 0) continue

      const dup = scored.some(
        (x) =>
          x.restaurant.id === restaurant.id && x.item.name === item.name,
      )
      if (!dup) scored.push({ score: s, restaurant, item })
    }
  }

  scored.sort((a, b) => b.score - a.score)

  const seen = new Set()
  const results = []
  for (const row of scored) {
    const k = `${row.restaurant.id}:${row.item.name}`
    if (seen.has(k)) continue
    seen.add(k)
    results.push({ restaurant: row.restaurant, item: row.item })
    if (results.length >= 8) break
  }

  const parts = [`Recommended because you said: “${userInput.trim()}”.`]
  parts.push(`We used your request to scan ${cuisineLabel} in our menu data.`)
  if (intent.veg) parts.push('Vegetarian-only matches.')
  if (intent.spicy) parts.push('Spicy-forward picks are ranked higher.')
  if (intent.dish) {
    parts.push(`Top matches align with “${intent.dish}”.`)
  }

  const explanation = parts.join(' ')

  return { results, explanation }
}

/**
 * @param {string} userInput
 */
function tokenizeForMatch(userInput) {
  return String(userInput ?? '')
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .map((t) => t.trim())
    .filter((t) => t.length > 2)
}

/**
 * Loose text match across every loaded restaurant menu (no cuisine bucket).
 *
 * @param {string} userInput
 * @param {{ vegOnly?: boolean }} [opts]
 */
function broadMenuMatches(userInput, opts = {}) {
  const { vegOnly = false } = opts
  const tokens = tokenizeForMatch(userInput)
  if (tokens.length === 0) return []

  /** @type {{ score: number, restaurant: (typeof restaurants)[0], item: object }[]} */
  const scored = []

  for (const restaurant of restaurants) {
    const menu = getRestaurantMenu(String(restaurant.id))
    const flat = menu.categories.flatMap((c) => c.items)
    for (const item of flat) {
      if (vegOnly && !item.veg) continue
      const nd = `${item.name} ${item.description ?? ''}`.toLowerCase()
      let s = 0
      for (const t of tokens) {
        if (nd.includes(t)) s += 6
      }
      s += (Number(restaurant.rating) || 0) * 0.15
      if (s > 0) scored.push({ score: s, restaurant, item })
    }
  }

  scored.sort((a, b) => b.score - a.score)
  const seen = new Set()
  const out = []
  for (const row of scored) {
    const k = `${row.restaurant.id}:${row.item.name}`
    if (seen.has(k)) continue
    seen.add(k)
    out.push({ restaurant: row.restaurant, item: row.item })
    if (out.length >= 12) break
  }
  return out
}

/** Stable “something to show” picks from well-known anchor ids. */
function curatedExplorerPicks(limit = 8) {
  const anchorIds = ['16', '3', '1', '7', '4', '5', '2', '10']
  const out = []
  for (const id of anchorIds) {
    if (out.length >= limit) break
    const restaurant = restaurants.find((r) => String(r.id) === id)
    if (!restaurant) continue
    const menu = getRestaurantMenu(id)
    const mains =
      menu.categories.find((c) => c.id === 'mains')?.items ?? []
    const item =
      mains[0] ??
      menu.categories.flatMap((c) => c.items).find(Boolean)
    if (item) out.push({ restaurant, item })
  }
  return out.slice(0, limit)
}

/**
 * Primary AI mapping; if empty, broad text search; if still empty, curated picks.
 *
 * @param {FoodIntent} intent
 * @param {string} userInput
 * @returns {{
 *   results: { restaurant: (typeof restaurants)[0], item: object }[],
 *   explanation: string,
 *   usedFallback: boolean,
 * }}
 */
export function mapIntentToMenuResultsWithFallback(intent, userInput) {
  const primary = mapIntentToMenuResults(intent, userInput)
  if (primary.results.length > 0) {
    return { ...primary, usedFallback: false }
  }

  const trimmed = userInput.trim()
  let broad = broadMenuMatches(trimmed, { vegOnly: intent.veg })
  let widenedBeyondVeg = false
  if (broad.length === 0 && intent.veg) {
    broad = broadMenuMatches(trimmed, { vegOnly: false })
    widenedBeyondVeg = broad.length > 0
  }

  if (broad.length > 0) {
    return {
      results: broad.slice(0, 8),
      explanation: `No tight match for “${trimmed}” in our catalog. Here are the closest dishes from our menus.${widenedBeyondVeg ? ' We widened beyond vegetarian-only to find them.' : ''}`,
      usedFallback: true,
    }
  }

  const curated = curatedExplorerPicks(8)
  return {
    results: curated,
    explanation:
      `We couldn’t match “${trimmed}” to specific dishes. Here are popular picks from our restaurants to explore.`,
    usedFallback: true,
  }
}

/**
 * When AI JSON is unusable, still return text-based / curated results.
 *
 * @param {string} userInput
 */
export function exploreResultsWithoutIntentJson(userInput) {
  const trimmed = userInput.trim()
  const broad = broadMenuMatches(trimmed, { vegOnly: false })
  if (broad.length > 0) {
    return {
      results: broad.slice(0, 8),
      explanation: `We couldn’t read structured suggestions from the assistant. Showing menu picks that best match your words: “${trimmed}”.`,
      usedFallback: true,
    }
  }
  const curated = curatedExplorerPicks(8)
  return {
    results: curated,
    explanation:
      'We couldn’t read structured suggestions from the assistant. Here are popular dishes you can try instead.',
    usedFallback: true,
  }
}
