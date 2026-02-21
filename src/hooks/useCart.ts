import { useState, useEffect, useCallback } from "react";
import type { GroceryItem, CartItem } from "@/types";

const CART_KEY    = "freshmart:cart_v1";
const HISTORY_KEY = "freshmart:history_v1";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T): void {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
}

// ─── Return type ──────────────────────────────────────────────────────────────
export interface UseCartReturn {
  cart:      CartItem[];
  cartCount: number;
  subtotal:  number;
  history:   CartItem[][];
  addItem:    (item: GroceryItem)        => void;
  removeItem: (id: number)              => void;
  updateQty:  (id: number, delta: number) => void;
  clearCart:  ()                        => void;
  undo:       ()                        => void;
}

export function useCart(): UseCartReturn {
  const [cart,    setCartRaw] = useState<CartItem[]>(() => load<CartItem[]>(CART_KEY, []));
  const [history, setHistory] = useState<CartItem[][]>(() => load<CartItem[][]>(HISTORY_KEY, []));

  useEffect(() => { save(CART_KEY,    cart);    }, [cart]);
  useEffect(() => { save(HISTORY_KEY, history); }, [history]);

  /** Snapshot → mutate → commit */
  const mutate = useCallback((updater: (prev: CartItem[]) => CartItem[]) => {
    setCartRaw((prev) => {
      const next = updater(prev);
      setHistory((h) => [...h.slice(-49), prev]);
      return next;
    });
  }, []);

  const addItem = useCallback((item: GroceryItem) =>
    mutate((prev) => {
      const ex = prev.find((c) => c.id === item.id);
      return ex
        ? prev.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c)
        : [...prev, { ...item, qty: 1 }];
    }), [mutate]);

  const removeItem = useCallback((id: number) =>
    mutate((prev) => prev.filter((c) => c.id !== id)), [mutate]);

  const updateQty = useCallback((id: number, delta: number) =>
    mutate((prev) =>
      prev
        .map((c) => c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c)
        .filter((c) => c.qty > 0)
    ), [mutate]);

  const clearCart = useCallback(() => mutate(() => []), [mutate]);

  const undo = useCallback(() => {
    setHistory((h) => {
      if (!h.length) return h;
      const snap = h[h.length - 1];
      setCartRaw(snap);
      save(CART_KEY, snap);
      return h.slice(0, -1);
    });
  }, []);

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const subtotal  = cart.reduce((s, c) => s + c.price * c.qty, 0);

  return { cart, cartCount, subtotal, history, addItem, removeItem, updateQty, clearCart, undo };
}