import { ShoppingCart, Undo2, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onUndo: () => void;
  canUndo: boolean;
}

export default function Header({ cartCount, onCartClick, onUndo, canUndo }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 glass-header border-b border-cream-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-terracotta-400 flex items-center justify-center shadow-sm shadow-terracotta-400/30">
            <Leaf className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-display text-[22px] font-bold leading-none text-stone-800">FreshMart</p>
            <p className="text-[10px] text-stone-400 tracking-wide mt-0.5">Farm to table · Daily fresh</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {canUndo && (
            <Button
              variant="outline"
              size="sm"
              onClick={onUndo}
              className="gap-1.5 animate-undoPulse text-terracotta-400 border-terracotta-100 hover:bg-terracotta-50"
            >
              <Undo2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Undo</span>
            </Button>
          )}

          <button
            onClick={onCartClick}
            className={cn(
              "relative flex items-center gap-2 px-4 py-2 rounded-xl",
              "bg-terracotta-400 text-white text-sm font-semibold",
              "shadow-md shadow-terracotta-400/30 transition-all duration-150",
              "hover:-translate-y-0.5 hover:bg-terracotta-500 active:scale-95"
            )}
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="animate-popIn absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white text-terracotta-400 border-2 border-terracotta-400 text-[10px] font-black flex items-center justify-center">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}