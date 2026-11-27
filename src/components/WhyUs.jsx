import React from "react";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

const ITEMS = [
  ["01", "Clean, maintainable code", "Structured, documented and easy to hand over. No tangled shortcuts."],
  ["02", "Full stack, one team", "Frontend, backend, database and deployment handled together."],
  ["03", "Clear communication", "Regular updates and honest timelines. You always know where things stand."],
  ["04", "Built to last", "Secure by default, tested, and ready to grow with your business."],
];

export default function WhyUs() {
  return (
    <section className="section section-alt">
      <div className="container">
        <SectionHead eyebrow="WHY NODE FORGE" title="Software you can depend on." />
        <div className="why-grid">
          {ITEMS.map(([n, t, d], i) => (
            <Reveal delay={i * 0.07} key={n}>
              <div className="why-item">
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .why-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; border: 1px solid var(--panel-border); border-radius: 16px; overflow: hidden; background: var(--panel); }
        .why-item { padding: 30px 26px; border-left: 1px solid var(--panel-border); height: 100%; }
        .why-grid > div:first-child .why-item { border-left: none; }
        .why-item span { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--ember); }
        .why-item h3 { font-size: 17px; font-weight: 600; margin: 14px 0 8px; }
        .why-item p { color: var(--text-muted); font-size: 13.5px; line-height: 1.65; margin: 0; }
        @media (max-width: 980px) { .why-grid { grid-template-columns: repeat(2, 1fr); } .why-item { border-top: 1px solid var(--panel-border); } }
        @media (max-width: 560px) { .why-grid { grid-template-columns: 1fr; } .why-item { border-left: none; } }
      `}</style>
    </section>
  );
}
