import React from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import StatsStrip from "../components/StatsStrip.jsx";
import ServicePreview from "../components/ServicePreview.jsx";
import WhyUs from "../components/WhyUs.jsx";
import TechMarquee from "../components/TechMarquee.jsx";
import HomeProcess from "../components/HomeProcess.jsx";
import FeaturedWork from "../components/FeaturedWork.jsx";
import Founder from "../components/Founder.jsx";
import Reveal from "../components/Reveal.jsx";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <ServicePreview />
      <WhyUs />
      <TechMarquee />
      <HomeProcess />
      <FeaturedWork />
      <Founder compact />

      <section className="section cta-band">
        <div className="container cta-inner">
          <Reveal>
            <div>
              <h2 className="h2" style={{ marginBottom: 8 }}>Have a project in mind?</h2>
              <p className="section-sub" style={{ marginBottom: 0 }}>
                Tell us what you need. We reply within a business day.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">Get in touch</Link>
              <Link to="/about" className="btn btn-ghost">About the founder</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        .cta-band { border-top: 1px solid var(--panel-border); }
        .cta-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 24px; }
        .cta-actions { display: flex; gap: 12px; flex-shrink: 0; flex-wrap: wrap; }
        @media (max-width: 860px) { .cta-inner { flex-direction: column; align-items: flex-start; } }
      `}</style>
    </>
  );
}
