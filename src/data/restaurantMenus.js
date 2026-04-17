import { restaurants } from './restaurants'
import { foodMenuImgForDishKey } from './menuFoodPhotos'

/**
 * Canonical dishes: the same `dishKey` always maps to the same image (and copy).
 *
 * @typedef {{ name: string, price: number, description: string, image: string }} DishTemplate
 * @type {Record<string, DishTemplate>}
 */
export const MENU_DISH_CATALOG = {
  samosa: {
    name: 'Samosa (2 pcs)',
    price: 60,
    description:
      'Crisp fried pastries with spiced potato and peas, served with tangy tamarind and mint chutney.',
    image: foodMenuImgForDishKey('samosa'),
  },
  pakora: {
    name: 'Mixed Pakora Basket',
    price: 120,
    description:
      'Assorted onion, spinach, and paneer fritters in seasoned chickpea batter, with green chutney.',
    image: foodMenuImgForDishKey('pakora'),
  },
  'papdi-chaat': {
    name: 'Papdi Chaat',
    price: 95,
    description:
      'Crisp papdi layered with potato, chickpeas, yogurt, chutneys, and sev — sweet, tangy, and spicy.',
    image: foodMenuImgForDishKey('papdi-chaat'),
  },
  'veg-cutlet': {
    name: 'Vegetable Cutlet (2 pcs)',
    price: 85,
    description:
      'Shallow-fried patties of mixed vegetables and spices, with ketchup and mustard on the side.',
    image: foodMenuImgForDishKey('veg-cutlet'),
  },
  'tomato-shorba': {
    name: 'Tomato Shorba',
    price: 75,
    description:
      'Light spiced tomato soup tempered with curry leaves and cumin — a warm start to the meal.',
    image: foodMenuImgForDishKey('tomato-shorba'),
  },
  'dal-tadka': {
    name: 'Dal Tadka',
    price: 165,
    description:
      'Yellow lentils simmered and finished with garlic, cumin, and red-chili tadka.',
    image: foodMenuImgForDishKey('dal-tadka'),
  },
  'paneer-butter-masala': {
    name: 'Paneer Butter Masala',
    price: 245,
    description:
      'Soft paneer in a rich tomato-cashew gravy with butter and fenugreek — pairs well with naan.',
    image: foodMenuImgForDishKey('paneer-butter-masala'),
  },
  'veg-biryani': {
    name: 'Veg Dum Biryani',
    price: 220,
    description:
      'Fragrant basmati layered with vegetables and whole spices, slow-cooked with saffron and fried onions.',
    image: foodMenuImgForDishKey('veg-biryani'),
  },
  'chana-masala': {
    name: 'Chana Masala',
    price: 175,
    description:
      'Chickpeas in a robust onion-tomato masala with amchur and garam masala — hearty and tangy.',
    image: foodMenuImgForDishKey('chana-masala'),
  },
  'mixed-veg': {
    name: 'Mixed Vegetable Curry',
    price: 195,
    description:
      'Seasonal vegetables in a medium-spiced gravy with ginger, tomatoes, and a touch of cream.',
    image: foodMenuImgForDishKey('mixed-veg'),
  },
  'gulab-jamun': {
    name: 'Gulab Jamun (2 pcs)',
    price: 70,
    description:
      'Milk-solid dumplings soaked in cardamom rose syrup — served warm.',
    image: foodMenuImgForDishKey('gulab-jamun'),
  },
  'masala-chai': {
    name: 'Masala Chai',
    price: 40,
    description:
      'Strong Assam tea brewed with ginger, cardamom, and cloves — sweetened to taste.',
    image: foodMenuImgForDishKey('masala-chai'),
  },
  'sweet-lassi': {
    name: 'Sweet Lassi',
    price: 90,
    description:
      'Chilled yogurt drink whisked with sugar and a hint of cardamom.',
    image: foodMenuImgForDishKey('sweet-lassi'),
  },
  'malai-kulfi': {
    name: 'Malai Kulfi on Stick',
    price: 85,
    description:
      'Dense reduced-milk ice cream with pistachios and saffron — classic Indian dessert.',
    image: foodMenuImgForDishKey('malai-kulfi'),
  },
  'nimbu-soda': {
    name: 'Nimbu Soda (sweet & salted)',
    price: 55,
    description:
      'Sparkling lemon refresher with roasted cumin and black salt — perfect with spicy food.',
    image: foodMenuImgForDishKey('nimbu-soda'),
  },

  'sc-pani-puri': {
    name: 'Pani Puri (8 pcs)',
    price: 90,
    description:
      'Crisp puris filled with spiced potato, chana, and tangy mint–tamarind pani — assembled at the table.',
    image: foodMenuImgForDishKey('sc-pani-puri'),
  },
  'sc-bhel-puri': {
    name: 'Bhel Puri',
    price: 85,
    description:
      'Puffed rice with sev, peanuts, potato, onion, and chutneys — crunchy Mumbai-style snack.',
    image: foodMenuImgForDishKey('sc-bhel-puri'),
  },
  'sc-sev-puri': {
    name: 'Sev Puri',
    price: 95,
    description:
      'Flat puris topped with potato, chutneys, yogurt, and a heap of fine sev.',
    image: foodMenuImgForDishKey('sc-sev-puri'),
  },
  'sc-ragda-pattice': {
    name: 'Ragda Pattice',
    price: 110,
    description:
      'Potato patties on white peas ragda, finished with chutneys, onion, and sev.',
    image: foodMenuImgForDishKey('sc-ragda-pattice'),
  },
  'sc-dahi-bhalla': {
    name: 'Dahi Bhalla',
    price: 100,
    description:
      'Soft lentil dumplings in chilled sweet yogurt with tamarind and green chutney.',
    image: foodMenuImgForDishKey('sc-dahi-bhalla'),
  },
  'sc-aloo-tikki': {
    name: 'Aloo Tikki Chaat',
    price: 95,
    description:
      'Crisp potato patties with chana, yogurt, chutneys, and spices — street-style.',
    image: foodMenuImgForDishKey('sc-aloo-tikki'),
  },
  'sc-kachori-plate': {
    name: 'Khasta Kachori (2 pcs)',
    price: 88,
    description:
      'Flaky shells with spiced moong filling, served with potato curry and chutney.',
    image: foodMenuImgForDishKey('sc-kachori-plate'),
  },

  'si-idli-sambar': {
    name: 'Idli Sambar (4 pcs)',
    price: 95,
    description:
      'Steamed rice cakes with piping-hot sambar and coconut chutney.',
    image: foodMenuImgForDishKey('si-idli-sambar'),
  },
  'si-medu-vada': {
    name: 'Medu Vada (2 pcs)',
    price: 85,
    description:
      'Crisp lentil donuts with fresh coconut chutney and sambar dip.',
    image: foodMenuImgForDishKey('si-medu-vada'),
  },
  'si-masala-dosa': {
    name: 'Masala Dosa',
    price: 145,
    description:
      'Golden rice-lentil crepe with spiced potato masala inside — classic tiffin favourite.',
    image: foodMenuImgForDishKey('si-masala-dosa'),
  },
  'si-onion-uttapam': {
    name: 'Onion Uttapam',
    price: 135,
    description:
      'Thick rice pancake topped with onion, tomato, and mild spices — soft in the middle.',
    image: foodMenuImgForDishKey('si-onion-uttapam'),
  },
  'si-pesarattu': {
    name: 'Pesarattu with Ginger Chutney',
    price: 125,
    description:
      'Moong dal crepe from Andhra, crisp at the edges with green chilli heat.',
    image: foodMenuImgForDishKey('si-pesarattu'),
  },
  'si-lemon-rice': {
    name: 'Lemon Rice Bowl',
    price: 115,
    description:
      'Tempered rice with lemon, peanuts, and curry leaves — light and tangy.',
    image: foodMenuImgForDishKey('si-lemon-rice'),
  },
  'si-curd-rice': {
    name: 'Thayir Sadam (Curd Rice)',
    price: 105,
    description:
      'Chilled yogurt rice with mustard tempering and pickle on the side.',
    image: foodMenuImgForDishKey('si-curd-rice'),
  },

  'bi-hyderabadi-veg-dum': {
    name: 'Hyderabadi Veg Dum Biryani',
    price: 235,
    description:
      'Layered basmati with vegetables, fried onion, mint, and dum-sealed aroma.',
    image: foodMenuImgForDishKey('bi-hyderabadi-veg-dum'),
  },
  'bi-kathal-biryani': {
    name: 'Kathal (Jackfruit) Biryani',
    price: 225,
    description:
      'Young jackfruit cooked like meaty korma, layered with rice and whole spices.',
    image: foodMenuImgForDishKey('bi-kathal-biryani'),
  },
  'bi-paneer-biryani': {
    name: 'Paneer Tikka Biryani',
    price: 255,
    description:
      'Smoky paneer tikka folded into spiced rice with raita on the side.',
    image: foodMenuImgForDishKey('bi-paneer-biryani'),
  },
  'bi-chicken-biryani': {
    name: 'Hyderabadi Chicken Dum Biryani',
    price: 289,
    description:
      'Bone-in chicken marinated in yogurt and red chilli, layered with fragrant basmati and slow dum-cooked — bold, aromatic heat.',
    image: foodMenuImgForDishKey('bi-chicken-biryani'),
  },
  'bi-mirchi-salan': {
    name: 'Mirchi Salan',
    price: 95,
    description:
      'Hyderabadi peanut–sesame gravy with mild chillies — classic biryani partner.',
    image: foodMenuImgForDishKey('bi-mirchi-salan'),
  },
  'bi-burani-raita': {
    name: 'Burani Raita',
    price: 65,
    description:
      'Garlic-forward yogurt whisked smooth — cools spice from the pot.',
    image: foodMenuImgForDishKey('bi-burani-raita'),
  },
  'bi-zafrani-kheer': {
    name: 'Zafrani Kheer',
    price: 95,
    description:
      'Slow-cooked rice pudding with saffron, nuts, and rose — royal finish.',
    image: foodMenuImgForDishKey('bi-zafrani-kheer'),
  },

  'ni-dal-makhani': {
    name: 'Dal Makhani',
    price: 195,
    description:
      'Black lentils simmered overnight with butter, cream, and kasuri methi.',
    image: foodMenuImgForDishKey('ni-dal-makhani'),
  },
  'ni-palak-paneer': {
    name: 'Palak Paneer',
    price: 235,
    description:
      'Paneer in silky spinach puree with garlic and mild spices.',
    image: foodMenuImgForDishKey('ni-palak-paneer'),
  },
  'ni-kadai-paneer': {
    name: 'Kadai Paneer',
    price: 245,
    description:
      'Paneer with capsicum in thick onion-tomato masala, finished in the kadai.',
    image: foodMenuImgForDishKey('ni-kadai-paneer'),
  },
  'ni-rajma': {
    name: 'Rajma Masala',
    price: 175,
    description:
      'Punjabi-style kidney beans in onion gravy — homestyle and hearty.',
    image: foodMenuImgForDishKey('ni-rajma'),
  },
  'ni-chole': {
    name: 'Pindi Chole',
    price: 165,
    description:
      'Dark chickpeas with whole spices and tea undertone — Amritsari style.',
    image: foodMenuImgForDishKey('ni-chole'),
  },
  'ni-naan-basket': {
    name: 'Naan Basket (2 pcs)',
    price: 80,
    description:
      'Butter naan and garlic naan from the tandoor — hot and blistered.',
    image: foodMenuImgForDishKey('ni-naan-basket'),
  },
  'ni-tandoori-mushroom': {
    name: 'Tandoori Mushroom',
    price: 195,
    description:
      'Button mushrooms marinated in yogurt and spices, charred in the tandoor.',
    image: foodMenuImgForDishKey('ni-tandoori-mushroom'),
  },

  'bg-luchi-cholar-dal': {
    name: 'Luchi with Cholar Dal',
    price: 155,
    description:
      'Fluffy fried bread with Bengal gram dal sweetened lightly with coconut.',
    image: foodMenuImgForDishKey('bg-luchi-cholar-dal'),
  },
  'bg-shukto': {
    name: 'Shukto',
    price: 145,
    description:
      'Bitter-sweet medley of vegetables in poppy-mustard gravy — traditional starter course.',
    image: foodMenuImgForDishKey('bg-shukto'),
  },
  'bg-begun-bhaja': {
    name: 'Begun Bhaja',
    price: 95,
    description:
      'Crisp fried aubergine slices dusted with rice flour and turmeric.',
    image: foodMenuImgForDishKey('bg-begun-bhaja'),
  },
  'bg-alur-dom': {
    name: 'Alur Dom',
    price: 165,
    description:
      'Baby potatoes in nigella-scented gravy — mild and comforting.',
    image: foodMenuImgForDishKey('bg-alur-dom'),
  },
  'bg-moong-dal': {
    name: 'Bhaja Moong Dal',
    price: 125,
    description:
      'Dry-roasted moong with seasonal vegetables — light everyday dal.',
    image: foodMenuImgForDishKey('bg-moong-dal'),
  },
  'bg-kosha-vegetable': {
    name: 'Vegetable Kosha',
    price: 205,
    description:
      'Slow-cooked mixed veg in reduced onion gravy — inspired by Kolkata kosha.',
    image: foodMenuImgForDishKey('bg-kosha-vegetable'),
  },
  'bg-mishti-doi': {
    name: 'Mishti Doi',
    price: 75,
    description:
      'Caramelised yogurt set in earthen pots — Bengali classic sweet.',
    image: foodMenuImgForDishKey('bg-mishti-doi'),
  },
  'bg-sandesh': {
    name: 'Sandesh (2 pcs)',
    price: 85,
    description:
      'Fresh chhena sweetened lightly with cardamom — delicate and milky.',
    image: foodMenuImgForDishKey('bg-sandesh'),
  },
  'bg-aam-pora-shorbot': {
    name: 'Aam Pora Sharbat',
    price: 70,
    description:
      'Smoked raw mango cooler with black salt — summer relief.',
    image: foodMenuImgForDishKey('bg-aam-pora-shorbot'),
  },

  'rj-dal-baati': {
    name: 'Dal Baati Churma (mini thali)',
    price: 265,
    description:
      'Baked wheat baati cracked over panchmel dal with sweet churma crumble.',
    image: foodMenuImgForDishKey('rj-dal-baati'),
  },
  'rj-gatte': {
    name: 'Gatte ki Sabzi',
    price: 185,
    description:
      'Gram flour dumplings in spiced yogurt gravy — Marwari comfort food.',
    image: foodMenuImgForDishKey('rj-gatte'),
  },
  'rj-ker-sangri': {
    name: 'Ker Sangri',
    price: 195,
    description:
      'Desert beans and berries stir-fried with mango pickle masala.',
    image: foodMenuImgForDishKey('rj-ker-sangri'),
  },
  'rj-kadhi': {
    name: 'Rajasthani Kadhi',
    price: 155,
    description:
      'Gram flour kadhi with pakoras — tangy and served with rice.',
    image: foodMenuImgForDishKey('rj-kadhi'),
  },
  'rj-bajra-roti': {
    name: 'Bajra Roti with Lasun Chutney',
    price: 145,
    description:
      'Pearl millet flatbread with fiery garlic chutney — winter favourite.',
    image: foodMenuImgForDishKey('rj-bajra-roti'),
  },
  'rj-mawa-kachori': {
    name: 'Mawa Kachori (sweet)',
    price: 95,
    description:
      'Flaky kachori stuffed with mawa and nuts, dipped in light sugar syrup.',
    image: foodMenuImgForDishKey('rj-mawa-kachori'),
  },
  'rj-gud-raita': {
    name: 'Gud (Jaggery) Chaas',
    price: 55,
    description:
      'Buttermilk touched with jaggery and cumin — balances spicy mains.',
    image: foodMenuImgForDishKey('rj-gud-raita'),
  },

  'go-sol-kadhi': {
    name: 'Sol Kadhi',
    price: 85,
    description:
      'Kokum and coconut milk drink — tart, pink, and cooling.',
    image: foodMenuImgForDishKey('go-sol-kadhi'),
  },
  'go-xacuti': {
    name: 'Mushroom Xacuti',
    price: 225,
    description:
      'Forest mushrooms in roasted coconut–spice paste — Goan Catholic style.',
    image: foodMenuImgForDishKey('go-xacuti'),
  },
  'go-cafreal': {
    name: 'Paneer Cafreal',
    price: 235,
    description:
      'Coriander–mint green masala grilled paneer — influenced by Goan cafreal.',
    image: foodMenuImgForDishKey('go-cafreal'),
  },
  'go-coconut-veg': {
    name: 'Vegetable Xitti Kodi',
    price: 205,
    description:
      'Mixed vegetables in coconut curry with kokum sourness.',
    image: foodMenuImgForDishKey('go-coconut-veg'),
  },
  'go-sannas': {
    name: 'Sannas (2 pcs)',
    price: 75,
    description:
      'Steamed rice cakes with a hint of coconut toddy flavour — soft and fluffy.',
    image: foodMenuImgForDishKey('go-sannas'),
  },
  'go-bebinca': {
    name: 'Bebinca (slice)',
    price: 95,
    description:
      'Layered coconut–eggless custard cake — Goan festive dessert.',
    image: foodMenuImgForDishKey('go-bebinca'),
  },
  'go-feni-spritz': {
    name: 'Kokum & Soda',
    price: 60,
    description:
      'Sparkling kokum sharbat with a pinch of salt — beach-shack style.',
    image: foodMenuImgForDishKey('go-feni-spritz'),
  },

  'sc-jalebi-rabri': {
    name: 'Mini Jalebi with Rabri',
    price: 110,
    description:
      'Hot jalebi coils with thickened milk rabri — indulgent street dessert.',
    image: foodMenuImgForDishKey('sc-jalebi-rabri'),
  },
  'si-filter-coffee': {
    name: 'Filter Kaapi (decoction)',
    price: 50,
    description:
      'South Indian drip coffee with frothy milk — strong and aromatic.',
    image: foodMenuImgForDishKey('si-filter-coffee'),
  },
  'si-payasam': {
    name: 'Paruppu Payasam',
    price: 80,
    description:
      'Lentil and jaggery pudding with coconut milk and ghee.',
    image: foodMenuImgForDishKey('si-payasam'),
  },
  'ni-phirni': {
    name: 'Kesar Phirni',
    price: 90,
    description:
      'Ground rice pudding set in clay bowls with saffron and nuts.',
    image: foodMenuImgForDishKey('ni-phirni'),
  },
  'ni-masala-buttermilk': {
    name: 'Masala Chaas',
    price: 45,
    description:
      'Spiced buttermilk with roasted cumin and mint — North Indian table staple.',
    image: foodMenuImgForDishKey('ni-masala-buttermilk'),
  },

  'ff-fried-chicken-6pc': {
    name: 'Crispy Fried Chicken (6 pc)',
    price: 399,
    description:
      'Bone-in pieces with seasoned flour coating, fried golden — best with dipping sauces.',
    image: foodMenuImgForDishKey('ff-fried-chicken-6pc'),
  },
  'ff-chicken-tenders': {
    name: 'Chicken Tenders (5 pc)',
    price: 279,
    description: 'Strips of white meat in a crunchy crumb coat, served with honey-mustard or BBQ dip.',
    image: foodMenuImgForDishKey('ff-chicken-tenders'),
  },
  'ff-classic-fries': {
    name: 'Classic French Fries',
    price: 99,
    description: 'Salted potato fries, crisp outside and fluffy inside — perfect on the side.',
    image: foodMenuImgForDishKey('ff-classic-fries'),
  },
  'ff-onion-rings': {
    name: 'Onion Rings (8 pc)',
    price: 129,
    description: 'Beer-battered onion rings fried until crisp, with ketchup or ranch.',
    image: foodMenuImgForDishKey('ff-onion-rings'),
  },
  'ff-cheesy-garlic-bread': {
    name: 'Cheesy Garlic Bread (6 pcs)',
    price: 149,
    description: 'Toasted bread sticks with garlic butter and melted mozzarella.',
    image: foodMenuImgForDishKey('ff-cheesy-garlic-bread'),
  },
  'ff-classic-cheeseburger': {
    name: 'Classic Cheeseburger Meal',
    price: 199,
    description: 'Beef-style patty with cheese, lettuce, tomato, and house sauce in a sesame bun.',
    image: foodMenuImgForDishKey('ff-classic-cheeseburger'),
  },
  'ff-double-stack-burger': {
    name: 'Double Stack Burger Meal',
    price: 279,
    description: 'Two patties, double cheese, pickles, and special sauce — comes with fries and a drink.',
    image: foodMenuImgForDishKey('ff-double-stack-burger'),
  },
  'ff-veg-crunch-burger': {
    name: 'Veg Crunch Burger Meal',
    price: 189,
    description: 'Crispy veg patty with lettuce, cheese, and tangy mayo-style sauce in a soft bun.',
    image: foodMenuImgForDishKey('ff-veg-crunch-burger'),
  },
  'ff-crispy-chicken-sandwich': {
    name: 'Crispy Chicken Sandwich Meal',
    price: 249,
    description: 'Fried chicken fillet with pickles and mayo on a brioche-style bun, with fries.',
    image: foodMenuImgForDishKey('ff-crispy-chicken-sandwich'),
  },
  'ff-pepperoni-pizza-medium': {
    name: 'Pepperoni Pizza (medium)',
    price: 449,
    description: 'Thin-crust pizza with tomato sauce, mozzarella, and pepperoni — baked hot.',
    image: foodMenuImgForDishKey('ff-pepperoni-pizza-medium'),
  },
  'ff-margherita-pizza-medium': {
    name: 'Margherita Pizza (medium)',
    price: 379,
    description: 'Classic cheese and tomato pizza with fresh basil notes — vegetarian.',
    image: foodMenuImgForDishKey('ff-margherita-pizza-medium'),
  },
  'ff-cheese-pizza-slice-meal': {
    name: 'Cheese Burst Pizza (medium)',
    price: 429,
    description: 'Loaded mozzarella on a hand-stretched base — great for sharing.',
    image: foodMenuImgForDishKey('ff-cheese-pizza-slice-meal'),
  },
  'ff-veggie-sub-footlong': {
    name: 'Veggie Delite Sub (footlong)',
    price: 229,
    description: 'Loaded sub with mixed salad veg, cheese, and choice of sauces — vegetarian.',
    image: foodMenuImgForDishKey('ff-veggie-sub-footlong'),
  },
  'ff-grilled-chicken-sub-footlong': {
    name: 'Grilled Chicken Sub (footlong)',
    price: 269,
    description: 'Sliced grilled chicken with lettuce, tomato, and your pick of dressings.',
    image: foodMenuImgForDishKey('ff-grilled-chicken-sub-footlong'),
  },
  'ff-chocolate-brownie': {
    name: 'Chocolate Brownie (2 pcs)',
    price: 99,
    description: 'Dense cocoa brownie squares — warm option on request.',
    image: foodMenuImgForDishKey('ff-chocolate-brownie'),
  },
  'ff-milkshake': {
    name: 'Thick Milkshake',
    price: 129,
    description: 'Cold blended shake — choose chocolate, strawberry, or vanilla.',
    image: foodMenuImgForDishKey('ff-milkshake'),
  },
  'ff-soft-drink': {
    name: 'Soft Drink (500 ml)',
    price: 69,
    description: 'Chilled cola or lemon-lime soda — pairs with any combo.',
    image: foodMenuImgForDishKey('ff-soft-drink'),
  },
}

