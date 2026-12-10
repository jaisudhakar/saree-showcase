import { TICKER } from "@/lib/data";

export default function Ticker({ reverse = false, className = "" }: { reverse?: boolean; className?: string }) {
  const row = (
    <div className="ticker-row" aria-hidden="true">
      {TICKER.map(([k, v]) => (
        <span key={k} className="ticker-item">
          <span className="ticker-gem">◆</span>
          <b>{k}</b> {v}
        </span>
      ))}
    </div>
  );
  return (
    <div className={`ticker ${reverse ? "rev" : ""} ${className}`}>
      <span className="sr-only">{TICKER.map(([k]) => k).join(", ")}</span>
      <div className="ticker-track">
        {row}
        {row}
      </div>
    </div>
  );
}
