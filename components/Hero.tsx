"use client";

import { useState } from "react";
import styles from "./Hero.module.css";

const highlights = [
  "Centralize LinkedIn, WhatsApp & Gmail follow-ups",
  "AI-crafted scripts tuned for export buyers",
  "Cadence planner with compliance-ready responses"
];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleHover = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <header className={styles.heroWrapper}>
      <div className={styles.badge}>Export Growth Agent</div>
      <h1 className={styles.title}>
        Close export deals fast with an omni-channel AI desk
      </h1>
      <p className={styles.subtitle}>
        Automate sourcing outreach across LinkedIn, WhatsApp, and Gmail with one playbook.
        Get templates tuned for trade compliance, logistics objections, and high-intent follow-ups.
      </p>
      <div className={styles.highlightGrid}>
        {highlights.map((item, index) => (
          <button
            key={item}
            type="button"
            onMouseEnter={() => handleHover(index)}
            className={styles.highlightCard}
            data-active={index === activeIndex}
          >
            <span>{item}</span>
          </button>
        ))}
      </div>
      <div className={styles.ctaRow}>
        <a className="button-primary" href="#agent-workspace">
          Launch Agent Workspace
        </a>
        <a className="button-ghost" href="#playbooks">
          View Channel Playbooks
        </a>
      </div>
    </header>
  );
}