/** @type {Record<string, { starters: string[], mains: string[], desserts: string[] }>} */
const DISH_POOLS_BY_CUISINE = {
  'street-chaat': {
    starters: [
      'sc-pani-puri',
      'papdi-chaat',
      'sc-bhel-puri',
      'sc-sev-puri',
      'sc-ragda-pattice',
      'sc-dahi-bhalla',
      'samosa',
      'sc-aloo-tikki',
      'sc-kachori-plate',
      'pakora',
    ],
    mains: [
      'veg-biryani',
      'chana-masala',
      'mixed-veg',
      'dal-tadka',
      'paneer-butter-masala',
      'ni-chole',
      'ni-rajma',
    ],
    desserts: [
      'sc-jalebi-rabri',
      'gulab-jamun',
      'masala-chai',
      'sweet-lassi',
      'nimbu-soda',
      'malai-kulfi',
    ],
  },
  'south-indian': {
    starters: [
      'si-idli-sambar',
      'si-medu-vada',
      'si-masala-dosa',
      'si-onion-uttapam',
      'si-pesarattu',
      'veg-cutlet',
      'tomato-shorba',
      'pakora',
    ],
    mains: [
      'si-lemon-rice',
      'si-curd-rice',
      'mixed-veg',
      'dal-tadka',
      'chana-masala',
      'veg-biryani',
      'paneer-butter-masala',
    ],
    desserts: [
      'si-payasam',
      'si-filter-coffee',
      'sweet-lassi',
      'masala-chai',
      'malai-kulfi',
      'gulab-jamun',
    ],
  },
  biryani: {
    starters: [
      'pakora',
      'veg-cutlet',
      'tomato-shorba',
      'samosa',
      'sc-dahi-bhalla',
      'ni-tandoori-mushroom',
    ],
    mains: [
      'bi-chicken-biryani',
      'bi-hyderabadi-veg-dum',
      'bi-kathal-biryani',
      'bi-paneer-biryani',
      'veg-biryani',
      'bi-mirchi-salan',
      'bi-burani-raita',
      'paneer-butter-masala',
      'chana-masala',
    ],
    desserts: [
      'bi-zafrani-kheer',
      'gulab-jamun',
      'sweet-lassi',
      'masala-chai',
      'malai-kulfi',
      'nimbu-soda',
    ],
  },
  'north-indian': {
    starters: [
      'samosa',
      'pakora',
      'veg-cutlet',
      'tomato-shorba',
      'ni-tandoori-mushroom',
      'papdi-chaat',
    ],
    mains: [
      'dal-tadka',
      'paneer-butter-masala',
      'ni-dal-makhani',
      'ni-palak-paneer',
      'ni-kadai-paneer',
      'chana-masala',
      'ni-rajma',
      'ni-chole',
      'mixed-veg',
      'veg-biryani',
    ],
    desserts: [
      'gulab-jamun',
      'ni-phirni',
      'sweet-lassi',
      'masala-chai',
      'malai-kulfi',
      'ni-masala-buttermilk',
      'nimbu-soda',
    ],
  },
  bengali: {
    starters: [
      'bg-begun-bhaja',
      'veg-cutlet',
      'tomato-shorba',
      'samosa',
      'pakora',
    ],
    mains: [
      'bg-luchi-cholar-dal',
      'bg-shukto',
      'bg-alur-dom',
      'bg-moong-dal',
      'bg-kosha-vegetable',
      'mixed-veg',
      'chana-masala',
    ],
    desserts: [
      'bg-mishti-doi',
      'bg-sandesh',
      'gulab-jamun',
      'masala-chai',
      'bg-aam-pora-shorbot',
      'sweet-lassi',
    ],
  },
  rajasthani: {
    starters: [
      'samosa',
      'pakora',
      'papdi-chaat',
      'veg-cutlet',
      'sc-kachori-plate',
    ],
    mains: [
      'rj-dal-baati',
      'rj-gatte',
      'rj-ker-sangri',
      'rj-kadhi',
      'rj-bajra-roti',
      'dal-tadka',
      'ni-rajma',
      'chana-masala',
    ],
    desserts: [
      'rj-mawa-kachori',
      'gulab-jamun',
      'sweet-lassi',
      'rj-gud-raita',
      'masala-chai',
      'malai-kulfi',
    ],
  },
  goan: {
    starters: [
      'go-sol-kadhi',
      'veg-cutlet',
      'pakora',
      'samosa',
      'tomato-shorba',
    ],
    mains: [
      'go-xacuti',
      'go-cafreal',
      'go-coconut-veg',
      'go-sannas',
      'mixed-veg',
      'veg-biryani',
      'chana-masala',
    ],
    desserts: [
      'go-bebinca',
      'go-feni-spritz',
      'gulab-jamun',
      'sweet-lassi',
      'masala-chai',
      'nimbu-soda',
    ],
  },
  'fast-food': {
    starters: [
      'ff-fried-chicken-6pc',
      'ff-chicken-tenders',
      'ff-classic-fries',
      'ff-onion-rings',
      'ff-cheesy-garlic-bread',
    ],
    mains: [
      'ff-classic-cheeseburger',
      'ff-double-stack-burger',
      'ff-veg-crunch-burger',
      'ff-crispy-chicken-sandwich',
      'ff-pepperoni-pizza-medium',
      'ff-margherita-pizza-medium',
      'ff-cheese-pizza-slice-meal',
      'ff-veggie-sub-footlong',
      'ff-grilled-chicken-sub-footlong',
    ],
    desserts: [
      'ff-chocolate-brownie',
      'ff-milkshake',
      'ff-soft-drink',
      'malai-kulfi',
      'gulab-jamun',
    ],
  },
}

