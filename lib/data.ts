import type { Silk } from "@/components/art/fabric";
import type { FigureProps } from "@/components/art/DrapedFigure";
import type { SceneKind } from "@/components/art/Scene";
import type { Sleeve } from "@/components/art/Garments";

export const inr = (n: number, paise = false) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: paise ? 2 : 0, maximumFractionDigits: paise ? 2 : 0 });

export const NAV = [
  { id: "home", label: "Home" },
  { id: "try-the-look", label: "Try the Look" },
  { id: "pick-a-silk", label: "Pick a Silk" },
  { id: "the-rack", label: "The Rack" },
  { id: "the-muse", label: "The Muse" },
  { id: "bridal", label: "Bridal" },
  { id: "the-weave", label: "The Weave" },
];

export const TICKER = [
  ["The Looms", "Handwoven in Kanchipuram, one saree at a time"],
  ["Try the Look", "Eight Kanjivaram looks, styled head to toe"],
  ["Pure Zari", "Silver-core zari woven into every temple border"],
  ["The Rack", "Browse the full rail of silks"],
  ["Bridal", "Heirloom bridal silks for the day that matters"],
  ["The Muse", "Five drapes, filmed where they are lived in"],
];

const SKIN = { warm: "#c98d66", deep: "#a86a45", honey: "#b87850", light: "#d9a27c", fair: "#e0b08d" };

/* ------------------------------------------------------------------ */
/* Six moods                                                            */
/* ------------------------------------------------------------------ */
export interface Mood {
  name: string;
  scene: SceneKind;
  tone?: string;
  figure: FigureProps;
}
export const MOODS: Mood[] = [
  { name: "Wedding Edit", scene: "palace", figure: { silk: { body: "#a3172f", accent: "#d9a845", border: "#2f6b5a", weave: "brocade" }, blouse: "#2f6b5a", hair: "bun", skin: SKIN.light, belt: true } },
  { name: "Kanchipuram Icons", scene: "studio", tone: "#7d8a63", figure: { silk: { body: "#d6246e", accent: "#1f7a3a", border: "#1f7a3a", weave: "checks" }, blouse: "#d6246e", hair: "open", skin: SKIN.honey, pose: "hip" } },
  { name: "Banarasi Heirlooms", scene: "lamps", figure: { silk: { body: "#5b1f6e", accent: "#e0b44a", border: "#d9a845", weave: "brocade" }, blouse: "#e0c34a", hair: "braid", skin: SKIN.warm } },
  { name: "Festive Radiance", scene: "garden", figure: { silk: { body: "#e8861f", accent: "#f6c34a", border: "#c8541a", weave: "plain" }, blouse: "#e8861f", hair: "open", skin: SKIN.deep } },
  { name: "Zari Signatures", scene: "temple", tone: "#2c3b2a", figure: { silk: { body: "#163f2c", accent: "#d9a845", border: "#c2335a", weave: "temple" }, blouse: "#c2335a", hair: "bun", skin: SKIN.honey } },
  { name: "Bridal Élan", scene: "courtyard", figure: { silk: { body: "#cf2f2f", accent: "#e8b84a", border: "#6c8f2a", weave: "butta" }, blouse: "#6c8f2a", hair: "braid", skin: SKIN.warm, belt: true } },
];

/* ------------------------------------------------------------------ */
/* Try the look                                                          */
/* ------------------------------------------------------------------ */
export type PieceKind = "saree" | "blouse" | "choker" | "jhumkas" | "ottiyanam" | "bangles";
export interface Piece {
  kind: PieceKind;
  name: string;
  price: number;
}
export interface Look {
  name: string;
  silk: Silk;
  blouse: string;
  skin: string;
  hair: "bun" | "braid" | "open";
  pose?: "down" | "hip";
  stone: string;
  bangle: string;
  pieces: Piece[];
}

function look(
  name: string,
  silk: Silk,
  blouse: string,
  skin: string,
  hair: Look["hair"],
  stone: string,
  bangle: string,
  names: [string, number][],
  pose: Look["pose"] = "down",
): Look {
  const kinds: PieceKind[] = ["saree", "blouse", "choker", "jhumkas", "ottiyanam", "bangles"];
  return { name, silk, blouse, skin, hair, pose, stone, bangle, pieces: names.map(([n, p], i) => ({ kind: kinds[i], name: n, price: p })) };
}

