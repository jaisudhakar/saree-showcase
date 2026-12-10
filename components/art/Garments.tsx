"use client";
import { useId } from "react";
import { FabricDefs, Silk, ZARI, shade } from "./fabric";

const useSvgId = (p: string) => p + useId().replace(/[^a-zA-Z0-9]/g, "");

export function Hanger({ id }: { id: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9774a" />
          <stop offset=".55" stopColor="#8f4f2a" />
          <stop offset="1" stopColor="#6b3518" />
        </linearGradient>
      </defs>
      <path d="M80 36 V25 C80 19 88 17 89 10 C90 4 85 1 80.5 2.5 C77 3.7 76 6.5 77 9" stroke="#8c9096" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <rect x="15" y="61" width="130" height="6.5" rx="3.2" fill={`url(#${id}-wood)`} />
      <path d="M13 63 C34 50 62 38 80 33 C98 38 126 50 147 63 C151 66 149 72 143 70.5 C124 60 98 47 80 43 C62 47 36 60 17 70.5 C11 72 9 66 13 63 Z" fill={`url(#${id}-wood)`} />
      <path d="M18 64 C38 52 62 41 80 36.5 C98 41 122 52 142 64" stroke="#e2b089" strokeWidth=".9" fill="none" opacity=".7" />
      <circle cx="80" cy="36" r="3" fill="#c9cdd2" />
    </g>
  );
}

type View = "front" | "back";

/** A saree folded over a wooden hanger. viewBox 160×330 */
export function HangingSaree({ silk, view = "front", className }: { silk: Silk; view?: View; className?: string }) {
  const id = useSvgId("hs");
  const cloth =
    "M18 62 Q80 60 142 62 C144 140 146 220 148 300 Q134 311 120 304 Q106 313 92 305 Q78 313 64 305 Q48 313 34 304 Q22 309 12 300 C14 220 16 140 18 64 Z";
  const z = silk.zari ?? ZARI;
  return (
    <svg viewBox="0 0 160 330" className={className} aria-hidden="true">
      <FabricDefs id={id} silk={silk} />
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={cloth} />
        </clipPath>
      </defs>
      {/* back layer peeking out */}
      <path d={cloth} transform="translate(5 7)" fill={shade(silk.body, -0.18)} />
      <path d={cloth} transform="translate(5 7)" fill={`url(#${id}-border)`} clipPath={`url(#${id}-clip)`} opacity="0" />
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="0" y="50" width="160" height="280" fill={`url(#${id}-body)`} />
        {view === "front" ? (
          <>
            <rect x="0" y="262" width="160" height="60" fill={`url(#${id}-border)`} />
            <rect x="0" y="262" width="160" height="2" fill={z} />
            <rect x="124" y="64" width="22" height="200" fill={`url(#${id}-border)`} opacity=".95" />
          </>
        ) : (
          <>
            <rect x="0" y="170" width="160" height="160" fill={`url(#${id}-pallu)`} />
            <rect x="0" y="168" width="160" height="3" fill={z} />
            <rect x="0" y="292" width="160" height="40" fill={`url(#${id}-border)`} />
          </>
        )}
        <rect x="0" y="50" width="160" height="280" fill={`url(#${id}-folds)`} />
        <rect x="0" y="50" width="160" height="280" fill={`url(#${id}-sheen)`} />
        <rect x="0" y="50" width="160" height="280" fill={`url(#${id}-shade)`} />
        <path d="M18 62 Q80 60 142 62 L142 74 Q80 70 18 74 Z" fill="#000" opacity=".16" />
      </g>
      <Hanger id={id} />
    </svg>
  );
}

