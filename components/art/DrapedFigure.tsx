"use client";
import { useId } from "react";
import { FabricDefs, Silk, ZARI, shade, r2 } from "./fabric";

export interface FigureProps {
  silk: Silk;
  blouse: string;
  skin?: string;
  hair?: "bun" | "braid" | "open";
  pose?: "down" | "hip";
  mannequin?: boolean;
  jewels?: boolean;
  belt?: boolean;
  shadow?: boolean;
  animate?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/* Offsets a segment p1→p2 along its normal by k px (used for border strips). */
function off(p1: [number, number], p2: [number, number], k: number) {
  const dx = p2[0] - p1[0];
  const dy = p2[1] - p1[1];
  const l = Math.hypot(dx, dy);
  const nx = dy / l;
  const ny = -dx / l;
  return `M${p1[0] + nx * k} ${p1[1] + ny * k} L${p2[0] + nx * k} ${p2[1] + ny * k}`;
}

/** A full-length woman (or a showroom mannequin) in a Nivi-drape silk saree. viewBox 200×520 */
export default function DrapedFigure({
  silk,
  blouse,
  skin = "#c98d66",
  hair = "bun",
  pose = "down",
  mannequin = false,
  jewels = true,
  belt = false,
  shadow = true,
  animate = true,
  className,
  style,
}: FigureProps) {
  const id = "f" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const sk = mannequin ? "#efe8df" : skin;
  const skD = shade(sk, -0.12);
  const hairC = "#1d1310";
  const z = silk.zari ?? ZARI;
  const showHair = !mannequin;

  // lower edge of the across-chest pallu band
  const E: [number, number] = [88, 244];
  const D: [number, number] = [145, 127];
  const A: [number, number] = [72, 204];
  const B: [number, number] = [120, 97];

  return (
    <svg viewBox="0 0 200 520" className={className} style={style} aria-hidden="true">
      <FabricDefs id={id} silk={silk} />
      <defs>
        <radialGradient id={`${id}-face`} cx=".45" cy=".4" r=".7">
          <stop offset="0" stopColor={shade(sk, 0.06)} />
          <stop offset="1" stopColor={skD} />
        </radialGradient>
        <linearGradient id={`${id}-limb`} x1="0" x2="1">
          <stop offset="0" stopColor={skD} />
          <stop offset=".5" stopColor={sk} />
          <stop offset="1" stopColor={skD} />
        </linearGradient>
      </defs>

      {shadow && <ellipse cx="100" cy="508" rx="62" ry="7" fill="#000" opacity=".16" className="fig-shadow" />}

      <g className={animate ? "fig-sway" : undefined} style={{ transformOrigin: "100px 505px", transformBox: "view-box" }}>
        {/* back hair */}
        {showHair && hair === "open" && (
          <path d="M80 44 C68 90 64 150 70 196 Q100 204 130 196 C136 150 132 90 120 44 Z" fill={hairC} />
        )}
        {showHair && hair === "bun" && (
          <g>
            <ellipse cx="100" cy="31" rx="15" ry="11" fill={hairC} />
            {Array.from({ length: 11 }).map((_, i) => {
              const a = Math.PI * (0.05 + (i / 10) * 0.9);
              return <circle key={i} cx={r2(100 - Math.cos(a) * 20)} cy={r2(33 - Math.sin(a) * 13)} r="2.3" fill="#fbf8ef" stroke="#e6dccb" strokeWidth=".4" />;
            })}
          </g>
        )}
        {showHair && hair === "braid" && <path d="M82 44 C76 70 78 96 84 110 L116 110 C122 96 124 70 118 44 Z" fill={hairC} />}

        {/* pallu falling from the left shoulder, behind the arm */}
        <g className={animate ? "pallu-sway" : undefined} style={{ transformOrigin: "136px 104px", transformBox: "view-box" }}>
          <path d="M124 100 L148 104 C156 150 164 230 168 300 L170 374 L134 382 C134 340 133 300 133 250 C133 200 130 150 124 100 Z" fill={`url(#${id}-pallu)`} />
          <path d="M124 100 L148 104 C156 150 164 230 168 300 L170 374 L134 382 C134 340 133 300 133 250 C133 200 130 150 124 100 Z" fill={`url(#${id}-folds)`} />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={135 + i * 3} y1={381 - i * 0.65} x2={134.5 + i * 3} y2={391 - i * 0.65} stroke={z} strokeWidth="1.1" strokeLinecap="round" />
          ))}
        </g>

        {/* neck */}
        <path d="M92 70 L108 70 L109 98 L91 98 Z" fill={`url(#${id}-limb)`} />

        {/* midriff */}
        <path d="M74 150 L126 150 L128 204 L72 204 Z" fill={sk} />
        <path d="M74 150 L126 150 L128 204 L72 204 Z" fill={`url(#${id}-limb)`} opacity=".6" />

        {/* skirt */}
        <path
          d="M73 198 C69 214 62 232 61 252 C56 330 46 420 40 498 Q100 506 160 498 C154 420 144 330 139 252 C138 232 131 214 127 198 Z"
          fill={`url(#${id}-body)`}
        />
        <path
          d="M73 198 C69 214 62 232 61 252 C56 330 46 420 40 498 Q100 506 160 498 C154 420 144 330 139 252 C138 232 131 214 127 198 Z"
          fill={`url(#${id}-folds)`}
        />
        <path d="M44 460 Q100 466 156 460 L160 498 Q100 506 40 498 Z" fill={`url(#${id}-border)`} />
        <path d="M44 460 Q100 466 156 460" stroke={z} strokeWidth="1.4" fill="none" />

        {/* front pleats */}
        <path d="M91 204 L111 204 L127 500 L75 500 Z" fill={`url(#${id}-body)`} />
        <path d="M75 464 L127 464 L127 500 L75 500 Z" fill={`url(#${id}-border)`} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={92 + i * 3} y1="206" x2={76 + i * 8.3} y2="500" stroke="#000" strokeOpacity={i % 2 ? 0.2 : 0.1} strokeWidth="1.2" />
        ))}
        <path d="M91 204 L111 204 L127 500 L75 500 Z" fill={`url(#${id}-sheen)`} />
        <path d="M73 198 C69 214 62 232 61 252 C56 330 46 420 40 498 Q100 506 160 498 C154 420 144 330 139 252 C138 232 131 214 127 198 Z" fill={`url(#${id}-shade)`} />

        {/* feet */}
        <ellipse cx="88" cy="503" rx="7" ry="3.2" fill={skD} />
        <ellipse cx="112" cy="503" rx="7" ry="3.2" fill={skD} />

        {/* arms */}
        {pose === "down" ? (
          <g>
            <path d="M66 112 Q57 150 60 182 Q60 220 58 256" stroke={sk} strokeWidth="11.5" fill="none" strokeLinecap="round" />
            <path d="M66 112 Q57 150 60 182 Q60 220 58 256" stroke={skD} strokeWidth="11.5" fill="none" strokeLinecap="round" opacity=".25" />
            <ellipse cx="58" cy="264" rx="5.6" ry="9" fill={sk} />
            {jewels && [236, 240, 244, 248].map((y, i) => (
              <ellipse key={y} cx="58.6" cy={y} rx="7.4" ry="2.1" fill="none" stroke={i % 2 ? "#c2335a" : z} strokeWidth="1.7" />
            ))}
          </g>
        ) : (
          <g>
            <path d="M66 112 Q44 150 48 176 Q54 196 76 204" stroke={sk} strokeWidth="11.5" fill="none" strokeLinecap="round" />
            <ellipse cx="80" cy="204" rx="8" ry="5.4" fill={sk} transform="rotate(-15 80 204)" />
            {jewels && [182, 186, 190].map((y, i) => (
              <ellipse key={y} cx={53 + i * 2.6} cy={y + i * 1.2} rx="7" ry="2" fill="none" stroke={i % 2 ? "#c2335a" : z} strokeWidth="1.7" transform={`rotate(30 ${53 + i * 2.6} ${y})`} />
            ))}
          </g>
        )}
        <path d="M134 112 Q144 150 144 184 Q146 222 144 254" stroke={sk} strokeWidth="11" fill="none" strokeLinecap="round" />
        <path d="M134 112 Q144 150 144 184 Q146 222 144 254" stroke={skD} strokeWidth="11" fill="none" strokeLinecap="round" opacity=".25" />
        <ellipse cx="144" cy="262" rx="5.4" ry="8.6" fill={sk} />
        {jewels && [232, 236, 240].map((y, i) => (
          <ellipse key={y} cx="144.6" cy={y} rx="7.2" ry="2.1" fill="none" stroke={i % 2 ? "#c2335a" : z} strokeWidth="1.7" />
        ))}

        {/* blouse */}
        <path d="M70 100 C62 104 58 116 57 134 L69 137 C70 124 72 112 76 104 Z" fill={blouse} />
        <path d="M57 134 L69 137" stroke={z} strokeWidth="2.4" />
        <path d="M130 100 C138 104 142 116 143 134 L131 137 C130 124 128 112 124 104 Z" fill={blouse} />
        <path d="M72 100 C86 94 114 94 128 100 L134 114 C132 132 130 148 128 160 C110 166 90 166 72 160 C70 148 68 132 66 114 Z" fill={blouse} />
        <path d="M72 100 C86 94 114 94 128 100 L134 114 C132 132 130 148 128 160 C110 166 90 166 72 160 C70 148 68 132 66 114 Z" fill={`url(#${id}-sheen)`} />
        <path d="M72 160 C90 166 110 166 128 160" stroke={z} strokeWidth="1.8" fill="none" />
        <path d="M87 95 Q100 120 113 95 Z" fill={sk} />
        <path d="M87 95 Q100 120 113 95" stroke={z} strokeWidth="1.4" fill="none" />

        {/* pallu across the chest */}
        <path d={`M${A} L${B} L140 103 L${D} L${E} L70 236 Z`} fill={`url(#${id}-body)`} />
        <path d={`M${A} L${B} L140 103 L${D} L${E} L70 236 Z`} fill={`url(#${id}-sheen)`} />
        <path d={`M${A} L${B} L140 103 L${D} L${E} L70 236 Z`} fill="#000" opacity=".06" />
        {[0.22, 0.45, 0.68].map((t) => (
          <line
            key={t}
            x1={A[0] + (E[0] - A[0]) * t}
            y1={A[1] + (E[1] - A[1]) * t}
            x2={B[0] + (D[0] - B[0]) * t}
            y2={B[1] + (D[1] - B[1]) * t}
            stroke="#000"
            strokeOpacity=".14"
            strokeWidth="1"
          />
        ))}
        <path d={off(E, D, 4)} stroke={silk.border} strokeWidth="8" />
        <path d={off(E, D, 7.4)} stroke={z} strokeWidth="1.4" />
        <path d={off(E, D, 1.2)} stroke={z} strokeWidth="1" />
        <path d={off(A, B, -2)} stroke={silk.border} strokeWidth="4" />
        <path d={off(A, B, -2)} stroke={z} strokeWidth="1" />

        {/* ottiyanam (waist belt) */}
        {belt && (
          <g>
            <path d="M71 199 Q100 208 129 199 L129 207 Q100 216 71 207 Z" fill={z} />
            <path d="M71 203 Q100 212 129 203" stroke="#8a5a17" strokeWidth=".7" fill="none" />
            <ellipse cx="100" cy="208" rx="7" ry="5.5" fill={z} stroke="#8a5a17" strokeWidth=".8" />
            <circle cx="100" cy="208" r="2.4" fill="#b3203d" />
          </g>
        )}

        {/* neck jewellery */}
        {jewels && !mannequin && (
          <g>
            <path d="M89 97 Q100 114 111 97" stroke={z} strokeWidth="2.6" fill="none" />
            {[0.2, 0.35, 0.5, 0.65, 0.8].map((t) => {
              const x = 89 + 22 * t;
              const y = 97 + 17 * 4 * t * (1 - t) * 0.5 + 1.5;
              return <circle key={t} cx={x} cy={y + 1.4} r="1.2" fill="#c2335a" />;
            })}
            <path d="M86 99 Q100 146 114 99" stroke={z} strokeWidth="1.4" fill="none" strokeDasharray="2 1.3" />
            <path d="M97 120 L100 128 L103 120 Z" fill={z} />
          </g>
        )}

        {/* head */}
        <ellipse cx="100" cy="56" rx="16.5" ry="20.5" fill={`url(#${id}-face)`} />
        {!mannequin && (
          <g>
            <ellipse cx="83.8" cy="59" rx="2.6" ry="4.4" fill={skD} />
            <ellipse cx="116.2" cy="59" rx="2.6" ry="4.4" fill={skD} />
            <path d="M90 51.5 q4 -2.4 8 0" stroke="#3b2418" strokeWidth=".9" fill="none" />
            <path d="M102 51.5 q4 -2.4 8 0" stroke="#3b2418" strokeWidth=".9" fill="none" />
            <path d="M90.5 56.4 q3.5 2 7 0" stroke="#24160f" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <path d="M102.5 56.4 q3.5 2 7 0" stroke="#24160f" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <path d="M100 58 q-1.6 5 .4 7" stroke={shade(sk, -0.22)} strokeWidth=".8" fill="none" />
            <path d="M95.6 68.4 q4.4 3 8.8 0 q-4.4 -1.2 -8.8 0 Z" fill="#a33c47" />
            <ellipse cx="91.5" cy="63" rx="3.6" ry="2" fill="#e27b7b" opacity=".18" />
            <ellipse cx="108.5" cy="63" rx="3.6" ry="2" fill="#e27b7b" opacity=".18" />
            <circle cx="100" cy="46.6" r="1.3" fill="#b0182e" />
            {/* hair cap with centre parting */}
            <path d="M83 52 C81 34 92 27 100 27 C108 27 119 34 117 52 C114 43 107 38.5 100.4 39.5 L100 37.5 L99.6 39.5 C93 38.5 86 43 83 52 Z" fill={hairC} />
            <path d="M83 50 C80.5 58 81.5 66 85 72 L86.5 70 C84.6 62 85 56 86.6 49 Z" fill={hairC} />
            <path d="M117 50 C119.5 58 118.5 66 115 72 L113.5 70 C115.4 62 115 56 113.4 49 Z" fill={hairC} />
            <path d="M100 37.6 L100 40" stroke="#c0152f" strokeWidth="1.1" />
            {jewels && (
              <g fill={z}>
                <path d="M80.4 72.5 Q83.8 64.5 87.2 72.5 Z" />
                <path d="M112.8 72.5 Q116.2 64.5 119.6 72.5 Z" />
                <rect x="83.2" y="64" width="1.2" height="2.6" />
                <rect x="115.6" y="64" width="1.2" height="2.6" />
                {[81.4, 83.8, 86.2, 113.8, 116.2, 118.6].map((x) => (
                  <circle key={x} cx={x} cy="74.6" r="1.05" fill="#fbf5e6" />
                ))}
              </g>
            )}
          </g>
        )}
        {mannequin && <ellipse cx="96" cy="48" rx="6" ry="9" fill="#fff" opacity=".35" />}

        {/* front braid */}
        {showHair && hair === "braid" && (
          <g>
            {Array.from({ length: 11 }).map((_, i) => (
              <ellipse key={i} cx={82 - i * 0.7} cy={80 + i * 13} rx={6.4 - i * 0.25} ry="8" fill={i % 2 ? "#2a1c17" : hairC} transform={`rotate(${i % 2 ? 18 : -18} ${82 - i * 0.7} ${80 + i * 13})`} />
            ))}
            <path d="M72 218 L82 218 L80 232 L74 232 Z" fill={z} />
            {[73, 75.5, 78, 80.5].map((x) => (
              <line key={x} x1={x} y1="232" x2={x} y2="240" stroke={z} strokeWidth="1" />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <circle key={i} cx={87 + (i % 2) * 2} cy={70 + i * 6} r="2" fill="#fbf8ef" />
            ))}
          </g>
        )}
      </g>
    </svg>
  );
}