export const LOOKS: Look[] = [
  look("Peacock Garden", { body: "#1d5a34", accent: "#d9a845", border: "#d9a845", weave: "butta" }, "#d48a1c", SKIN.honey, "braid", "#1f7a3a", "#1d5a34", [
    ["Peacock Green Kanjivaram with Mayil Pallu", 34500], ["Turmeric Silk Blouse", 3900], ["Emerald Kemp Choker", 8800], ["Peacock Jhumkas", 4200], ["Lakshmi Coin Ottiyanam", 14200], ["Green Glass & Gold Bangle Stack", 3200],
  ]),
  look("Temple Violet", { body: "#5b1f6e", accent: "#d9a845", border: "#d9a845", weave: "temple" }, "#d9a845", SKIN.warm, "bun", "#7a2c8c", "#7a2c8c", [
    ["Violet Korvai with Temple Border", 38200], ["Antique Gold Tissue Blouse", 4600], ["Ruby Temple Choker", 9900], ["Dome Jhumkas with Rubies", 4800], ["Gopuram Ottiyanam", 16400], ["Violet Silk-thread Bangles", 2600],
  ]),
  look("Saffron Swan", { body: "#e0661f", accent: "#f2c14e", border: "#7a1424", weave: "butta" }, "#1d5e5a", SKIN.deep, "open", "#1d5e5a", "#1d5e5a", [
    ["Saffron Kanjivaram with Annam Border", 29800], ["Teal Brocade Blouse", 4100], ["Mango Mala Choker", 8400], ["Swan Drop Jhumkas", 3900], ["Annam Motif Ottiyanam", 13800], ["Teal & Gold Bangle Stack", 3100],
  ], "hip"),
  look("Maroon Rudraksha", { body: "#7a1424", accent: "#2f6b3a", border: "#d9a845", weave: "checks" }, "#2f6b3a", SKIN.light, "braid", "#b3123a", "#2f6b3a", [
    ["Rudraksha Check Pattu", 31200], ["Bottle Green Silk Blouse", 3800], ["Rudraksha Gold Choker", 10200], ["Kemp Stone Jhumkas", 4400], ["Rudraksha Ottiyanam", 15200], ["Maroon Lac Bangles", 2900],
  ]),
  look("Lavender Dawn", { body: "#b79ad6", accent: "#f2eaf9", border: "#6a3f8c", zari: "#d8d8e0", weave: "butta" }, "#e3a1b8", SKIN.fair, "open", "#e3a1b8", "#e3a1b8", [
    ["Lavender Silver-Zari Kanjivaram", 27600], ["Blush Pink Silk Blouse", 3600], ["Pearl & Rose Quartz Choker", 7800], ["Silver Pearl Jhumkas", 3400], ["Silver Filigree Ottiyanam", 12600], ["Pearl & Blush Bangles", 2800],
  ]),
  look("Mango Haldi", { body: "#f2b81f", accent: "#2f8a3a", border: "#2f8a3a", weave: "stripes" }, "#c2233a", SKIN.warm, "bun", "#c2233a", "#c2233a", [
    ["Haldi Yellow Kanjivaram with Kili Border", 26400], ["Kumkum Red Blouse", 3500], ["Mango Haaram Choker", 9200], ["Parrot Jhumkas", 4000], ["Mango Leaf Ottiyanam", 13200], ["Red & Gold Bangle Stack", 3000],
  ]),
  look("Ivory Elephant", { body: "#f1e6cf", accent: "#e2b6a0", border: "#c99a3c", weave: "butta" }, "#c8667a", SKIN.light, "bun", "#d1477a", "#d06a86", [
    ["Ivory Kanjivaram with Elephant Border", 32000], ["Dusty Rose Silk Blouse", 4200], ["Pink Stone Temple Choker", 9400], ["Jhumkas with Pearl Drops", 4600], ["Elephant Motif Ottiyanam", 15000], ["Gold and Dusty Rose Bangle Stack", 3800],
  ]),
  look("Teal Korvai", { body: "#136d73", accent: "#d9a845", border: "#c2185b", weave: "brocade" }, "#c2185b", SKIN.honey, "braid", "#c2185b", "#c2185b", [
    ["Teal Korvai with Rani Pink Border", 36800], ["Rani Pink Silk Blouse", 4300], ["Pink Kemp Choker", 9800], ["Lotus Jhumkas", 4500], ["Lotus Ottiyanam", 15600], ["Rani Pink Bangle Stack", 3300],
  ]),
];

