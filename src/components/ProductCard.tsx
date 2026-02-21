import { Plus, Check } from "lucide-react";
import { cn, fmt } from "@/lib/utils";
import type { GroceryItem, CartItem } from "@/types";

// ─── QtyControl ───────────────────────────────────────────────────────────────
interface QtyControlProps {
  qty:   number;
  onInc: () => void;
  onDec: () => void;
}

function QtyControl({ qty, onInc, onDec }: QtyControlProps) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        onClick={onDec}
        className="qty-btn w-7 h-7 rounded-full border-2 border-cream-200 bg-white text-stone-600 font-bold text-base flex items-center justify-center hover:border-terracotta-400 hover:text-terracotta-400"
      >
        −
      </button>
      <span className="w-5 text-center text-sm font-bold tabular-nums text-stone-800">{qty}</span>
      <button
        onClick={onInc}
        className="qty-btn w-7 h-7 rounded-full bg-terracotta-400 text-white font-bold text-base flex items-center justify-center hover:bg-terracotta-500"
      >
        +
      </button>
    </div>
  );
}

// ─── ProductCard ──────────────────────────────────────────────────────────────
interface ProductCardProps {
  item:        GroceryItem;
  cartItem:    CartItem | undefined;
  onAdd:       (item: GroceryItem) => void;
  onUpdateQty: (id: number, delta: number) => void;
  style?:      React.CSSProperties;
}

export default function ProductCard({ item, cartItem, onAdd, onUpdateQty, style }: ProductCardProps) {
  const inCart = !!cartItem;

  return (
    <div
      className="card-hover animate-fadeInUp bg-white rounded-2xl border-2 border-cream-200 overflow-hidden flex flex-col"
      style={style}
    >
      {/* Visual zone */}
      <div className="relative h-28 flex items-center justify-center bg-gradient-to-br from-cream-100 to-terracotta-50 text-5xl select-none">
        {item.em}

        {inCart && (
          <div className="animate-popIn absolute top-2 left-2 w-5 h-5 rounded-full bg-forest-500 flex items-center justify-center">
            <Check className="h-3 w-3 text-white" strokeWidth={3} />
          </div>
        )}

        <span className="absolute top-2 right-2 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/80 text-stone-500 border border-cream-200">
          {item.cat}
        </span>
      </div>

      {/* Info */}
      <div className="p-3.5 flex flex-col gap-2 flex-1">
        <div>
          <p className="font-semibold text-[13px] text-stone-800 leading-snug">{item.name}</p>
          <p className="text-[11px] text-stone-400 mt-0.5 line-clamp-2 leading-relaxed">{item.desc}</p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-1">
          <div>
            <span className="font-display text-lg font-bold text-terracotta-400">{fmt(item.price)}</span>
            <span className="text-[11px] text-stone-400 ml-1">/ {item.unit}</span>
          </div>

          {inCart ? (
            <QtyControl
              qty={cartItem.qty}
              onInc={() => onUpdateQty(item.id, 1)}
              onDec={() => onUpdateQty(item.id, -1)}
            />
          ) : (
            <button
              onClick={() => onAdd(item)}
              className={cn(
                "flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold",
                "bg-terracotta-50 text-terracotta-400 border border-terracotta-100",
                "transition-all duration-150 hover:bg-terracotta-400 hover:text-white hover:border-terracotta-400"
              )}
            >
              <Plus className="h-3 w-3" />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}