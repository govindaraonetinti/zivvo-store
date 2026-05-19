export type Product = {
  id: number;
  name: string;
  emoji: string;
  image?: string;
  category: string;
  quantity: string;
  originalPrice: number;
  offerPrice: number;
  stock: number;
  description: string;
  featured?: boolean;
  trending?: boolean;
  topPick?: boolean;
  popular?: boolean;
  tags?: string[];
};

const calcDiscount = (o: number, p: number) =>
  Math.round(((o - p) / o) * 100);

// ✅ LOAD ALL IMAGES
const productImages = import.meta.glob("../assets/products/*", {
  eager: true,
  import: "default",
}) as Record<string, string>;

// ✅ FORMAT NAME → match file name
const formatName = (name: string) =>
  name.toLowerCase().replace(/\s+/g, "-");

// ✅ GET IMAGE FUNCTION (FIXED)
const getImage = (name: string) => {
  const formatted = formatName(name);

  const key = Object.keys(productImages).find((path) =>
    path.includes(formatted)
  );

  return key ? productImages[key] : "";
};

let idCounter = 100;

// ✅ PRODUCTS (NO MANUAL IMAGE NAME — AUTO)
const newProducts: Product[] = [
  {
    id: idCounter++,
    name: "Heritage Badam Milk",
    emoji: "🥛",
    category: "beverages",
    quantity: "180ml",
    originalPrice: 30,
    offerPrice: 20,
    stock: 2,
    description: "Badam flavored milk - limited stock",
    featured: true,
    tags: ["50% off"],
  },
  {
    id: idCounter++,
    name: "Milky Mist Mishti Doi",
    emoji: "🍮",
    category: "dairy-bakery",
    quantity: "100g",
    originalPrice: 35,
    offerPrice: 17.5,
    stock: 6,
    description: "Sweet Bengali dessert",
    trending: true,
  },
  {
    id: idCounter++,
    name: "Thums Up",
    emoji: "🥤",
    category: "beverages",
    quantity: "250ml",
    originalPrice: 20,
    offerPrice: 15,
    stock: 8,
    description: "Strong cola drink",
  },
  {
    id: idCounter++,
    name: "Bikaji Soya Sticks",
    emoji: "🌶️",
    category: "snacks",
    quantity: "200g",
    originalPrice: 80,
    offerPrice: 40,
    stock: 2,
    description: "Masala crunchy sticks",
    featured: true,
  },
  {
    id: idCounter++,
    name: "Parle Salted Wafers",
    emoji: "🥔",
    category: "snacks",
    quantity: "70g",
    originalPrice: 40,
    offerPrice: 20,
    stock: 1,
    description: "Classic salted chips",
  },
  {
    id: idCounter++,
    name: "Dukes Orange Biscuits",
    emoji: "🍪",
    category: "snacks",
    quantity: "145g",
    originalPrice: 40,
    offerPrice: 20,
    stock: 2,
    description: "Orange cream biscuits",
  },
  {
    id: idCounter++,
    name: "Britannia Vanilla Wafers",
    emoji: "🍪",
    category: "snacks",
    quantity: "55g",
    originalPrice: 50,
    offerPrice: 25,
    stock: 1,
    description: "Vanilla wafer biscuits",
  },
  {
    id: idCounter++,
    name: "Sunfeast Wowzers Cheese",
    emoji: "🧀",
    category: "snacks",
    quantity: "128g",
    originalPrice: 53,
    offerPrice: 30,
    stock: 1,
    description: "Cheese filled snack",
  },
  {
    id: idCounter++,
    name: "Dark Fantasy Bourbon",
    emoji: "🍫",
    category: "snacks",
    quantity: "108g",
    originalPrice: 30,
    offerPrice: 15,
    stock: 1,
    description: "Chocolate cream biscuits",
  },
  {
    id: idCounter++,
    name: "Dukes Bourbon",
    emoji: "🍫",
    category: "snacks",
    quantity: "125g",
    originalPrice: 36,
    offerPrice: 18,
    stock: 1,
    description: "Premium choco biscuits",
  },
  {
    id: idCounter++,
    name: "Snickers Butterscotch",
    emoji: "🍫",
    category: "chocolates",
    quantity: "40g",
    originalPrice: 70,
    offerPrice: 35,
    stock: 1,
    description: "Butterscotch chocolate",
  },
  {
    id: idCounter++,
    name: "Winkin Cow Milkshake",
    emoji: "🥤",
    category: "beverages",
    quantity: "180ml",
    originalPrice: 40,
    offerPrice: 20,
    stock: 1,
    description: "Vanilla milkshake",
  },
  {
    id: idCounter++,
    name: "Munch King",
    emoji: "🍫",
    category: "chocolates",
    quantity: "20g",
    originalPrice: 10,
    offerPrice: 5,
    stock: 2,
    description: "Wafer chocolate",
  },
  {
    id: idCounter++,
    name: "Jelly Mazza Candy",
    emoji: "🍬",
    category: "snacks",
    quantity: "4 pcs",
    originalPrice: 9,
    offerPrice: 4.5,
    stock: 4,
    description: "Soft jelly candy",
  },
  {
    id: idCounter++,
    name: "Monster Energy",
    emoji: "⚡",
    category: "beverages",
    quantity: "350ml",
    originalPrice: 125,
    offerPrice: 100,
    stock: 2,
    description: "Energy drink",
    trending: true,
  },
].map((p) => ({
  ...p,
  image: getImage(p.name), // 🔥 AUTO IMAGE FIX
}));

// OLD PRODUCTS → OUT OF STOCK
export const products: Product[] = [
  ...newProducts,

  ...[
    // paste old products here
  ].map((p) => ({
    ...p,
    stock: 0,
    description: `${p.description} (Out of stock)`,
  })),
].map((p) => ({
  ...p,
  tags: p.tags ?? [],
}));

export const getDiscount = (p: Product) =>
  calcDiscount(p.originalPrice, p.offerPrice);