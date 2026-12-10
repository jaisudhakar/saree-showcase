/* Procedural silk weaves used by every illustration on the site.
   Each drawing calls <FabricDefs id=... silk=...> once inside its <svg>
   and then fills shapes with url(#id-body), url(#id-border), url(#id-pallu). */

export type Weave =
  | "plain"
  | "checks"
  | "stripes"
  | "butta"
  | "brocade"
  | "floral"
  | "temple";

export interface Silk {
  body: string; // ground colour of the saree
  accent: string; // check / stripe / motif colour
  border: string; // border ground
  zari?: string; // metallic thread colour
  weave: Weave;
}

export const ZARI = "#d9a845";

export function FabricDefs({ id, silk }: { id: string; silk: Silk }) {
  const z = silk.zari ?? ZARI;
  return (
    <defs>
      {/* ---------- body weave ---------- */}
      <pattern id={`${id}-body`} width={bodySize(silk.weave)} height={bodySize(silk.weave)} patternUnits="userSpaceOnUse">
        <BodyTile silk={silk} z={z} />
      </pattern>

      {/* ---------- border: temple spikes (korvai) between zari lines ---------- */}
      <pattern id={`${id}-border`} width="14" height="28" patternUnits="userSpaceOnUse">
        <rect width="14" height="28" fill={silk.border} />
        <rect y="0" width="14" height="3" fill={z} />
        <rect y="5" width="14" height="1.2" fill={z} opacity=".8" />
        <path d="M0 22 L7 9 L14 22 Z" fill={z} opacity=".95" />
        <path d="M3.5 22 L7 15 L10.5 22 Z" fill={silk.border} />
        <rect y="23" width="14" height="1.4" fill={z} />
        <circle cx="7" cy="26" r="1" fill={z} />
      </pattern>

      {/* ---------- pallu: wide zari bars with mango (paisley) motifs ---------- */}
      <pattern id={`${id}-pallu`} width="30" height="44" patternUnits="userSpaceOnUse">
        <rect width="30" height="44" fill={silk.border} />
        <rect y="0" width="30" height="6" fill={z} />
        <rect y="8" width="30" height="1.4" fill={z} opacity=".7" />
        <path
          d="M15 14 c5 0 7 5 6 9 c-1 5 -6 8 -9 6 c3 -1 4 -3 3 -5 c-4 2 -8 -1 -7 -5 c1 -3 4 -5 7 -5 z"
          fill={z}
          opacity=".9"
        />
        <circle cx="4" cy="34" r="1.4" fill={z} />
        <circle cx="26" cy="34" r="1.4" fill={z} />
        <rect y="38" width="30" height="1.4" fill={z} opacity=".7" />
      </pattern>

      {/* ---------- light: silk sheen + folds ---------- */}
      <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0.25">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset=".32" stopColor="#fff" stopOpacity=".22" />
        <stop offset=".42" stopColor="#fff" stopOpacity="0" />
        <stop offset=".68" stopColor="#fff" stopOpacity=".12" />
        <stop offset=".78" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-folds`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity=".28" />
        <stop offset=".12" stopColor="#000" stopOpacity="0" />
        <stop offset=".25" stopColor="#000" stopOpacity=".16" />
        <stop offset=".38" stopColor="#fff" stopOpacity=".1" />
        <stop offset=".52" stopColor="#000" stopOpacity=".14" />
        <stop offset=".66" stopColor="#fff" stopOpacity=".08" />
        <stop offset=".8" stopColor="#000" stopOpacity=".16" />
        <stop offset="1" stopColor="#000" stopOpacity=".32" />
      </linearGradient>
      <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity=".18" />
        <stop offset=".2" stopColor="#000" stopOpacity="0" />
        <stop offset=".85" stopColor="#000" stopOpacity=".05" />
        <stop offset="1" stopColor="#000" stopOpacity=".22" />
      </linearGradient>
    </defs>
  );
}

function bodySize(w: Weave) {
  switch (w) {
    case "checks":
      return 26;
    case "stripes":
      return 16;
    case "butta":
      return 22;
    case "brocade":
      return 16;
    case "floral":
      return 30;
    case "temple":
      return 20;
    default:
      return 10;
  }
}

function BodyTile({ silk, z }: { silk: Silk; z: string }) {
  const { body, accent } = silk;
  switch (silk.weave) {
    case "checks":
      return (
        <g>
          <rect width="26" height="26" fill={body} />
          <rect width="9" height="26" fill={accent} opacity=".78" />
          <rect width="26" height="9" fill={accent} opacity=".62" />
          <rect x="11" width="1.2" height="26" fill={z} opacity=".85" />
          <rect y="11" width="26" height="1.2" fill={z} opacity=".85" />
          <rect x="20" width="1" height="26" fill="#000" opacity=".12" />
        </g>
      );
    case "stripes":
      return (
        <g>
          <rect width="16" height="16" fill={body} />
          <rect x="2" width="5" height="16" fill={accent} opacity=".85" />
          <rect x="10" width="1.2" height="16" fill={z} />
        </g>
      );
    case "butta":
      return (
        <g>
          <rect width="22" height="22" fill={body} />
          <Butta x={5.5} y={5.5} c={z} />
          <Butta x={16.5} y={16.5} c={accent === body ? z : accent} />
        </g>
      );
    case "brocade":
      return (
        <g>
          <rect width="16" height="16" fill={body} />
          <path d="M8 0 L16 8 L8 16 L0 8 Z" fill="none" stroke={z} strokeWidth="1.1" opacity=".9" />
          <circle cx="8" cy="8" r="2.2" fill={z} />
          <circle cx="0" cy="0" r="1.3" fill={accent} />
          <circle cx="16" cy="0" r="1.3" fill={accent} />
          <circle cx="0" cy="16" r="1.3" fill={accent} />
          <circle cx="16" cy="16" r="1.3" fill={accent} />
        </g>
      );
    case "floral":
      return (
        <g>
          <rect width="30" height="30" fill={body} />
          <Flower x={8} y={8} c={accent} />
          <Flower x={23} y={22} c={z} />
          <path d="M12 12 q4 2 3 6" stroke="#4d7a3a" strokeWidth="1" fill="none" />
          <ellipse cx="19" cy="9" rx="2.2" ry="1" fill="#5d8a46" transform="rotate(-30 19 9)" />
        </g>
      );
    case "temple":
      return (
        <g>
          <rect width="20" height="20" fill={body} />
          <path d="M10 3 L13 9 L10 15 L7 9 Z" fill={z} opacity=".85" />
          <circle cx="0" cy="0" r="1.2" fill={accent} />
          <circle cx="20" cy="20" r="1.2" fill={accent} />
        </g>
      );
    default:
      return <rect width="10" height="10" fill={body} />;
  }
}

function Butta({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={c}>
      <circle r="1.3" />
      <ellipse cx="0" cy="-2.6" rx=".9" ry="1.6" />
      <ellipse cx="0" cy="2.6" rx=".9" ry="1.6" />
      <ellipse cx="-2.6" cy="0" rx="1.6" ry=".9" />
      <ellipse cx="2.6" cy="0" rx="1.6" ry=".9" />
    </g>
  );
}

function Flower({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-3" rx="2" ry="3" fill={c} transform={`rotate(${a})`} opacity=".9" />
      ))}
      <circle r="1.5" fill="#f3d27a" />
    </g>
  );
}

/* Small deterministic PRNG so server and client renders agree. */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 10000) / 10000;
  };
}

export function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(c + amt * 255)));
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

/* Round to 2dp so SSR and browser trig output serialise identically. */
export const r2 = (n: number) => Math.round(n * 100) / 100;
