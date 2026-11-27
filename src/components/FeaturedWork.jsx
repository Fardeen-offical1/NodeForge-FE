import React from "react";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";
import { PROFILE as P } from "../data/profile.js";

export default function FeaturedWork() {
  return (
    <section className="section section-alt">
      <div className="container">
        <SectionHead eyebrow="SELECTED WORK" title="Systems we've built." sub="Real, working applications. Source on GitHub." to="/work" toLabel="View all work" />
        <div className="fw-grid">
          {P.projects.map(([t, stack, d], i) => (
            <Reveal delay={(i % 2) * 0.08} key={t}>
              <div className="fw-card">
                <div className="fw-top"><span>{String(i + 1).padStart(2, "0")}</span><em>{stack}</em></div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .fw-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .fw-card { height: 100%; background: var(--panel); border: 1px solid var(--panel-border); border-radius: 16px; padding: 28px; transition: transform .2s, border-color .2s; }
        .fw-card:hover { transform: translateY(-4px); border-color: var(--ember); }
        .fw-top { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 22px; font-family: 'JetBrains Mono', monospace; font-size: 12px; }
        .fw-top span { color: var(--ember); font-size: 22px; font-weight: 600; font-family: 'Space Grotesk', sans-serif; }
        .fw-top em { font-style: normal; color: var(--text-faint); align-self: center; }
        .fw-card h3 { font-size: 20px; font-weight: 600; margin-bottom: 8px; }
        .fw-card p { color: var(--text-muted); font-size: 14px; line-height: 1.65; margin: 0; }
        @media (max-width: 760px) { .fw-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
