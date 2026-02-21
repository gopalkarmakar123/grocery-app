import { useState, useCallback } from "react";
import { COUPON_CODES, DISCOUNT_TIERS } from "@/data/groceries";
import type { DiscountTier, CouponRecord } from "@/types";

// ─── Return type ──────────────────────────────────────────────────────────────
export interface UseCouponReturn {
  appliedCoupon:   CouponRecord | null;
  couponError:     string;
  couponInput:     string;
  setCouponInput:  (v: string) => void;
  activeTier:      DiscountTier | null;
  tierDiscountAmt: number;
  couponDiscAmt:   number;
  total:           number;
  nextTier:        DiscountTier | null;
  amountToNext:    number | null;
  applyCoupon:     (code: string) => boolean;
  removeCoupon:    ()             => void;
}

export function useCoupon(subtotal: number): UseCouponReturn {
  const [appliedCoupon, setApplied]     = useState<CouponRecord | null>(null);
  const [couponError,   setError]       = useState("");
  const [couponInput,   setCouponInput] = useState("");

  // Auto tier
  const activeTier = [...DISCOUNT_TIERS].reverse().find((t) => subtotal >= t.threshold) ?? null;
  const tierDiscountAmt = activeTier ? (subtotal * activeTier.pct) / 100 : 0;
  const afterTier       = subtotal - tierDiscountAmt;

  // Coupon on top
  const couponDiscAmt = appliedCoupon ? (afterTier * appliedCoupon.discount) / 100 : 0;
  const total         = Math.max(0, afterTier - couponDiscAmt);

  // Progress to next tier
  const nextTier     = DISCOUNT_TIERS.find((t) => subtotal < t.threshold) ?? null;
  const amountToNext = nextTier ? nextTier.threshold - subtotal : null;

  const applyCoupon = useCallback((raw: string): boolean => {
    const code = raw.trim().toUpperCase();
    if (!code) { setError("Please enter a coupon code."); return false; }
    const info = COUPON_CODES[code];
    if (info) {
      setApplied({ code, ...info });
      setError("");
      setCouponInput("");
      return true;
    }
    setError("Invalid code. Try: FRESH10 · SAVE20 · WELCOME15 · VIP30");
    return false;
  }, []);

  const removeCoupon = useCallback(() => {
    setApplied(null);
    setError("");
    setCouponInput("");
  }, []);

  return {
    appliedCoupon, couponError, couponInput, setCouponInput,
    activeTier, tierDiscountAmt, couponDiscAmt, total,
    nextTier, amountToNext,
    applyCoupon, removeCoupon,
  };
}