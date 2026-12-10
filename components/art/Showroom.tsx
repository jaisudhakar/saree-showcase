"use client";
import { useMemo } from "react";
import DrapedFigure from "./DrapedFigure";
import { FabricDefs, Silk, rng, shade } from "./fabric";

/* Full-bleed heritage showroom drawn in one-point perspective. viewBox 1600×900. */

const VP = { x: 800, y: 400 };
const K = 2.4; // perspective strength
const s = (t: number) => 1 / (1 + K * t);
const map = (nearX: number, nearY: number, t: number): [number, number] => [
  Math.round((VP.x + (nearX - VP.x) * s(t)) * 10) / 10,
  Math.round((VP.y + (nearY - VP.y) * s(t)) * 10) / 10,
];
const poly = (pts: [number, number][]) => pts.map((p) => p.join(",")).join(" ");

const SILK_SHELF = [
  "#b3123a", "#e0a21f", "#1f6b3a", "#6b1d6e", "#e35d2a", "#0f4c81", "#d9468a", "#f0c94b",
  "#8a1c2b", "#2a8a7a", "#c0392b", "#f39c12", "#5b2c83", "#e8d5b5", "#9b2335", "#3a7d44",
];

function Shelves({ side }: { side: "left" | "right" }) {
  const cells = useMemo(() => {
    const r = rng(side === "left" ? 7 : 19);
    const nearX = side === "left" ? 0 : 1600;
    const cols = 7;
    const rows = 9;
    const tStart = 0.06;
    const tEnd = 1.0;
    const yTop = 90;
    const yBot = 800;
    const out: { frame: string; layers: { pts: string; c: string; edge: string }[] }[] = [];
    for (let c = 0; c < cols; c++) {
      const ta = tStart + ((tEnd - tStart) * c) / cols;
      const tb = tStart + ((tEnd - tStart) * (c + 0.86)) / cols;
      for (let rI = 0; rI < rows; rI++) {
        const ya = yTop + ((yBot - yTop) * rI) / rows;
        const yb = yTop + ((yBot - yTop) * (rI + 0.88)) / rows;
        const frame = poly([map(nearX, ya, ta), map(nearX, ya, tb), map(nearX, yb, tb), map(nearX, yb, ta)]);
        const n = 4 + Math.floor(r() * 3);
        const layers = [];
        for (let l = 0; l < n; l++) {
          const la = yb - ((yb - ya) * 0.92 * (l + 1)) / n;
          const lb = yb - ((yb - ya) * 0.92 * l) / n - 1.2;
          const inset = 0.004;
          const pts = poly([map(nearX, la, ta + inset), map(nearX, la, tb - inset), map(nearX, lb, tb - inset), map(nearX, lb, ta + inset)]);
          const col = SILK_SHELF[Math.floor(r() * SILK_SHELF.length)];
          layers.push({ pts, c: col, edge: shade(col, 0.18) });
        }
        out.push({ frame, layers });
      }
    }
    return out;
  }, [side]);
  return (
    <g>
      {cells.map((cell, i) => (
        <g key={i}>
          <polygon points={cell.frame} fill="#3b1a0e" />
          {cell.layers.map((l, j) => (
            <polygon key={j} points={l.pts} fill={l.c} stroke={l.edge} strokeWidth=".6" />
          ))}
        </g>
      ))}
    </g>
  );
}

const BANNERS: { x: number; t: number; silk: Silk; len: number }[] = [
  { x: 250, t: 0.25, len: 520, silk: { body: "#c2185b", accent: "#f3c04f", border: "#d9a845", weave: "butta" } },
  { x: 470, t: 0.6, len: 560, silk: { body: "#1f6b3a", accent: "#d9a845", border: "#b3123a", weave: "stripes" } },
  { x: 600, t: 0.95, len: 560, silk: { body: "#e0a21f", accent: "#b3123a", border: "#b3123a", weave: "checks" } },
  { x: 1000, t: 0.95, len: 560, silk: { body: "#6b1d6e", accent: "#d9a845", border: "#e0a21f", weave: "brocade" } },
  { x: 1130, t: 0.6, len: 560, silk: { body: "#b3123a", accent: "#d9a845", border: "#1f6b3a", weave: "butta" } },
  { x: 1350, t: 0.25, len: 520, silk: { body: "#0f4c81", accent: "#d9a845", border: "#d9a845", weave: "temple" } },
];

