export type Category =
  | 'Fresh Vegetables'
  | 'Fresh Fruits'
  | 'Leafy & Herbs'
  | 'Exotic & Seasonal'
  | 'Raw & Essentials';

export type FilterCategory = 'All' | Category;

export type UnitOption = 'KG' | 'Box' | 'Bunch' | 'Dozen' | 'Piece' | 'Packet';

export interface CatalogItem {
  id: string;
  name: string;
  category: Category;
  icon: string;
  featured?: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  qty: number;
  unit: UnitOption;
}

export interface WhatsAppTarget {
  value: string;
  label: string;
}

export const FILTER_CATEGORIES: { label: string; value: FilterCategory }[] = [
  { label: 'All Items', value: 'All' },
  { label: 'Fresh Vegetables', value: 'Fresh Vegetables' },
  { label: 'Fresh Fruits', value: 'Fresh Fruits' },
  { label: 'Leafy & Herbs', value: 'Leafy & Herbs' },
  { label: 'Exotic & Seasonal', value: 'Exotic & Seasonal' },
  { label: 'Raw & Essentials', value: 'Raw & Essentials' },
];

export const UNIT_OPTIONS: UnitOption[] = [
  'KG',
  'Box',
  'Bunch',
  'Dozen',
  'Piece',
  'Packet',
];

export const WHATSAPP_TARGETS: WhatsAppTarget[] = [
  { value: '917892426567', label: 'Primary: +91 7892426567 (SSY Suppliers)' },
  { value: '917411919591', label: 'Secondary: +91 7411919591 (S.Y.S Shop)' },
  { value: '918861558941', label: 'Alternate: +91 8861558941 (S.Y.S Shop)' },
];

export const PRIMARY_PHONE = '7892426567';
export const PRIMARY_WA_NUMBER = '917892426567';
export const STORE_ADDRESS =
  "Shop No 11, Near Ahmed's Tandoor, Anepalya 1st Cross, Neelsandra, Shantinagar, Bengaluru - 560047";

