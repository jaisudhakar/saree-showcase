"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { RACK, RACK_FILTERS, RackItem, inr } from "@/lib/data";
import { useStore, WishButton } from "./Store";
import { ArrowLeft, ArrowRight, Close, Pin } from "./Icons";
import { Eyebrow } from "./SectionHead";

const swatch = (r: RackItem) => r.silk?.body ?? r.color ?? "#8b1a2b";

function Art({ item, className }: { item: RackItem; className?: string }) {
  return <img src={`/images/rack/${item.id}.webp`} alt={item.name} className={`rack-img ${item.cat.includes("blouse") ? "blouse" : ""} ${className ?? ""}`} draggable={false} loading="lazy" />;
}

export default function Rack() {
  const [filter, setFilter] = useState("silk");
  const [hover, setHover] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [railW, setRailW] = useState(1200);
  const railRef = useRef<HTMLDivElement>(null);

  const items = useMemo(() => RACK.filter(RACK_FILTERS.find((f) => f.key === filter)!.test), [filter]);
  const counts = useMemo(() => Object.fromEntries(RACK_FILTERS.map((f) => [f.key, RACK.filter(f.test).length])), []);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setRailW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const n = items.length;
  const ITEM_W = railW < 640 ? 120 : 170;
  const spacing = n > 1 ? Math.min(ITEM_W * 0.84, (railW - ITEM_W - 20) / (n - 1)) : 0;
  const start = (railW - (spacing * (n - 1) + ITEM_W)) / 2;
  const hoverIdx = items.findIndex((r) => r.id === hover);
  const hovered = items[hoverIdx];
  const openIdx = items.findIndex((r) => r.id === openId);

  return (
    <section className="section rack" id="the-rack">
      <div className="container center">
        <Eyebrow center>The Collection</Eyebrow>
        <h2 className="h2">
          Every silk, <span className="grad-rev">on the rail.</span>
        </h2>
        <div className="chips" role="tablist" aria-label="Filter the rack">
          {RACK_FILTERS.map((f) => (
            <button
              key={f.key}
              role="tab"
              aria-selected={filter === f.key}
              className={`chip${filter === f.key ? " on" : ""}`}
              onClick={() => {
                setFilter(f.key);
                setOpenId(null);
              }}
            >
              {filter === f.key && <motion.span layoutId="chip-bg" className="chip-bg" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="chip-label">{f.label}</span>
              <span className="chip-count">{counts[f.key]}</span>
            </button>
          ))}
        </div>
      </div>

      <LayoutGroup>
        <div className={`rail-zone${openId ? " is-open" : ""}`}>
          <div className="rail" ref={railRef}>
            <div className="rod">
              <span className="cap l" />
              <span className="cap r" />
            </div>
            <AnimatePresence initial={false}>
              {items.map((r, i) => {
                const push = hoverIdx < 0 || i === hoverIdx ? 0 : i < hoverIdx ? -22 : 22;
                const isHover = r.id === hover;
                return (
                  <motion.button
                    key={r.id}
                    className={`hanger${isHover ? " hot" : ""}`}
                    style={{ zIndex: isHover ? 60 : 10 + i, width: ITEM_W }}
                    initial={{ opacity: 0, left: railW + 40, y: 0 }}
                    animate={{ opacity: openId === r.id ? 0 : 1, left: start + i * spacing + push, y: 0 }}
                    exit={{ opacity: 0, left: -ITEM_W - 40, transition: { duration: 0.5 } }}
                    transition={{ type: "spring", stiffness: 150, damping: 21, mass: 0.8 }}
                    onPointerEnter={() => setHover(r.id)}
                    onPointerLeave={() => setHover((h) => (h === r.id ? null : h))}
                    onFocus={() => setHover(r.id)}
                    onBlur={() => setHover(null)}
                    onClick={() => setOpenId(r.id)}
                    aria-label={`${r.name}, ${inr(r.price)}. Open details`}
                  >
                    {openId !== r.id && (
                      <motion.div layoutId={`rack-${r.id}`} className="hanger-art">
                        <Art item={r} />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
          <div className="rail-label" aria-live="polite">
            <AnimatePresence mode="wait">
              {hovered && !openId && (
                <motion.span key={hovered.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }}>
                  NOOLAM {hovered.name} <i>·</i> {inr(hovered.price, true)}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {openId && openIdx >= 0 && (
            <Detail
              key="detail"
              item={items[openIdx]}
              onClose={() => setOpenId(null)}
              onPrev={() => setOpenId(items[(openIdx - 1 + n) % n].id)}
              onNext={() => setOpenId(items[(openIdx + 1) % n].id)}
            />
          )}
        </AnimatePresence>
      </LayoutGroup>

      <div className="rack-foot container">
        <span>Explore the collection · {n} pieces</span>
        <span>AI-generated studio imagery · Demo collection</span>
      </div>
    </section>
  );
}

function Detail({ item, onClose, onPrev, onNext }: { item: RackItem; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const [size, setSize] = useState<number | null>(null);
  const { add, toast } = useStore();

  useEffect(() => {
    setSize(null);
  }, [item.id]);

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div className="detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.25 } }} role="dialog" aria-label={item.name}>
      <button className="detail-close" onClick={onClose}>
        Close <Close size={14} />
      </button>
      <button className="arrow-btn detail-prev" aria-label="Previous piece" onClick={onPrev}>
        <ArrowLeft />
      </button>
      <button className="arrow-btn detail-next" aria-label="Next piece" onClick={onNext}>
        <ArrowRight />
      </button>

      <motion.div layoutId={`rack-${item.id}`} className={`detail-art ${item.cat.includes("blouse") ? "is-blouse" : ""}`} transition={{ type: "spring", stiffness: 160, damping: 22 }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={item.id} className="flip" initial={{ rotateY: -70, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} exit={{ rotateY: 70, opacity: 0 }} transition={{ duration: 0.3 }}>
            <Art item={item} />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <motion.div className="detail-info" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }} exit={{ opacity: 0 }}>
        <h3>NOOLAM {item.name}</h3>
        <p className="detail-price">{inr(item.price, true)}</p>
        <p className="detail-fabric">{item.cat === "silk" ? "Pure silk · 6.2 m with running blouse" : item.cat === "half" ? "Pavadai, davani & blouse piece" : "Stitched silk blouse · made to measure"}</p>
        <div className="sizes" role="group" aria-label={item.cat.includes("blouse") ? "Size" : "Blouse size"}>
          {[34, 36, 38, 40, 42].map((s) => (
            <button key={s} className={size === s ? "on" : ""} onClick={() => setSize(s)} aria-pressed={size === s}>
              {s}
            </button>
          ))}
        </div>
        <div className="detail-ctas">
          <button
            className={`btn select-size${size ? " ready" : ""}`}
            disabled={!size}
            onClick={(e) => add({ key: `${item.id}-${size}`, name: item.name, price: item.price, swatch: swatch(item), note: `Size ${size}` }, e.currentTarget)}
          >
            {size ? `Add to bag · ${size}` : "Select a size"}
          </button>
          <WishButton id={item.id} name={item.name} price={item.price} swatch={swatch(item)} className="circle-btn light" size={16} />
        </div>
        <button className="link-btn" onClick={() => toast("In stock at NOOLAM Kanchipuram & Mylapore · ships in 2 days")}>
          <Pin size={12} /> See availability
        </button>
      </motion.div>
    </motion.div>
  );
}
