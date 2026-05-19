import { Search, ShoppingBag, HeadphonesIcon, User2, MapPin } from "lucide-react";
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
    <header className="sticky top-0 z-40 w-full border-b border-border/60 glass">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:gap-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand text-white shadow-glow">
            <span className="text-lg font-black">Z</span>
          </span>
          <span className="hidden text-lg font-black tracking-tight sm:block">zivvo</span>
        </Link>

        <div className="hidden items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-muted-foreground md:flex">
          <MapPin className="h-3.5 w-3.5 text-[color:var(--brand)]" />
          Murali Nagar · 12 min
        </div>

        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Search "milk", "lays", "watermelon"…'
            className="h-11 w-full rounded-full border border-border bg-secondary/70 pl-11 pr-4 text-sm outline-none transition focus:border-[color:var(--brand)] focus:bg-card focus:shadow-soft"
          />
        </div>

        <button className="hidden h-10 items-center gap-2 rounded-full border border-border bg-card px-3 text-sm font-medium hover:bg-secondary md:inline-flex">
          <HeadphonesIcon className="h-4 w-4" /> Support
        </button>
        <button className="hidden h-10 w-10 place-items-center rounded-full border border-border bg-card hover:bg-secondary md:grid">
          <User2 className="h-4 w-4" />
        </button>
        <button
          onClick={() => setOpen(true)}
          className="relative inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-semibold text-background shadow-soft transition hover:opacity-90"
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="hidden sm:inline">Cart</span>
          {count > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gradient-brand px-1 text-[11px] font-bold text-white">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