function Banner({ x, t, silk, len, i }: { x: number; t: number; silk: Silk; len: number; i: number }) {
  const id = `bn${i}`;
  const sc = s(t);
  const [cx, cy] = map(x, -20, t);
  const w = 90 * sc;
  const h = len * sc;
  return (
    <g transform={`translate(${cx - w / 2} ${cy})`}>
      <FabricDefs id={id} silk={silk} />
      <g className="banner-sway" style={{ transformOrigin: `${w / 2}px 0px`, transformBox: "view-box", animationDelay: `${-i * 1.3}s` }}>
        <line x1={w / 2} y1="0" x2={w / 2} y2={60 * sc} stroke="#c9a86a" strokeWidth={2 * sc} />
        <g transform={`translate(0 ${60 * sc}) scale(${sc})`}>
          <rect x="0" y="0" width="90" height={len} fill={`url(#${id}-body)`} />
          <rect x="0" y={len - 120} width="90" height="120" fill={`url(#${id}-pallu)`} />
          <rect x="0" y="0" width="12" height={len} fill={`url(#${id}-border)`} />
          <rect x="78" y="0" width="12" height={len} fill={`url(#${id}-border)`} />
          <rect x="0" y="0" width="90" height={len} fill={`url(#${id}-folds)`} />
          <rect x="-4" y="-6" width="98" height="10" rx="4" fill="#7a4a24" />
        </g>
      </g>
    </g>
  );
}

function Counter({ near, t0, t1, side }: { near: number; t0: number; t1: number; side: "left" | "right" }) {
  const nx = side === "left" ? near : 1600 - near;
  const nx2 = side === "left" ? near + 170 : 1600 - near - 170;
  const top = 640;
  const bot = 790;
  const p = (x: number, y: number, t: number) => map(x, y, t);
  return (
    <g>
      <polygon points={poly([p(nx, top, t0), p(nx2, top, t0), p(nx2, top, t1), p(nx, top, t1)])} fill="#efe6d8" />
      <polygon points={poly([p(nx2, top, t0), p(nx2, top, t1), p(nx2, bot, t1), p(nx2, bot, t0)])} fill="#6d3a1d" />
      <polygon points={poly([p(nx, top, t0), p(nx2, top, t0), p(nx2, bot, t0), p(nx, bot, t0)])} fill="#4e2613" />
      <polygon points={poly([p(nx2, top + 14, t0), p(nx2, top + 14, t1)].concat([p(nx2, top + 18, t1), p(nx2, top + 18, t0)]))} fill="#d9a845" opacity=".7" />
    </g>
  );
}

const LIGHT_ROWS = [0.12, 0.3, 0.52, 0.8, 1.1, 1.5];

