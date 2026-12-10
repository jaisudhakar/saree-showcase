"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { inr } from "@/lib/data";
import { Close, Heart, Minus, Plus, Bag as BagIcon } from "./Icons";

export interface BagLine {
  key: string;
  name: string;
  price: number;
  qty: number;
  swatch: string;
  note?: string;
}

interface StoreCtx {
  bag: BagLine[];
  wish: Record<string, { name: string; price: number; swatch: string }>;
  count: number;
  add: (line: Omit<BagLine, "qty">, from?: Element | null) => void;
  addMany: (lines: Omit<BagLine, "qty">[], from?: Element | null) => void;
  toggleWish: (key: string, info: { name: string; price: number; swatch: string }) => void;
  isWished: (key: string) => boolean;
  toast: (msg: string) => void;
  openDrawer: (tab?: "bag" | "wish") => void;
  bagRef: React.MutableRefObject<HTMLButtonElement | null>;
  wishRef: React.MutableRefObject<HTMLButtonElement | null>;
}

const Ctx = createContext<StoreCtx | null>(null);
export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore outside StoreProvider");
  return c;
};

function fly(from: Element | null | undefined, to: Element | null, color: string, heart = false) {
  if (!from || !to || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = from.getBoundingClientRect();
  const b = to.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = heart ? "fly-dot fly-heart" : "fly-dot";
  el.style.background = heart ? "" : color;
  el.style.left = `${a.left + a.width / 2 - 14}px`;
  el.style.top = `${a.top + a.height / 2 - 14}px`;
  document.body.appendChild(el);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = el.animate(
    [
      { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 140}px) scale(1.25) rotate(160deg)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${dx}px, ${dy}px) scale(.35) rotate(320deg)`, opacity: 0.6 },
    ],
    { duration: 850, easing: "cubic-bezier(.5,0,.3,1)" },
  );
  anim.onfinish = () => {
    el.remove();
    to.classList.remove("bump");
    void (to as HTMLElement).offsetWidth;
    to.classList.add("bump");
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagLine[]>([]);
  const [wish, setWish] = useState<StoreCtx["wish"]>({});
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);
  const [drawer, setDrawer] = useState<null | "bag" | "wish">(null);
  const bagRef = useRef<HTMLButtonElement | null>(null);
  const wishRef = useRef<HTMLButtonElement | null>(null);
  const tid = useRef(0);

  // persist between visits
  useEffect(() => {
    try {
      const b = localStorage.getItem("noolam-bag");
      const w = localStorage.getItem("noolam-wish");
      if (b) setBag(JSON.parse(b));
      if (w) setWish(JSON.parse(w));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("noolam-bag", JSON.stringify(bag));
      localStorage.setItem("noolam-wish", JSON.stringify(wish));
    } catch {}
  }, [bag, wish]);

  const toast = useCallback((msg: string) => {
    const id = ++tid.current;
    setToasts((t) => [...t.slice(-2), { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);

  const merge = (prev: BagLine[], line: Omit<BagLine, "qty">) => {
    const i = prev.findIndex((l) => l.key === line.key);
    if (i >= 0) return prev.map((l, j) => (j === i ? { ...l, qty: l.qty + 1 } : l));
    return [...prev, { ...line, qty: 1 }];
  };

  const add = useCallback<StoreCtx["add"]>(
    (line, from) => {
      setBag((p) => merge(p, line));
      fly(from, bagRef.current, line.swatch);
      toast(`Added to bag · ${line.name}`);
    },
    [toast],
  );
  const addMany = useCallback<StoreCtx["addMany"]>(
    (lines, from) => {
      setBag((p) => lines.reduce(merge, p));
      fly(from, bagRef.current, lines[0]?.swatch ?? "#8b1a2b");
      toast(`Added ${lines.length} pieces to your bag`);
    },
    [toast],
  );
  const toggleWish = useCallback<StoreCtx["toggleWish"]>(
    (key, info) => {
      setWish((w) => {
        const n = { ...w };
        if (n[key]) delete n[key];
        else n[key] = info;
        return n;
      });
    },
    [],
  );
  const isWished = useCallback((key: string) => !!wish[key], [wish]);
  const count = bag.reduce((s, l) => s + l.qty, 0);
  const total = bag.reduce((s, l) => s + l.qty * l.price, 0);

  const value = useMemo<StoreCtx>(
    () => ({ bag, wish, count, add, addMany, toggleWish, isWished, toast, openDrawer: (t = "bag") => setDrawer(t), bagRef, wishRef }),
    [bag, wish, count, add, addMany, toggleWish, isWished, toast],
  );

  useEffect(() => {
    if (!drawer) return;
    const f = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(null);
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [drawer]);

  return (
    <Ctx.Provider value={value}>
      {children}

      <div className="toasts" role="status" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div key={t.id} className="toast" initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }}>
              <span className="toast-dot" /> {t.msg}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {drawer && (
          <motion.div className="drawer-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(null)}>
            <motion.aside
              className="drawer"
              role="dialog"
              aria-label={drawer === "bag" ? "Your bag" : "Your wishlist"}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
            >
              <header className="drawer-head">
                <div className="drawer-tabs">
                  <button className={drawer === "bag" ? "on" : ""} onClick={() => setDrawer("bag")}>
                    Bag <span>{count}</span>
                  </button>
                  <button className={drawer === "wish" ? "on" : ""} onClick={() => setDrawer("wish")}>
                    Wishlist <span>{Object.keys(wish).length}</span>
                  </button>
                </div>
                <button className="icon-btn" aria-label="Close" onClick={() => setDrawer(null)}>
                  <Close />
                </button>
              </header>

              {drawer === "bag" ? (
                <>
                  <div className="drawer-list">
                    {bag.length === 0 && (
                      <div className="empty">
                        <BagIcon size={34} />
                        <p>Your bag is waiting for its first silk.</p>
                      </div>
                    )}
                    <AnimatePresence initial={false}>
                      {bag.map((l) => (
                        <motion.div key={l.key} layout className="line" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30, height: 0 }}>
                          <span className="line-swatch" style={{ background: l.swatch }} />
                          <div className="line-info">
                            <strong>{l.name}</strong>
                            {l.note && <small>{l.note}</small>}
                            <span>{inr(l.price)}</span>
                          </div>
                          <div className="qty">
                            <button aria-label="Less" onClick={() => setBag((b) => b.flatMap((x) => (x.key === l.key ? (x.qty > 1 ? [{ ...x, qty: x.qty - 1 }] : []) : [x])))}>
                              <Minus size={14} />
                            </button>
                            <span>{l.qty}</span>
                            <button aria-label="More" onClick={() => setBag((b) => b.map((x) => (x.key === l.key ? { ...x, qty: x.qty + 1 } : x)))}>
                              <Plus size={14} />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                  <footer className="drawer-foot">
                    <div className="row">
                      <span>Subtotal</span>
                      <strong>{inr(total)}</strong>
                    </div>
                    <p className="fine">Free insured shipping across India · Blouse stitching on request</p>
                    <button className="btn btn-maroon wide" disabled={!bag.length} onClick={() => toast("This is a demo store — no checkout yet")}>
                      Checkout
                    </button>
                  </footer>
                </>
              ) : (
                <div className="drawer-list">
                  {Object.keys(wish).length === 0 && (
                    <div className="empty">
                      <Heart size={34} />
                      <p>Tap a heart on any silk to keep it here.</p>
                    </div>
                  )}
                  {Object.entries(wish).map(([k, w]) => (
                    <div key={k} className="line">
                      <span className="line-swatch" style={{ background: w.swatch }} />
                      <div className="line-info">
                        <strong>{w.name}</strong>
                        <span>{inr(w.price)}</span>
                      </div>
                      <button className="mini-btn" onClick={(e) => add({ key: k, name: w.name, price: w.price, swatch: w.swatch }, e.currentTarget)}>
                        Add to bag
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

/** Heart toggle wired to the wishlist. */
export function WishButton({ id, name, price, swatch, className = "heart-btn", size = 16 }: { id: string; name: string; price: number; swatch: string; className?: string; size?: number }) {
  const { isWished, toggleWish, toast, wishRef } = useStore();
  const on = isWished(id);
  return (
    <button
      className={`${className}${on ? " on" : ""}`}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        toggleWish(id, { name, price, swatch });
        if (!on) {
          fly(e.currentTarget, wishRef.current, "", true);
          toast(`Saved to wishlist · ${name}`);
        }
      }}
    >
      <Heart size={size} filled={on} />
    </button>
  );
}