/** Pavadai skirt + davani on a hanger (half saree). viewBox 160×330 */
export function HangingHalfSaree({ silk, davani, view = "front", className }: { silk: Silk; davani: string; view?: View; className?: string }) {
  const id = useSvgId("hh");
  const z = silk.zari ?? ZARI;
  const skirt = "M40 68 L120 68 C128 140 140 220 152 298 Q80 312 8 298 C20 220 32 140 40 68 Z";
  return (
    <svg viewBox="0 0 160 330" className={className} aria-hidden="true">
      <FabricDefs id={id} silk={silk} />
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={skirt} />
        </clipPath>
        <linearGradient id={`${id}-dav`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={davani} stopOpacity=".92" />
          <stop offset="1" stopColor={shade(davani, -0.12)} stopOpacity=".8" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="0" y="60" width="160" height="260" fill={`url(#${id}-body)`} />
        <rect x="0" y="262" width="160" height="50" fill={`url(#${id}-border)`} />
        <rect x="0" y="60" width="160" height="260" fill={`url(#${id}-folds)`} />
        <rect x="0" y="60" width="160" height="260" fill={`url(#${id}-sheen)`} />
        {[30, 55, 80, 105, 130].map((x) => (
          <line key={x} x1={60 + (x - 80) * 0.25} y1="80" x2={x} y2="300" stroke="#000" strokeOpacity=".12" />
        ))}
      </g>
      <rect x="38" y="66" width="84" height="10" rx="2" fill={silk.border} />
      <rect x="38" y="70" width="84" height="2" fill={z} />
      {view === "front" ? (
        <g>
          <path d="M112 60 C130 66 138 76 140 92 L66 238 C58 230 50 224 44 222 Z" fill={`url(#${id}-dav)`} />
          <path d="M44 222 C50 224 58 230 66 238" stroke={z} strokeWidth="5" fill="none" />
          <path d="M140 92 L66 238" stroke={z} strokeWidth="3" />
          <path d="M112 60 L44 222" stroke={z} strokeWidth="1.4" opacity=".8" />
        </g>
      ) : (
        <path d="M36 60 L124 60 L130 170 Q80 182 30 170 Z" fill={`url(#${id}-dav)`} />
      )}
      <path d="M58 68 L58 56 M102 68 L102 56" stroke="#9a9ea4" strokeWidth="2" />
      <Hanger id={id} />
    </svg>
  );
}

export type Sleeve = "short" | "elbow" | "full";

/** Silk blouse on a hanger. viewBox 160×330 (sits in the top 2/3) */
export function HangingBlouse({ color, sleeve = "elbow", view = "front", trim, className }: { color: string; sleeve?: Sleeve; view?: View; trim?: string; className?: string }) {
  const id = useSvgId("hb");
  const z = trim ?? ZARI;
  const dark = shade(color, -0.2);
  const sleevePath =
    sleeve === "short"
      ? "M48 64 L36 72 C28 78 22 92 18 114 L37 118 C37 108 37 100 38 94 Z"
      : sleeve === "elbow"
        ? "M48 64 L36 72 C24 80 15 102 10 146 L31 150 C33 128 35 112 38 100 Z"
        : "M48 64 L36 72 C24 82 14 122 10 238 L28 240 C31 172 34 122 38 100 Z";
  const cuff = sleeve === "short" ? [18, 114, 37, 118] : sleeve === "elbow" ? [10, 146, 31, 150] : [10, 238, 28, 240];
  const torso = "M48 64 Q80 56 112 64 L124 72 C126 100 124 140 124 178 Q80 190 36 178 C36 140 34 100 36 72 Z";
  return (
    <svg viewBox="0 0 160 330" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-silk`} x1="0" y1="0" x2="1" y2=".3">
          <stop offset="0" stopColor={shade(color, -0.08)} />
          <stop offset=".35" stopColor={shade(color, 0.08)} />
          <stop offset=".6" stopColor={color} />
          <stop offset="1" stopColor={shade(color, -0.14)} />
        </linearGradient>
        <pattern id={`${id}-tex`} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="none" />
          <rect width="4" height=".6" fill="#000" opacity=".06" />
          <rect width=".6" height="4" fill="#fff" opacity=".05" />
        </pattern>
      </defs>
      <Hanger id={id} />
      <path d={sleevePath} fill={`url(#${id}-silk)`} />
      <path d={sleevePath} transform="translate(160 0) scale(-1 1)" fill={`url(#${id}-silk)`} />
      <path d={torso} fill={`url(#${id}-silk)`} />
      <path d={torso} fill={`url(#${id}-tex)`} />
      <path d={sleevePath} fill={`url(#${id}-tex)`} />
      <path d={sleevePath} transform="translate(160 0) scale(-1 1)" fill={`url(#${id}-tex)`} />
      {/* darts and seams */}
      <path d="M60 120 L64 176 M100 120 L96 176" stroke={dark} strokeWidth="1" opacity=".5" />
      <path d="M38 100 C40 120 38 150 36 178 M122 100 C120 120 122 150 124 178" stroke={dark} strokeWidth=".8" opacity=".35" />
      {view === "front" ? (
        <>
          <path d="M56 62 Q80 102 104 62 Q80 70 56 62 Z" fill={shade(color, -0.32)} />
          <path d="M56 62 Q80 102 104 62" stroke={z} strokeWidth="3" fill="none" />
          {Array.from({ length: 13 }).map((_, i) => {
            const t = i / 12;
            const x = (1 - t) * (1 - t) * 56 + 2 * (1 - t) * t * 80 + t * t * 104;
            const y = (1 - t) * (1 - t) * 62 + 2 * (1 - t) * t * 102 + t * t * 62;
            return <path key={i} d={`M${x.toFixed(2)} ${(y + 3).toFixed(2)} l-2.4 4.2 l2.4 1.6 l2.4 -1.6 Z`} fill={z} />;
          })}
        </>
      ) : (
        <>
          <path d="M54 62 Q80 142 106 62 Q80 70 54 62 Z" fill={shade(color, -0.32)} />
          <path d="M54 62 Q80 142 106 62" stroke={z} strokeWidth="3" fill="none" />
          <path d="M70 108 C66 140 62 170 64 200 M90 108 C94 140 98 170 96 200" stroke={z} strokeWidth="1.2" fill="none" />
          <circle cx="64" cy="204" r="4" fill={z} />
          <circle cx="96" cy="204" r="4" fill={z} />
          <path d="M60 206 L58 220 M64 208 L64 222 M68 206 L70 220 M92 206 L90 220 M96 208 L96 222 M100 206 L102 220" stroke={z} strokeWidth="1" />
        </>
      )}
      <path d="M36 178 Q80 190 124 178" stroke={z} strokeWidth="3" fill="none" />
      {[0, 1].map((m) => (
        <g key={m} transform={m ? "translate(160 0) scale(-1 1)" : undefined}>
          <path d={`M${cuff[0]} ${cuff[1]} L${cuff[2]} ${cuff[3]}`} stroke={z} strokeWidth="5" />
          {[0.15, 0.4, 0.65, 0.9].map((t) => (
            <circle key={t} cx={cuff[0] + (cuff[2] - cuff[0]) * t} cy={cuff[1] + (cuff[3] - cuff[1]) * t - 6} r="1.6" fill={z} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** A folded saree as it would sit on a shelf or in a product thumbnail. viewBox 120×90 */
export function FoldedSaree({ silk, className }: { silk: Silk; className?: string }) {
  const id = useSvgId("fs");
  const z = silk.zari ?? ZARI;
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden="true">
      <FabricDefs id={id} silk={silk} />
      <path d="M14 30 L104 22 L110 70 L20 80 Z" fill={shade(silk.body, -0.2)} />
      <path d="M10 22 L100 14 L106 62 L16 72 Z" fill={`url(#${id}-body)`} />
      <path d="M10 22 L100 14 L102 30 L12 38 Z" fill={`url(#${id}-pallu)`} />
      <path d="M12 60 L104 52 L106 62 L16 72 Z" fill={`url(#${id}-border)`} />
      <path d="M10 22 L100 14 L106 62 L16 72 Z" fill={`url(#${id}-sheen)`} />
      <path d="M12 38 L102 30" stroke={z} strokeWidth="1.2" />
    </svg>
  );
}

/* ---------------- jewellery thumbnails (viewBox 100×100) ---------------- */

export function Choker({ stone = "#d1477a", className }: { stone?: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M12 30 Q50 74 88 30" stroke="#b98a2e" strokeWidth="11" fill="none" strokeLinecap="round" />
      <path d="M12 30 Q50 74 88 30" stroke={ZARI} strokeWidth="7" fill="none" strokeLinecap="round" />
      {Array.from({ length: 9 }).map((_, i) => {
        const t = 0.1 + (i / 8) * 0.8;
        const x = (1 - t) * (1 - t) * 12 + 2 * (1 - t) * t * 50 + t * t * 88;
        const y = (1 - t) * (1 - t) * 30 + 2 * (1 - t) * t * 74 + t * t * 30;
        return (
          <g key={i}>
            <circle cx={x.toFixed(2)} cy={y.toFixed(2)} r="2.6" fill={stone} />
            <path d={`M${x.toFixed(2)} ${(y + 4).toFixed(2)} l-2.4 6 l2.4 3 l2.4 -3 Z`} fill={ZARI} />
            <circle cx={x.toFixed(2)} cy={(y + 15).toFixed(2)} r="1.6" fill="#fbf5e6" />
          </g>
        );
      })}
      <path d="M44 56 L50 72 L56 56 Z" fill={ZARI} stroke="#9a6d1d" strokeWidth=".8" />
      <circle cx="50" cy="62" r="3" fill={stone} />
    </svg>
  );
}

export function Jhumkas({ className }: { className?: string }) {
  const one = (x: number) => (
    <g transform={`translate(${x} 0)`}>
      <circle cx="0" cy="18" r="6" fill={ZARI} stroke="#9a6d1d" strokeWidth=".8" />
      <circle cx="0" cy="18" r="2.4" fill="#c2335a" />
      <rect x="-1.3" y="24" width="2.6" height="10" fill={ZARI} />
      <path d="M-16 64 Q-16 34 0 34 Q16 34 16 64 Z" fill={ZARI} stroke="#9a6d1d" strokeWidth=".8" />
      <path d="M-12 52 Q0 46 12 52" stroke="#9a6d1d" strokeWidth="1" fill="none" />
      {[-14, -9, -4, 1, 6, 11, 15].map((dx) => (
        <g key={dx}>
          <line x1={dx} y1="64" x2={dx} y2="72" stroke={ZARI} strokeWidth="1" />
          <circle cx={dx} cy="75" r="2.4" fill="#fbf5e6" stroke="#e5dcc6" strokeWidth=".5" />
        </g>
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {one(28)}
      {one(72)}
    </svg>
  );
}

export function Ottiyanam({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M4 44 Q50 62 96 44 L96 56 Q50 74 4 56 Z" fill={ZARI} stroke="#9a6d1d" strokeWidth=".8" />
      {Array.from({ length: 15 }).map((_, i) => {
        const x = 8 + i * 6;
        const y = 50 + Math.round(12 * Math.sin((Math.PI * (x - 4)) / 92) * 10) / 10;
        return <circle key={i} cx={x} cy={y} r="1.6" fill={i % 3 ? "#fbf5e6" : "#c2335a"} />;
      })}
      <ellipse cx="50" cy="60" rx="16" ry="13" fill={ZARI} stroke="#9a6d1d" strokeWidth="1" />
      {/* elephant */}
      <path d="M42 63 Q42 52 51 52 Q59 52 59 59 L59 66 L55 66 L55 62 L47 62 L47 66 L43 66 Z" fill="#9a6d1d" />
      <path d="M58 56 Q64 58 62 66" stroke="#9a6d1d" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="56" cy="56" r="1" fill="#fbf5e6" />
    </svg>
  );
}

export function Bangles({ accent = "#d06a86", className }: { accent?: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 22 + i * 7;
        const c = i % 3 === 1 ? accent : ZARI;
        return (
          <g key={i}>
            <ellipse cx="50" cy={y + 3} rx="30" ry="9" fill="none" stroke={shade(c, -0.25)} strokeWidth="5" />
            <ellipse cx="50" cy={y} rx="30" ry="9" fill="none" stroke={c} strokeWidth="5" />
            <ellipse cx="50" cy={y - 1.2} rx="30" ry="9" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1" strokeDasharray="2 5" />
          </g>
        );
      })}
    </svg>
  );
}

export function BlouseThumb({ color, className }: { color: string; className?: string }) {
  return <HangingBlouse color={color} sleeve="elbow" className={className} />;
}
