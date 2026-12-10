/**
 * La Afffair's food menu exactly as published on laafffair.com/our-menu — 28 page
 * scans. Dishes and prices stay on the original pages; this index only records
 * which section each page holds and dish names printed on it, so guests can search.
 */

const WP = 'https://laafffair.com/wp-content/uploads/2025/05'

export type MenuGroup = 'Starters' | 'Continental' | 'Asian' | 'Sizzlers' | 'Indian' | 'Dessert'

export type MenuPage = {
  n: number
  title: string
  group: MenuGroup | null
  keywords: string[]
}

export const MENU_GROUPS: MenuGroup[] = ['Starters', 'Continental', 'Asian', 'Sizzlers', 'Indian', 'Dessert']

export const MENU_PAGES: MenuPage[] = [
  { n: 1, title: 'Food Menu', group: null, keywords: ['cover'] },
  { n: 2, title: 'Soup', group: 'Starters', keywords: ['burnt garlic', 'hot & sour', 'manchow', 'tomato basil', 'mushroom cappuccino', 'broccoli'] },
  { n: 3, title: 'Salad', group: 'Starters', keywords: ['caesar', 'thai orange', 'mexican salad', 'pesto salad', 'fattoush', 'green salad'] },
  { n: 4, title: 'Bar Nibbles', group: 'Starters', keywords: ['papad', 'onion rings', 'masala peanut', 'paneer satay', 'sweet corn chat', 'bhel', 'chana', 'matar'] },
  { n: 5, title: 'Appetizers', group: 'Starters', keywords: ['french fries', 'peri-peri', 'nachos', 'cheesy pops', 'potato wedges', 'hummus'] },
  { n: 6, title: 'Appetizers, continued', group: 'Starters', keywords: ['quesadilla', 'cigar roll', 'chicken sate', 'chicken tender', 'fish & chips', 'fish orly'] },
  { n: 7, title: 'Open Toast & Bruschetta', group: 'Continental', keywords: ['toast', 'bruschetta', 'cheese toast', 'paneer tikka'] },
  { n: 8, title: 'Sandwiches (Jumbo Bread)', group: 'Continental', keywords: ['sandwich', 'achari paneer', 'pesto', 'hunter chicken', 'sriracha'] },
  { n: 9, title: 'Hand Tossed Pizza', group: 'Continental', keywords: ['pizza', 'margherita', 'farmhouse', 'peri peri paneer'] },
  { n: 10, title: 'Hand Tossed Pizza, continued', group: 'Continental', keywords: ['pizza', 'tandoori chicken', 'bbq chicken', 'meat lover'] },
  { n: 11, title: 'Home Made Big Pocket Garlic Bread', group: 'Continental', keywords: ['garlic bread', 'mozzarella', 'four pepper'] },
  { n: 12, title: 'Pasta / Lasagne & Cannelloni', group: 'Continental', keywords: ['pasta', 'arrabbiata', 'alfredo', 'spaghetti', 'mac & cheese', 'cannelloni', 'lasagne', 'bolognese'] },
  { n: 13, title: 'Mexican Bowls, Arabic Bowl & Western Main Course', group: 'Continental', keywords: ['rice bowl', 'fajita', 'arabic', 'zaatar', 'grilled chicken', 'steak'] },
  { n: 14, title: 'Chinese / Asian Journey — Momos', group: 'Asian', keywords: ['momos', 'dumplings', 'tibetan', 'schezwan', 'kurkure', 'tandoori momos'] },
  { n: 15, title: 'Appetizers Veg / Non Veg', group: 'Asian', keywords: ['chilli potato', 'salt & pepper', 'crispy mushroom', 'lotus stem', 'spring roll', 'manchurian', 'chilli paneer', 'chilli chicken'] },
  { n: 16, title: 'Asian Appetizers, continued', group: 'Asian', keywords: ['chicken lollipop', 'drums of heaven', 'thai basil fish', 'chicken wings', 'garlic chicken'] },
  { n: 17, title: 'Noodles and Rice / Asian Main Curry', group: 'Asian', keywords: ['hakka noodles', 'fried rice', 'stir fried vegetable', 'kung pao', 'manchurian gravy'] },
  { n: 18, title: 'Asian Main Curry, continued', group: 'Asian', keywords: ['chilli paneer gravy', 'thai green curry', 'thai red curry', 'american chopsuey', 'dragon chopsuey'] },
  { n: 19, title: 'Sizzlers', group: 'Sizzlers', keywords: ['sizzler', 'chinese affair', 'delhi', 'lucknowi', 'cottage al pesto', 'pollo forte', 'celebration'] },
  { n: 20, title: 'Indian Kabab and Curry Express', group: 'Indian', keywords: ['paneer tikka', 'malai paneer', 'aloo', 'dahi ke sholay', 'tiranga', 'soya chaap'] },
  { n: 21, title: 'Indian Kababs, continued', group: 'Indian', keywords: ['soya chaap', 'tandoori mushroom', 'tandoori chicken', 'afghani chicken', 'chicken tikka'] },
  { n: 22, title: 'Indian Kababs, continued', group: 'Indian', keywords: ['malai tikka', 'seekh kebab', 'amritsari fish', 'mutton seekh'] },
  { n: 23, title: 'Dal', group: 'Indian', keywords: ['dal', 'tadka', 'dal makhani', 'dal bukhara'] },
  { n: 24, title: 'Large Plate Indian Curry', group: 'Indian', keywords: ['malai kofta', 'paneer butter masala', 'kadhai paneer', 'mix veg', 'paneer'] },
  { n: 25, title: 'Indian Curry, continued', group: 'Indian', keywords: ['chole', 'mushroom do pyaza', 'butter chicken', 'murg makhanwala', 'chicken curry', 'kadhai chicken'] },
  { n: 26, title: 'Indian Curry · Rice / Biryani / Raita', group: 'Indian', keywords: ['rogan josh', 'mutton', 'steamed rice', 'jeera rice', 'biryani', 'raita'] },
  { n: 27, title: 'Bread Basket', group: 'Indian', keywords: ['roti', 'naan', 'butter naan', 'garlic naan', 'laccha paratha', 'missi roti', 'kulcha'] },
  { n: 28, title: 'Dessert', group: 'Dessert', keywords: ['gulab jamun', 'brownie', 'waffles', 'ice cream', 'kulfi'] },
]

export function pageSrc(n: number, size: 'thumb' | 'full' = 'thumb') {
  const id = String(n).padStart(4, '0')
  return size === 'thumb' ? `${WP}/Menu_page-${id}-430x600.jpg` : `${WP}/Menu_page-${id}-1101x1536.jpg`
}

export const MENU_NOTE = 'Government taxes as applicable. We levy a 5% service charge.'