/* ------------------------------------------------------------------ */
/* Pick a silk                                                          */
/* ------------------------------------------------------------------ */
export interface SilkCard {
  title: [string, string];
  bg: string;
  ink: string;
  price: number;
  figure: FigureProps;
}
export const SILK_CARDS: SilkCard[] = [
  { title: ["Kora", "Mul"], bg: "#ea7b1c", ink: "#fff3df", price: 16400, figure: { silk: { body: "#d9481f", accent: "#f2c14e", border: "#7a1424", weave: "butta" }, blouse: "#7a1424", skin: SKIN.deep, hair: "open" } },
  { title: ["Magenta", "Shot Silk"], bg: "#7b2fb5", ink: "#fff2e2", price: 29800, figure: { silk: { body: "#c2187a", accent: "#e0a21f", border: "#d9a845", weave: "stripes" }, blouse: "#3b2a8c", skin: SKIN.light, hair: "open" } },
  { title: ["Palace", "Check"], bg: "#b0182e", ink: "#fff4e4", price: 19900, figure: { silk: { body: "#3a3a9c", accent: "#e8b84a", border: "#d9a845", weave: "checks" }, blouse: "#3a3a9c", skin: SKIN.warm, hair: "bun" } },
  { title: ["Bengal", "Garden"], bg: "#f2a72c", ink: "#2a1606", price: 24600, figure: { silk: { body: "#efe2c4", accent: "#d0413c", border: "#a8781e", weave: "floral" }, blouse: "#1f5a34", skin: SKIN.honey, hair: "bun" } },
  { title: ["Kanchi", "Rani"], bg: "#c41e3a", ink: "#fff6e6", price: 32400, figure: { silk: { body: "#e0207a", accent: "#e8b84a", border: "#2f7a3a", weave: "stripes" }, blouse: "#2f7a3a", skin: SKIN.light, hair: "braid" } },
  { title: ["Benares", "Gold"], bg: "#f0c419", ink: "#2a1606", price: 41800, figure: { silk: { body: "#d4a63a", accent: "#a8781e", border: "#b38422", weave: "brocade" }, blouse: "#c4972e", skin: SKIN.warm, hair: "bun" } },
  { title: ["Kovai", "Check"], bg: "#22a04b", ink: "#fff7e6", price: 18600, figure: { silk: { body: "#c8a43a", accent: "#2b4a9c", border: "#b3123a", weave: "checks" }, blouse: "#b3123a", skin: SKIN.honey, hair: "open" } },
  { title: ["Mylapore", "Blue"], bg: "#1f4fb8", ink: "#fff4e0", price: 27200, figure: { silk: { body: "#0f2f7a", accent: "#d9a845", border: "#d9a845", weave: "temple" }, blouse: "#d9a845", skin: SKIN.deep, hair: "braid" } },
];

/* ------------------------------------------------------------------ */
/* The rack                                                             */
/* ------------------------------------------------------------------ */
export type RackCat = "silk" | "half" | "full-blouse" | "half-blouse";
export interface RackItem {
  id: string;
  name: string;
  price: number;
  cat: RackCat;
  tags: string[];
  silk?: Silk;
  davani?: string;
  color?: string;
  sleeve?: Sleeve;
}
const S = (id: string, name: string, price: number, silk: Silk, tags: string[] = []): RackItem => ({ id, name, price, cat: "silk", silk, tags });
const HS = (id: string, name: string, price: number, silk: Silk, davani: string): RackItem => ({ id, name, price, cat: "half", silk, davani, tags: [] });
const B = (id: string, name: string, price: number, color: string, sleeve: Sleeve): RackItem => ({ id, name, price, cat: sleeve === "full" ? "full-blouse" : "half-blouse", color, sleeve, tags: [] });

