import { useState, useMemo } from "react";
import { GROCERY_ITEMS } from "@/data/groceries";
import { useCart } from "@/hooks/useCart";
import { useCoupon } from "@/hooks/useCoupon";
import { useToast } from "@/hooks/useToast";
import { fmt } from "@/lib/utils";
import type { GroceryItem, SortOption } from "@/types";

import Header      from "@/components/Header";
import HeroBanner  from "@/components/HeroBanner";
import FilterBar   from "@/components/FilterBar";
import ProductCard from "@/components/ProductCard";
import CartDrawer  from "@/components/CartDrawer";
import ToastStack  from "@/components/ToastStack";
import EmptyState  from "@/components/EmptyState";

export default function App() {
  const [cartOpen,  setCartOpen]  = useState(false);
  const [search,    setSearch]    = useState("");
  const [category,  setCategory]  = useState("All");
  const [sortBy,    setSortBy]    = useState<SortOption>("default");

  // ── Hooks ────────────────────────────────────────────────────────────────
  const {
    cart, cartCount, subtotal, history,
    addItem, removeItem, updateQty, clearCart, undo,
  } = useCart();

  const coupon    = useCoupon(subtotal);
  const { toasts, addToast } = useToast();

  // ── Filtered + sorted items ───────────────────────────────────────────────
  const filteredItems = useMemo(() => {
    let items = GROCERY_ITEMS;

    if (category !== "All") {
      items = items.filter((i) => i.cat === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.cat.toLowerCase().includes(q)   ||
          i.desc.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price-asc":  return [...items].sort((a, b) => a.price - b.price);
      case "price-desc": return [...items].sort((a, b) => b.price - a.price);
      case "name-asc":   return [...items].sort((a, b) => a.name.localeCompare(b.name));
      case "name-desc":  return [...items].sort((a, b) => b.name.localeCompare(a.name));
      default:           return items;
    }
  }, [category, search, sortBy]);

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleAdd = (item: GroceryItem) => {
    addItem(item);
    addToast({
      icon: item.em,
      variant: "success",
      title: "Added to cart!",
      body: `${item.name} — ${fmt(item.price)}`,
    });
  };

  const handleUndo = () => {
    undo();
    addToast({ icon: "↩️", variant: "default", title: "Action undone", body: "Cart reverted." });
  };

  const handleApplyCoupon = (code: string) => {
    const ok = coupon.applyCoupon(code);
    if (ok && coupon.appliedCoupon) {
      addToast({
        icon: "🎉",
        variant: "success",
        title: `Coupon applied — ${code}`,
        body: coupon.appliedCoupon.label,
      });
    }
  };

  return (
    <div className="min-h-screen bg-cream-50">

      <Header
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        onUndo={handleUndo}
        canUndo={history.length > 0}
      />

      <HeroBanner />

      <FilterBar
        search={search}      setSearch={setSearch}
        category={category}  setCategory={setCategory}
        sortBy={sortBy}      setSortBy={setSortBy}
      />

      {/* ── Product grid ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-28 sm:pb-10">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
          <p className="text-sm text-stone-500">
            Showing{" "}
            <span className="font-semibold text-stone-700">{filteredItems.length}</span> items
            {category !== "All" && (
              <> in <span className="font-semibold text-stone-700">{category}</span></>
            )}
          </p>
          {subtotal > 0 && (
            <p className="text-sm text-stone-500">
              Cart subtotal:{" "}
              <span className="font-display font-bold text-terracotta-400 text-base">{fmt(subtotal)}</span>
            </p>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <EmptyState onClear={() => { setSearch(""); setCategory("All"); }} />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredItems.map((item, i) => (
              <ProductCard
                key={item.id}
                item={item}
                cartItem={cart.find((c) => c.id === item.id)}
                onAdd={handleAdd}
                onUpdateQty={updateQty}
                style={{ animationDelay: `${Math.min(i * 28, 280)}ms` }}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── Mobile sticky cart bar ── */}
      {cartCount > 0 && !cartOpen && (
        <div className="fixed bottom-4 left-4 right-4 z-30 sm:hidden">
          <button
            onClick={() => setCartOpen(true)}
            className="w-full bg-terracotta-400 text-white rounded-2xl py-4 px-5 flex items-center justify-between shadow-xl shadow-terracotta-400/40 active:scale-95 transition-transform"
          >
            <span className="font-semibold text-sm">
              View Cart &nbsp;·&nbsp; {cartCount} items
            </span>
            <span className="font-display font-black text-base">{fmt(coupon.total)}</span>
          </button>
        </div>
      )}

      {/* ── Cart Drawer ── */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClear={clearCart}
        subtotal={subtotal}
        total={coupon.total}
        activeTier={coupon.activeTier}
        tierDiscountAmt={coupon.tierDiscountAmt}
        couponDiscAmt={coupon.couponDiscAmt}
        appliedCoupon={coupon.appliedCoupon}
        couponInput={coupon.couponInput}
        setCouponInput={coupon.setCouponInput}
        couponError={coupon.couponError}
        nextTier={coupon.nextTier}
        amountToNext={coupon.amountToNext}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={coupon.removeCoupon}
      />

      <ToastStack toasts={toasts} />
    </div>
  );
}