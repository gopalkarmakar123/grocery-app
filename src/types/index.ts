// ─── Domain Models ────────────────────────────────────────────────────────────

export interface GroceryItem {
  id:    number;
  name:  string;
  cat:   string;
  price: number;
  unit:  string;
  em:    string;
  desc:  string;
}

export interface CartItem extends GroceryItem {
  qty: number;
}

// ─── Discount / Coupon ────────────────────────────────────────────────────────

export interface DiscountTier {
  threshold: number;
  pct:       number;
  label:     string;
}

export interface CouponDefinition {
  discount: number;
  label:    string;
}

export interface CouponRecord extends CouponDefinition {
  code: string;
}

export type CouponCodeMap = Record<string, CouponDefinition>;

// ─── Toast ────────────────────────────────────────────────────────────────────

export type ToastVariant = "default" | "success" | "warning" | "error";

export interface ToastMessage {
  id:       number;
  title:    string;
  body?:    string;
  icon?:    string;
  variant?: ToastVariant;
}

// ─── Filter / Sort ────────────────────────────────────────────────────────────

export type SortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "name-desc";