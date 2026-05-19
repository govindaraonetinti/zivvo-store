import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  MessageCircle,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useCart } from "@/store/cart";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Zivvo" },
      {
        name: "description",
        content: "Place your Cash on Delivery order via WhatsApp.",
      },
    ],
  }),
  component: Checkout,
});

const ALLOWED_AREAS = [
  "Murali Nagar",
  "Botcha Square",
  "Near Croma",
  "Near Decathlon",
  "Near Passport Office",
  "Nearby (~1km)",
];

function Checkout() {
  const navigate = useNavigate();

  const lines = useCart((s) => s.lines);
  const total = useCart((s) => s.total());
  const productById = useCart((s) => s.productById);
  const decrementStockForOrder = useCart(
    (s) => s.decrementStockForOrder
  );

  const [form, setForm] = useState({
    name: "",
    phone: "",
    altPhone: "",
    address: "",
    area: ALLOWED_AREAS[0],
    notes: "",
    cod: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: string, v: string | boolean) =>
    setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};

    if (!form.name.trim()) {
      e.name = "Required";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      e.phone = "Enter valid 10-digit mobile number";
    }

    if (
      !form.address.trim() ||
      form.address.trim().length < 8
    ) {
      e.address = "Enter complete delivery address";
    }

    if (!form.cod) {
      e.cod = "Please accept Cash on Delivery";
    }

    setErrors(e);

    return Object.keys(e).length === 0;
  };

  const placeOrder = () => {
    if (lines.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    if (!validate()) {
      toast.error("Please fill all required details");
      return;
    }

    const items = lines
      .map((l) => {
        const p = productById(l.productId)!;

        return `• ${p.name} × ${l.qty}  —  ₹${
          p.offerPrice * l.qty
        }`;
      })
      .join("\n");

    const message = `🛍️ *NEW ORDER • ZIVVO*

━━━━━━━━━━━━━━

👤 *Customer*
${form.name}

📞 *Mobile*
${form.phone}${
      form.altPhone
        ? `

📱 *Alternate Mobile*
${form.altPhone}`
        : ""
    }

📍 *Delivery Address*
${form.address}

🏙️ *Area*
${form.area}

━━━━━━━━━━━━━━

🧾 *Items Ordered*

${items}

━━━━━━━━━━━━━━

💰 *Order Total* : ₹${total}

🚚 Delivery Fee : FREE
🧾 Convenience Fee : FREE

💵 *Payment Mode*
Cash on Delivery

📝 *Delivery Instructions*
${form.notes?.trim() || "No instructions"}

━━━━━━━━━━━━━━

Thank you for ordering with *Zivvo* ❤️`;

    const whatsappNumber = "917799865904";

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    decrementStockForOrder();

    toast.success("Redirecting to WhatsApp...");

    window.location.href = url;

    setTimeout(() => {
      navigate({ to: "/" });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-secondary/30 pb-24">
      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-border glass">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <Link
            to="/"
            className="grid h-9 w-9 place-items-center rounded-full bg-card hover:bg-secondary"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <div>
            <div className="text-base font-black tracking-tight">
              Checkout
            </div>

            <div className="text-xs text-muted-foreground">
              WhatsApp Order • Cash on Delivery
            </div>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <div className="mx-auto grid max-w-5xl gap-4 px-4 py-5 md:grid-cols-[1fr_360px]">
        {/* FORM */}
        <div className="space-y-4">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              Delivery Details
            </h2>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <Field label="Full Name" error={errors.name}>
                <input
                  value={form.name}
                  onChange={(e) =>
                    set("name", e.target.value)
                  }
                  className="input"
                  placeholder="Enter your name"
                />
              </Field>

              <Field
                label="WhatsApp Number"
                error={errors.phone}
              >
                <input
                  value={form.phone}
                  onChange={(e) =>
                    set(
                      "phone",
                      e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10)
                    )
                  }
                  className="input"
                  placeholder="10-digit mobile number"
                  inputMode="numeric"
                />
              </Field>

              <Field label="Alternate Number (Optional)">
                <input
                  value={form.altPhone}
                  onChange={(e) =>
                    set(
                      "altPhone",
                      e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10)
                    )
                  }
                  className="input"
                  placeholder="Alternate mobile number"
                  inputMode="numeric"
                />
              </Field>

              <Field label="Area">
                <select
                  value={form.area}
                  onChange={(e) =>
                    set("area", e.target.value)
                  }
                  className="input"
                >
                  {ALLOWED_AREAS.map((area) => (
                    <option key={area}>{area}</option>
                  ))}
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field
                  label="House / Flat / Landmark"
                  error={errors.address}
                >
                  <textarea
                    rows={3}
                    value={form.address}
                    onChange={(e) =>
                      set("address", e.target.value)
                    }
                    className="input resize-none"
                    placeholder="House no, street, landmark..."
                  />
                </Field>
              </div>

              <div className="md:col-span-2">
                <Field label="Delivery Instructions (Optional)">
                  <input
                    value={form.notes}
                    onChange={(e) =>
                      set("notes", e.target.value)
                    }
                    className="input"
                    placeholder="Call before delivery..."
                  />
                </Field>
              </div>
            </div>

            {/* DELIVERY INFO */}
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-500/10 p-3 text-xs text-emerald-700 ring-1 ring-emerald-500/20">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />

              <span>
                Currently delivering around Botcha Square,
                Murali Nagar, Near Croma, Decathlon &
                Passport Office (~1km).
              </span>
            </div>

            {/* COD */}
            <label className="mt-4 flex items-start gap-3 rounded-xl border border-border p-3 text-sm">
              <input
                type="checkbox"
                checked={form.cod}
                onChange={(e) =>
                  set("cod", e.target.checked)
                }
                className="mt-1 h-4 w-4 accent-[color:var(--brand)]"
              />

              <span>
                <span className="font-semibold">
                  I will pay using Cash on Delivery
                </span>

                <span className="block text-xs text-muted-foreground">
                  Online payments are currently unavailable.
                </span>
              </span>
            </label>

            {errors.cod && (
              <div className="mt-1 text-xs text-destructive">
                {errors.cod}
              </div>
            )}
          </section>
        </div>

        {/* SUMMARY */}
        <aside className="space-y-4">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              Order Summary
            </h2>

            {lines.length === 0 ? (
              <div className="py-8 text-center text-sm text-muted-foreground">
                Your cart is empty.{" "}
                <Link
                  to="/"
                  className="font-semibold text-foreground underline"
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <ul className="mt-3 divide-y divide-border">
                {lines.map((l) => {
                  const p = productById(l.productId);

                  if (!p) return null;

                  return (
                    <li
                      key={l.productId}
                      className="flex items-center gap-3 py-2.5 text-sm"
                    >
                      <div className="grid h-10 w-10 place-items-center rounded-lg bg-secondary text-xl">
                        {p.emoji}
                      </div>

                      <div className="flex-1">
                        <div className="line-clamp-1 font-semibold">
                          {p.name}
                        </div>

                        <div className="text-[11px] text-muted-foreground">
                          ×{l.qty} • {p.quantity}
                        </div>
                      </div>

                      <div className="font-bold">
                        ₹{p.offerPrice * l.qty}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* TOTAL */}
            <div className="mt-3 space-y-1.5 border-t border-border pt-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery</span>

                <span className="font-semibold text-emerald-600">
                  FREE
                </span>
              </div>

              <div className="flex justify-between text-muted-foreground">
                <span>Convenience</span>

                <span className="font-semibold text-emerald-600">
                  FREE
                </span>
              </div>

              <div className="flex justify-between pt-1 text-lg font-black">
                <span>Total</span>

                <span>₹{total}</span>
              </div>
            </div>

            {/* BUTTON */}
            <button
              onClick={placeOrder}
              disabled={lines.length === 0}
              className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-500 text-sm font-bold text-white shadow-glow transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <MessageCircle className="h-4 w-4" />

              Place Order on WhatsApp
            </button>

            <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck className="h-3 w-3" />
              Secure Checkout • COD Only
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-muted-foreground">
        {label}
      </span>

      {children}

      {error && (
        <span className="mt-1 block text-xs text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}