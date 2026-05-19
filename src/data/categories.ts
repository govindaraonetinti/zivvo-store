export type Category = {
  id: string;
  name: string;
  emoji: string;
  gradient: string;
};

export const categories: Category[] = [
  { id: "all", name: "All", emoji: "✨", gradient: "from-violet-500 to-fuchsia-500" },
  { id: "fresh-cuts", name: "Fresh Cuts", emoji: "🍉", gradient: "from-rose-400 to-orange-400" },
  { id: "fruits-veg", name: "Fruits & Veg", emoji: "🥬", gradient: "from-emerald-400 to-lime-400" },
  { id: "beverages", name: "Beverages", emoji: "🥤", gradient: "from-sky-400 to-blue-500" },
  { id: "snacks", name: "Snacks", emoji: "🍿", gradient: "from-amber-400 to-orange-500" },
  { id: "namkeen", name: "Namkeen", emoji: "🥜", gradient: "from-yellow-400 to-amber-500" },
  { id: "chocolates", name: "Chocolates", emoji: "🍫", gradient: "from-amber-700 to-rose-500" },
  { id: "dairy-bakery", name: "Dairy & Bakery", emoji: "🥛", gradient: "from-sky-300 to-indigo-400" },
  { id: "personal-care", name: "Personal Care", emoji: "🧴", gradient: "from-pink-400 to-rose-500" },
  { id: "home", name: "Home Essentials", emoji: "🧻", gradient: "from-teal-400 to-cyan-500" },
  { id: "electronics", name: "Electronics", emoji: "🔌", gradient: "from-slate-500 to-zinc-700" },
  { id: "baby-care", name: "Baby Care", emoji: "🍼", gradient: "from-pink-300 to-purple-400" },
  { id: "stationery", name: "Stationery", emoji: "✏️", gradient: "from-indigo-400 to-violet-500" },
];