export default function Showroom({ className }: { className?: string }) {
  const farL = map(0, 0, 1.6);
  const farR = map(1600, 0, 1.6);
  const farBL = map(0, 900, 1.6);
  const farBR = map(1600, 900, 1.6);
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sr-ceil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c99b5e" />
          <stop offset="1" stopColor="#f3d9a6" />
        </linearGradient>
        <linearGradient id="sr-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8cbb9" />
          <stop offset=".5" stopColor="#eee5d8" />
          <stop offset="1" stopColor="#c9b9a3" />
        </linearGradient>
        <linearGradient id="sr-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a1f22" />
          <stop offset="1" stopColor="#4a0f14" />
        </linearGradient>
        <linearGradient id="sr-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5a2a14" />
          <stop offset="1" stopColor="#8a4b25" />
        </linearGradient>
        <radialGradient id="sr-glow">
          <stop offset="0" stopColor="#fff4cf" stopOpacity="1" />
          <stop offset=".35" stopColor="#ffd98a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffb648" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sr-door" cx=".5" cy=".7" r=".7">
          <stop offset="0" stopColor="#ffe7a8" />
          <stop offset=".6" stopColor="#d9963a" />
          <stop offset="1" stopColor="#8a3a1a" />
        </radialGradient>
        <linearGradient id="sr-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff2c8" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff2c8" stopOpacity=".22" />
          <stop offset="1" stopColor="#fff2c8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g className="sr-layer sr-far">
        {/* ceiling, floor, walls */}
        <polygon points={poly([[0, 0], [1600, 0], farR, farL])} fill="url(#sr-ceil)" />
        <polygon points={poly([[0, 900], [1600, 900], farBR, farBL])} fill="url(#sr-floor)" />
        {Array.from({ length: 13 }).map((_, i) => {
          const nx = -400 + i * 200;
          return <line key={i} x1={nx} y1={900} x2={VP.x + (nx - VP.x) * s(1.6)} y2={VP.y + (900 - VP.y) * s(1.6)} stroke="#b9a68c" strokeWidth="1" opacity=".35" />;
        })}
        {[0.15, 0.4, 0.75, 1.15].map((t) => {
          const [, y] = map(0, 900, t);
          return <line key={t} x1="0" y1={y} x2="1600" y2={y} stroke="#b9a68c" opacity=".25" />;
        })}
        <polygon points={poly([[0, 0], farL, farBL, [0, 900]])} fill="url(#sr-wall)" />
        <polygon points={poly([[1600, 0], farR, farBR, [1600, 900]])} fill="url(#sr-wall)" transform="" />
        {/* back wall */}
        <polygon points={poly([farL, farR, farBR, farBL])} fill="url(#sr-back)" />
        <path
          d={`M${VP.x - 70} ${farBL[1]} L${VP.x - 70} ${VP.y - 30} Q${VP.x - 70} ${VP.y - 110} ${VP.x} ${VP.y - 130} Q${VP.x + 70} ${VP.y - 110} ${VP.x + 70} ${VP.y - 30} L${VP.x + 70} ${farBL[1]} Z`}
          fill="url(#sr-door)"
        />
        <rect x={VP.x - 34} y={VP.y - 60} width="68" height="84" fill="#d9a845" />
        <rect x={VP.x - 28} y={VP.y - 54} width="56" height="72" fill="#7a1f22" />
        <circle cx={VP.x} cy={VP.y - 24} r="14" fill="#e9b85a" opacity=".8" />
        <path d={`M${VP.x - 18} ${VP.y + 12} Q${VP.x} ${VP.y - 8} ${VP.x + 18} ${VP.y + 12} Z`} fill="#e9b85a" opacity=".8" />
        {[-150, 150].map((dx) => (
          <g key={dx}>
            <rect x={VP.x + dx - 22} y={VP.y - 40} width="44" height="56" fill="#d9a845" />
            <rect x={VP.x + dx - 18} y={VP.y - 36} width="36" height="48" fill="#3a2414" />
          </g>
        ))}
        {/* chandelier */}
        <g className="sr-flicker">
          <line x1={VP.x} y1={farL[1]} x2={VP.x} y2={VP.y - 150} stroke="#b08a4a" strokeWidth="2" />
          <circle cx={VP.x} cy={VP.y - 120} r="90" fill="url(#sr-glow)" />
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx={VP.x - 40 + i * 10} cy={VP.y - 128 + Math.abs(i - 4) * 4} r="3.5" fill="#fff6d8" />
          ))}
          <path d={`M${VP.x - 44} ${VP.y - 124} Q${VP.x} ${VP.y - 90} ${VP.x + 44} ${VP.y - 124}`} stroke="#e8c37a" strokeWidth="2" fill="none" />
        </g>
        {/* recessed lights */}
        {LIGHT_ROWS.map((t) =>
          [-420, -160, 160, 420].map((dx) => {
            const [x, y] = map(VP.x + dx, 0, t);
            const r = 26 * s(t);
            return (
              <g key={`${t}${dx}`} className="sr-flicker">
                <circle cx={x} cy={y + 30 * s(t)} r={r * 3.2} fill="url(#sr-glow)" opacity=".55" />
                <ellipse cx={x} cy={y + 30 * s(t)} rx={r} ry={r * 0.45} fill="#fffbe9" />
              </g>
            );
          }),
        )}
      </g>

      <g className="sr-layer sr-mid">
        <Shelves side="left" />
        <Shelves side="right" />
        {BANNERS.map((b, i) => (
          <Banner key={i} {...b} i={i} />
        ))}
        <Counter near={180} t0={0.35} t1={0.7} side="left" />
        <Counter near={180} t0={0.35} t1={0.7} side="right" />
      </g>

      <g className="sr-layer sr-near">
        <svg x="560" y="430" width="110" height="286" viewBox="0 0 200 520">
          <DrapedFigure mannequin animate={false} silk={{ body: "#b3123a", accent: "#d9a845", border: "#1f6b3a", weave: "stripes" }} blouse="#1f6b3a" />
        </svg>
        <svg x="930" y="420" width="120" height="312" viewBox="0 0 200 520">
          <DrapedFigure mannequin animate={false} silk={{ body: "#1f6b3a", accent: "#d9a845", border: "#b3123a", weave: "butta" }} blouse="#b3123a" />
        </svg>
        <svg x="1150" y="150" width="330" height="858" viewBox="0 0 200 520">
          <DrapedFigure mannequin silk={{ body: "#c0392b", accent: "#e8b84a", border: "#d9a845", zari: "#e9bf55", weave: "brocade" }} blouse="#a8172f" belt />
        </svg>
      </g>

      {/* drifting light beam */}
      <rect className="sr-beam" x="-400" y="-200" width="700" height="1400" fill="url(#sr-beam)" transform="rotate(20)" />
    </svg>
  );
}
