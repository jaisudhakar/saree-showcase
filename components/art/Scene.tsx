"use client";
import { useId, useMemo } from "react";
import DrapedFigure, { FigureProps } from "./DrapedFigure";
import { rng } from "./fabric";

export type SceneKind = "palace" | "garden" | "lamps" | "temple" | "sea" | "courtyard" | "lane" | "studio";

export interface SceneProps {
  kind: SceneKind;
  figure: FigureProps;
  /** width of the drawing in units of 400px height. 300 = portrait card, 711 = 16:9 */
  w?: number;
  /** horizontal centre of the figure, 0..1 */
  fx?: number;
  /** figure height as share of the scene height */
  fh?: number;
  tone?: string;
  petals?: boolean;
  className?: string;
  seed?: number;
}

/** A lifestyle backdrop with a draped figure standing in it. */
export default function Scene({ kind, figure, w = 300, fx = 0.5, fh = 0.9, tone, petals, className, seed = 1 }: SceneProps) {
  const uid = "s" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const H = 400;
  const figH = H * fh;
  const figW = (figH * 200) / 520;
  const fxPx = w * fx - figW / 2;
  const fyPx = H - figH - (kind === "studio" ? 6 : 2);
  return (
    <svg viewBox={`0 0 ${w} ${H}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <Backdrop uid={uid} kind={kind} w={w} tone={tone} seed={seed} />
      <svg x={fxPx} y={fyPx} width={figW} height={figH} viewBox="0 0 200 520" overflow="visible">
        <DrapedFigure {...figure} />
      </svg>
      {kind === "lamps" && <Diyas w={w} front />}
      {petals && <Petals w={w} seed={seed} />}
      <rect width={w} height={H} fill={`url(#${uid}-vignette)`} />
      <defs>
        <radialGradient id={`${uid}-vignette`} cx=".5" cy=".45" r=".75">
          <stop offset=".6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function Backdrop({ uid, kind, w, tone, seed }: { uid: string; kind: SceneKind; w: number; tone?: string; seed: number }) {
  const H = 400;
  const bokeh = useMemo(() => {
    const r = rng(seed * 31 + 5);
    return Array.from({ length: 22 }).map(() => ({ x: r() * w, y: r() * 300, r: 10 + r() * 34, o: 0.15 + r() * 0.4, d: r() * 6 }));
  }, [w, seed]);

  switch (kind) {
    case "palace":
      return (
        <g>
          <rect width={w} height={H} fill={tone ?? "#e9dcc6"} />
          {Array.from({ length: Math.ceil(w / 110) + 1 }).map((_, i) => {
            const x = i * 110 - 20;
            return (
              <g key={i}>
                <path d={`M${x} 300 L${x} 120 Q${x} 60 ${x + 45} 50 Q${x + 90} 60 ${x + 90} 120 L${x + 90} 300 Z`} fill="#d9c7a8" />
                <path d={`M${x + 10} 300 L${x + 10} 125 Q${x + 10} 72 ${x + 45} 64 Q${x + 80} 72 ${x + 80} 125 L${x + 80} 300 Z`} fill="#c8b08a" opacity=".55" />
              </g>
            );
          })}
          <rect y="300" width={w} height="100" fill="#cdb894" />
          {Array.from({ length: Math.ceil(w / 24) }).map((_, i) =>
            [0, 1, 2, 3].map((j) => (
              <rect key={`${i}-${j}`} x={i * 24 + (j % 2) * 12} y={300 + j * 25} width="12" height="25" fill="#b89f78" opacity=".35" />
            )),
          )}
          <g transform={`translate(${w * 0.12} 250)`}>
            <path d="M-14 50 L14 50 L10 20 L-10 20 Z" fill="#8a4b25" />
            {[-20, -8, 4, 16].map((dx, i) => (
              <ellipse key={i} cx={dx} cy={10 - (i % 2) * 12} rx="10" ry="22" fill="#4f7a3a" transform={`rotate(${dx} ${dx} 10)`} />
            ))}
          </g>
        </g>
      );
    case "garden":
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}-gd-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={tone ?? "#4d6b34"} />
              <stop offset=".7" stopColor="#89a356" />
              <stop offset="1" stopColor="#5d7c32" />
            </linearGradient>
            <filter id={`${uid}-gd-blur`}>
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>
          <rect width={w} height={H} fill={`url(#${uid}-gd-sky)`} />
          <g filter={`url(#${uid}-gd-blur)`}>
            {bokeh.map((b, i) => (
              <circle key={i} className="bokeh" style={{ animationDelay: `${-b.d}s` }} cx={b.x} cy={b.y} r={b.r} fill={i % 3 ? "#c9d98a" : "#f3e7a1"} opacity={b.o} />
            ))}
          </g>
          <path d={`M0 330 Q${w / 2} 300 ${w} 330 L${w} 400 L0 400 Z`} fill="#4f6e2a" />
          {Array.from({ length: Math.ceil(w / 6) }).map((_, i) => (
            <line key={i} x1={i * 6} y1={400} x2={i * 6 + ((i % 3) - 1) * 3} y2={340 + (i % 5) * 4} stroke="#6f8f3a" strokeWidth="1.4" />
          ))}
        </g>
      );
    case "lamps":
      return (
        <g>
          <defs>
            <radialGradient id={`${uid}-lp-bg`} cx=".5" cy=".4" r=".8">
              <stop offset="0" stopColor={tone ?? "#6b2a17"} />
              <stop offset="1" stopColor="#1d0a06" />
            </radialGradient>
          </defs>
          <rect width={w} height={H} fill={`url(#${uid}-lp-bg)`} />
          {Array.from({ length: Math.ceil(w / 34) }).map((_, i) => (
            <g key={i} className="garland" style={{ animationDelay: `${-i * 0.4}s`, transformOrigin: `${i * 34 + 14}px 0px`, transformBox: "view-box" }}>
              {Array.from({ length: 7 + (i % 3) * 2 }).map((_, j) => (
                <circle key={j} cx={i * 34 + 14} cy={8 + j * 13} r="5.5" fill={j % 2 ? "#f2a51a" : "#f6c33c"} />
              ))}
            </g>
          ))}
          <Diyas w={w} />
        </g>
      );
    case "temple":
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}-tp-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={tone ?? "#c98a3e"} />
              <stop offset="1" stopColor="#7a4a1e" />
            </linearGradient>
            <linearGradient id={`${uid}-tp-ray`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff3cf" stopOpacity=".55" />
              <stop offset="1" stopColor="#fff3cf" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width={w} height={H} fill={`url(#${uid}-tp-bg)`} />
          {Array.from({ length: Math.ceil(w / 90) + 1 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 90 - 30} 0)`}>
              <rect x="0" y="0" width="38" height="400" fill="#a86e34" />
              {[40, 110, 180, 250, 320].map((y) => (
                <g key={y}>
                  <rect x="-4" y={y} width="46" height="12" fill="#8a5726" />
                  <path d={`M4 ${y + 30} L19 ${y + 16} L34 ${y + 30} L19 ${y + 44} Z`} fill="#94602c" />
                </g>
              ))}
            </g>
          ))}
          <polygon className="ray" points={`${w * 0.3},0 ${w * 0.5},0 ${w * 0.85},400 ${w * 0.45},400`} fill={`url(#${uid}-tp-ray)`} />
        </g>
      );
    case "sea":
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}-sea-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8fb3c9" />
              <stop offset=".55" stopColor={tone ?? "#f4cfa8"} />
              <stop offset=".62" stopColor="#f6dcbc" />
            </linearGradient>
            <linearGradient id={`${uid}-sea-water`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6c98ad" />
              <stop offset="1" stopColor="#3b6a80" />
            </linearGradient>
          </defs>
          <rect width={w} height={H} fill={`url(#${uid}-sea-sky)`} />
          <circle cx={w * 0.72} cy="210" r="34" fill="#fff1d6" opacity=".9" />
          <rect y="232" width={w} height="90" fill={`url(#${uid}-sea-water)`} />
          {Array.from({ length: 8 }).map((_, i) => (
            <path key={i} className="wave" style={{ animationDelay: `${-i * 0.7}s` }} d={`M-40 ${244 + i * 10} q20 -4 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0`} stroke="#d9ecf2" strokeOpacity=".35" fill="none" />
          ))}
          <rect y="320" width={w} height="80" fill="#e3cfae" />
          <path d={`M0 320 Q${w / 3} 312 ${w} 324`} stroke="#fff" strokeOpacity=".7" strokeWidth="3" fill="none" className="wave" />
        </g>
      );
    case "courtyard":
      return (
        <g>
          <rect width={w} height={H} fill={tone ?? "#efe7d2"} />
          <rect y="190" width={w} height="130" fill="#8a9a4a" />
          <rect y="186" width={w} height="6" fill="#2f5b3a" />
          <rect y="198" width={w} height="3" fill="#2f5b3a" />
          <rect y="320" width={w} height="80" fill="#dcd5c2" />
          {Array.from({ length: Math.ceil(w / 16) }).map((_, i) =>
            [0, 1, 2, 3, 4].map((j) => (
              <circle key={`${i}${j}`} cx={i * 16 + (j % 2) * 8} cy={328 + j * 16} r="3.2" fill="#9fb39a" opacity=".6" />
            )),
          )}
          <g transform={`translate(${w * 0.82} 250)`}>
            <rect x="-26" y="0" width="52" height="8" fill="#5a2c14" />
            <rect x="-22" y="8" width="6" height="70" fill="#5a2c14" />
            <rect x="16" y="8" width="6" height="70" fill="#5a2c14" />
            <rect x="-20" y="-14" width="40" height="14" fill="#e0a21f" />
            <rect x="-20" y="-6" width="40" height="3" fill="#b3123a" />
          </g>
          <path d={`M0 0 L${w * 0.4} 0 L${w * 0.2} 180 L0 180 Z`} fill="#fff" opacity=".18" className="ray" />
        </g>
      );
    case "lane":
      return (
        <g>
          <rect width={w} height={H} fill={tone ?? "#b9a58e"} />
          {Array.from({ length: Math.ceil(w / 70) + 1 }).map((_, i) => {
            const x = i * 70 - 10;
            const hue = ["#c9b79c", "#a98f78", "#d1bfa3", "#9e8a76"][i % 4];
            return (
              <g key={i}>
                <rect x={x} y={20 + (i % 3) * 18} width="66" height="380" fill={hue} />
                <path d={`M${x + 14} 200 L${x + 14} 150 Q${x + 33} 120 ${x + 52} 150 L${x + 52} 200 Z`} fill="#5a4636" opacity=".7" />
                <rect x={x + 16} y={70 + (i % 3) * 18} width="14" height="22" fill="#4f3e30" opacity=".6" />
                <rect x={x + 36} y={70 + (i % 3) * 18} width="14" height="22" fill="#4f3e30" opacity=".6" />
              </g>
            );
          })}
          <rect y="330" width={w} height="70" fill="#8d7a66" />
          <rect width={w} height={H} fill="#fff" opacity=".12" />
        </g>
      );
    default:
      return (
        <g>
          <defs>
            <radialGradient id={`${uid}-st-bg`} cx=".5" cy=".4" r=".75">
              <stop offset="0" stopColor="#fff" stopOpacity=".35" />
              <stop offset="1" stopColor="#000" stopOpacity=".1" />
            </radialGradient>
          </defs>
          <rect width={w} height={H} fill={tone ?? "#f4efe7"} />
          <rect width={w} height={H} fill={`url(#${uid}-st-bg)`} />
        </g>
      );
  }
}

function Diyas({ w, front }: { w: number; front?: boolean }) {
  const n = Math.max(3, Math.floor(w / 70));
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = ((i + 0.5) * w) / n + (front ? 18 : 0);
        const y = front ? 388 : 320 + (i % 2) * 14;
        if (front && i % 2) return null;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle cx="0" cy="-14" r="26" fill="#ffb648" opacity=".18" className="flame-glow" />
            <path d="M-12 0 Q0 10 12 0 L9 -4 L-9 -4 Z" fill="#a0522d" />
            <path className="flame" d="M0 -6 C-4 -10 -2 -16 0 -22 C2 -16 4 -10 0 -6 Z" fill="#ffd35a" style={{ animationDelay: `${-i * 0.23}s` }} />
          </g>
        );
      })}
    </g>
  );
}

function Petals({ w, seed }: { w: number; seed: number }) {
  const ps = useMemo(() => {
    const r = rng(seed * 13 + 3);
    return Array.from({ length: 14 }).map(() => ({ x: r() * w, d: r() * 8, s: 0.6 + r() * 0.8, c: r() > 0.5 ? "#f2a51a" : "#e2557a", dur: 6 + r() * 6 }));
  }, [w, seed]);
  return (
    <g>
      {ps.map((p, i) => (
        <ellipse
          key={i}
          className="petal"
          cx={p.x}
          cy="-10"
          rx={4 * p.s}
          ry={2.4 * p.s}
          fill={p.c}
          style={{ animationDelay: `${-p.d}s`, animationDuration: `${p.dur}s` }}
        />
      ))}
    </g>
  );
}
