import { DISCOUNT_TIERS } from "@/data/groceries";

export default function HeroBanner() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-terracotta-50 via-amber-50/60 to-green-50 border-b border-cream-200">
      {/* Decorative blobs */}
      <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-terracotta-100/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-20 w-48 h-48 rounded-full bg-forest-400/10 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex items-center justify-between gap-6 relative">
        <div>
          <p className="text-[11px] font-bold text-terracotta-400 uppercase tracking-widest mb-2">
            Daily Fresh · 36 Products
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-black text-stone-800 leading-[1.15]">
            Your Neighbourhood<br />
            <span className="text-terracotta-400">Grocery Store</span>
          </h1>

          <div className="flex flex-wrap gap-2 mt-4">
            {DISCOUNT_TIERS.map((t) => (
              <span
                key={t.threshold}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 border border-cream-200 text-[11px] font-medium text-stone-500"
              >
                <span className="font-bold text-forest-500">{t.pct}% off</span>
                orders {t.label}+
              </span>
            ))}
          </div>
        </div>

        <div className="hidden sm:flex gap-3 text-5xl shrink-0 select-none">
          {["🍎", "🥦", "🧀", "🍊"].map((e, i) => (
            <span key={i} className="animate-shimmer" style={{ animationDelay: `${i * 0.18}s` }}>
              {e}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}