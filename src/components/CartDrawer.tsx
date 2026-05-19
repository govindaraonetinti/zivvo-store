import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X, Trash2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/store/cart";

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const setOpen = useCart((s) => s.setOpen);
  const lines = useCart((s) => s.lines);
  const total = useCart((s) => s.total());
  const productById = useCart((s) => s.productById);
  const add = useCart((s) => s.add);
  const dec = useCart((s) => s.dec);
  const remove = useCart((s) => s.remove);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full flex-col bg-background shadow-card sm:max-w-md"
          >
            <header className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" />
                <span className="text-base font-bold">Your cart</span>
                <span className="text-xs text-muted-foreground">({lines.length})</span>
              </div>
              <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-secondary">
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-4 py-3">
              {lines.length === 0 ? (
                <div className="grid place-items-center py-20 text-center">
                  <div className="text-6xl">🛒</div>
                  <div className="mt-4 text-base font-bold">Your cart is empty</div>
                  <div className="mt-1 text-xs text-muted-foreground">Add some delicious essentials!</div>
                  <button onClick={() => setOpen(false)} className="mt-5 inline-flex h-10 items-center rounded-full bg-gradient-brand px-5 text-sm font-bold text-white">
                    Start shopping
                  </button>
                </div>
              ) : (
                <ul className="space-y-3">
                  {lines.map((l) => {
                    const p = productById(l.productId);
                    if (!p) return null;
                    return (
                      <li key={l.productId} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
                        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-3xl">{p.emoji}</div>
                        <div className="flex-1">
                          <div className="line-clamp-1 text-sm font-semibold">{p.name}</div>
                          <div className="text-[11px] text-muted-foreground">{p.quantity} · ₹{p.offerPrice}</div>
                          <div className="mt-2 inline-flex h-8 items-center gap-1 rounded-full bg-secondary px-1">
                            <button onClick={() => dec(l.productId)} className="grid h-6 w-6 place-items-center rounded-full hover:bg-background">
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-4 text-center text-xs font-bold">{l.qty}</span>
                            <button onClick={() => add(l.productId)} className="grid h-6 w-6 place-items-center rounded-full hover:bg-background">
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <div className="text-sm font-black">₹{p.offerPrice * l.qty}</div>
                          <button onClick={() => remove(l.productId)} className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <footer className="border-t border-border bg-card p-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted-foreground"><span>Delivery Fee</span><span className="font-semibold text-emerald-600">FREE</span></div>
                  <div className="flex justify-between text-muted-foreground"><span>Convenience Fee</span><span className="font-semibold text-emerald-600">FREE</span></div>
                  <div className="flex justify-between pt-1.5 text-base font-black"><span>Total</span><span>₹{total}</span></div>
                  <div className="text-[11px] text-muted-foreground">Cash on Delivery only</div>
                </div>
                <Link
                  to="/checkout"
                  onClick={() => setOpen(false)}
                  className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-full bg-gradient-brand text-sm font-bold text-white shadow-glow transition hover:scale-[1.01]"
                >
                  Proceed to Checkout · ₹{total}
                </Link>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
