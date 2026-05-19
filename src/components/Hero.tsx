import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin, Sparkles } from "lucide-react";
import hero from "@/assets/hero-basket.jpg";

export function Hero({ onShop }: { onShop: () => void }) {
  return (
    <section className="relative overflow-hidden bg-gradient-night text-white">
      {/* Glow blobs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[color:var(--brand)] opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[color:var(--warning)] opacity-25 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-8 md:grid-cols-12 md:gap-8 md:py-12">
        {/* Left */}
        <div className="md:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            10–15 min delivery · Cash on Delivery
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-4xl font-black leading-[1.05] tracking-tight md:text-6xl"
          >
            Everything Delivered{" "}
            <span className="text-gradient-shine animate-glow">Instantly</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 max-w-md text-sm text-white/70 md:text-base"
          >
            Groceries, beverages, snacks, fresh cuts & essentials delivered instantly around Murali Nagar.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-5 flex flex-wrap gap-3"
          >
            <button
              onClick={onShop}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-gradient-brand px-5 text-sm font-bold text-white shadow-glow transition hover:scale-[1.02]"
            >
              Shop Now <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </button>
            <button className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold backdrop-blur transition hover:bg-white/10">
              Explore Offers
            </button>
          </motion.div>
        </div>

        {/* Center image */}
        <div className="relative md:col-span-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="relative mx-auto aspect-square w-full max-w-[420px]"
          >
            <div className="absolute inset-0 rounded-[40%] bg-gradient-brand opacity-30 blur-2xl" />
            <img
              src={hero}
              alt="Premium grocery basket with fresh produce, snacks and beverages"
              width={1024}
              height={1024}
              className="relative h-full w-full object-contain animate-float"
            />
          </motion.div>
        </div>

        {/* Right delivery card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-3"
        >
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60">
              <MapPin className="h-3.5 w-3.5" /> Delivery area
            </div>
            <div className="mt-2 text-lg font-bold">Murali Nagar & nearby</div>
            <div className="mt-1 text-xs text-white/60">Botcha Sq · Croma · Decathlon · Passport Office (~1km)</div>

            <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-400/10 px-3 py-2 ring-1 ring-emerald-400/20">
              <Clock className="h-4 w-4 text-emerald-400" />
              <div>
                <div className="text-sm font-bold text-emerald-300">10–15 min</div>
                <div className="text-[11px] text-white/60">Free delivery · COD</div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] text-white/70">
              <div className="rounded-lg bg-white/5 p-2"><div className="text-base">🛵</div>Free</div>
              <div className="rounded-lg bg-white/5 p-2"><div className="text-base">💸</div>No Fees</div>
              <div className="rounded-lg bg-white/5 p-2"><div className="text-base">💵</div>COD</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
