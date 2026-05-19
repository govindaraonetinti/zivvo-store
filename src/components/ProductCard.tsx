import { Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/store/cart";
import { getDiscount, type Product } from "@/data/products";

export function ProductCard({ p }: { p: Product }) {
  const add = useCart((s) => s.add);
  const dec = useCart((s) => s.dec);
  const qty = useCart((s) => s.qtyInCart(p.id));
  const stock = useCart((s) => s.availableStock(p.id));
  const out = stock <= 0;
  const discount = getDiscount(p);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-soft transition hover:shadow-card"
    >
      {/* IMAGE CONTAINER */}
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gradient-to-br from-secondary to-accent">
        
        {/* DISCOUNT BADGE */}
        {discount > 0 && (
          <div className="absolute left-2 top-2 z-10 rounded-md bg-gradient-warm px-1.5 py-0.5 text-[10px] font-black text-white shadow">
            {discount}% OFF
          </div>
        )}

        {/* ✅ IMAGE FIX (MAIN CHANGE) */}
        <div className="absolute inset-0 grid place-items-center transition-transform duration-500 group-hover:scale-110">
          {p.image ? (
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-full object-contain p-4"
            />
          ) : (
            <span className="text-6xl md:text-7xl">{p.emoji}</span>
          )}
        </div>

        {/* OUT OF STOCK */}
        {out && (
          <div className="absolute inset-0 grid place-items-center bg-background/70 backdrop-blur-sm">
            <span className="rounded-full bg-foreground px-3 py-1 text-xs font-bold text-background">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* PRODUCT DETAILS */}
      <div className="mt-3 flex-1">
        <div className="line-clamp-2 text-sm font-semibold leading-snug">
          {p.name}
        </div>
        <div className="mt-0.5 text-xs text-muted-foreground">
          {p.quantity}
        </div>
      </div>

      {/* PRICE + BUTTON */}
      <div className="mt-2 flex items-end justify-between gap-2">
        <div>
          <div className="text-base font-black leading-none">
            ₹{p.offerPrice}
          </div>
          {p.originalPrice > p.offerPrice && (
            <div className="text-[11px] text-muted-foreground line-through">
              ₹{p.originalPrice}
            </div>
          )}
        </div>

        {qty === 0 ? (
          <button
            disabled={out}
            onClick={() => add(p.id)}
            className="inline-flex h-9 items-center gap-1 rounded-full bg-foreground px-3 text-xs font-bold text-background shadow-soft transition hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        ) : (
          <div className="inline-flex h-9 items-center gap-1 rounded-full bg-gradient-brand px-1 text-xs font-bold text-white shadow-glow">
            <button
              onClick={() => dec(p.id)}
              className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/15"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>

            <span className="min-w-5 text-center">{qty}</span>

            <button
              onClick={() => add(p.id)}
              disabled={qty >= stock}
              className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/15 disabled:opacity-50"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}