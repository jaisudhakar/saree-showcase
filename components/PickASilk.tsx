"use client";
import { useRef, useState } from "react";
import { SILK_CARDS, SilkCard, inr } from "@/lib/data";
import { useCarousel } from "@/lib/useCarousel";
import { useStore, WishButton } from "./Store";
import { ChevronLeft, ChevronRight, Plus } from "./Icons";

function Card({ card, i, center, onPick, wasDrag }: { card: SilkCard; i: number; center: boolean; onPick: () => void; wasDrag: () => boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [poke, setPoke] = useState<{ x: number; y: number; k: number } | null>(null);
  const { add } = useStore();
  const name = `${card.title.join(" ")} Silk Saree`;

  const tilt = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${px * 18}deg`);
    el.style.setProperty("--rx", `${-py * 14}deg`);
    el.style.setProperty("--gx", `${(px + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
  };
  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
    el.classList.remove("pressed");
  };

  return (
    <div
      ref={ref}
      className="silk-card"
      style={{ ["--card" as string]: card.bg, ["--ink" as string]: card.ink }}
      onPointerMove={tilt}
      onPointerLeave={reset}
      onPointerDown={() => ref.current?.classList.add("pressed")}
      onPointerUp={() => ref.current?.classList.remove("pressed")}
      onClick={() => !wasDrag() && !center && onPick()}
    >
      <div className="silk-inner">
        <div className="silk-dash" />
        <div className="silk-glare" />
        <h3 className="silk-title" aria-label={card.title.join(" ")}>
          <span>{card.title[0]}</span>
          <span>{card.title[1]}</span>
        </h3>
        <button
          className="silk-model"
          aria-label={`Poke the ${card.title.join(" ")} silk`}
          onClick={(e) => {
            if (!center || wasDrag()) return;
            e.stopPropagation();
            const r = e.currentTarget.getBoundingClientRect();
            setPoke({ x: e.clientX - r.left, y: e.clientY - r.top, k: Date.now() });
          }}
        >
          <div key={poke?.k ?? 0} className={poke ? "poked" : ""}>
            <img src={`/images/pick/${i}.webp`} alt={`Model in the ${card.title.join(" ")} silk saree`} className={center ? "on" : ""} draggable={false} />
          </div>
          {poke && <span key={`r${poke.k}`} className="ripple" style={{ left: poke.x, top: poke.y }} />}
        </button>
        <span className="silk-price">{inr(card.price)}</span>
        <WishButton id={`silk-${i}`} name={name} price={card.price} swatch={card.figure.silk.body} className="silk-heart" size={15} />
        <button
          className="silk-plus"
          aria-label={`Add ${name} to bag`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            add({ key: `silk-${i}`, name, price: card.price, swatch: card.figure.silk.body }, e.currentTarget);
          }}
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}

export default function PickASilk() {
  const c = useCarousel(SILK_CARDS.length, { loop: true, initial: 3, step: 260 });
  return (
    <section className="section pick" id="pick-a-silk">
      <div className="container head-row">
        <h2 className="h2 xl">
          Pick a <span className="maroon">Silk</span>
        </h2>
        <div className="pick-side">
          <p className="lede right">
            Tilt a card, press it, poke the silk. Hit{" "}
            <span className="inline-plus">
              <Plus size={11} />
            </span>{" "}
            to drop a saree into your bag.
          </p>
          <div className="arrow-pair">
            <button className="arrow-btn" aria-label="Previous silk" onClick={c.prev}>
              <ChevronLeft />
            </button>
            <button className="arrow-btn" aria-label="Next silk" onClick={c.next}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
      <div className={`fan${c.dragging ? " dragging" : ""}`} {...c.bind} role="region" aria-roledescription="carousel" aria-label="Silk sarees">
        {SILK_CARDS.map((card, i) => {
          const d = c.offset(i);
          const a = Math.abs(d);
          return (
            <div
              key={i}
              className="fan-slot"
              style={{
                transform: `translateX(calc(-50% + ${d * 300}px)) translateY(${a * a * 11 + a * 8}px) rotate(${d * 6.5}deg)`,
                zIndex: 50 - Math.round(a * 4),
                opacity: a > 3.6 ? 0 : 1,
                pointerEvents: a > 3.6 ? "none" : undefined,
              }}
            >
              <Card card={card} i={i} center={a < 0.5} onPick={() => c.goTo(i)} wasDrag={c.wasDrag} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
