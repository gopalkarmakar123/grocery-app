import { X, RotateCcw, ShoppingBag, Tag, Gift, TrendingUp, ChevronRight, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DISCOUNT_TIERS } from "@/data/groceries";
import { fmt } from "@/lib/utils";
import type { CartItem, DiscountTier, CouponRecord } from "@/types";

// ─── QtyControl ───────────────────────────────────────────────────────────────
interface QtyControlProps { qty: number; onInc: () => void; onDec: () => void; }

function QtyControl({ qty, onInc, onDec }: QtyControlProps) {
  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <button onClick={onDec} className="w-6 h-6 rounded-full border-2 border-cream-200 bg-white text-stone-500 font-bold text-sm flex items-center justify-center hover:border-terracotta-400 hover:text-terracotta-400 transition-colors">−</button>
      <span className="w-5 text-center text-sm font-bold tabular-nums">{qty}</span>
      <button onClick={onInc} className="w-6 h-6 rounded-full bg-terracotta-400 text-white font-bold text-sm flex items-center justify-center hover:bg-terracotta-500 transition-colors">+</button>
    </div>
  );
}

// ─── CartDrawer props ─────────────────────────────────────────────────────────
interface CartDrawerProps {
  open:            boolean;
  onClose:         () => void;
  cart:            CartItem[];
  onUpdateQty:     (id: number, delta: number) => void;
  onRemove:        (id: number) => void;
  onClear:         () => void;
  subtotal:        number;
  total:           number;
  activeTier:      DiscountTier | null;
  tierDiscountAmt: number;
  couponDiscAmt:   number;
  appliedCoupon:   CouponRecord | null;
  couponInput:     string;
  setCouponInput:  (v: string) => void;
  couponError:     string;
  nextTier:        DiscountTier | null;
  amountToNext:    number | null;
  onApplyCoupon:   (code: string) => void;
  onRemoveCoupon:  () => void;
}