export const RACK: RackItem[] = [
  S("r1", "Rose Gingham Pattu", 21800, { body: "#e8a83a", accent: "#a8256a", border: "#e0b84a", weave: "checks" }, ["checked"]),
  S("r2", "Royal Blue Korvai", 34600, { body: "#1d3c9c", accent: "#2a50b8", border: "#c99a3c", weave: "stripes" }, ["zari"]),
  S("r3", "Ivory Butta Pattu", 26800, { body: "#efe5cf", accent: "#d9b77a", border: "#d9b77a", weave: "butta" }, ["zari"]),
  S("r4", "Madras Check Silk", 18200, { body: "#2a5a3a", accent: "#e0b84a", border: "#7a1424", weave: "checks" }, ["checked"]),
  S("r5", "Magenta Rekku Silk", 29400, { body: "#b3207a", accent: "#e0602a", border: "#e0a21f", weave: "stripes" }),
  S("r6", "Temple Gold Brocade", 32000, { body: "#c49a2e", accent: "#8a6a1a", border: "#a8821e", weave: "brocade" }, ["zari"]),
  S("r7", "Kovai Mustard Check", 17600, { body: "#e3c24a", accent: "#3c6b3a", border: "#2f5a8c", weave: "checks" }, ["checked"]),
  S("r8", "Peacock Madras Check", 19400, { body: "#e0a21f", accent: "#1f6b5a", border: "#b3123a", weave: "checks" }, ["checked"]),
  S("r9", "Rani Pink Check", 22400, { body: "#f4d2e0", accent: "#c2185b", border: "#2f7a5a", weave: "checks" }, ["checked", "zari"]),
  HS("h1", "Paavadai Rani Half Saree", 18800, { body: "#c2185b", accent: "#f3c04f", border: "#1b5e20", weave: "butta" }, "#f2a23a"),
  HS("h2", "Parrot Green Langa Davani", 16900, { body: "#3f9a3a", accent: "#f2c14e", border: "#b3123a", weave: "temple" }, "#e35d8a"),
  HS("h3", "Lotus Pink Half Saree", 17400, { body: "#e86a9a", accent: "#f6d36a", border: "#7a1c5a", weave: "butta" }, "#f3e3b0"),
  HS("h4", "Mango Yellow Davani Set", 15800, { body: "#f2b81f", accent: "#c2233a", border: "#c2233a", weave: "stripes" }, "#2f7a5a"),
  B("b1", "Sage Zari Full-Sleeve Blouse", 4800, "#7da38d", "full"),
  B("b2", "Midnight Velvet Blouse", 5600, "#232a4a", "full"),
  B("b3", "Ivory Pearl Blouse", 5200, "#efe3c8", "full"),
  B("b4", "Emerald Brocade Blouse", 5400, "#1f6b4a", "full"),
  B("b5", "Saffron Raw Silk Blouse", 3600, "#d9801c", "elbow"),
  B("b6", "Rose Pink Silk Blouse", 3400, "#d66a96", "elbow"),
  B("b7", "Lavender Mist Blouse", 3200, "#9a8cc4", "short"),
  B("b8", "Teal Temple Blouse", 3800, "#2a7a80", "elbow"),
  B("b9", "Coral Kanchi Blouse", 3300, "#e26a5a", "short"),
  B("b10", "Mint Butta Blouse", 3100, "#8fc7b0", "short"),
  B("b11", "Maroon Korvai Blouse", 3900, "#7a1424", "elbow"),
  B("b12", "Peacock Blue Blouse", 3700, "#1f5a8c", "elbow"),
];

export const RACK_FILTERS: { key: string; label: string; test: (r: RackItem) => boolean }[] = [
  { key: "all", label: "All pieces", test: () => true },
  { key: "silk", label: "Silk Sarees", test: (r) => r.cat === "silk" },
  { key: "half", label: "Half Sarees", test: (r) => r.cat === "half" },
  { key: "full-blouse", label: "Full-Sleeve Blouses", test: (r) => r.cat === "full-blouse" },
  { key: "half-blouse", label: "Half-Sleeve Blouses", test: (r) => r.cat === "half-blouse" },
  { key: "checked", label: "Checked Sarees", test: (r) => r.tags.includes("checked") },
  { key: "zari", label: "Zari & Brocade", test: (r) => r.tags.includes("zari") },
];

