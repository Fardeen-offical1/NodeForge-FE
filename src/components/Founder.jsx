import React from "react";
import Reveal from "./Reveal.jsx";
import { PROFILE as P } from "../data/profile.js";

function initials(name) {
  return name.split(" ").map((w) => w[0]).join("");
}

export default function Founder({ compact = false }) {
  return (
    <section className="section founder">
      <div className="container">
        <Reveal>
          <div className="eyebrow">FOUNDER</div>
          <h2 className="h2">Meet the person behind Node Forge.</h2>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="f-card">
            <div className="f-avatar">{initials(P.name)}</div>
            <div className="f-main">
              <h3>{P.name}</h3>
              <div className="f-role">{P.title} · {P.location}</div>
              <p>{P.summary}</p>
              <div className="f-actions">
                <a className="btn btn-primary btn-sm" href={P.cv} target="_blank" rel="noopener noreferrer">View CV</a>
                <a className="btn btn-ghost btn-sm" href={`mailto:${P.email}`}>Email me</a>
                <a className="btn btn-ghost btn-sm" href={`https://wa.me/${P.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </div>
          </div>
        </Reveal>

        {!compact && (
          <>
            <div className="f-grid">
              <Reveal>
                <div className="f-box">
                  <div className="f-label">SKILLS</div>
                  {P.skills.map(([group, items]) => (
                    <div className="f-skill" key={group}>
                      <span>{group}</span>
                      <div className="chips">
                        {items.map((i) => <em key={i}>{i}</em>)}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="f-box">
                  <div className="f-label">EXPERIENCE</div>
                  {P.experience.map((e) => (
                    <div className="f-item" key={e.title}>
                      <strong>{e.title}</strong>
                      <span>{e.place} · {e.period}</span>
                      <p>{e.note}</p>
                    </div>
                  ))}
                  <div className="f-label" style={{ marginTop: 26 }}>EDUCATION</div>
                  {P.education.map((e) => (
                    <div className="f-item" key={e.title}>
                      <strong>{e.title}</strong>
                      <span>{e.place} · {e.period}</span>
                      <p>{e.note}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal>
              <div className="f-label" style={{ margin: "48px 0 16px" }}>SELECTED PROJECTS</div>
              <div className="f-projects">
                {P.projects.map(([t, stack, d]) => (
                  <div className="f-proj" key={t}>
                    <strong>{t}</strong>
                    <span>{stack}</span>
                    <p>{d}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <div className="f-label" style={{ margin: "40px 0 14px" }}>CERTIFICATIONS</div>
              <div className="chips">
                {P.certifications.map((c) => <em key={c}>{c}</em>)}
              </div>
              <p className="f-lang">Languages: {P.languages}</p>
            </Reveal>
          </>
        )}
      </div>

      <style>{`
        .f-card {
          display: flex; gap: 28px; align-items: center;
          background: var(--panel); border: 1px solid var(--panel-border);
          border-radius: 16px; padding: 32px; margin-top: 36px;
        }
        .f-avatar {
          flex-shrink: 0; width: 96px; height: 96px; border-radius: 20px;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 34px;
          background: var(--grad); color: #17181c;
        }
        .f-main h3 { font-size: 26px; font-weight: 600; margin-bottom: 4px; }
        .f-role { font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: var(--ember-light); letter-spacing: 0.04em; margin-bottom: 12px; }
        .f-main p { color: var(--text-muted); line-height: 1.7; margin: 0 0 18px; max-width: 680px; }
        .f-actions { display: flex; gap: 10px; flex-wrap: wrap; }
        .f-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 20px; margin-top: 20px; }
        .f-box { background: var(--panel); border: 1px solid var(--panel-border); border-radius: 14px; padding: 26px; height: 100%; }
        .f-label { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; letter-spacing: 0.14em; color: var(--text-faint); margin-bottom: 14px; }
        .f-skill { display: flex; gap: 14px; align-items: baseline; padding: 9px 0; border-bottom: 1px dashed var(--panel-border); }
        .f-skill:last-child { border-bottom: none; }
        .f-skill > span { width: 84px; flex-shrink: 0; font-size: 13px; color: var(--text-muted); }
        .chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .chips em { font-style: normal; font-size: 12.5px; padding: 5px 11px; border-radius: 999px; border: 1px solid var(--panel-border); background: var(--bg-alt); }
        .f-item strong { display: block; font-size: 15.5px; }
        .f-item span { display: block; font-size: 13px; color: var(--ember-light); margin: 3px 0 8px; }
        .f-item p { margin: 0; font-size: 13.5px; color: var(--text-muted); line-height: 1.6; }
        .f-projects { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
        .f-proj { background: var(--panel); border: 1px solid var(--panel-border); border-radius: 12px; padding: 20px; transition: transform .15s, border-color .15s; }
        .f-proj:hover { transform: translateY(-2px); border-color: var(--ember); }
        .f-proj strong { display: block; font-size: 15.5px; }
        .f-proj span { display: block; font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: var(--ember-light); margin: 4px 0 8px; }
        .f-proj p { margin: 0; font-size: 13.5px; color: var(--text-muted); }
        .f-lang { color: var(--text-muted); font-size: 13.5px; margin-top: 16px; }
        @media (max-width: 860px) {
          .f-card { flex-direction: column; align-items: flex-start; }
          .f-grid, .f-projects { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
