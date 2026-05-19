import { MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/store/cart";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/917799865904?text=Hi%20Zivvo%2C%20I%20have%20a%20question"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-20 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-glow transition hover:scale-110 md:bottom-6"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}

export function MobileCartBar() {
  const count = useCart((s) => s.totalCount());
  const total = useCart((s) => s.total());
  const setOpen = useCart((s) => s.setOpen);
  if (count === 0) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-3 md:hidden">
      <button
        onClick={() => setOpen(true)}
        className="flex w-full items-center justify-between rounded-2xl bg-gradient-brand px-4 py-3 text-white shadow-glow"
      >
        <span className="flex items-center gap-2 text-sm font-bold">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-white/20">
            <ShoppingBag className="h-4 w-4" />
          </span>
          {count} item{count > 1 ? "s" : ""} · ₹{total}
        </span>
        <span className="text-sm font-bold">View Cart →</span>
      </button>
    </div>
  );
}
