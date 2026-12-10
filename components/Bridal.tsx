"use client";
import { AnimatePresence, motion } from "framer-motion";
import { BRIDAL, inr } from "@/lib/data";
import { useCarousel } from "@/lib/useCarousel";
import { useStore, WishButton } from "./Store";
import { ArrowLeft, ArrowRight } from "./Icons";
import { Eyebrow } from "./SectionHead";

export default function Bridal() {
  const c = useCarousel(BRIDAL.length, { loop: true, initial: 3, step: 220 });
  const p = BRIDAL[c.index];
  const { add } = useStore();
  const price = p.off ? Math.round((p.price * (100 - p.off)) / 100 / 100) * 100 : p.price;

  return (
    <section className="section bridal" id="bridal">
      <div className="container center">
        <Eyebrow center>For the muhurtham and every vow after</Eyebrow>
        <h2 className="h2 xl">
          The Bridal <span className="maroon">Collection</span>
        </h2>
      </div>
      <div className={`bridal-stage${c.dragging ? " dragging" : ""}`} {...c.bind} role="region" aria-roledescription="carousel" aria-label="Bridal sarees">
        {BRIDAL.map((b, i) => {
          const d = c.offset(i);
          const a = Math.abs(d);
          const center = a < 0.5;
          return (
            <button
              key={b.name}
              className={`bride${center ? " center" : ""}`}
              aria-label={b.name}
              aria-current={center}
              onClick={() => !c.wasDrag() && c.goTo(i)}
              style={{
                transform: `translateX(-50%) translateX(${(Math.sign(d) * (a < 1 ? a * 270 : 270 + (a - 1) * 215)).toFixed(1)}px) translateY(${(-a * 18).toFixed(1)}px) rotate(${(d * 8).toFixed(2)}deg) scale(${(1 - Math.min(a, 3) * 0.1).toFixed(3)})`,
                opacity: a > 3.3 ? 0 : 1 - Math.min(a, 3) * 0.22,
                zIndex: 50 - Math.round(a * 4),
                filter: `saturate(${1 - Math.min(a, 3) * 0.18})`,
              }}
            >
              <div className="bride-arch">
                <img src={`/images/bridal/${i}.webp`} alt={`${b.name} bridal ${b.fabric} saree`} className={center ? "on" : ""} draggable={false} loading={a < 2.5 ? "eager" : "lazy"} />
              </div>
              {b.off && <span className="tag">−{b.off}%</span>}
            </button>
          );
        })}
      </div>
      <div className="bride-info">
        <AnimatePresence mode="wait">
          <motion.div key={p.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            <h3>{p.name}</h3>
            <p className="bride-meta">
              {p.fabric} · {p.pallu}
            </p>
            <p className="bride-price">
              {p.off && <s>{inr(p.price)}</s>}
              {inr(price)}
            </p>
          </motion.div>
        </AnimatePresence>
        <div className="bride-ctas">
          <button className="arrow-btn" aria-label="Previous bridal saree" onClick={c.prev}>
            <ArrowLeft />
          </button>
          <button className="btn btn-maroon btn-lg wide-ish" onClick={(e) => add({ key: `bridal-${c.index}`, name: p.name, price, swatch: p.figure.silk.body, note: "Bridal collection" }, e.currentTarget)}>
            Add to cart
          </button>
          <WishButton id={`bridal-${c.index}`} name={p.name} price={price} swatch={p.figure.silk.body} className="circle-btn light" />
          <button className="arrow-btn" aria-label="Next bridal saree" onClick={c.next}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
