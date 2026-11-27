import React from "react";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

const STEPS = [
  ["Discover", "We listen, define the goal, scope and timeline."],
  ["Design", "Wireframes, architecture and tech choices agreed upfront."],
  ["Build", "Iterative development with regular demos and feedback."],
  ["Launch", "Testing, deployment and support after go-live."],
];

export default function HomeProcess() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="HOW WE WORK" title="From idea to launch in four steps." to="/process" toLabel="Full process" />
        <div className="hp-grid">
          {STEPS.map(([t, d], i) => (
            <Reveal delay={i * 0.08} key={t}>
              <div className="hp-step">
                <div className="hp-num">{i + 1}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .hp-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; position: relative; }
        .hp-grid::before { content: ""; position: absolute; top: 22px; left: 22px; right: 22px; height: 2px; background: repeating-linear-gradient(90deg, var(--panel-border) 0 8px, transparent 8px 16px); }
        .hp-step { position: relative; }
        .hp-num { position: relative; width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Space Grotesk', sans-serif; font-weight: 700; color: #17181c; background: var(--grad); margin-bottom: 18px; box-shadow: 0 0 0 6px var(--bg); }
        .hp-step h3 { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
        .hp-step p { color: var(--text-muted); font-size: 14px; line-height: 1.65; margin: 0; max-width: 240px; }
        @media (max-width: 860px) { .hp-grid { grid-template-columns: repeat(2, 1fr); gap: 36px 24px; } .hp-grid::before { display: none; } }
        @media (max-width: 520px) { .hp-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
