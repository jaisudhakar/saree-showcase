"use client";
import { useState } from "react";
import { Logo } from "./Navbar";
import { useStore } from "./Store";
import { ArrowRight, Pin } from "./Icons";
import Ticker from "./Ticker";
import { NAV } from "@/lib/data";

export default function Visit() {
  const { toast } = useStore();
  const [email, setEmail] = useState("");
  return (
    <>
      <section className="visit" id="visit">
        <div className="container visit-grid">
          <div>
            <p className="eyebrow light">Visit the store</p>
            <h2 className="h2 light">
              Drape it <span className="gold">in person.</span>
            </h2>
            <p className="lede light">Sit with our weavers, feel the zari, and let us drape you in front of the temple mirror. Tea is on us.</p>
          </div>
          <div className="visit-cards">
            {[
              ["Kanchipuram flagship", "Gandhi Road, near the Ekambareswarar temple", "10am – 9pm · every day"],
              ["Mylapore salon", "By appointment, a short walk from the Kapaleeshwarar tank", "11am – 8pm · closed Tuesdays"],
            ].map(([t, a, h]) => (
              <div key={t} className="visit-card">
                <Pin size={18} />
                <div>
                  <strong>{t}</strong>
                  <p>{a}</p>
                  <small>{h}</small>
                </div>
              </div>
            ))}
            <form
              className="news"
              onSubmit={(e) => {
                e.preventDefault();
                toast("Thank you — the next loom letter is on its way");
                setEmail("");
              }}
            >
              <label htmlFor="news-email">The loom letter — new silks, once a month</label>
              <div className="news-row">
                <input id="news-email" type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                <button className="btn btn-gold" aria-label="Subscribe">
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      <Ticker reverse className="foot-ticker" />
      <footer className="footer">
        <div className="container foot-grid">
          <Logo />
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>{n.label}</a>
              </li>
            ))}
          </ul>
          <p>© 2026 NOOLAM · A demo silk house. Illustrations drawn in code.</p>
        </div>
      </footer>
    </>
  );
}
