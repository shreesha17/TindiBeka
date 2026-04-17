/**
 * Curated Unsplash `photo-*` tails so menu thumbnails match dish types.
 * Format: https://images.unsplash.com/photo-{tail}?auto=format&fit=crop&w=640&h=480&q=82
 *
 * Same tail ⇒ same image everywhere (shared dishes stay visually consistent).
 */

const W = 640
const H = 480
const Q = 82

export function foodMenuImg(unsplashTail) {
  return `https://images.unsplash.com/photo-${unsplashTail}?auto=format&fit=crop&w=${W}&h=${H}&q=${Q}`
}

/**
 * @type {Record<string, string>}
 */
export const MENU_DISH_PHOTO_TAIL = {
  samosa: '1747008624832-e068ee496908',
  pakora: '1765360024320-b2ab819c6f75',
  'papdi-chaat': '1695804568133-30041e954cc6',
  'veg-cutlet': '1767114915965-7abe87d7c7d8',
  'tomato-shorba': '1626500154744-e4b394ffea16',
  'dal-tadka': '1630409349416-24884761a307',
  'paneer-butter-masala': '1596797038530-2c107229654b',
  'veg-biryani': '1566749249285-1798d7a0e470',
  'chana-masala': '1565557623262-b51c2513a641',
  'mixed-veg': '1565557623262-b51c2513a641',
  'gulab-jamun': '1593701461250-d7b22dfd3a77',
  'masala-chai': '1741836019829-6c0be185e62a',
  'sweet-lassi': '1630409346699-79481a79db52',
  'malai-kulfi': '1629389985695-c8525a43237e',
  'nimbu-soda': '1682496080992-3887841aa5bf',

  'sc-pani-puri': '1586357507341-3fbe59f2a5d9',
  'sc-bhel-puri': '1769019401093-38f564d6408a',
  'sc-sev-puri': '1708782340380-a1615fb5b250',
  'sc-ragda-pattice': '1760263051313-eb80f321e310',
  'sc-dahi-bhalla': '1696650334908-045403503cc9',
  'sc-aloo-tikki': '1760263051331-0e4d3dafc9ff',
  'sc-kachori-plate': '1601050690597-df0568f70950',

  'si-idli-sambar': '1585937421612-70a008356fbe',
  'si-medu-vada': '1756757077703-26dc3ba7e853',
  'si-masala-dosa': '1743615467363-250466982515',
  'si-onion-uttapam': '1751560455942-f859f1215826',
  'si-pesarattu': '1625398407796-82650a8c135f',
  'si-lemon-rice': '1712771531294-0a01b7a73691',
  'si-curd-rice': '1696650334908-045403503cc9',

  'bi-hyderabadi-veg-dum': '1566749249285-1798d7a0e470',
  'bi-kathal-biryani': '1589302168068-964664d93dc0',
  'bi-paneer-biryani': '1727018877043-2b0372f64d20',
  'bi-chicken-biryani': '1589302168068-964664d93dc0',
  'bi-mirchi-salan': '1596797038530-2c107229654b',
  'bi-burani-raita': '1696650334908-045403503cc9',
  'bi-zafrani-kheer': '1515544645059-de313dd20a58',

  'ni-dal-makhani': '1668337624325-e49fd5bf1446',
  'ni-palak-paneer': '1546069901-ba9599a7e63c',
  'ni-kadai-paneer': '1565557623262-b51c2513a641',
  'ni-rajma': '1680993032090-1ef7ea9b51e5',
  'ni-chole': '1734770931927-6410f9a64832',
  'ni-naan-basket': '1567337710282-00832b415979',
  'ni-tandoori-mushroom': '1762631884998-05cb22996fb2',

  'bg-luchi-cholar-dal': '1517244683847-7456b63c5969',
  'bg-shukto': '1626500155537-93690c24099e',
  'bg-begun-bhaja': '1615468652698-593e004f5c31',
  'bg-alur-dom': '1746386947245-193b7af0bb8e',
  'bg-moong-dal': '1668337624325-e49fd5bf1446',
  'bg-kosha-vegetable': '1565557623262-b51c2513a641',
  'bg-mishti-doi': '1758910536889-43ce7b3199fd',
  'bg-sandesh': '1758910536889-43ce7b3199fd',
  'bg-aam-pora-shorbot': '1600271886732-f6ece4583126',

  'rj-dal-baati': '1728910156510-77488f19b152',
  'rj-gatte': '1631452180539-96aca7d48617',
  'rj-ker-sangri': '1546069901-ba9599a7e63c',
  'rj-kadhi': '1626500154744-e4b394ffea16',
  'rj-bajra-roti': '1561043433-aaf1269e2ea5',
  'rj-mawa-kachori': '1563805042-7684c57b52dd',
  'rj-gud-raita': '1558113583-d75f23fcb8a9',

  'go-sol-kadhi': '1618449840665-9ed506d73a34',
  'go-xacuti': '1596797038530-2c107229654b',
  'go-cafreal': '1546069901-ba9599a7e63c',
  'go-coconut-veg': '1727404496374-21f174663abb',
  'go-sannas': '1585937421612-70a008356fbe',
  'go-bebinca': '1758910536889-43ce7b3199fd',
  'go-feni-spritz': '1668236543090-82eba5ee5976',

  'sc-jalebi-rabri': '1563805042-7684c57b52dd',
  'si-filter-coffee': '1609670438772-9cf3afc5052b',
  'si-payasam': '1725483990257-59313381ad1f',
  'ni-phirni': '1515544645059-de313dd20a58',
  'ni-masala-buttermilk': '1558113583-d75f23fcb8a9',

  'ff-fried-chicken-6pc': '1426869981800-95ebf51ce900',
  'ff-chicken-tenders': '1586793783658-261cddf883ef',
  'ff-classic-fries': '1518013431117-eb1465fa5752',
  'ff-onion-rings': '1639024471283-03518883512d',
  'ff-cheesy-garlic-bread': '1619535860434-ba1d8fa12536',
  'ff-classic-cheeseburger': '1568901346375-23c9450c58cd',
  'ff-double-stack-burger': '1572802419224-296b0aeee0d9',
  'ff-veg-crunch-burger': '1603064752734-4c48eff53d05',
  'ff-crispy-chicken-sandwich': '1703219342329-fce8488cf443',
  'ff-pepperoni-pizza-medium': '1692737580547-b45bb4a02356',
  'ff-margherita-pizza-medium': '1628840042765-356cda07504e',
  'ff-cheese-pizza-slice-meal': '1609795829951-325b91a41471',
  'ff-veggie-sub-footlong': '1496113269490-84ffe1a410cb',
  'ff-grilled-chicken-sub-footlong': '1676300184084-de35d56a9a70',
  'ff-chocolate-brownie': '1636743715220-d8f8dd900b87',
  'ff-milkshake': '1572490122747-3968b75cc699',
  'ff-soft-drink': '1629186235045-80d4147d90dc',
}

/**
 * @param {string} dishKey
 */
export function foodMenuImgForDishKey(dishKey) {
  const tail = MENU_DISH_PHOTO_TAIL[dishKey]
  if (!tail) {
    throw new Error(`Missing food photo tail for dish key: ${dishKey}`)
  }
  return foodMenuImg(tail)
}
