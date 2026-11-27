import React from "react";
import About from "../components/About.jsx";
import Reveal from "../components/Reveal.jsx";
import Founder from "../components/Founder.jsx";

export default function AboutPage() {
  return (
    <>
      <Reveal>
        <About />
      </Reveal>
      <Founder />
    </>
  );
}
