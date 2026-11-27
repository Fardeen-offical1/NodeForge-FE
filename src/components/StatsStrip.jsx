import React from "react";
import CountUp from "./CountUp.jsx";

const STATS = [
  [4, 0, "+", "Full-stack projects built"],
  [8, 0, "+", "Public repos to review"],
  [12, 0, "", "Services we offer"],
  [3.79, 2, "", "CGPA, BS Information Technology"],
];

export default function StatsStrip() {
  return (
    <section className="stats-strip">
      <div className="container stats-grid">
        {STATS.map(([num, dec, suf, label]) => (
          <div className="stat" key={label}>
            <div className="stat-num"><CountUp value={num} decimals={dec} suffix={suf} /></div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>

      <style>{`
        .stats-strip {
          border-bottom: 1px solid var(--panel-border);
          background: var(--bg-alt);
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          padding: 40px 28px;
        }
        .stat {
          text-align: center;
          border-left: 1px solid var(--panel-border);
        }
        .stat:first-child { border-left: none; }
        .stat-num {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 34px;
          background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent;
          line-height: 1;
        }
        .stat-label {
          margin-top: 8px;
          font-size: 12.5px;
          color: var(--text-muted);
        }
        @media (max-width: 700px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 24px 0; }
          .stat:nth-child(3) { border-left: none; }
        }
      `}</style>
    </section>
  );
}
