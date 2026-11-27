import React from "react";
import Wordmark from "./Wordmark.jsx";
import { PROFILE as P } from "../data/profile.js";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-inner">
        <div>
          <div className="brand">
            <Wordmark size={34} />
          </div>
          <p className="footer-tag">Building software, one node at a time. Founded by {P.name}.</p>
        </div>

        <div className="footer-contact">
          <div className="eyebrow">GET IN TOUCH</div>
          <a href={`mailto:${P.email}`} className="footer-email">{P.email}</a>
          <div className="footer-sub">{P.phone} · {P.location}</div>
        </div>
      </div>
      <div className="container footer-bottom">
        © {new Date().getFullYear()} Node Forge. Software, forged right.
      </div>

      <style>{`
        .footer {
          border-top: 1px solid var(--panel-border);
          padding: 56px 0 28px 0;
          background: var(--bg-alt);
        }
        .footer .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 17px;
        }
        .footer-inner {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 32px;
          margin-bottom: 40px;
        }
        .footer-tag {
          color: var(--text-faint);
          font-size: 14px;
          margin: 12px 0 0 0;
        }
        .footer-email {
          color: var(--ember-light);
          text-decoration: none;
          font-size: 16px;
          font-weight: 500;
        }
        .footer-sub { color: var(--text-faint); font-size: 13.5px; margin-top: 8px; }
        .footer-bottom {
          color: var(--text-faint);
          font-size: 12.5px;
          border-top: 1px solid var(--panel-border);
          padding-top: 24px;
        }
      `}</style>
    </footer>
  );
}