/* ------------------------------------------------------------------ */
/* The muse                                                             */
/* ------------------------------------------------------------------ */
export interface Shot {
  scene: SceneKind;
  tone?: string;
  figure: FigureProps;
  caption: [string, string];
  fx?: number;
}
export const FILM: Shot[] = [
  { scene: "lane", caption: ["This silk just", "Feels Right."], fx: 0.5, figure: { silk: { body: "#c4162f", accent: "#e8b84a", border: "#d9a845", weave: "butta" }, blouse: "#c4162f", hair: "open", skin: SKIN.warm, pose: "hip" } },
  { scene: "temple", caption: ["Woven in", "Kanchipuram."], fx: 0.42, figure: { silk: { body: "#163f2c", accent: "#d9a845", border: "#c2335a", weave: "temple" }, blouse: "#c2335a", hair: "bun", skin: SKIN.honey } },
  { scene: "garden", caption: ["Worn for", "every season."], fx: 0.6, figure: { silk: { body: "#e8861f", accent: "#f6c34a", border: "#c8541a", weave: "butta" }, blouse: "#7a1424", hair: "braid", skin: SKIN.deep } },
  { scene: "sea", caption: ["Light as", "morning air."], fx: 0.38, figure: { silk: { body: "#2a8a9a", accent: "#f3e3b0", border: "#e86a9a", zari: "#e8e2d0", weave: "stripes" }, blouse: "#e86a9a", hair: "open", skin: SKIN.light } },
  { scene: "lamps", caption: ["Lit for", "the festival."], fx: 0.5, figure: { silk: { body: "#5b1f6e", accent: "#e0b44a", border: "#d9a845", weave: "brocade" }, blouse: "#e0c34a", hair: "bun", skin: SKIN.warm, belt: true } },
];

export const LIFESTYLE: Shot[] = [
  { scene: "palace", caption: ["", ""], figure: { silk: { body: "#d32f2f", accent: "#f2c14e", border: "#f2c14e", weave: "butta" }, blouse: "#e0a21f", hair: "bun", skin: SKIN.light } },
  { scene: "garden", caption: ["", ""], figure: { silk: { body: "#e8861f", accent: "#f6c34a", border: "#c8541a", weave: "plain" }, blouse: "#e8861f", hair: "open", skin: SKIN.deep } },
  { scene: "lamps", caption: ["", ""], figure: { silk: { body: "#f2c14e", accent: "#2f8a3a", border: "#2f8a3a", weave: "stripes" }, blouse: "#2f8a3a", hair: "braid", skin: SKIN.honey } },
  { scene: "temple", caption: ["", ""], figure: { silk: { body: "#136d73", accent: "#d9a845", border: "#c2185b", weave: "brocade" }, blouse: "#c2185b", hair: "bun", skin: SKIN.warm } },
  { scene: "lane", caption: ["", ""], figure: { silk: { body: "#1f9ab0", accent: "#e0b84a", border: "#3a2a8c", weave: "butta" }, blouse: "#3a2a8c", hair: "open", skin: SKIN.light } },
  { scene: "courtyard", caption: ["", ""], figure: { silk: { body: "#e0207a", accent: "#e8b84a", border: "#2f7a3a", weave: "stripes" }, blouse: "#2f7a3a", hair: "braid", skin: SKIN.warm, belt: true } },
  { scene: "sea", caption: ["", ""], figure: { silk: { body: "#f1e6cf", accent: "#e2b6a0", border: "#c99a3c", weave: "butta" }, blouse: "#c8667a", hair: "open", skin: SKIN.deep } },
  { scene: "palace", tone: "#e3d2c2", caption: ["", ""], figure: { silk: { body: "#cf2f2f", accent: "#e8b84a", border: "#d9a845", weave: "brocade" }, blouse: "#cf2f2f", hair: "bun", skin: SKIN.honey, belt: true } },
];

export interface Reel {
  no: string;
  dur: number;
  fabric: string;
  title: string;
  place: string;
  scene: SceneKind;
  tone?: string;
  pitch: number;
  figure: FigureProps;
}
export const REELS: Reel[] = [
  { no: "01", dur: 16, fabric: "Tissue Kanjivaram", title: "Ponni Kanjivaram", place: "Lamp room, Kanchipuram", scene: "lamps", pitch: 138.59, figure: { silk: { body: "#7a2c8c", accent: "#e0b44a", border: "#d9a845", weave: "brocade" }, blouse: "#d9a845", hair: "bun", skin: SKIN.warm } },
  { no: "02", dur: 31, fabric: "Hand-block cotton", title: "Marina Morning", place: "Mylapore to the sea", scene: "sea", pitch: 146.83, figure: { silk: { body: "#f1e6cf", accent: "#7a1424", border: "#7a1424", weave: "floral" }, blouse: "#7a1424", hair: "open", skin: SKIN.deep } },
  { no: "03", dur: 17, fabric: "Banarasi katan", title: "Kaali Banarasi", place: "Studio, Varanasi red", scene: "studio", tone: "#5a1410", pitch: 130.81, figure: { silk: { body: "#1a1414", accent: "#d9a845", border: "#d9a845", weave: "brocade" }, blouse: "#7a1424", hair: "bun", skin: SKIN.honey } },
  { no: "04", dur: 15, fabric: "Kanjivaram silk", title: "Pachai Pattu", place: "The bride's chamber", scene: "courtyard", tone: "#f1e3c4", pitch: 155.56, figure: { silk: { body: "#f2d24a", accent: "#2f8a3a", border: "#2f8a3a", weave: "temple" }, blouse: "#2f8a3a", hair: "braid", skin: SKIN.light, belt: true } },
  { no: "05", dur: 38, fabric: "Georgette silk", title: "Galli Sindoor", place: "Old-city lanes", scene: "lane", pitch: 123.47, figure: { silk: { body: "#c4162f", accent: "#e8b84a", border: "#e8b84a", weave: "plain" }, blouse: "#c4162f", hair: "open", skin: SKIN.warm, pose: "hip" } },
];

