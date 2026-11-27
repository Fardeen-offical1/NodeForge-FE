import React from "react";
import Reveal from "./Reveal.jsx";
import { SERVICES } from "../data/services.js";

export default function Services() {
  return (
    <section id="services" className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="eyebrow">WHAT WE BUILD</div>
          <h2 className="h2">Every layer of modern software.</h2>
          <p className="section-sub">
            From the interface someone clicks through to the blockchain,
            AI and cloud systems running quietly behind it. One studio,
            the whole stack.
          </p>
        </Reveal>

        <div className="services-grid">
          {SERVICES.map((it, i) => (
            <Reveal delay={(i % 3) * 0.07} key={it.title}>
              <div className="card">
                <div className="glyph">{it.glyph}</div>
                <h3>{it.title}</h3>
                <p>{it.desc}</p>
                <ul className="feature-list">
                  {it.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <div className="stack-line">{it.stack}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .card { position: relative; height: 100%; background: var(--panel); border: 1px solid var(--panel-border); border-radius: 16px; padding: 26px; overflow: hidden; transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease; }
        .card::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 3px; background: var(--grad); opacity: 0; transition: opacity .2s; }
        .card:hover { transform: translateY(-5px); border-color: var(--ember); box-shadow: 0 20px 40px -20px var(--ember); }
        .card:hover::before { opacity: 1; }
        .glyph { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 600; font-size: 15px; color: #17181c; background: var(--grad); margin-bottom: 18px; }
        .card h3 { font-size: 18px; font-weight: 600; margin-bottom: 10px; }
        .card p { color: var(--text-muted); font-size: 14px; line-height: 1.65; margin: 0 0 16px; }
        .feature-list { list-style: none; padding: 0; margin: 0 0 18px; display: grid; gap: 7px; }
        .feature-list li { font-size: 13px; padding-left: 20px; position: relative; }
        .feature-list li::before { content: ""; position: absolute; left: 0; top: 7px; width: 8px; height: 8px; border-radius: 50%; background: var(--grad); }
        .stack-line { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: var(--ember-light); border-top: 1px dashed var(--panel-border); padding-top: 14px; }
        @media (max-width: 980px) { .services-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 620px) { .services-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
