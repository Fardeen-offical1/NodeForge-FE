import React from "react";
import { TECH } from "../data/services.js";

export default function TechMarquee() {
  const half = Math.ceil(TECH.length / 2);
  const rows = [TECH.slice(0, half), TECH.slice(half)];
  return (
    <section className="marquee">
      <div className="container">
        <div className="eyebrow" style={{ textAlign: "center" }}>TECHNOLOGIES WE WORK WITH</div>
      </div>
      {rows.map((row, r) => (
        <div className="marquee-row" key={r}>
          <div className="marquee-track" style={{ animationDirection: r ? "reverse" : "normal", animationDuration: r ? "38s" : "46s" }}>
            {[...row, ...row, ...row, ...row].map((t, i) => (
              <span className="tech-chip" key={i}><i />{t}</span>
            ))}
          </div>
        </div>
      ))}
      <style>{`
        .marquee { padding: 56px 0; border-bottom: 1px solid var(--panel-border); overflow: hidden; }
        .marquee-row { overflow: hidden; margin-top: 16px; mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
        .marquee-track { display: flex; gap: 14px; width: max-content; animation: marquee 46s linear infinite; }
        .marquee-row:hover .marquee-track { animation-play-state: paused; }
        .tech-chip { display: inline-flex; align-items: center; gap: 9px; padding: 10px 18px; border-radius: 999px; background: var(--panel); border: 1px solid var(--panel-border); font-size: 14px; font-weight: 500; white-space: nowrap; transition: border-color .15s; }
        .tech-chip:hover { border-color: var(--cyan); }
        .tech-chip i { width: 8px; height: 8px; border-radius: 50%; background: var(--grad); }
      `}</style>
    </section>
  );
}
