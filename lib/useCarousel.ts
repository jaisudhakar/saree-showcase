"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** Drag / wheel / arrow carousel state with a fractional position. */
export function useCarousel(count: number, opts: { loop?: boolean; initial?: number; step?: number } = {}) {
  const { loop = false, initial = 0, step = 220 } = opts;
  const [pos, setPos] = useState(initial);
  const [dragging, setDragging] = useState(false);
  const st = useRef({ x: 0, p: 0, moved: 0, active: false, captured: false, pid: -1 });
  const wheel = useRef({ acc: 0, lock: 0 });

  const clamp = useCallback((p: number) => (loop ? p : Math.max(0, Math.min(count - 1, p))), [loop, count]);
  const go = useCallback((i: number) => setPos(clamp(i)), [clamp]);
  const next = useCallback(() => setPos((p) => clamp(Math.round(p) + 1)), [clamp]);
  const prev = useCallback(() => setPos((p) => clamp(Math.round(p) - 1)), [clamp]);
  const index = mod(Math.round(pos), count);

  const offset = useCallback(
    (i: number) => {
      let d = i - pos;
      if (loop) {
        d = mod(d, count);
        if (d > count / 2) d -= count;
      }
      return d;
    },
    [pos, loop, count],
  );

  /** go to item i along the shortest path */
  const goTo = useCallback(
    (i: number) => {
      setPos((p) => {
        if (!loop) return clamp(i);
        let d = mod(i - Math.round(p), count);
        if (d > count / 2) d -= count;
        return Math.round(p) + d;
      });
    },
    [loop, count, clamp],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    st.current = { x: e.clientX, p: pos, moved: 0, active: true, captured: false, pid: e.pointerId };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = st.current;
    if (!s.active) return;
    const dx = e.clientX - s.x;
    s.moved = Math.max(s.moved, Math.abs(dx));
    if (s.moved > 6) {
      if (!s.captured) {
        (e.currentTarget as HTMLElement).setPointerCapture?.(s.pid);
        s.captured = true;
        setDragging(true);
      }
      setPos(clamp(s.p - dx / step));
    }
  };
  const end = () => {
    const s = st.current;
    if (!s.active) return;
    s.active = false;
    if (s.captured) {
      setDragging(false);
      setPos((p) => clamp(Math.round(p)));
    }
  };
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const now = Date.now();
    wheel.current.acc += e.deltaX;
    if (now < wheel.current.lock) return;
    if (Math.abs(wheel.current.acc) > 40) {
      if (wheel.current.acc > 0) next();
      else prev();
      wheel.current = { acc: 0, lock: now + 380 };
    }
  };
  /** true right after a drag, so item click handlers can ignore it */
  const wasDrag = () => st.current.moved > 6;

  return {
    pos,
    index,
    dragging,
    offset,
    go,
    goTo,
    next,
    prev,
    wasDrag,
    bind: { onPointerDown, onPointerMove, onPointerUp: end, onPointerCancel: end, onWheel },
  };
}

/** Calls fn every ms while enabled (respects reduced motion). */
export function useInterval(fn: () => void, ms: number | null) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    if (ms == null) return;
    const id = setInterval(() => ref.current(), ms);
    return () => clearInterval(id);
  }, [ms]);
}

export function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const f = () => setR(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return r;
}

/** true once the element has scrolled into view (and stays true). */
export function useInView<T extends Element>(margin = "-10% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
}

/** live visibility (toggles), for pausing off-screen animations */
export function useVisible<T extends Element>() {
  const ref = useRef<T>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, vis] as const;
}
