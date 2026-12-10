"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useCarousel";
import Ticker from "./Ticker";
import { ArrowUpRight } from "./Icons";

const words = ["Woven", "for", "the", "Divine."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  return (
    <section id="home" className="hero" ref={ref} onPointerMove={onMove}>
      <div className="hero-bg">
        <div className="hero-media">
          {reduced ? (
            <img src="/images/hero.webp" alt="" className="hero-video" />
          ) : (
            <video className="hero-video" src="/videos/hero.mp4" poster="/images/hero.webp" autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
          )}
        </div>
      </div>
      <div className="hero-shade" />
      <div className="hero-content">
        <motion.p className="hero-badge" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
          <span className="dot" /> Kanchipuram · Pure Zari · Handwoven Silk
        </motion.p>
        <h1 className="hero-title" aria-label="Woven for the Divine.">
          {words.map((w, i) => (
            <span key={w} className="word-mask" aria-hidden="true">
              <motion.span
                className="word"
                initial={{ y: "110%", rotate: 4 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ delay: 0.35 + i * 0.11, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="hero-copy" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.7 }}>
          NOOLAM brings the temple looms of Kanchipuram home: Kanjivaram silk in heritage colours, bordered in real zari and finished by hand.
        </motion.p>
        <motion.div className="hero-ctas" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.7 }}>
          <a href="#try-the-look" className="btn btn-maroon btn-lg">
            Try the Look
            <span className="btn-orb">
              <ArrowUpRight size={16} />
            </span>
          </a>
          <a href="#the-rack" className="btn btn-white btn-lg">
            Browse the Rack
            <span className="btn-orb soft">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </motion.div>
      </div>
      <div className="hero-scroll" aria-hidden="true">
        <span />
      </div>
      <Ticker className="hero-ticker" />
    </section>
  );
}
