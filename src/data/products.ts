export type Product = {
  id: number;
  name: string;
  emoji: string;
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

const calcDiscount = (o: number, p: number) => Math.round(((o - p) / o) * 100);

export const products: Product[] = [
  // Fresh Cuts
  { id: 1, name: "Cut Watermelon", emoji: "🍉", category: "fresh-cuts", quantity: "500g", originalPrice: 120, offerPrice: 79, stock: 20, description: "Fresh juicy watermelon cubes", featured: true, trending: true, popular: true, tags: ["fresh", "healthy"] },
  { id: 2, name: "Pineapple Slices", emoji: "🍍", category: "fresh-cuts", quantity: "400g", originalPrice: 140, offerPrice: 99, stock: 15, description: "Sweet pineapple, ready to eat", featured: true, topPick: true },
  { id: 3, name: "Papaya Cubes", emoji: "🧡", category: "fresh-cuts", quantity: "500g", originalPrice: 100, offerPrice: 69, stock: 18, description: "Ripe papaya cubes", popular: true },
  { id: 4, name: "Fresh Coconut Pieces", emoji: "🥥", category: "fresh-cuts", quantity: "250g", originalPrice: 80, offerPrice: 59, stock: 12, description: "Tender coconut pieces" },

  // Fruits & Veg
  { id: 5, name: "Bananas", emoji: "🍌", category: "fruits-veg", quantity: "1 dozen", originalPrice: 70, offerPrice: 49, stock: 30, description: "Farm fresh bananas", popular: true },
  { id: 6, name: "Tomatoes", emoji: "🍅", category: "fruits-veg", quantity: "1kg", originalPrice: 60, offerPrice: 39, stock: 25, description: "Fresh red tomatoes" },
  { id: 7, name: "Strawberries", emoji: "🍓", category: "fruits-veg", quantity: "200g", originalPrice: 180, offerPrice: 129, stock: 10, description: "Premium strawberries", topPick: true, trending: true },

  // Beverages
  { id: 8, name: "Coca Cola", emoji: "🥤", category: "beverages", quantity: "750ml", originalPrice: 50, offerPrice: 40, stock: 40, description: "Chilled Coca Cola", trending: true, featured: true },
  { id: 9, name: "Pepsi", emoji: "🥤", category: "beverages", quantity: "750ml", originalPrice: 50, offerPrice: 40, stock: 35, description: "Chilled Pepsi" },
  { id: 10, name: "Sprite", emoji: "🥤", category: "beverages", quantity: "750ml", originalPrice: 50, offerPrice: 40, stock: 30, description: "Lemon-lime fizz" },
  { id: 11, name: "Red Bull", emoji: "🧃", category: "beverages", quantity: "250ml", originalPrice: 125, offerPrice: 115, stock: 20, description: "Energy drink", popular: true },
  { id: 12, name: "Maaza Mango", emoji: "🥭", category: "beverages", quantity: "600ml", originalPrice: 45, offerPrice: 35, stock: 25, description: "Mango drink" },

  // Snacks
  { id: 13, name: "Lays Classic Salted", emoji: "🥔", category: "snacks", quantity: "73g", originalPrice: 30, offerPrice: 20, stock: 50, description: "Crispy potato chips", trending: true, popular: true },
  { id: 14, name: "Kurkure Masala Munch", emoji: "🌶️", category: "snacks", quantity: "85g", originalPrice: 25, offerPrice: 20, stock: 45, description: "Crunchy masala snack" },
  { id: 15, name: "Bingo Mad Angles", emoji: "🔺", category: "snacks", quantity: "70g", originalPrice: 30, offerPrice: 22, stock: 0, description: "Tangy triangle chips" },
  { id: 16, name: "Doritos Nacho Cheese", emoji: "🧀", category: "snacks", quantity: "100g", originalPrice: 99, offerPrice: 79, stock: 18, description: "Nacho cheese chips", topPick: true },

  // Namkeen
  { id: 17, name: "Haldiram Aloo Bhujia", emoji: "🥨", category: "namkeen", quantity: "200g", originalPrice: 75, offerPrice: 59, stock: 22, description: "Crispy potato namkeen" },
  { id: 18, name: "Mixture Namkeen", emoji: "🥜", category: "namkeen", quantity: "400g", originalPrice: 110, offerPrice: 89, stock: 15, description: "Classic mixture" },

  // Chocolates
  { id: 19, name: "Dairy Milk Silk", emoji: "🍫", category: "chocolates", quantity: "60g", originalPrice: 95, offerPrice: 75, stock: 30, description: "Smooth silky chocolate", featured: true, trending: true },
  { id: 20, name: "KitKat", emoji: "🍫", category: "chocolates", quantity: "37g", originalPrice: 40, offerPrice: 30, stock: 40, description: "Have a break", popular: true },
  { id: 21, name: "Snickers", emoji: "🍬", category: "chocolates", quantity: "50g", originalPrice: 60, offerPrice: 45, stock: 25, description: "Peanut caramel chocolate" },

  // Dairy & Bakery
  { id: 22, name: "Amul Toned Milk", emoji: "🥛", category: "dairy-bakery", quantity: "1L", originalPrice: 70, offerPrice: 64, stock: 30, description: "Fresh toned milk", popular: true },
  { id: 23, name: "Amul Butter", emoji: "🧈", category: "dairy-bakery", quantity: "100g", originalPrice: 60, offerPrice: 55, stock: 20, description: "Pasteurised butter" },
  { id: 24, name: "Cheese Slices", emoji: "🧀", category: "dairy-bakery", quantity: "200g", originalPrice: 140, offerPrice: 119, stock: 15, description: "10 cheese slices" },
  { id: 25, name: "Brown Bread", emoji: "🍞", category: "dairy-bakery", quantity: "400g", originalPrice: 55, offerPrice: 45, stock: 18, description: "Whole wheat bread", topPick: true },

  // Personal Care
  { id: 26, name: "Dove Shampoo", emoji: "🧴", category: "personal-care", quantity: "340ml", originalPrice: 350, offerPrice: 269, stock: 12, description: "Intense repair shampoo" },
  { id: 27, name: "Dettol Soap", emoji: "🧼", category: "personal-care", quantity: "125g", originalPrice: 55, offerPrice: 42, stock: 28, description: "Antibacterial soap" },
  { id: 28, name: "Himalaya Face Wash", emoji: "🌿", category: "personal-care", quantity: "150ml", originalPrice: 195, offerPrice: 149, stock: 14, description: "Neem face wash" },

  // Home
  { id: 29, name: "Origami Tissue Roll", emoji: "🧻", category: "home", quantity: "4 rolls", originalPrice: 180, offerPrice: 139, stock: 20, description: "Soft tissue rolls" },
  { id: 30, name: "Lizol Floor Cleaner", emoji: "🧽", category: "home", quantity: "975ml", originalPrice: 235, offerPrice: 189, stock: 16, description: "Disinfectant cleaner" },
  { id: 31, name: "Surf Excel Detergent", emoji: "🧺", category: "home", quantity: "1kg", originalPrice: 250, offerPrice: 199, stock: 14, description: "Quick wash detergent" },

  // Electronics
  { id: 32, name: "USB-C Cable", emoji: "🔌", category: "electronics", quantity: "1m", originalPrice: 299, offerPrice: 199, stock: 10, description: "Fast charging cable" },

  // Baby Care
  { id: 33, name: "Pampers Diapers", emoji: "🍼", category: "baby-care", quantity: "Pack of 30", originalPrice: 650, offerPrice: 499, stock: 8, description: "All-night protection" },

  // Stationery
  { id: 34, name: "Classmate Notebook", emoji: "📒", category: "stationery", quantity: "200 pages", originalPrice: 85, offerPrice: 65, stock: 18, description: "Single line notebook" },
].map((p) => ({ ...p, tags: p.tags ?? [] } as Product));

export const getDiscount = (p: Product) => calcDiscount(p.originalPrice, p.offerPrice);
