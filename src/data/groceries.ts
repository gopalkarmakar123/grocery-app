import type { GroceryItem, DiscountTier, CouponCodeMap } from "@/types";

export const CATEGORIES: string[] = [
  "All", "Fruits", "Vegetables", "Dairy",
  "Bakery", "Meat", "Beverages", "Snacks", "Grains",
];

export const COUPON_CODES: CouponCodeMap = {
  FRESH10:   { discount: 10, label: "10% off your entire order"      },
  SAVE20:    { discount: 20, label: "20% off your entire order"      },
  WELCOME15: { discount: 15, label: "15% welcome discount"           },
  VIP30:     { discount: 30, label: "30% exclusive VIP discount"     },
};

export const DISCOUNT_TIERS: DiscountTier[] = [
  { threshold: 50,  pct: 5,  label: "$50"  },
  { threshold: 100, pct: 10, label: "$100" },
  { threshold: 200, pct: 15, label: "$200" },
];

export const GROCERY_ITEMS: GroceryItem[] = [
  // ── Fruits ─────────────────────────────────────────────────────────────
  { id: 1,  name: "Organic Strawberries",  cat: "Fruits",     price: 4.99,  unit: "pint",     em: "🍓", desc: "Fresh locally sourced organic strawberries" },
  { id: 2,  name: "Fuji Apples",           cat: "Fruits",     price: 3.49,  unit: "3 lb bag", em: "🍎", desc: "Crisp and sweet Fuji apples" },
  { id: 3,  name: "Ripe Bananas",          cat: "Fruits",     price: 1.29,  unit: "bunch",    em: "🍌", desc: "Perfectly ripe, bunch of 6" },
  { id: 4,  name: "Blueberries",           cat: "Fruits",     price: 5.49,  unit: "pint",     em: "🫐", desc: "Plump and juicy Pacific blueberries" },
  { id: 5,  name: "Navel Oranges",         cat: "Fruits",     price: 4.29,  unit: "5 lb bag", em: "🍊", desc: "Seedless sweet navel oranges" },
  { id: 6,  name: "Watermelon",            cat: "Fruits",     price: 7.99,  unit: "each",     em: "🍉", desc: "Seedless mini watermelon" },
  { id: 7,  name: "Ataulfo Mango",         cat: "Fruits",     price: 2.49,  unit: "each",     em: "🥭", desc: "Golden honey mango, extra sweet" },
  // ── Vegetables ─────────────────────────────────────────────────────────
  { id: 8,  name: "Baby Spinach",          cat: "Vegetables", price: 3.99,  unit: "5 oz bag", em: "🥬", desc: "Tender pre-washed baby spinach" },
  { id: 9,  name: "Roma Tomatoes",         cat: "Vegetables", price: 2.99,  unit: "lb",       em: "🍅", desc: "Vine-ripened Roma tomatoes" },
  { id: 10, name: "Broccoli Crown",        cat: "Vegetables", price: 2.49,  unit: "each",     em: "🥦", desc: "Fresh crown, approx 1.5 lb" },
  { id: 11, name: "Hass Avocados",         cat: "Vegetables", price: 5.99,  unit: "4-pack",   em: "🥑", desc: "Ready-to-eat Hass avocados" },
  { id: 12, name: "Baby Carrots",          cat: "Vegetables", price: 2.29,  unit: "16 oz",    em: "🥕", desc: "Pre-washed baby carrots" },
  { id: 13, name: "Yellow Onions",         cat: "Vegetables", price: 1.99,  unit: "3 lb bag", em: "🧅", desc: "Sweet yellow cooking onions" },
  { id: 14, name: "Sweet Corn",            cat: "Vegetables", price: 3.49,  unit: "4-pack",   em: "🌽", desc: "Fresh sweet corn on the cob" },
  // ── Dairy ──────────────────────────────────────────────────────────────
  { id: 15, name: "Organic Whole Milk",    cat: "Dairy",      price: 4.49,  unit: "gallon",   em: "🥛", desc: "Organic whole milk, 1 gallon" },
  { id: 16, name: "Greek Yogurt",          cat: "Dairy",      price: 5.99,  unit: "32 oz",    em: "🫙", desc: "Plain full-fat Greek yogurt" },
  { id: 17, name: "Aged Sharp Cheddar",    cat: "Dairy",      price: 6.49,  unit: "16 oz",    em: "🧀", desc: "Mature aged sharp cheddar block" },
  { id: 18, name: "Unsalted Butter",       cat: "Dairy",      price: 5.29,  unit: "4 sticks", em: "🧈", desc: "Sweet cream unsalted butter" },
  { id: 19, name: "Free-Range Eggs",       cat: "Dairy",      price: 4.99,  unit: "dozen",    em: "🥚", desc: "Large brown free-range eggs" },
  // ── Bakery ─────────────────────────────────────────────────────────────
  { id: 20, name: "Sourdough Loaf",        cat: "Bakery",     price: 6.99,  unit: "loaf",     em: "🍞", desc: "Artisan sourdough, baked daily" },
  { id: 21, name: "Blueberry Muffins",     cat: "Bakery",     price: 5.49,  unit: "4-pack",   em: "🧁", desc: "Jumbo blueberry muffins" },
  { id: 22, name: "Butter Croissants",     cat: "Bakery",     price: 7.99,  unit: "6-pack",   em: "🥐", desc: "Flaky French-style croissants" },
  { id: 23, name: "Everything Bagels",     cat: "Bakery",     price: 4.99,  unit: "6-pack",   em: "🥯", desc: "New York-style everything bagels" },
  // ── Meat ───────────────────────────────────────────────────────────────
  { id: 24, name: "Chicken Breast",        cat: "Meat",       price: 8.99,  unit: "lb",       em: "🍗", desc: "Boneless skinless chicken breast" },
  { id: 25, name: "Ground Beef 80/20",     cat: "Meat",       price: 6.99,  unit: "lb",       em: "🥩", desc: "80% lean fresh ground beef" },
  { id: 26, name: "Atlantic Salmon",       cat: "Meat",       price: 12.99, unit: "lb",       em: "🐟", desc: "Fresh Atlantic salmon fillet" },
  { id: 27, name: "Pork Tenderloin",       cat: "Meat",       price: 9.49,  unit: "lb",       em: "🥩", desc: "Lean trimmed pork tenderloin" },
  // ── Beverages ──────────────────────────────────────────────────────────
  { id: 28, name: "Orange Juice",          cat: "Beverages",  price: 4.99,  unit: "64 oz",    em: "🍊", desc: "100% pure squeezed orange juice" },
  { id: 29, name: "Sparkling Water",       cat: "Beverages",  price: 5.99,  unit: "12-pack",  em: "💧", desc: "Natural sparkling water cans" },
  { id: 30, name: "Cold Brew Coffee",      cat: "Beverages",  price: 6.49,  unit: "32 oz",    em: "☕", desc: "Smooth cold brew concentrate" },
  { id: 31, name: "Organic Green Tea",     cat: "Beverages",  price: 4.29,  unit: "20-pack",  em: "🍵", desc: "Sencha organic green tea bags" },
  // ── Snacks ─────────────────────────────────────────────────────────────
  { id: 32, name: "Deluxe Mixed Nuts",     cat: "Snacks",     price: 9.99,  unit: "can",      em: "🥜", desc: "Premium mixed nuts, lightly salted" },
  { id: 33, name: "Dark Chocolate Bar",    cat: "Snacks",     price: 3.99,  unit: "3.5 oz",   em: "🍫", desc: "72% single-origin dark chocolate" },
  { id: 34, name: "Tortilla Chips",        cat: "Snacks",     price: 3.49,  unit: "13 oz",    em: "🌮", desc: "Stone-ground multigrain chips" },
  // ── Grains ─────────────────────────────────────────────────────────────
  { id: 35, name: "Jasmine Rice",          cat: "Grains",     price: 6.99,  unit: "5 lb",     em: "🍚", desc: "Fragrant Thai jasmine rice" },
  { id: 36, name: "Rolled Oats",           cat: "Grains",     price: 4.99,  unit: "42 oz",    em: "🥣", desc: "Old-fashioned whole rolled oats" },
];