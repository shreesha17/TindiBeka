/**
 * Hybrid dataset: curated anchor restaurants + deterministic generated rows.
 * Cuisine slugs match {@link ./cuisineFilters} and {@link ./restaurantMenus} pools.
 */

const u = (photoTail) =>
  `https://images.unsplash.com/photo-${photoTail}?auto=format&fit=crop&w=640&h=400&q=80`

/** @param {string} str */
function numericSeed(str) {
  let h = 0
  for (let i = 0; i < str.length; i += 1) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

/** Deterministic PRNG (same id → same sequence). */
function mulberry32(seed) {
  return function next() {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Rotates through slugs so filters stay populated across generated rows. */
const CUISINE_SLUG_ROTATION = [
  'street-chaat',
  'south-indian',
  'biryani',
  'fast-food',
  'north-indian',
  'bengali',
  'rajasthani',
  'goan',
]

/**
 * Per-cuisine copy + hero images + naming parts (mapped, not random each load).
 * @type {Record<string, {
 *   cuisine: string,
 *   heroTails: string[],
 *   namePrefixes: string[],
 *   nameSuffixes: string[],
 * }>}
 */
const CUISINE_PROFILE = {
  'street-chaat': {
    cuisine: 'Chaat & street snacks',
    heroTails: [
      '1695804568133-30041e954cc6',
      '1708782340380-a1615fb5b250',
      '1586357507341-3fbe59f2a5d9',
      '1769019401093-38f564d6408a',
      '1750767396956-da1796f33ad1',
    ],
    namePrefixes: [
      'Chaat Gully',
      'Papdi House',
      'Sev Puri Stall',
      'Bhel Basket',
      'Dahi Bhalla Corner',
      'Tikki Junction',
    ],
    nameSuffixes: [
      'Indiranagar',
      'Koramangala',
      'Jayanagar',
      'Whitefield',
      'HSR Layout',
      'Malleshwaram',
      'Brigade Road',
    ],
  },
  'south-indian': {
    cuisine: 'South Indian meals & tiffin',
    heroTails: [
      '1743615467363-250466982515',
      '1585937421612-70a008356fbe',
      '1756757077703-26dc3ba7e853',
      '1625398407796-82650a8c135f',
      '1631452180539-96aca7d48617',
    ],
    namePrefixes: [
      'Sree Balaji Meals',
      'Udupi Garden',
      'Dosa Camp',
      'Tiffin Room',
      'Filter Coffee House',
      'Raghavendra Bhavan',
    ],
    nameSuffixes: [
      'Malleswaram',
      'Basavanagudi',
      'Rajajinagar',
      'Electronic City',
      'Marathahalli',
      'BTM Layout',
    ],
  },
  biryani: {
    cuisine: 'Hyderabadi & dum biryani',
    heroTails: [
      '1589302168068-964664d93dc0',
      '1727018877043-2b0372f64d20',
      '1618449840665-9ed506d73a34',
      '1566749249285-1798d7a0e470',
      '1727404496374-21f174663abb',
    ],
    namePrefixes: [
      'Nawabi Handi',
      'Friday Dum',
      'Kachi Ghar',
      'Saffron Pot',
      'Charminar Kitchen',
      'Bagh Biryani',
    ],
    nameSuffixes: [
      'Koramangala',
      'Frazer Town',
      'Richmond',
      'Cox Town',
      'Indiranagar',
      'Domlur',
    ],
  },
  'fast-food': {
    cuisine: 'Burgers, pizza & fried chicken',
    heroTails: [
      '1426869981800-95ebf51ce900',
      '1568901346375-23c9450c58cd',
      '1692737580547-b45bb4a02356',
      '1609795829951-325b91a41471',
      '1518013431117-eb1465fa5752',
    ],
    namePrefixes: [
      'Crunch Burger Co.',
      'Slice & Fry',
      'Wing Street Kitchen',
      'Stacked Burgers',
      'Fire Oven Pizza',
      'Metro Fried Chicken',
    ],
    nameSuffixes: [
      'Koramangala',
      'Indiranagar',
      'Whitefield',
      'HSR Layout',
      'Electronic City',
      'Marathahalli',
    ],
  },
  'north-indian': {
    cuisine: 'North Indian & Mughlai',
    heroTails: [
      '1565557623262-b51c2513a641',
      '1596797038530-2c107229654b',
      '1542367592-8849eb950fd8',
      '1668337624325-e49fd5bf1446',
      '1567337710282-00832b415979',
    ],
    namePrefixes: [
      'Punjab Da Dhaba',
      'Tandoor Express',
      'Butter Naan Co.',
      'Mughlai Darbar',
      'Chole Bhature House',
      'Paratha Wala',
    ],
    nameSuffixes: [
      'MG Road',
      'Lavelle Road',
      'Residency Road',
      'St Marks',
      'Ulsoor',
      'Vasanth Nagar',
    ],
  },
  bengali: {
    cuisine: 'Bengali & Eastern',
    heroTails: [
      '1758910536889-43ce7b3199fd',
      '1725483990257-59313381ad1f',
      '1626500155537-93690c24099e',
      '1746386947245-193b7af0bb8e',
      '1517244683847-7456b63c5969',
    ],
    namePrefixes: [
      'Kolkata Kitchen',
      'Bhapa Ghar',
      'Mishti & More',
      'Hilsa House',
      'Rasgulla Room',
      'Machher Jhol',
    ],
    nameSuffixes: [
      'Bellandur',
      'Sarjapur',
      'HSR',
      'Kasavanahalli',
      'Haralur',
      'Panathur',
    ],
  },
  rajasthani: {
    cuisine: 'Rajasthani thali & snacks',
    heroTails: [
      '1601050690597-df0568f70950',
      '1728910156510-77488f19b152',
      '1631452180539-96aca7d48617',
      '1606888476625-ddf0393a172d',
      '1596040033229-a9821ebd058d',
    ],
    namePrefixes: [
      'Jaipur Thali',
      'Marwar Bhojanalay',
      'Dal Baati House',
      'Mirchi Vada',
      'Kachori Ghar',
      'Desert Spice',
    ],
    nameSuffixes: [
      'JP Nagar',
      'Banashankari',
      'Uttarahalli',
      'Kanakapura Road',
      'Kengeri',
      'Nayandahalli',
    ],
  },
  goan: {
    cuisine: 'Goan & Konkan',
    heroTails: [
      '1618449840665-9ed506d73a34',
      '1585937421612-70a008356fbe',
      '1668236543090-82eba5ee5976',
      '1728910156510-77488f19b152',
      '1743615467204-8fdaa85ff2db',
    ],
    namePrefixes: [
      'Curryleaf',
      'Panjim Kitchen',
      'Coconut Grove',
      'Xacuti House',
      'Bebinca Cafe',
      'Konkan Coast',
    ],
    nameSuffixes: [
      'Indiranagar',
      'Kalyan Nagar',
      'Hennur',
      'Thanisandra',
      'Yelahanka',
      'Hebbal',
    ],
  },
}

const CONNECTORS = ['—', '|', '·']

/**
 * @param {number} idNum
 * @param {string} cuisineCategory
 */
function buildGeneratedRestaurant(idNum, cuisineCategory) {
  const id = String(idNum)
  const profile = CUISINE_PROFILE[cuisineCategory]
  const rng = mulberry32(numericSeed(`${id}:v1`))

  const pick = (arr) => arr[Math.floor(rng() * arr.length) % arr.length]
  const prefix = pick(profile.namePrefixes)
  const suffix = pick(profile.nameSuffixes)
  const connector = pick(CONNECTORS)
  const name = `${prefix} ${connector} ${suffix}`

  const heroTail =
    profile.heroTails[idNum % profile.heroTails.length] ?? profile.heroTails[0]

  const rating = Math.min(
    5,
    Math.max(3.5, 3.6 + rng() * 1.3),
  )
  const lo = 14 + Math.floor(rng() * 10)
  const hi = lo + 8 + Math.floor(rng() * 14)

  const vegOnly =
    numericSeed(`${idNum}:vegonly`) % 19 === 0

  return {
    id,
    name,
    cuisine: profile.cuisine,
    cuisineCategory,
    rating: Math.round(rating * 10) / 10,
    deliveryTime: `${lo}–${hi} min`,
    image: u(heroTail),
    vegOnly,
  }
}

/**
 * Curated anchors — ids `'1'` … (stable for bookmarks / smoke tests).
 * Includes popular Indian + international chain–style names (illustrative only).
 */
const ANCHOR_RESTAURANTS = [
  {
    id: '1',
    name: 'Dilli-6 Chaat Gully',
    cuisine: 'Street chaat & snacks',
    cuisineCategory: 'street-chaat',
    rating: 4.8,
    deliveryTime: '18–28 min',
    image: u('1694849789325-914b71ab4075'),
    vegOnly: false,
  },
  {
    id: '2',
    name: "Amma's Kitchen",
    cuisine: 'South Indian meals',
    cuisineCategory: 'south-indian',
    rating: 4.7,
    deliveryTime: '22–35 min',
    image: u('1625398407796-82650a8c135f'),
    vegOnly: true,
  },
  {
    id: '3',
    name: 'Nawabi Handi Biryani',
    cuisine: 'Hyderabadi biryani',
    cuisineCategory: 'biryani',
    rating: 4.9,
    deliveryTime: '25–40 min',
    image: u('1589302168068-964664d93dc0'),
    vegOnly: false,
  },
  {
    id: '4',
    name: 'Punjab Da Dhaba',
    cuisine: 'Punjabi North Indian',
    cuisineCategory: 'north-indian',
    rating: 4.6,
    deliveryTime: '20–32 min',
    image: u('1565557623262-b51c2513a641'),
    vegOnly: false,
  },
  {
    id: '5',
    name: 'Kolkata Kathi & Roll',
    cuisine: 'Bengali & rolls',
    cuisineCategory: 'bengali',
    rating: 4.5,
    deliveryTime: '16–26 min',
    image: u('1746386947245-193b7af0bb8e'),
    vegOnly: false,
  },
  {
    id: '6',
    name: 'Mumbai Vadewale',
    cuisine: 'Mumbai street food',
    cuisineCategory: 'street-chaat',
    rating: 4.7,
    deliveryTime: '12–22 min',
    image: u('1750767396956-da1796f33ad1'),
    vegOnly: true,
  },
  {
    id: '7',
    name: 'Sree Balaji Dosa Corner',
    cuisine: 'Tamil — dosa & tiffin',
    cuisineCategory: 'south-indian',
    rating: 4.8,
    deliveryTime: '20–30 min',
    image: u('1743615467363-250466982515'),
    vegOnly: true,
  },
  {
    id: '8',
    name: 'Jaipur Thali House',
    cuisine: 'Rajasthani thali',
    cuisineCategory: 'rajasthani',
    rating: 4.4,
    deliveryTime: '28–42 min',
    image: u('1728910156510-77488f19b152'),
    vegOnly: true,
  },
  {
    id: '9',
    name: 'Goa Curryleaf',
    cuisine: 'Goan & Konkan',
    cuisineCategory: 'goan',
    rating: 4.6,
    deliveryTime: '24–38 min',
    image: u('1618449840665-9ed506d73a34'),
    vegOnly: false,
  },
  {
    id: '10',
    name: 'Old Delhi Butter Chicken Co.',
    cuisine: 'Mughlai & North Indian',
    cuisineCategory: 'north-indian',
    rating: 4.8,
    deliveryTime: '22–36 min',
    image: u('1596797038530-2c107229654b'),
    vegOnly: false,
  },
  {
    id: '11',
    name: 'Lucknow Galouti Ghar',
    cuisine: 'Awadhi kebabs & korma',
    cuisineCategory: 'north-indian',
    rating: 4.7,
    deliveryTime: '26–40 min',
    image: u('1542367592-8849eb950fd8'),
    vegOnly: false,
  },
  {
    id: '12',
    name: 'Banaras Kachori Bhandar',
    cuisine: 'UP snacks & breakfast',
    cuisineCategory: 'north-indian',
    rating: 4.5,
    deliveryTime: '15–25 min',
    image: u('1601050690597-df0568f70950'),
    vegOnly: true,
  },
  {
    id: '13',
    name: 'Udupi Shri Krishna Bhavan',
    cuisine: 'Udupi vegetarian',
    cuisineCategory: 'south-indian',
    rating: 4.6,
    deliveryTime: '18–30 min',
    image: u('1631452180539-96aca7d48617'),
    vegOnly: true,
  },
  {
    id: '14',
    name: 'Masala Route — Indore',
    cuisine: 'Indori & chaat',
    cuisineCategory: 'street-chaat',
    rating: 4.7,
    deliveryTime: '17–27 min',
    image: u('1769019401093-38f564d6408a'),
    vegOnly: true,
  },
  {
    id: '15',
    name: 'Tandoori Roti Factory',
    cuisine: 'Tandoor breads & kebabs',
    cuisineCategory: 'north-indian',
    rating: 4.4,
    deliveryTime: '19–32 min',
    image: u('1567337710282-00832b415979'),
    vegOnly: false,
  },
  {
    id: '16',
    name: 'Meghana Foods — Biryani',
    cuisine: 'Hyderabadi biryani & kebabs',
    cuisineCategory: 'biryani',
    rating: 4.7,
    deliveryTime: '24–38 min',
    image: u('1566749249285-1798d7a0e470'),
    vegOnly: false,
  },
  {
    id: '17',
    name: 'KFC',
    cuisine: 'Fried chicken & buckets',
    cuisineCategory: 'fast-food',
    rating: 4.3,
    deliveryTime: '18–30 min',
    image: u('1426869981800-95ebf51ce900'),
    vegOnly: false,
  },
  {
    id: '18',
    name: 'Burger King',
    cuisine: 'Flame-grilled burgers',
    cuisineCategory: 'fast-food',
    rating: 4.2,
    deliveryTime: '16–28 min',
    image: u('1568901346375-23c9450c58cd'),
    vegOnly: false,
  },
  {
    id: '19',
    name: "Domino's Pizza",
    cuisine: 'Pizza & sides',
    cuisineCategory: 'fast-food',
    rating: 4.4,
    deliveryTime: '20–35 min',
    image: u('1609795829951-325b91a41471'),
    vegOnly: false,
  },
  {
    id: '20',
    name: "McDonald's",
    cuisine: 'Burgers & meals',
    cuisineCategory: 'fast-food',
    rating: 4.2,
    deliveryTime: '15–26 min',
    image: u('1572802419224-296b0aeee0d9'),
    vegOnly: false,
  },
  {
    id: '21',
    name: 'Pizza Hut',
    cuisine: 'Pizza & pasta',
    cuisineCategory: 'fast-food',
    rating: 4.3,
    deliveryTime: '22–36 min',
    image: u('1692737580547-b45bb4a02356'),
    vegOnly: false,
  },
  {
    id: '22',
    name: 'Subway',
    cuisine: 'Subs & salads',
    cuisineCategory: 'fast-food',
    rating: 4.1,
    deliveryTime: '14–24 min',
    image: u('1676300184084-de35d56a9a70'),
    vegOnly: false,
  },
]

export const ANCHOR_RESTAURANT_COUNT = ANCHOR_RESTAURANTS.length

/** Default catalog size (anchors + generated). */
export const RESTAURANT_TOTAL_COUNT = 110

/**
 * @param {number} [totalCount=RESTAURANT_TOTAL_COUNT]
 */
export function buildRestaurants(totalCount = RESTAURANT_TOTAL_COUNT) {
  const safeTotal = Math.max(
    ANCHOR_RESTAURANT_COUNT,
    Math.floor(Number(totalCount)) || RESTAURANT_TOTAL_COUNT,
  )

  const out = [...ANCHOR_RESTAURANTS]

  for (let idNum = ANCHOR_RESTAURANT_COUNT + 1; idNum <= safeTotal; idNum += 1) {
    const slug =
      CUISINE_SLUG_ROTATION[(idNum - (ANCHOR_RESTAURANT_COUNT + 1)) % CUISINE_SLUG_ROTATION.length]
    out.push(buildGeneratedRestaurant(idNum, slug))
  }

  return out
}

export const restaurants = buildRestaurants(RESTAURANT_TOTAL_COUNT)
