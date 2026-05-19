import {
  Search,
  ShoppingBag,
  HeadphonesIcon,
  User2,
  MapPin,
} from "lucide-react";

import { Link } from "@tanstack/react-router";
import { useCart } from "@/store/cart";

export function Navbar({
  query,
  setQuery,
}: {
  query: string;
  setQuery: (v: string) => void;
}) {
  const count = useCart((s) => s.totalCount());
  const setOpen = useCart((s) => s.setOpen);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:gap-6">

        {/* LOGO */}
        <Link to="/" className="flex items-center shrink-0">

          <img
            src="/logo.png"
            alt="Zivvo"
            className="h-14 w-auto object-contain transition duration-300 hover:scale-[1.02]"
          />

        </Link>

        {/* LOCATION */}
        <div className="hidden items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-zinc-700 md:flex">

          <MapPin className="h-3.5 w-3.5 text-violet-600" />

          Murali Nagar · 10-15 min

        </div>

        {/* SEARCH */}
        <div className="relative flex-1">

          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Search "milk", "lays", "watermelon"...'
            className="h-12 w-full rounded-full border border-zinc-200 bg-zinc-100/70 pl-11 pr-4 text-sm font-medium outline-none transition-all duration-300 focus:border-violet-400 focus:bg-white focus:shadow-lg focus:shadow-violet-500/10"
          />

        </div>

        {/* SUPPORT */}
        <button className="hidden h-11 items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 md:inline-flex">

          <HeadphonesIcon className="h-4 w-4" />

          Support

        </button>

        {/* PROFILE */}
        <button className="hidden h-11 w-11 place-items-center rounded-full border border-zinc-200 bg-white transition hover:bg-zinc-100 md:grid">

          <User2 className="h-4 w-4 text-zinc-700" />

        </button>

        {/* CART */}
        <button
          onClick={() => setOpen(true)}
          className="relative inline-flex h-11 items-center gap-2 rounded-full bg-zinc-900 px-5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:bg-black"
        >

          <ShoppingBag className="h-4 w-4" />

          <span className="hidden sm:inline">
            Cart
          </span>

          {count > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-1 text-[10px] font-black text-white shadow-md">

              {count}

            </span>
          )}

        </button>

      </div>
    </header>
  );
}