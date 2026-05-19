import { categories } from "@/data/categories";
import { motion } from "framer-motion";

export function CategoryRail({
  active,
  onChange,
}: {
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="sticky top-[64px] z-30 border-b border-border/60 glass">
      <div className="mx-auto max-w-7xl px-2">
        <div className="scrollbar-none flex gap-2 overflow-x-auto py-3">
          {categories.map((c) => {
            const isActive = active === c.id;
            return (
              <button
                key={c.id}
                onClick={() => onChange(c.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "text-white"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="mr-1.5">{c.emoji}</span>
                {c.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
