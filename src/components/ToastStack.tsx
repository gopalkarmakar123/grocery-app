import { cn } from "@/lib/utils";
import type { ToastMessage } from "@/types";

const VARIANT_STYLES: Record<string, string> = {
  default: "border-cream-200  bg-white",
  success: "border-green-100  bg-green-50",
  warning: "border-amber-100  bg-amber-50",
  error:   "border-red-100    bg-red-50",
};

const ACCENT_COLORS: Record<string, string> = {
  default: "bg-stone-400",
  success: "bg-forest-500",
  warning: "bg-amber-500",
  error:   "bg-red-500",
};

interface ToastStackProps {
  toasts: ToastMessage[];
}

export default function ToastStack({ toasts }: ToastStackProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-2.5 pointer-events-none">
      {toasts.map((t) => {
        const variant = t.variant ?? "default";
        return (
          <div
            key={t.id}
            className={cn(
              "animate-toastSlide flex items-start gap-3 px-4 py-3 rounded-2xl border-2 shadow-xl min-w-[280px] max-w-[340px]",
              VARIANT_STYLES[variant]
            )}
          >
            <div className={cn("w-1 self-stretch rounded-full shrink-0", ACCENT_COLORS[variant])} />
            {t.icon && <span className="text-xl shrink-0 mt-0.5">{t.icon}</span>}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-stone-800 leading-snug">{t.title}</p>
              {t.body && <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">{t.body}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}