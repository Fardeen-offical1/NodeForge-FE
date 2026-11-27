import React from "react";
import NodeMark from "./NodeMark.jsx";

export default function Wordmark({ size = 32 }) {
  return (
    <span className="wordmark">
      <NodeMark size={size} />
      <span className="wm-text">
        <span className="wm-name">
          NODE<span className="wm-accent">FORGE</span>
        </span>
        <span className="wm-tag">SOFTWARE STUDIO</span>
      </span>
    </span>
  );
}
