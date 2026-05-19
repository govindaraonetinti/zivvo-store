type Banner = { title: string; sub: string; emoji: string; gradient: string };

const banners: Banner[] = [
  { title: "Up to 70% OFF", sub: "Mega savings on essentials", emoji: "🎉", gradient: "from-fuchsia-500 via-purple-500 to-indigo-500" },
  { title: "Fresh Cuts Sale", sub: "Watermelon, pineapple & more", emoji: "🍉", gradient: "from-rose-500 via-orange-400 to-amber-400" },
  { title: "Buy 1 Get 1", sub: "On selected beverages", emoji: "🥤", gradient: "from-sky-500 via-cyan-400 to-emerald-400" },
  { title: "Daily Essentials", sub: "Stock up & save more", emoji: "🛒", gradient: "from-emerald-500 via-teal-400 to-cyan-500" },
  { title: "Free Delivery", sub: "Always, around your block", emoji: "🚚", gradient: "from-violet-500 via-pink-500 to-orange-400" },
];

export function OfferBanners() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-5">
      <div className="scrollbar-none flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
        {banners.map((b, i) => (
          <div
            key={i}
            className={`group relative h-32 w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl bg-gradient-to-br ${b.gradient} p-5 text-white shadow-card sm:w-[48%] md:h-40 md:w-[32%]`}
          >
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/15 blur-2xl" />
            <div className="text-3xl">{b.emoji}</div>
            <div className="mt-2 text-xl font-black leading-tight md:text-2xl">{b.title}</div>
            <div className="text-xs text-white/85 md:text-sm">{b.sub}</div>
            <div className="absolute bottom-4 right-4 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur transition group-hover:bg-white/30">
              Shop →
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