const DEFAULT_CUISINE = 'north-indian'

const MENU_CATEGORY_META = [
  { id: 'starters', name: 'Starters & Snacks' },
  { id: 'mains', name: 'Mains & Curries' },
  { id: 'desserts-beverages', name: 'Desserts & Beverages' },
]

function numericSeed(str) {
  let h = 0
  for (let i = 0; i < str.length; i += 1) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

/**
 * Deterministic pick of `count` unique keys from `keys`.
 * @param {string[]} keys
 * @param {number} count
 * @param {number} seed
 */
function pickDistinctDishKeys(keys, count, seed) {
  const uniq = [...new Set(keys)]
  if (uniq.length <= count) return uniq

  const scored = uniq.map((k, i) => ({
    k,
    s: (numericSeed(k) + seed * (i + 17)) >>> 0,
  }))
  scored.sort((a, b) => a.s - b.s)
  return scored.slice(0, count).map((x) => x.k)
}

/**
 * @param {string} dishName
 */
function isVegDish(dishName) {
  const dish = String(dishName).toLowerCase()
  if (
    /\b(chicken|pepperoni|beef|bacon|mutton|fish)\b/.test(dish) ||
    dish.includes('cheeseburger') ||
    /\bhamburger\b/.test(dish) ||
    dish.includes('tenders') ||
    (dish.includes('burger') && !dish.includes('veg')) ||
    (dish.includes('sub') && dish.includes('chicken'))
  ) {
    return false
  }
  return (
    dish.includes('paneer') ||
    dish.includes('chana') ||
    dish.includes('rajma') ||
    dish.includes('chole') ||
    dish.includes('dal ') ||
    dish.startsWith('dal ') ||
    dish.includes('kadhi') ||
    dish.includes('bhatura') ||
    dish.includes('veg') ||
    dish.includes('margherita') ||
    dish.includes('fries') ||
    dish.includes('onion rings') ||
    dish.includes('garlic bread') ||
    dish.includes('brownie') ||
    dish.includes('milkshake') ||
    dish.includes('soft drink') ||
    dish.includes('lassi') ||
    dish.includes('kulfi') ||
    dish.includes('jamun') ||
    dish.includes('chai') ||
    dish.includes('soda') ||
    dish.includes('phirni') ||
    dish.includes('payasam') ||
    dish.includes('kheer') ||
    dish.includes('chaas') ||
    dish.includes('buttermilk') ||
    dish.includes('shorba') ||
    dish.includes('cutlet') ||
    dish.includes('idli') ||
    dish.includes('dosa') ||
    dish.includes('uttapam') ||
    dish.includes('coffee') ||
    dish.includes('naan') ||
    dish.includes('roti') ||
    dish.includes('paratha') ||
    dish.includes('poori') ||
    dish.includes('luchi') ||
    dish.includes('mushroom')
  )
}

/** @param {{ id: string, name: string, cuisine: string, image: string }} restaurant */
function buildHouseSpecialItem(restaurant) {
  const rid = String(restaurant.id)
  const shortHouse = restaurant.name.split(/[—–|]/)[0].trim()
  const tag =
    restaurant.cuisine.split(/[,&]/)[0]?.trim() ?? restaurant.cuisine
  const seed = numericSeed(rid)
  const price = 175 + (seed % 6) * 15
  const name = `${shortHouse} special`

  return {
    id: `${rid}:house-special`,
    name,
    price,
    description: `Signature pick from this kitchen — flavours tuned to ${tag}. Ask what the chef is plating today.`,
    image: restaurant.image,
    veg: isVegDish(name),
  }
}

/**
 * @param {string} restaurantId
 * @param {string} dishKey
 */
function menuItemFromCatalog(restaurantId, dishKey) {
  const dish = MENU_DISH_CATALOG[dishKey]
  return {
    id: `${restaurantId}:${dishKey}`,
    name: dish.name,
    price: dish.price,
    description: dish.description,
    image: dish.image,
    veg: isVegDish(dish.name),
  }
}

/**
 * @param {string} restaurantId
 * @param {string} dishKey
 */
export function catalogMenuItemForRestaurant(restaurantId, dishKey) {
  if (!MENU_DISH_CATALOG[dishKey]) return null
  return menuItemFromCatalog(restaurantId, dishKey)
}

/**
 * All catalog dish keys that can appear on menus for a cuisine slug (`cuisineCategory`).
 *
 * @param {string} [cuisineCategory]
 * @returns {string[]}
 */
export function getDishKeysForCuisineCategory(cuisineCategory) {
  const key =
    String(cuisineCategory ?? '').trim() || DEFAULT_CUISINE
  const pools =
    DISH_POOLS_BY_CUISINE[key] ?? DISH_POOLS_BY_CUISINE[DEFAULT_CUISINE]
  return [...new Set([...pools.starters, ...pools.mains, ...pools.desserts])]
}

/**
 * @typedef {{ id: string, name: string, price: number, description: string, image: string, veg: boolean }} MenuItem
 * @typedef {{ id: string, name: string, items: MenuItem[] }} MenuCategory
 * @typedef {{ restaurantId: string, categories: MenuCategory[] }} RestaurantMenu
 */

/**
 * @param {string} restaurantId
 * @returns {RestaurantMenu}
 */
export function getRestaurantMenu(restaurantId) {
  const rid = String(restaurantId).trim()
  const restaurant = restaurants.find((r) => String(r.id) === rid)
  const cuisineKey = restaurant?.cuisineCategory ?? DEFAULT_CUISINE
  const pools =
    DISH_POOLS_BY_CUISINE[cuisineKey] ?? DISH_POOLS_BY_CUISINE[DEFAULT_CUISINE]

  const seed = numericSeed(rid || '0')

  const starterCount = restaurant ? 4 : 5
  const starterKeys = pickDistinctDishKeys(pools.starters, starterCount, seed)
  const mainKeys = pickDistinctDishKeys(pools.mains, 5, seed + 101)
  const dessertKeys = pickDistinctDishKeys(pools.desserts, 5, seed + 307)

  const starterItems = restaurant
    ? [
        buildHouseSpecialItem(restaurant),
        ...starterKeys.map((k) => menuItemFromCatalog(rid, k)),
      ]
    : starterKeys.map((k) => menuItemFromCatalog(rid, k))

  return {
    restaurantId: rid,
    categories: [
      {
        id: MENU_CATEGORY_META[0].id,
        name: MENU_CATEGORY_META[0].name,
        items: starterItems,
      },
      {
        id: MENU_CATEGORY_META[1].id,
        name: MENU_CATEGORY_META[1].name,
        items: mainKeys.map((k) => menuItemFromCatalog(rid, k)),
      },
      {
        id: MENU_CATEGORY_META[2].id,
        name: MENU_CATEGORY_META[2].name,
        items: dessertKeys.map((k) => menuItemFromCatalog(rid, k)),
      },
    ],
  }
}

/**
 * Precomputed menus keyed by restaurant `id` (same ids as {@link restaurants}).
 *
 * @type {Record<string, RestaurantMenu>}
 */
export const restaurantMenusByRestaurantId = Object.fromEntries(
  restaurants.map((r) => [r.id, getRestaurantMenu(r.id)]),
)
