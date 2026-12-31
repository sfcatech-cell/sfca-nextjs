"use client";

import Image from "next/image";
import { useState } from "react";
import { growthSteps } from "./content";
import styles from "./growth-path.module.css";

export default function GrowthPath() {
  const [selected, setSelected] = useState(0);
  // Equally spaced horizontal controls make x linear in the curve parameter.
  const path = "M0 94 C100 94 200 49 300 49";

  return (
    <figure className={styles.figure} aria-labelledby="growth-title">
      <div className={styles.chart}>
        <h3 className={styles.heading} id="growth-title">
          Capital advisory for<br /><span className="highlight">fundraising and<br />strategic growth</span>
        </h3>
        <svg className={styles.curve} viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="growth-line">
              <stop stopColor="#124a97" />
              <stop offset=".52" stopColor="#157762" />
              <stop offset="1" stopColor="#70b62c" />
            </linearGradient>
            <linearGradient id="growth-area" x2="0" y2="1">
              <stop stopColor="#70b62c" stopOpacity=".2" />
              <stop offset="1" stopColor="#128a88" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={path + " V100 H0 Z"} fill="url(#growth-area)" />
          <path d={path} stroke="url(#growth-line)" vectorEffect="non-scaling-stroke" strokeWidth="3" fill="none" />
        </svg>
        <ol className={styles.steps}>
          {growthSteps.map(({ label, icon }, index) => {
            const t = (index + 0.5) / growthSteps.length;
            const y = 94 - 45 * t * t * (3 - 2 * t);
            return (
              <li key={label} style={{ bottom: (100 - y) + "%" }}>
                <button type="button" aria-label={label} aria-pressed={selected === index}
                  aria-controls="growth-detail" onClick={() => setSelected(index)}>
                  <Image className={styles.icon} src={`/growth/${icon}.webp`} alt="" width={200} height={180} />
                  <span>{label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className={styles.caption} id="growth-detail" aria-live="polite" aria-atomic="true">
        <strong>{growthSteps[selected].label}</strong>
        {growthSteps[selected].detail}
      </figcaption>
    </figure>
  );
}
