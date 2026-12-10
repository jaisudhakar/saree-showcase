"use client";
import { AnimatePresence, motion } from "framer-motion";
import DrapedFigure from "./art/DrapedFigure";
import { FoldedSaree, HangingBlouse, Choker, Jhumkas, Ottiyanam, Bangles } from "./art/Garments";
import { LOOKS, Look, Piece, inr } from "@/lib/data";
import { useCarousel } from "@/lib/useCarousel";
import { useStore, WishButton } from "./Store";
import { ArrowLeft, ArrowRight, Cart, Plus } from "./Icons";
import { Eyebrow } from "./SectionHead";

function Thumb({ piece, look }: { piece: Piece; look: Look }) {
  switch (piece.kind) {
    case "saree":
      return <FoldedSaree silk={look.silk} className="thumb-svg" />;
    case "blouse":
      return <HangingBlouse color={look.blouse} className="thumb-svg blouse" />;
    case "choker":
      return <Choker stone={look.stone} className="thumb-svg" />;
    case "jhumkas":
      return <Jhumkas className="thumb-svg" />;
    case "ottiyanam":
      return <Ottiyanam className="thumb-svg" />;
    default:
      return <Bangles accent={look.bangle} className="thumb-svg" />;
  }
}

const swatchOf = (p: Piece, l: Look) => (p.kind === "saree" ? l.silk.body : p.kind === "blouse" ? l.blouse : p.kind === "bangles" ? l.bangle : "#d9a845");

export default function TryTheLook() {
  const c = useCarousel(LOOKS.length, { initial: 6, step: 240 });
  const look = LOOKS[c.index];
  const { add, addMany } = useStore();
  const full = look.pieces.reduce((s, p) => s + p.price, 0);
  const bundle = Math.round((full * 0.9) / 100) * 100;

  return (
    <section className="section look" id="try-the-look">
      <div className="look-grid">
        <div className="look-stage">
          <div className="look-head">
            <Eyebrow>Styled head to toe</Eyebrow>
            <h2 className="h2 xl">
              Try the <span className="maroon">Look.</span>
            </h2>
            <p className="lede">Eight looks, styled head to toe. Tap a look to see the pieces.</p>
          </div>

          <div className={`look-track${c.dragging ? " dragging" : ""}`} {...c.bind} role="region" aria-roledescription="carousel" aria-label="Styled looks">
            {LOOKS.map((l, i) => {
              const d = c.offset(i);
              const a = Math.abs(d);
              const x = Math.sign(d) * (a < 1 ? a * 250 : 250 + (a - 1) * 190);
              return (
                <button
                  key={l.name}
                  className="look-fig"
                  aria-label={`${l.name}${a < 0.5 ? " (showing)" : ""}`}
                  aria-current={a < 0.5}
                  onClick={() => !c.wasDrag() && c.go(i)}
                  style={{
                    transform: `translateX(calc(-50% + ${x}px)) scale(${1 - Math.min(a, 3) * 0.1})`,
                    filter: `blur(${Math.min(a, 3) * 2.2}px)`,
                    opacity: a > 3.4 ? 0 : 1 - Math.min(a, 3) * 0.17,
                    zIndex: 20 - Math.round(a * 2),
                  }}
                >
                  <DrapedFigure silk={l.silk} blouse={l.blouse} skin={l.skin} hair={l.hair} pose={l.pose} belt animate={a < 0.5} />
                </button>
              );
            })}
          </div>

          <div className="look-foot">
            <button className="arrow-btn plain" aria-label="Previous look" onClick={c.prev} disabled={c.index === 0}>
              <ArrowLeft />
            </button>
            <div className="look-progress">
              <div className="bars">
                {LOOKS.map((_, i) => (
                  <span key={i} className={i === c.index ? "on" : ""} onClick={() => c.go(i)} />
                ))}
              </div>
              <span className="count">
                {c.index + 1} of {LOOKS.length} · {look.name}
              </span>
            </div>
            <span className="hint">
              <span className="dot" /> Scroll or drag
            </span>
            <button className="arrow-btn plain" aria-label="Next look" onClick={c.next} disabled={c.index === LOOKS.length - 1}>
              <ArrowRight />
            </button>
          </div>
        </div>

        <aside className="look-panel" aria-live="polite">
          <p className="panel-title">In this look</p>
          <AnimatePresence mode="wait">
            <motion.ul key={look.name} className="pieces" initial="hide" animate="show" exit="out" variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
              {look.pieces.map((p, i) => {
                const key = `look-${c.index}-${p.kind}`;
                return (
                  <motion.li
                    key={key}
                    className="piece"
                    variants={{ hide: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 }, out: { opacity: 0, x: -16, transition: { duration: 0.15 } } }}
                  >
                    <div className="piece-thumb">
                      <Thumb piece={p} look={look} />
                      <span className="piece-n">{i + 1}</span>
                    </div>
                    <div className="piece-info">
                      <span className="piece-kind">NOOLAM · {p.kind}</span>
                      <span className="piece-name">{p.name}</span>
                      <span className="piece-price">{inr(p.price)}</span>
                    </div>
                    <div className="piece-actions">
                      <WishButton id={key} name={p.name} price={p.price} swatch={swatchOf(p, look)} className="ghost-icon" />
                      <button className="ghost-icon" aria-label={`Add ${p.name} to bag`} onClick={(e) => add({ key, name: p.name, price: p.price, swatch: swatchOf(p, look) }, e.currentTarget)}>
                        <Plus size={16} />
                      </button>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
          <div className="bundle">
            <div>
              <strong>Complete the look</strong>
              <small>Bundle all 6 pieces · save 10%</small>
            </div>
            <div className="bundle-price">
              <s>{inr(full)}</s>
              <motion.b key={bundle} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                {inr(bundle)}
              </motion.b>
            </div>
          </div>
          <div className="bundle-ctas">
            <button
              className="btn btn-maroon btn-lg grow"
              onClick={(e) =>
                addMany(
                  look.pieces.map((p) => ({ key: `look-${c.index}-${p.kind}`, name: p.name, price: Math.round(p.price * 0.9), swatch: swatchOf(p, look), note: `${look.name} look · 10% off` })),
                  e.currentTarget,
                )
              }
            >
              Add full look to bag
              <span className="btn-orb">
                <Cart size={16} />
              </span>
            </button>
            <WishButton id={`look-${c.index}`} name={`${look.name} — full look`} price={bundle} swatch={look.silk.body} className="circle-btn light" size={18} />
          </div>
        </aside>
      </div>
    </section>
  );
}