const RAW_ITEMS: Omit<CatalogItem, 'id'>[] = [
  // Requested Additions (Featured)
  { name: 'Yellow Lemon', category: 'Fresh Fruits', icon: '🍋', featured: true },
  { name: 'Green Lemon', category: 'Fresh Fruits', icon: '🍋', featured: true },
  { name: 'Rocket Lettuce', category: 'Leafy & Herbs', icon: '🥬', featured: true },

  // Fresh Fruits
  { name: 'Apple', category: 'Fresh Fruits', icon: '🍎' },
  { name: 'Apple Indian', category: 'Fresh Fruits', icon: '🍎' },
  { name: 'Apple Washington', category: 'Fresh Fruits', icon: '🍎' },
  { name: 'Avocado (Butter Fruit)', category: 'Fresh Fruits', icon: '🥑' },
  { name: 'Banana', category: 'Fresh Fruits', icon: '🍌' },
  { name: 'Grapes Black', category: 'Fresh Fruits', icon: '🍇' },
  { name: 'Grapes Green', category: 'Fresh Fruits', icon: '🍇' },
  { name: 'Guava', category: 'Fresh Fruits', icon: '🍐' },
  { name: 'Mango', category: 'Fresh Fruits', icon: '🥭' },
  { name: 'Musk Melon', category: 'Fresh Fruits', icon: '🍈' },
  { name: 'Mosambi Regular', category: 'Fresh Fruits', icon: '🍊' },
  { name: 'Orange - Indian', category: 'Fresh Fruits', icon: '🍊' },
  { name: 'Orange - Australia - Citrus', category: 'Fresh Fruits', icon: '🍊' },
  { name: 'Papaya', category: 'Fresh Fruits', icon: '🥭' },
  { name: 'Pineapple', category: 'Fresh Fruits', icon: '🍍' },
  { name: 'Pomegranate (Anar)', category: 'Fresh Fruits', icon: '🍎' },
  { name: 'Strawberry', category: 'Fresh Fruits', icon: '🍓' },
  { name: 'Sweet Lime Mosambi', category: 'Fresh Fruits', icon: '🍊' },
  { name: 'Watermelon', category: 'Fresh Fruits', icon: '🍉' },

  // Fresh Vegetables
  { name: 'Baby Potato', category: 'Fresh Vegetables', icon: '🥔' },
  { name: 'Baba Potato', category: 'Fresh Vegetables', icon: '🥔' },
  { name: 'Potato Big', category: 'Fresh Vegetables', icon: '🥔' },
  { name: 'Onion Big', category: 'Fresh Vegetables', icon: '🧅' },
  { name: 'Sambar Onion', category: 'Fresh Vegetables', icon: '🧅' },
  { name: 'Tomato Big-Mid', category: 'Fresh Vegetables', icon: '🍅' },
  { name: 'Carrot Big', category: 'Fresh Vegetables', icon: '🥕' },
  { name: 'Beetroot', category: 'Fresh Vegetables', icon: '🍠' },
  { name: 'Radish', category: 'Fresh Vegetables', icon: '🥬' },
  { name: 'Red Radish', category: 'Fresh Vegetables', icon: '🥬' },
  { name: 'Sweet Potato', category: 'Fresh Vegetables', icon: '🍠' },
  { name: 'Okolkol (Turnip)', category: 'Fresh Vegetables', icon: '🥦' },
  { name: 'Cabbage', category: 'Fresh Vegetables', icon: '🥬' },
  { name: 'Cauliflower (Gobi)', category: 'Fresh Vegetables', icon: '🥦' },
  { name: 'Green Capsicum', category: 'Fresh Vegetables', icon: '🫑' },
  { name: 'Capsicum Green/Red/Yellow', category: 'Fresh Vegetables', icon: '🫑' },
  { name: 'Green Chilli', category: 'Fresh Vegetables', icon: '🌶️' },
  { name: 'Cucumber', category: 'Fresh Vegetables', icon: '🥒' },
  { name: 'Beans', category: 'Fresh Vegetables', icon: '🫛' },
  { name: 'Haricot Beans', category: 'Fresh Vegetables', icon: '🫛' },
  { name: 'Long Beans', category: 'Fresh Vegetables', icon: '🫛' },
  { name: 'Green Peas', category: 'Fresh Vegetables', icon: '🫛' },
  { name: 'Ladies Finger Small', category: 'Fresh Vegetables', icon: '🥬' },
  { name: 'Big Brinjal Bharta', category: 'Fresh Vegetables', icon: '🍆' },
  { name: 'Small Brinjal', category: 'Fresh Vegetables', icon: '🍆' },
  { name: 'Bitter Gourd', category: 'Fresh Vegetables', icon: '🥒' },
  { name: 'Bottle Gourd', category: 'Fresh Vegetables', icon: '🥒' },
  { name: 'Ridge Gourd', category: 'Fresh Vegetables', icon: '🥒' },
  { name: 'Snake Gourd', category: 'Fresh Vegetables', icon: '🥒' },
  { name: 'Parwal', category: 'Fresh Vegetables', icon: '🥒' },
  { name: 'Chowchow', category: 'Fresh Vegetables', icon: '🍐' },
  { name: 'Coccinea (Tondekayi)', category: 'Fresh Vegetables', icon: '🥒' },
  { name: 'Drumstick', category: 'Fresh Vegetables', icon: '🥬' },
  { name: 'White Pumpkin', category: 'Fresh Vegetables', icon: '🎃' },
  { name: 'Yellow Pumpkin', category: 'Fresh Vegetables', icon: '🎃' },

  // Leafy & Herbs
  { name: 'Banana Leaves', category: 'Leafy & Herbs', icon: '🌿' },
  { name: 'Basil Leaves', category: 'Leafy & Herbs', icon: '🌿' },
  { name: 'Bokchoy', category: 'Leafy & Herbs', icon: '🥬' },
  { name: 'Celery', category: 'Leafy & Herbs', icon: '🥬' },
  { name: 'Chinese Cabbage', category: 'Leafy & Herbs', icon: '🥬' },
  { name: 'Coriander', category: 'Leafy & Herbs', icon: '🌿' },
  { name: 'Curry Leaves', category: 'Leafy & Herbs', icon: '🌿' },
  { name: 'Dill Leaves', category: 'Leafy & Herbs', icon: '🌿' },
  { name: 'Green Leaves', category: 'Leafy & Herbs', icon: '🥬' },
  { name: 'Iceberg Lettuce', category: 'Leafy & Herbs', icon: '🥬' },
  { name: 'Lemon Grass', category: 'Leafy & Herbs', icon: '🌿' },
  { name: 'Lettuce Green/Red', category: 'Leafy & Herbs', icon: '🥬' },
  { name: 'Mint Leaves', category: 'Leafy & Herbs', icon: '🌿' },
  { name: 'Parsley', category: 'Leafy & Herbs', icon: '🌿' },
  { name: 'Romaine Lettuce', category: 'Leafy & Herbs', icon: '🥬' },
  { name: 'Rosemary', category: 'Leafy & Herbs', icon: '🌿' },
  { name: 'Spinach (Palak)', category: 'Leafy & Herbs', icon: '🥬' },
  { name: 'Spring Onion', category: 'Leafy & Herbs', icon: '🧅' },
  { name: 'Thyme', category: 'Leafy & Herbs', icon: '🌿' },

  // Exotic & Seasonal
  { name: 'Asparagus', category: 'Exotic & Seasonal', icon: '🥦' },
  { name: 'Baby Corn Peeling', category: 'Exotic & Seasonal', icon: '🌽' },
  { name: 'Broccoli', category: 'Exotic & Seasonal', icon: '🥦' },
  { name: 'Cherry Tomato', category: 'Exotic & Seasonal', icon: '🍅' },
  { name: 'European Cucumber', category: 'Exotic & Seasonal', icon: '🥒' },
  { name: 'Galangal (Thai Ginger)', category: 'Exotic & Seasonal', icon: '🫚' },
  { name: 'Lotus Stem (Lotus Tump)', category: 'Exotic & Seasonal', icon: '🌱' },
  { name: 'Mushroom', category: 'Exotic & Seasonal', icon: '🍄' },
  { name: 'Red Cabbage', category: 'Exotic & Seasonal', icon: '🥬' },
  { name: 'Red/Yellow Capsicum', category: 'Exotic & Seasonal', icon: '🫑' },
  { name: 'Zucchini Green/Yellow', category: 'Exotic & Seasonal', icon: '🥒' },

  // Raw & Essentials
  { name: 'Coconut Big', category: 'Raw & Essentials', icon: '🥥' },
  { name: 'Garlic Whole', category: 'Raw & Essentials', icon: '🧄' },
  { name: 'Garlic Peeling', category: 'Raw & Essentials', icon: '🧄' },
  { name: 'Ginger', category: 'Raw & Essentials', icon: '🫚' },
  { name: 'Jackfruit (Raw)', category: 'Raw & Essentials', icon: '🍈' },
  { name: 'Paneer', category: 'Raw & Essentials', icon: '🧀' },
  { name: 'Raw Banana', category: 'Raw & Essentials', icon: '🍌' },
  { name: 'Raw Mango', category: 'Raw & Essentials', icon: '🥭' },
  { name: 'Raw Papaya', category: 'Raw & Essentials', icon: '🍈' },
];

export const CATALOG_ITEMS: CatalogItem[] = RAW_ITEMS.map((item, idx) => ({
  ...item,
  id: `${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${idx}`,
}));
