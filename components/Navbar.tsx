"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV } from "@/lib/data";
import { useStore } from "./Store";
import { ArrowRight, Bag, Close, Heart, Lotus, Menu } from "./Icons";

export function Logo() {
  return (
    <a href="#home" className="logo" aria-label="NOOLAM Kanchipuram Silk — home">
      <Lotus size={26} className="logo-lotus" />
      <span className="logo-word">NOOLAM</span>
      <span className="logo-sub">Kanchipuram Silk</span>
    </a>
  );
}

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, wish, openDrawer, bagRef, wishRef } = useStore();
  const wishCount = Object.keys(wish).length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className={`nav-shell${scrolled ? " scrolled" : ""}`}>
      <nav className="nav" aria-label="Main">
        <Logo />
        <ul className="nav-links">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={active === n.id ? "on" : ""} aria-current={active === n.id ? "true" : undefined}>
                {active === n.id && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="nav-label">{n.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button ref={wishRef} className="circle-btn" aria-label={`Wishlist, ${wishCount} saved`} onClick={() => openDrawer("wish")}>
            <Heart size={17} />
            {wishCount > 0 && <span className="badge">{wishCount}</span>}
          </button>
          <button ref={bagRef} className="circle-btn" aria-label={`Bag, ${count} items`} onClick={() => openDrawer("bag")}>
            <Bag size={17} />
            {count > 0 && <span className="badge">{count}</span>}
          </button>
          <a href="#visit" className="btn btn-maroon btn-store">
            Visit the Store
            <span className="btn-orb">
              <ArrowRight size={15} />
            </span>
          </a>
          <button className="circle-btn menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <Close size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {NAV.map((n, i) => (
              <motion.li key={n.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0, transition: { delay: i * 0.04 } }}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className={active === n.id ? "on" : ""}>
                  {n.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
