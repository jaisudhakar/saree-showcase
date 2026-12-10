"use client";
import { motion } from "framer-motion";
import { useId } from "react";
import Scene from "./art/Scene";
import { MOODS } from "@/lib/data";
import { Eyebrow } from "./SectionHead";

const ARCH =
  "M0 330 V150 H12 V128 C12 95 50 80 70 55 C80 42 88 30 90 12 C92 30 100 42 110 55 C130 80 168 95 168 128 V150 H180 V330 Z";

function ArchWindow({ i }: { i: number }) {
  const m = MOODS[i];
  const id = "a" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <motion.figure
      className="arch"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ delay: i * 0.09, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="arch-frame">
        <svg viewBox="-4 -22 188 356" className="arch-svg" aria-hidden="true">
          <defs>
            <clipPath id={`${id}-c`}>
              <path d={ARCH} />
            </clipPath>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3d68f" />
              <stop offset=".5" stopColor="#b98a2e" />
              <stop offset="1" stopColor="#e9c46a" />
            </linearGradient>
          </defs>
          <g clipPath={`url(#${id}-c)`}>
            <svg x="0" y="0" width="180" height="330" viewBox="0 0 180 330">
              <Scene kind={m.scene} tone={m.tone} figure={{ ...m.figure, animate: true }} w={180} fh={0.86} fx={0.5} seed={i + 2} />
            </svg>
            <rect className="arch-shine" x="-120" y="0" width="60" height="330" fill="#fff" opacity=".22" transform="skewX(-18)" />
          </g>
          <path d={ARCH} fill="none" stroke={`url(#${id}-g)`} strokeWidth="3.2" />
          <path d={ARCH} fill="none" stroke="#f6e3b0" strokeWidth=".8" transform="translate(9 10) scale(.9 .95)" opacity=".8" />
          {/* finial (kalasam) */}
          <g fill={`url(#${id}-g)`}>
            <path d="M90 -20 L92 -12 L88 -12 Z" />
            <ellipse cx="90" cy="-7" rx="5" ry="4" />
            <rect x="85" y="-3" width="10" height="2.4" rx="1" />
            <rect x="88.6" y="-1" width="2.8" height="12" />
          </g>
        </svg>
      </div>
      <figcaption>{m.name}</figcaption>
    </motion.figure>
  );
}

export default function SixMoods() {
  return (
    <section className="section moods" id="archive">
      <div className="container">
        <div className="head-row">
          <div>
            <Eyebrow>The NOOLAM Archive</Eyebrow>
            <h2 className="h2">
              Six Moods. <span className="grad">Timeless Drapes</span>
            </h2>
          </div>
          <p className="lede right">Woven by hand, worn for a lifetime. Six silk stories, from quiet mornings to festive evenings.</p>
        </div>
        <div className="arches">
          {MOODS.map((_, i) => (
            <ArchWindow key={i} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
