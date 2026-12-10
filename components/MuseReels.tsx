"use client";
import { memo, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { REELS, Reel } from "@/lib/data";
import { useCarousel, useReducedMotion, useVisible } from "@/lib/useCarousel";
import { startDrone, stopDrone } from "@/lib/audio";
import { ChevronLeft, ChevronRight, Close, Pause, Play, SoundOn } from "./Icons";
import { Eyebrow } from "./SectionHead";

const REPEAT = 3;
const ITEMS = Array.from({ length: REELS.length * REPEAT }, (_, i) => REELS[i % REELS.length]);
const mmss = (s: number) => `0:${String(s).padStart(2, "0")}`;

const ReelFace = memo(function ReelFace({ reel, live }: { reel: Reel; live: boolean }) {
  const n = REELS.indexOf(reel);
  const poster = `/images/reels/${n}.webp`;
  return (
    <>
      <div className={`reel-media${live ? " live" : ""}`}>
        {live ? (
          <video src={`/videos/reel-${n}.mp4`} poster={poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
        ) : (
          <img src={poster} alt="" loading="lazy" draggable={false} />
        )}
      </div>
      <div className="reel-top">
        <span className="reel-no">
          <i className={live ? "rec" : ""} /> Reel {reel.no}
        </span>
        <span className="reel-dur">{mmss(reel.dur)}</span>
      </div>
      <div className="reel-bottom">
        <span className="reel-fabric">{reel.fabric}</span>
        <strong className="reel-title">{reel.title}</strong>
        <span className="reel-place">{reel.place}</span>
      </div>
    </>
  );
});

export default function MuseReels() {
  const c = useCarousel(ITEMS.length, { loop: true, initial: REELS.length + 3, step: 200 });
  const [paused, setPaused] = useState(false);
  const [full, setFull] = useState<Reel | null>(null);
  const [ref, visible] = useVisible<HTMLElement>();
  const reduced = useReducedMotion();
  const bar = useRef<HTMLSpanElement>(null);
  const prog = useRef(0);
  const reel = ITEMS[c.index];

  // progress of the centre reel; advances to the next when done
  useEffect(() => {
    prog.current = 0;
    if (bar.current) bar.current.style.transform = "scaleX(0)";
  }, [c.index]);
  useEffect(() => {
    if (paused || !visible || full || reduced || c.dragging) return;
    let raf = 0;
    let last = performance.now();
    const loop = (t: number) => {
      prog.current += (t - last) / 1000 / reel.dur;
      last = t;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, prog.current)})`;
      if (prog.current >= 1) {
        c.next();
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, visible, full, reduced, c.dragging, c.index, reel.dur]);

  return (
    <section className="section reels" id="reels" ref={ref}>
      <div className="container head-row">
        <div>
          <Eyebrow>The Muse Reels</Eyebrow>
          <h2 className="h2 xl">
            Silk, <span className="grad-gold">in motion.</span>
          </h2>
        </div>
        <div className="pick-side">
          <p className="lede right">Five drapes filmed the way they are lived in — lamp rooms, temple lanes, a morning by the sea. Tap the centre reel to watch it full screen, with sound.</p>
          <div className="arrow-pair">
            <button className="arrow-btn" aria-label="Previous reel" onClick={c.prev}>
              <ChevronLeft />
            </button>
            <button className="arrow-btn dark" aria-label={paused ? "Play reels" : "Pause reels"} onClick={() => setPaused((p) => !p)}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button className="arrow-btn" aria-label="Next reel" onClick={c.next}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>

      <div className={`reel-stage${c.dragging ? " dragging" : ""}`} {...c.bind} role="region" aria-roledescription="carousel" aria-label="Reels">
        {ITEMS.map((r, i) => {
          const d = c.offset(i);
          const a = Math.abs(d);
          const th = d * 15;
          const R = 1050;
          const rad = (th * Math.PI) / 180;
          const center = a < 0.5;
          return (
            <div
              key={i}
              className={`reel${center ? " center" : ""}`}
              style={{
                transform: `translateX(-50%) translateX(${(R * Math.sin(rad)).toFixed(1)}px) translateZ(${(R * (Math.cos(rad) - 1) - a * 40).toFixed(1)}px) rotateY(${th.toFixed(2)}deg)`,
                opacity: a > 5.6 ? 0 : 1 - Math.max(0, a - 3.5) * 0.35,
                zIndex: 100 - Math.round(a * 4),
              }}
              onClick={() => {
                if (c.wasDrag()) return;
                if (center) setFull(r);
                else c.goTo(i);
              }}
            >
              <ReelFace reel={r} live={center} />
              {center && (
                <>
                  <button className="reel-play" aria-label={`Watch ${r.title} full screen`}>
                    <Play size={20} />
                  </button>
                  <span className="reel-progress">
                    <span ref={bar} />
                  </span>
                </>
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence>{full && <FullReel reel={full} onClose={() => setFull(null)} />}</AnimatePresence>
    </section>
  );
}

function FullReel({ reel, onClose }: { reel: Reel; onClose: () => void }) {
  const bar = useRef<HTMLSpanElement>(null);
  const [cur, setCur] = useState(reel);
  useEffect(() => {
    startDrone(cur.pitch);
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      const p = (t - t0) / 1000 / cur.dur;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, p)})`;
      if (p >= 1) {
        const i = REELS.indexOf(cur);
        setCur(REELS[(i + 1) % REELS.length]);
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      stopDrone();
    };
  }, [cur]);
  useEffect(() => {
    const f = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", f);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", f);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  const i = REELS.indexOf(cur);
  return (
    <motion.div className="full-reel" role="dialog" aria-label={`${cur.title} reel`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="full-card" initial={{ scale: 0.85, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", damping: 24, stiffness: 220 }} onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.div key={cur.no} className="full-inner" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ReelFace reel={cur} live />
          </motion.div>
        </AnimatePresence>
        <span className="reel-progress full">
          <span ref={bar} />
        </span>
        <span className="full-sound">
          <SoundOn size={14} /> Tanpura drone
          <span className="eq">
            <i />
            <i />
            <i />
          </span>
        </span>
        <button className="full-close" aria-label="Close reel" onClick={onClose}>
          <Close size={18} />
        </button>
        <button className="full-nav l" aria-label="Previous reel" onClick={() => setCur(REELS[(i - 1 + REELS.length) % REELS.length])}>
          <ChevronLeft />
        </button>
        <button className="full-nav r" aria-label="Next reel" onClick={() => setCur(REELS[(i + 1) % REELS.length])}>
          <ChevronRight />
        </button>
      </motion.div>
    </motion.div>
  );
}
