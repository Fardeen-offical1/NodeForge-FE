import React from "react";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";
import { SERVICES } from "../data/services.js";

const PICK = [0, 1, 2, 3, 5, 7].map((i) => SERVICES[i]);

export default function ServicePreview() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          eyebrow="WHAT WE BUILD"
          title="Every layer of modern software."
          sub="Interfaces, APIs, blockchain, AI and cloud, all under one roof."
          to="/services"
          toLabel="All 12 services"
        />
        <div className="sp-grid">
          {PICK.map((s, i) => (
            <Reveal delay={(i % 3) * 0.07} key={s.title}>
              <div className="sp-card">
                <div className="sp-glyph">{s.glyph}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="sp-stack">{s.stack}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .sp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .sp-card { height: 100%; background: var(--panel); border: 1px solid var(--panel-border); border-radius: 16px; padding: 26px; transition: transform .2s, border-color .2s, box-shadow .2s; }
        .sp-card:hover { transform: translateY(-5px); border-color: var(--ember); box-shadow: 0 20px 40px -24px var(--ember); }
        .sp-glyph { width: 46px; height: 46px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 600; font-size: 14px; color: #17181c; background: var(--grad); margin-bottom: 18px; }
        .sp-card h3 { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
        .sp-card p { color: var(--text-muted); font-size: 14px; line-height: 1.65; margin: 0 0 16px; }
        .sp-stack { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: var(--ember-light); border-top: 1px dashed var(--panel-border); padding-top: 14px; }
        @media (max-width: 980px) { .sp-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 620px) { .sp-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
