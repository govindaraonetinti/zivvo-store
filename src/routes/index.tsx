import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CategoryRail } from "@/components/CategoryRail";
import { OfferBanners } from "@/components/OfferBanners";
import { ProductSection } from "@/components/ProductSection";
import { CartDrawer } from "@/components/CartDrawer";
import { FloatingWhatsApp, MobileCartBar } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { products } from "@/data/products";
import { useCart } from "@/store/cart";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zivvo — Everything Delivered Instantly in Murali Nagar" },
      { name: "description", content: "Zivvo delivers groceries, beverages, snacks, fresh cuts & essentials in 10 minutes around Murali Nagar, Botcha Square & nearby. Free delivery. Cash on Delivery." },
      { property: "og:title", content: "Zivvo — Quick Commerce, Done Right" },
      { property: "og:description", content: "10-minute delivery. Zero fees. Always fresh." },
    ],
  }),
  component: Index,
});

function Index() {
  const init = useCart((s) => s.init);
  useEffect(() => { init(); }, [init]);

  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = active === "all" || p.category === active;
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, active]);

  const isFiltering = query.trim() !== "" || active !== "all";

  const topPicks = filtered.filter((p) => p.topPick);
  const popular = filtered.filter((p) => p.popular);
  const freshCuts = filtered.filter((p) => p.category === "fresh-cuts");
  const bigDeals = filtered.filter((p) => p.originalPrice - p.offerPrice >= 20);
  const trending = filtered.filter((p) => p.trending);
  const featured = filtered.filter((p) => p.featured);

  const onShop = () => {
    const el = document.getElementById("shop");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <AnnouncementBar />
      <Navbar query={query} setQuery={setQuery} />
      <CategoryRail active={active} onChange={setActive} />

      <Hero onShop={onShop} />

      <div id="shop">
        <OfferBanners />

        {isFiltering ? (
          <ProductSection
            title={query ? `Results for "${query}"` : "Showing"}
            subtitle={`${filtered.length} product${filtered.length === 1 ? "" : "s"} found`}
            items={filtered}
          />
        ) : (
          <>
            <ProductSection title="Featured" accent="Picks" subtitle="Hand-picked by our team" items={featured} />
            <ProductSection title="Top Picks" accent="For You" subtitle="Based on what people love" items={topPicks} />
            <ProductSection title="Popular" accent="Near You" subtitle="Bestsellers around Murali Nagar" items={popular} />
            <ProductSection title="Fresh Cuts" accent="Specials" subtitle="Cut today, delivered in 15 min" items={freshCuts} />
            <ProductSection title="Up to 70%" accent="OFF" subtitle="Biggest savings of the week" items={bigDeals} />
            <ProductSection title="Trending" accent="Now" subtitle="Selling fast — grab yours" items={trending} />
            <ProductSection title="Everything Else" subtitle="Browse the full store" items={products} />
          </>
        )}
      </div>

      <Footer />
      <CartDrawer />
      <FloatingWhatsApp />
      <MobileCartBar />
    </div>
  );
}
