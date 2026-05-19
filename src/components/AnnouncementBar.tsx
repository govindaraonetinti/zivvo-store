import { Zap, Truck, ShieldCheck } from "lucide-react";

export function AnnouncementBar() {
  const text =
    "Currently delivering only around Botcha Square, Murali Nagar & nearby areas (~1km). More locations coming soon.";
  return (
    <div className="relative z-50 w-full overflow-hidden bg-gradient-night text-white">
      <div className="absolute inset-0 bg-gradient-brand opacity-20" />
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-2 text-xs font-medium">
        <div className="hidden items-center gap-5 md:flex">
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <Truck className="h-3.5 w-3.5" /> Zero Delivery Fee
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-amber-300" /> Zero Convenience Fee
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> No Hidden Charges
          </span>
        </div>
        <div className="hidden flex-1 text-center text-white/85 md:block">{text}</div>
        <div className="hidden text-white/60 md:block">Cash on Delivery</div>

        {/* Mobile marquee */}
        <div className="flex w-full overflow-hidden md:hidden">
          <div className="flex shrink-0 animate-marquee whitespace-nowrap gap-10 pr-10">
            {[...Array(2)].map((_, i) => (
              <span key={i} className="inline-flex items-center gap-3 text-white/90">
                <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Zero Delivery Fee</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-amber-300" /> Zero Convenience Fee</span>
                <span className="text-white/70">{text}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
