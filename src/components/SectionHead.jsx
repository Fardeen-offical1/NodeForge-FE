import React from "react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";

export default function SectionHead({ eyebrow, title, sub, to, toLabel }) {
  return (
    <Reveal>
      <div className="sh">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h2 className="h2">{title}</h2>
          {sub && <p className="section-sub" style={{ marginBottom: 0 }}>{sub}</p>}
        </div>
        {to && <Link to={to} className="btn btn-ghost sh-link">{toLabel} →</Link>}
      </div>
      <style>{`
        .sh { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; margin-bottom: 40px; }
        .sh-link { flex-shrink: 0; }
      `}</style>
    </Reveal>
  );
}
