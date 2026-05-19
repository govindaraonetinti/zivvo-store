import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-border bg-gradient-night text-white/80">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 md:grid-cols-4">
        <div className="col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand text-white">
              <span className="text-lg font-black">Z</span>
            </span>
            <span className="text-xl font-black tracking-tight text-white">zivvo</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-white/60">
            Everything you need, delivered instantly around Murali Nagar. Free delivery, zero hidden charges, always.
          </p>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Shop</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Fresh Cuts</li><li>Beverages</li><li>Snacks</li><li>Daily Essentials</li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Help</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="https://wa.me/917799865904" className="hover:text-white">WhatsApp Support</a></li>
            <li>Order Tracking</li><li>Refund Policy</li>
            <li><Link to="/checkout" className="hover:text-white">Checkout</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Zivvo · Delivering happiness in 10 minutes
      </div>
    </footer>
  );
}
