export const CATEGORIES = [
  "All",
  "Fruits & Vegetables",
  "Pantry & Grains",
  "Dairy & Bakery",
  "Beverages",
  "Snacks & Sweets",
  "Household & Care",
];

const makeProductSvg = ({
  title,
  bodyColor,
  highlightColor,
  shadowColor,
  accentColor,
  shape = "round",
}) => {
  const safeTitle = String(title)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;");

  const shapeMarkup =
    shape === "bottle"
      ? `
      <rect x="178" y="64" width="44" height="24" rx="6" fill="${accentColor}"/>
      <rect x="158" y="86" width="84" height="114" rx="18" fill="${bodyColor}"/>
      <rect x="166" y="114" width="68" height="58" rx="8" fill="#ffffff" opacity="0.88"/>
      <line x1="176" y1="134" x2="224" y2="134" stroke="${accentColor}" stroke-width="5" stroke-linecap="round"/>
      <line x1="176" y1="148" x2="210" y2="148" stroke="${shadowColor}" stroke-width="4" stroke-linecap="round"/>
    `
      : shape === "box"
      ? `
      <rect x="138" y="76" width="124" height="124" rx="16" fill="${bodyColor}"/>
      <path d="M138 94 Q200 116 262 94 L262 114 Q200 136 138 114 Z" fill="${accentColor}" opacity="0.85"/>
      <circle cx="200" cy="148" r="24" fill="#ffffff" opacity="0.85"/>
      <circle cx="200" cy="148" r="12" fill="${accentColor}"/>
    `
      : `
      <path d="M200 72 C202 52, 222 44, 236 46 C228 62, 214 68, 200 72 Z" fill="${accentColor}"/>
      <path d="M200 74 L204 54" stroke="#5c3a21" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="200" cy="140" rx="64" ry="62" fill="${bodyColor}"/>
      <ellipse cx="178" cy="116" rx="18" ry="11" transform="rotate(-24 178 116)" fill="${highlightColor}" opacity="0.75"/>
      <circle cx="182" cy="134" r="2.2" fill="${highlightColor}" opacity="0.7"/>
      <circle cx="216" cy="128" r="2.2" fill="${highlightColor}" opacity="0.7"/>
      <circle cx="192" cy="166" r="2.2" fill="${highlightColor}" opacity="0.7"/>
      <circle cx="222" cy="158" r="2.2" fill="${highlightColor}" opacity="0.7"/>
    `;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <defs>
      <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e5e7eb"/>
        <stop offset="62%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#ffffff"/>
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#bgGrad)"/>
    <ellipse cx="200" cy="212" rx="76" ry="14" fill="${shadowColor}" opacity="0.28"/>
    ${shapeMarkup}
    <rect x="44" y="234" width="312" height="44" rx="10" fill="#ffffff" opacity="0.92"/>
    <text x="200" y="261" font-family="system-ui, -apple-system, sans-serif" font-size="14.5" font-weight="700" fill="#1e293b" text-anchor="middle">${safeTitle}</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const INITIAL_PRODUCTS = [
  // Fruits & Vegetables (8)
  {
    id: 1,
    name: "Fresh Red Apple /kg",
    category: "Fruits & Vegetables",
    price: 3.5,
    stock: 20,
    sold: 0,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Ripe Banana Bunch /kg",
    category: "Fruits & Vegetables",
    price: 2.25,
    stock: 25,
    sold: 0,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Navel Orange /kg",
    category: "Fruits & Vegetables",
    price: 3.25,
    stock: 18,
    sold: 0,
    image: makeProductSvg({
      title: "Navel Orange /kg",
      bodyColor: "#f97316",
      highlightColor: "#fed7aa",
      shadowColor: "#9a3412",
      accentColor: "#15803d",
      shape: "round",
    }),
  },
  {
    id: 4,
    name: "Sweet Mango /kg",
    category: "Fruits & Vegetables",
    price: 4.5,
    stock: 15,
    sold: 0,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Red Onion /kg",
    category: "Fruits & Vegetables",
    price: 2.0,
    stock: 30,
    sold: 0,
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Fresh Carrots /kg",
    category: "Fruits & Vegetables",
    price: 2.75,
    stock: 22,
    sold: 0,
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    name: "Cooking Potatoes /kg",
    category: "Fruits & Vegetables",
    price: 2.5,
    stock: 28,
    sold: 0,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    name: "Fresh Tomatoes /kg",
    category: "Fruits & Vegetables",
    price: 2.8,
    stock: 24,
    sold: 0,
    image: makeProductSvg({
      title: "Fresh Tomatoes /kg",
      bodyColor: "#ef4444",
      highlightColor: "#fecaca",
      shadowColor: "#991b1b",
      accentColor: "#15803d",
      shape: "round",
    }),
  },

  // Pantry & Grains (7)
  {
    id: 9,
    name: "Basmati Rice (5 Kg)",
    category: "Pantry & Grains",
    price: 11.5,
    stock: 15,
    sold: 0,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10,
    name: "Olive Cooking Oil (1L)",
    category: "Pantry & Grains",
    price: 14.0,
    stock: 20,
    sold: 0,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 11,
    name: "White Sugar (2 Kg)",
    category: "Pantry & Grains",
    price: 3.75,
    stock: 25,
    sold: 0,
    image: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 12,
    name: "Wheat Flour (2 Kg)",
    category: "Pantry & Grains",
    price: 4.25,
    stock: 18,
    sold: 0,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 13,
    name: "Penne Pasta (1 Kg)",
    category: "Pantry & Grains",
    price: 3.0,
    stock: 20,
    sold: 0,
    image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 14,
    name: "Red Lentils (1 Kg)",
    category: "Pantry & Grains",
    price: 3.5,
    stock: 30,
    sold: 0,
    image: makeProductSvg({
      title: "Red Lentils (1 Kg)",
      bodyColor: "#ea580c",
      highlightColor: "#fed7aa",
      shadowColor: "#7c2d12",
      accentColor: "#d97706",
      shape: "box",
    }),
  },
  {
    id: 15,
    name: "Fine Sea Salt (750g)",
    category: "Pantry & Grains",
    price: 1.75,
    stock: 35,
    sold: 0,
    image: makeProductSvg({
      title: "Fine Sea Salt (750g)",
      bodyColor: "#bae6fd",
      highlightColor: "#f0f9ff",
      shadowColor: "#0369a1",
      accentColor: "#0284c7",
      shape: "bottle",
    }),
  },

  // Dairy & Bakery (7)
  {
    id: 16,
    name: "Fresh Milk (1L)",
    category: "Dairy & Bakery",
    price: 2.25,
    stock: 22,
    sold: 0,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 17,
    name: "Farm Eggs (12 Pack)",
    category: "Dairy & Bakery",
    price: 4.5,
    stock: 16,
    sold: 0,
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 18,
    name: "Artisan Bread Loaf",
    category: "Dairy & Bakery",
    price: 3.5,
    stock: 20,
    sold: 0,
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 19,
    name: "Salted Butter (250g)",
    category: "Dairy & Bakery",
    price: 3.75,
    stock: 14,
    sold: 0,
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 20,
    name: "Cheddar Cheese (300g)",
    category: "Dairy & Bakery",
    price: 5.5,
    stock: 12,
    sold: 0,
    image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 21,
    name: "Greek Yogurt (500g)",
    category: "Dairy & Bakery",
    price: 3.25,
    stock: 18,
    sold: 0,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 22,
    name: "Butter Croissant (4 Pack)",
    category: "Dairy & Bakery",
    price: 4.75,
    stock: 12,
    sold: 0,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
  },

  // Beverages (6)
  {
    id: 23,
    name: "Mineral Water (6x1.5L)",
    category: "Beverages",
    price: 4.5,
    stock: 30,
    sold: 0,
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 24,
    name: "Pure Orange Juice (1L)",
    category: "Beverages",
    price: 3.25,
    stock: 20,
    sold: 0,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 25,
    name: "Black Tea Bags (100ct)",
    category: "Beverages",
    price: 4.0,
    stock: 24,
    sold: 0,
    image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 26,
    name: "Ground Coffee (250g)",
    category: "Beverages",
    price: 6.5,
    stock: 15,
    sold: 0,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 27,
    name: "Matcha Tea Tin (100g)",
    category: "Beverages",
    price: 8.5,
    stock: 19,
    sold: 0,
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 28,
    name: "Sparkling Soda (6 Pack)",
    category: "Beverages",
    price: 5.0,
    stock: 22,
    sold: 0,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
  },

  // Snacks & Sweets (6)
  {
    id: 29,
    name: "Potato Chips (170g)",
    category: "Snacks & Sweets",
    price: 2.5,
    stock: 25,
    sold: 0,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 30,
    name: "Chocolate Chip Cookies",
    category: "Snacks & Sweets",
    price: 2.75,
    stock: 20,
    sold: 0,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 31,
    name: "Dark Chocolate Bar (100g)",
    category: "Snacks & Sweets",
    price: 3.0,
    stock: 18,
    sold: 0,
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 32,
    name: "Roasted Mixed Nuts (350g)",
    category: "Snacks & Sweets",
    price: 7.5,
    stock: 14,
    sold: 0,
    image: makeProductSvg({
      title: "Mixed Nuts (350g)",
      bodyColor: "#d97706",
      highlightColor: "#fef3c7",
      shadowColor: "#78350f",
      accentColor: "#b45309",
      shape: "box",
    }),
  },
  {
    id: 33,
    name: "Caramel Popcorn (120g)",
    category: "Snacks & Sweets",
    price: 2.25,
    stock: 22,
    sold: 0,
    image: makeProductSvg({
      title: "Caramel Popcorn",
      bodyColor: "#fde047",
      highlightColor: "#fefce8",
      shadowColor: "#854d0e",
      accentColor: "#d97706",
      shape: "box",
    }),
  },
  {
    id: 34,
    name: "Fruit Gummy Pack (150g)",
    category: "Snacks & Sweets",
    price: 2.0,
    stock: 25,
    sold: 0,
    image: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=800&q=80",
  },

  // Household & Care (6)
  {
    id: 35,
    name: "Laundry Detergent (2L)",
    category: "Household & Care",
    price: 8.5,
    stock: 15,
    sold: 0,
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 36,
    name: "Dishwashing Liquid (750ml)",
    category: "Household & Care",
    price: 2.75,
    stock: 24,
    sold: 0,
    image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 37,
    name: "Facial Tissue Box (200s)",
    category: "Household & Care",
    price: 2.25,
    stock: 26,
    sold: 0,
    image: "https://images.unsplash.com/photo-1584556812952-905ffd0c611a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 38,
    name: "Antibacterial Hand Soap",
    category: "Household & Care",
    price: 3.25,
    stock: 20,
    sold: 0,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 39,
    name: "Fresh Mint Toothpaste",
    category: "Household & Care",
    price: 2.5,
    stock: 22,
    sold: 0,
    image: makeProductSvg({
      title: "Fresh Mint Toothpaste",
      bodyColor: "#10b981",
      highlightColor: "#d1fae5",
      shadowColor: "#065f46",
      accentColor: "#059669",
      shape: "bottle",
    }),
  },
  {
    id: 40,
    name: "Kitchen Paper Towel (2pk)",
    category: "Household & Care",
    price: 3.5,
    stock: 18,
    sold: 0,
    image: "https://images.unsplash.com/photo-1603712725038-e9334ae8f39f?auto=format&fit=crop&w=800&q=80",
  },
];