/* ------------------------------------------------------------------ */
/* Bridal                                                               */
/* ------------------------------------------------------------------ */
export interface BridalPiece {
  name: string;
  fabric: string;
  pallu: string;
  price: number;
  off?: number;
  scene: SceneKind;
  tone?: string;
  figure: FigureProps;
}
export const BRIDAL: BridalPiece[] = [
  { name: "Muhurtham Maroon", fabric: "Kanjivaram", pallu: "Peacock pallu", price: 48600, scene: "temple", figure: { silk: { body: "#7a1424", accent: "#d9a845", border: "#d9a845", weave: "brocade" }, blouse: "#7a1424", hair: "bun", skin: SKIN.light, belt: true } },
  { name: "Arakku Kalyanam", fabric: "Pattu", pallu: "Rudraksha pallu", price: 39400, off: 8, scene: "palace", tone: "#e7d3bd", figure: { silk: { body: "#b3122e", accent: "#e8b84a", border: "#1f5a34", weave: "butta" }, blouse: "#1f5a34", hair: "braid", skin: SKIN.warm, belt: true } },
  { name: "Kumkum Korvai", fabric: "Korvai silk", pallu: "Temple-gold pallu", price: 44200, scene: "lamps", figure: { silk: { body: "#d32f2f", accent: "#d9a845", border: "#d9a845", weave: "temple" }, blouse: "#d9a845", hair: "bun", skin: SKIN.honey, belt: true } },
  { name: "Manjal Kalyanam Pattu", fabric: "Pattu", pallu: "Red-gold pallu", price: 27300, scene: "courtyard", figure: { silk: { body: "#e8361f", accent: "#f2b81f", border: "#f2b81f", weave: "checks" }, blouse: "#e0a21f", hair: "bun", skin: SKIN.light } },
  { name: "Mayil Kanni", fabric: "Soft silk", pallu: "Peacock-feather pallu", price: 36800, off: 10, scene: "garden", figure: { silk: { body: "#8fae7a", accent: "#7a2c8c", border: "#7a2c8c", weave: "floral" }, blouse: "#7a2c8c", hair: "open", skin: SKIN.warm } },
  { name: "Thaali Gold Tissue", fabric: "Tissue silk", pallu: "Gold-on-gold pallu", price: 52800, scene: "temple", tone: "#b98a4a", figure: { silk: { body: "#e0b44a", accent: "#b3123a", border: "#b3123a", weave: "brocade" }, blouse: "#b3123a", hair: "braid", skin: SKIN.deep, belt: true } },
  { name: "Rani Muhurtham", fabric: "Kanjivaram", pallu: "Mango-motif pallu", price: 41200, off: 12, scene: "palace", tone: "#e3cfb0", figure: { silk: { body: "#c2185b", accent: "#e8b84a", border: "#e8b84a", weave: "butta" }, blouse: "#e8b84a", hair: "bun", skin: SKIN.honey } },
];

export const WEAVE_STEPS = [
  { n: "01", title: "Mulberry silk", text: "Pure mulberry yarn, dyed in small vats so every colour is matched by eye, not by machine." },
  { n: "02", title: "Silver-core zari", text: "Silver wire, plated in gold and twisted around silk — the thread that makes a Kanjivaram glow for decades." },
  { n: "03", title: "The temple loom", text: "Two weavers, one pit loom, up to three weeks. The border and body are woven separately, side by side." },
  { n: "04", title: "The korvai join", text: "Border, body and pallu are interlocked by hand — a join so strong the border will never tear away." },
];
