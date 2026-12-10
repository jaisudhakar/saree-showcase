"use client";
import { motion } from "framer-motion";
import { WEAVE_STEPS } from "@/lib/data";
import { useVisible } from "@/lib/useCarousel";
import { Eyebrow } from "./SectionHead";

function Loom({ run }: { run: boolean }) {
  const warp = Array.from({ length: 44 });
  return (
    <svg viewBox="0 0 440 360" className={`loom${run ? " run" : ""}`} aria-hidden="true">
      <defs>
        <pattern id="loom-cloth" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="#8b1a2b" />
          <path d="M20 6 L30 20 L20 34 L10 20 Z" fill="#d9a845" />
          <circle cx="20" cy="20" r="3" fill="#8b1a2b" />
          <rect width="40" height="2" fill="#6d1020" />
        </pattern>
        <pattern id="loom-border" width="20" height="30" patternUnits="userSpaceOnUse">
          <rect width="20" height="30" fill="#1f5a34" />
          <path d="M0 26 L10 8 L20 26 Z" fill="#d9a845" />
        </pattern>
        <clipPath id="loom-woven">
          <rect className="woven" x="40" y="80" width="360" height="240" />
        </clipPath>
      </defs>
      {/* frame */}
      <rect x="20" y="20" width="400" height="16" rx="4" fill="#6b3518" />
      <rect x="20" y="320" width="400" height="20" rx="4" fill="#6b3518" />
      <rect x="20" y="20" width="14" height="320" fill="#7d4220" />
      <rect x="406" y="20" width="14" height="320" fill="#7d4220" />
      {/* warp threads */}
      {warp.map((_, i) => (
        <line key={i} x1={44 + i * 8} y1="36" x2={44 + i * 8} y2="320" stroke={i < 5 || i > 38 ? "#2f7a4a" : "#e8c9a0"} strokeWidth="1.4" />
      ))}
      {/* woven cloth growing upward */}
      <g clipPath="url(#loom-woven)">
        <rect x="40" y="80" width="360" height="240" fill="url(#loom-cloth)" />
        <rect x="40" y="80" width="40" height="240" fill="url(#loom-border)" />
        <rect x="360" y="80" width="40" height="240" fill="url(#loom-border)" />
        <rect x="80" y="80" width="2" height="240" fill="#d9a845" />
        <rect x="358" y="80" width="2" height="240" fill="#d9a845" />
      </g>
      {/* beater (reed) */}
      <g className="beater">
        <rect x="30" y="0" width="380" height="10" rx="3" fill="#a0602e" />
      </g>
      {/* shuttle with zari thread */}
      <g className="shuttle-y">
        <g className="shuttle">
          <path d="M0 0 L46 0 Q56 5 46 10 L0 10 Q-10 5 0 0 Z" fill="#c98a3e" stroke="#7d4220" />
          <ellipse cx="23" cy="5" rx="10" ry="2.6" fill="#f3d27a" />
        </g>
      </g>
    </svg>
  );
}

export default function Weave() {
  const [ref, vis] = useVisible<HTMLElement>();
  return (
    <section className="section weave" id="the-weave" ref={ref}>
      <div className="container weave-grid">
        <div className="weave-art">
          <Loom run={vis} />
          <p className="weave-caption">A korvai border, woven live — every 4 seconds a new line of zari.</p>
        </div>
        <div>
          <Eyebrow>The Weave</Eyebrow>
          <h2 className="h2">
            From thread <span className="grad">to heirloom.</span>
          </h2>
          <p className="lede">Every NOOLAM saree begins on a pit loom in Kanchipuram. This is what goes into the six yards you wear.</p>
          <ol className="steps">
            {WEAVE_STEPS.map((s, i) => (
              <motion.li key={s.n} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-10%" }} transition={{ delay: i * 0.1 }}>
                <span className="step-n">{s.n}</span>
                <div>
                  <strong>{s.title}</strong>
                  <p>{s.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
