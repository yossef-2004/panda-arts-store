"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { translate, type DictKey } from "@/lib/i18n";
import { getProduct, type Lang, type Product } from "@/lib/store";

/* ------------------------------ Language ------------------------------ */

type LangCtx = {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (l: Lang) => void;
  t: (k: DictKey) => string;
};

const LanguageContext = createContext<LangCtx | null>(null);

export function useLang() {
  const c = useContext(LanguageContext);
  if (!c) throw new Error("useLang outside provider");
  return c;
}

/* -------------------------------- Cart -------------------------------- */

export type CartLine = { id: string; qty: number };

type CartCtx = {
  lines: CartLine[];
  ready: boolean;
  count: number;
  total: number;
  add: (p: Product, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartCtx | null>(null);

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart outside provider");
  return c;
}

const CART_KEY = "panda-arts-cart-v1";

/* ------------------------------- Toast -------------------------------- */

type ToastCtx = { show: (msg: string) => void };
const ToastContext = createContext<ToastCtx>({ show: () => {} });
export const useToast = () => useContext(ToastContext);

/* ------------------------------ Provider ------------------------------ */

export function Providers({ initialLang, children }: { initialLang: Lang; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  }, []);

  // load the cart once on the client
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        setLines(
          parsed.filter(
            (l) => l && typeof l.id === "string" && getProduct(l.id) && l.qty > 0,
          ),
        );
      }
    } catch {
      /* ignore corrupted storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(CART_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const show = useCallback((msg: string) => {
    setToast(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const add = useCallback((p: Product, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === p.id);
      if (found) return prev.map((l) => (l.id === p.id ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
      return [...prev, { id: p.id, qty }];
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, qty) } : l)),
    );
  }, []);

  const remove = useCallback((id: string) => setLines((prev) => prev.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);

  const langValue = useMemo<LangCtx>(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      setLang,
      t: (k) => translate(lang, k),
    }),
    [lang, setLang],
  );

  const cartValue = useMemo<CartCtx>(() => {
    let count = 0;
    let total = 0;
    for (const l of lines) {
      const p = getProduct(l.id);
      if (!p) continue;
      count += l.qty;
      total += p.price * l.qty;
    }
    return { lines, ready, count, total, add, setQty, remove, clear };
  }, [lines, ready, add, setQty, remove, clear]);

  const toastValue = useMemo(() => ({ show }), [show]);

  return (
    <LanguageContext.Provider value={langValue}>
      <CartContext.Provider value={cartValue}>
        <ToastContext.Provider value={toastValue}>
          {children}
          <div
            aria-live="polite"
            className={`pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex justify-center px-4 transition-all duration-300 ${
              toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <div className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-2xl ring-1 ring-white/10">
              <span className="me-2 text-amber">✓</span>
              {toast}
            </div>
          </div>
        </ToastContext.Provider>
      </CartContext.Provider>
    </LanguageContext.Provider>
  );
}
