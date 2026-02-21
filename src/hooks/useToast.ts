import { useState, useCallback } from "react";
import type { ToastMessage, ToastVariant } from "@/types";

let uid = 0;

interface AddToastOptions {
  title:    string;
  body?:    string;
  icon?:    string;
  variant?: ToastVariant;
}

export interface UseToastReturn {
  toasts:   ToastMessage[];
  addToast: (opts: AddToastOptions) => void;
}

export function useToast(): UseToastReturn {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback(({ title, body, icon, variant = "default" }: AddToastOptions) => {
    const id = ++uid;
    setToasts((t) => [...t.slice(-3), { id, title, body, icon, variant }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  return { toasts, addToast };
}