export default function CartDrawer({
  open, onClose,
  cart, onUpdateQty, onRemove, onClear,
  subtotal, total, activeTier, tierDiscountAmt,
  couponDiscAmt, appliedCoupon,
  couponInput, setCouponInput, couponError,
  nextTier, amountToNext,
  onApplyCoupon, onRemoveCoupon,
}: CartDrawerProps) {
  if (!open) return null;

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  return (
    <>
      <div onClick={onClose} className="fixed inset-0 z-50 bg-stone-900/30 backdrop-blur-sm" />

      <aside className="animate-slideInRight fixed right-0 top-0 bottom-0 z-50 w-full max-w-[420px] bg-white shadow-2xl flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cream-200">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-terracotta-400" />
            <h2 className="font-display text-xl font-bold text-stone-800">Your Cart</h2>
            {cartCount > 0 && <Badge variant="default">{cartCount} items</Badge>}
          </div>
          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <Button variant="ghost" size="sm" onClick={onClear} className="text-stone-400 hover:text-red-500 gap-1.5 text-xs">
                <RotateCcw className="h-3 w-3" /> Clear
              </Button>
            )}
            <button onClick={onClose} className="w-8 h-8 rounded-xl bg-cream-100 hover:bg-cream-200 flex items-center justify-center transition-colors">
              <X className="h-4 w-4 text-stone-500" />
            </button>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2.5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-20">
              <span className="text-7xl">🛒</span>
              <div>
                <p className="font-display text-xl font-semibold text-stone-400">Cart is empty</p>
                <p className="text-sm text-stone-400 mt-1.5">Add some fresh items to get started!</p>
              </div>
              <Button variant="outline" onClick={onClose}>Browse Products</Button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="group flex items-center gap-3 p-3 rounded-xl bg-cream-50 border border-cream-200 hover:bg-cream-100 transition-colors"
              >
                <span className="text-3xl shrink-0">{item.em}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-stone-800 truncate">{item.name}</p>
                  <p className="text-xs text-stone-400">{fmt(item.price)} / {item.unit}</p>
                </div>
                <QtyControl
                  qty={item.qty}
                  onInc={() => onUpdateQty(item.id, 1)}
                  onDec={() => onUpdateQty(item.id, -1)}
                />
                <span className="font-bold text-sm text-terracotta-400 w-14 text-right tabular-nums">
                  {fmt(item.price * item.qty)}
                </span>
                <button
                  onClick={() => onRemove(item.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-stone-300 hover:text-red-500 shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-cream-200 space-y-4">

            {/* Tier progress */}
            {nextTier && amountToNext !== null && (
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3.5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-amber-700">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span className="text-xs font-semibold">
                      Add <span className="font-bold">{fmt(amountToNext)}</span> for {nextTier.pct}% off!
                    </span>
                  </div>
                  <span className="text-[10px] text-amber-500">{nextTier.label}+</span>
                </div>
                <div className="h-1.5 bg-amber-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-700"
                    style={{ width: `${Math.min(100, (subtotal / nextTier.threshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* Coupon */}
            {appliedCoupon ? (
              <div className="flex items-center justify-between bg-forest-400/10 border border-forest-400/20 rounded-xl px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Gift className="h-4 w-4 text-forest-500" />
                  <div>
                    <p className="text-xs font-bold text-forest-600">{appliedCoupon.code}</p>
                    <p className="text-[11px] text-forest-500">{appliedCoupon.label}</p>
                  </div>
                </div>
                <button onClick={onRemoveCoupon} className="text-forest-400 hover:text-forest-600 transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400 pointer-events-none" />
                    <Input
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Promo code…"
                      className="pl-9 uppercase tracking-widest text-xs"
                      onKeyDown={(e) => e.key === "Enter" && onApplyCoupon(couponInput)}
                    />
                  </div>
                  <Button variant="outline" size="sm" onClick={() => onApplyCoupon(couponInput)} className="shrink-0">
                    Apply
                  </Button>
                </div>
                {couponError && <p className="text-xs text-red-500 px-1">{couponError}</p>}
                <p className="text-[10px] text-stone-400 px-1">
                  Codes: <span className="font-mono font-semibold">FRESH10 · SAVE20 · WELCOME15 · VIP30</span>
                </p>
              </div>
            )}

            <Separator />

            {/* Pricing breakdown */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal</span><span>{fmt(subtotal)}</span>
              </div>
              {tierDiscountAmt > 0 && activeTier && (
                <div className="flex justify-between text-forest-500">
                  <span className="flex items-center gap-1.5">
                    <Badge variant="success" className="text-[10px] px-1.5">−{activeTier.pct}%</Badge>
                    Tier discount
                  </span>
                  <span>−{fmt(tierDiscountAmt)}</span>
                </div>
              )}
              {couponDiscAmt > 0 && appliedCoupon && (
                <div className="flex justify-between text-forest-500">
                  <span className="flex items-center gap-1.5">
                    <Badge variant="success" className="text-[10px] px-1.5">−{appliedCoupon.discount}%</Badge>
                    Coupon ({appliedCoupon.code})
                  </span>
                  <span>−{fmt(couponDiscAmt)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-500">
                <span>Delivery</span>
                <span className="font-semibold text-forest-500">Free</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between pt-1 border-t border-cream-200">
              <span className="font-display text-lg font-bold text-stone-800">Total</span>
              <span className="font-display text-2xl font-black text-terracotta-400">{fmt(total)}</span>
            </div>

            <Button size="lg" className="w-full gap-2">
              <span>Proceed to Checkout</span>
              <ChevronRight className="h-4 w-4" />
            </Button>

            {/* Tier reference */}
            <div className="space-y-1 pt-1">
              {DISCOUNT_TIERS.map((t) => (
                <p
                  key={t.threshold}
                  className={`text-[11px] flex items-center gap-1.5 ${subtotal >= t.threshold ? "text-forest-500 font-semibold" : "text-stone-400"}`}
                >
                  <span>{subtotal >= t.threshold ? "✓" : "○"}</span>
                  {t.pct}% off orders over {t.label}
                </p>
              ))}
            </div>
          </div>
        )}
      </aside>
    </>
  );
}