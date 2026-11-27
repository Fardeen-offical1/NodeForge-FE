import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import NodeField from "./NodeField.jsx";
import NodeMark from "./NodeMark.jsx";
import { PROFILE as P } from "../data/profile.js";

const WORDS = [".NET", "Blockchain", "AI", "Web & Mobile", "Cloud"];

export default function Hero() {
  const navigate = useNavigate();
  const [w, setW] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setW((x) => (x + 1) % WORDS.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="hero">
      <div className="orb" style={{ width: 340, height: 340, background: "var(--ember)", top: -80, right: "8%" }} />
      <div className="orb" style={{ width: 280, height: 280, background: "var(--cyan)", bottom: -90, left: "32%", animationDelay: "-6s" }} />
      <div className="hero-field">
        <NodeField count={26} seed={11} />
      </div>
      <div className="container hero-inner">
      <div className="hero-copy">
        <div className="hero-brand">
          <NodeMark size={58} />
          <div>
            <div className="hb-name">NODE<span>FORGE</span></div>
            <div className="hb-tag">SOFTWARE DEVELOPMENT STUDIO</div>
          </div>
        </div>
        <div className="hero-badge"><i /> Open for new projects · Karachi, Pakistan</div>
        <h1 className="hero-h1">
          Software,
          <br />
          <span className="accent-text">forged right.</span>
        </h1>
        <p className="hero-sub">
          Node Forge builds reliable .NET, API, frontend and WordPress
          software for businesses that need it done properly, from first
          sketch to final handoff.
        </p>
        <div className="hero-rotor">
          We build{" "}
          <span className="rotor-slot">
            <AnimatePresence mode="wait">
              <motion.b key={w} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.25 }}>
                {WORDS[w]}
              </motion.b>
            </AnimatePresence>
          </span>{" "}
          solutions
        </div>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => navigate("/contact")}>
            Start a project
          </button>
          <button className="btn btn-ghost" onClick={() => navigate("/work")}>
            See our work
          </button>
        </div>
      </div>
      <aside className="hero-card" aria-hidden="true">
        <div className="hc-bar"><i /><i /><i /><span>node-forge.sh</span></div>
        <pre>{`$ whoami
> ${P.name}, Founder

$ stack --list
> C# · .NET Core · Web API
> PostgreSQL · SQL Server
> JavaScript · React
> Solidity · Web3 · AI

$ status
> ● open for new projects`}</pre>
      </aside>
      </div>

      <style>{`
        .hero {
          position: relative;
          overflow: hidden;
          padding: 96px 0 88px 0;
          border-bottom: 1px solid var(--panel-border);
        }
        .hero-field {
          position: absolute;
          inset: 0;
          opacity: 0.9;
          pointer-events: none;
        }
        .hero-brand { display: flex; align-items: center; gap: 16px; margin-bottom: 26px; }
        .hb-name { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 30px; letter-spacing: 0.08em; line-height: 1; }
        .hb-name span { color: var(--ember); }
        .hb-tag { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; letter-spacing: 0.3em; color: var(--text-faint); margin-top: 8px; }
        .hero-badge { display: inline-flex; align-items: center; gap: 10px; padding: 7px 14px; border-radius: 999px; border: 1px solid var(--panel-border); background: var(--panel); font-size: 12.5px; color: var(--text-muted); margin-bottom: 24px; }
        .hero-badge i { width: 8px; height: 8px; border-radius: 50%; background: var(--cyan); animation: ping 1.8s ease-out infinite; }
        .hero-rotor { font-family: 'Space Grotesk', sans-serif; font-size: 20px; margin: 0 0 28px; color: var(--text-muted); }
        .rotor-slot { display: inline-block; min-width: 150px; }
        .rotor-slot b { display: inline-block; color: var(--text); background: var(--grad); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
        .hero-inner { position: relative; z-index: 1; display: grid; grid-template-columns: 1.25fr 1fr; gap: 48px; align-items: center; }
        .hero-card { animation: floaty 7s ease-in-out infinite; background: var(--bg-alt); border: 1px solid var(--panel-border); border-radius: 14px; box-shadow: 0 24px 60px rgba(0,0,0,.25); overflow: hidden; }
        .hc-bar { display: flex; align-items: center; gap: 7px; padding: 12px 16px; border-bottom: 1px solid var(--panel-border); }
        .hc-bar i { width: 10px; height: 10px; border-radius: 50%; background: var(--panel-border); }
        .hc-bar i:first-child { background: var(--ember); }
        .hc-bar span { margin-left: 10px; font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: var(--text-faint); }
        .hero-card pre { margin: 0; padding: 20px 22px; font-family: 'JetBrains Mono', monospace; font-size: 13px; line-height: 1.8; color: var(--text-muted); white-space: pre-wrap; }
        @media (max-width: 900px) { .hero-inner { grid-template-columns: 1fr; } .hero-card { display: none; } }
        .hero-h1 {
          font-weight: 700;
          font-size: clamp(40px, 7vw, 76px);
          line-height: 1.04;
          letter-spacing: -0.02em;
          margin: 0 0 22px 0;
        }
        .accent-text { color: var(--ember); }
        .hero-sub {
          color: var(--text-muted);
          font-size: 18px;
          line-height: 1.6;
          max-width: 540px;
          margin: 0 0 36px 0;
        }
        .hero-actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }
      `}</style>
    </section>
  );
}
