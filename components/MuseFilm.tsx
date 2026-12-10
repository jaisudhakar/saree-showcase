"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FILM } from "@/lib/data";
import { useInterval, useReducedMotion, useVisible } from "@/lib/useCarousel";
import { startDrone, stopDrone } from "@/lib/audio";
import { ArrowUpRight, SoundOff, SoundOn } from "./Icons";
import { Eyebrow } from "./SectionHead";

/** Number of lifestyle photos in public/images/life (0.webp … n-1.webp). */
const LIFE_PHOTOS = 7;

function Column({ dir, offset }: { dir: "up" | "down"; offset: number }) {
  const order = Array.from({ length: LIFE_PHOTOS }, (_, i) => (i + offset) % LIFE_PHOTOS);
  const cards = order.map((n, i) => (
    <div key={i} className="life-card">
      <img src={`/images/life/${n}.webp`} alt="" loading="lazy" draggable={false} />
    </div>
  ));
  return (
    <div className={`life-col ${dir}`} aria-hidden="true">
      <div className="life-track">
        {cards}
        {cards}
      </div>
    </div>
  );
}

export default function MuseFilm() {
  const [shot, setShot] = useState(0);
  const [sound, setSound] = useState(false);
  const [ref, visible] = useVisible<HTMLElement>();
  const reduced = useReducedMotion();
  useInterval(() => setShot((s) => (s + 1) % FILM.length), visible && !reduced ? 5200 : null);

  useEffect(() => {
    if (sound && !visible) {
      stopDrone();
      setSound(false);
    }
  }, [visible, sound]);
  useEffect(() => () => stopDrone(), []);

  const toggle = () => {
    if (sound) stopDrone();
    else startDrone(138.59);
    setSound(!sound);
  };
  const s = FILM[shot];

  return (
    <section className="section muse" id="the-muse" ref={ref}>
      <Column dir="up" offset={0} />
      <div className="muse-center">
        <Eyebrow center>The Muse Film</Eyebrow>
        <h2 className="h2 xl center">
          Feel the <span className="grad">drape</span>
        </h2>
        <div className="film-frame">
          <span className="corner tl" />
          <span className="corner tr" />
          <span className="corner bl" />
          <span className="corner br" />
          <div className="film">
            <AnimatePresence initial={false}>
              <motion.div key={shot} className="shot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1 }}>
                <div className="kenburns" style={{ animationName: shot % 2 ? "kb-b" : "kb-a" }}>
                  <img src={`/images/film/${shot}.webp`} alt={`${s.caption.join(" ")}`} draggable={false} />
                </div>
                <motion.p className="film-cap" initial={{ opacity: 0, y: 10, letterSpacing: "0.3em" }} animate={{ opacity: 1, y: 0, letterSpacing: "0.02em" }} transition={{ delay: 0.5, duration: 1.2 }}>
                  <small>{s.caption[0]}</small>
                  {s.caption[1]}
                </motion.p>
              </motion.div>
            </AnimatePresence>
            <div className="film-grain" />
            <button className={`sound-pill${sound ? " on" : ""}`} onClick={toggle} aria-pressed={sound}>
              {sound ? <SoundOn size={14} /> : <SoundOff size={14} />}
              {sound ? "Sound on" : "Sound off"}
              {sound && (
                <span className="eq" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </button>
            <div className="film-dots">
              {FILM.map((_, i) => (
                <button key={i} aria-label={`Shot ${i + 1}`} className={i === shot ? "on" : ""} onClick={() => setShot(i)}>
                  {i === shot && <span key={shot} className="fill" />}
                </button>
              ))}
            </div>
          </div>
        </div>
        <a href="#the-rack" className="btn btn-maroon btn-lg glow">
          Purchase the Collection
          <span className="btn-orb">
            <ArrowUpRight size={16} />
          </span>
        </a>
      </div>
      <Column dir="down" offset={3} />
    </section>
  );
}
