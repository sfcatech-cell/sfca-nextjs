"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { growthSteps } from "./content";
import styles from "./growth-path.module.css";

// The control points keep the curve smooth through the five milestones.
// Coordinates are percentages so the labels remain aligned at any size.
const path = "M0 90 H10 C16 90 24 87 30 83 S44 71 50 66 S64 53 70 49 S84 42 90 42 H100";
const heights = [90, 83, 66, 49, 42];
const duration = 3400;

export default function GrowthPath() {
  const figure = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = figure.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      setStarted(true);
      return;
    }
    const threshold = 0.4;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < threshold) return;
      setStarted(true);
      observer.disconnect();
    }, { threshold });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className={styles.figure} ref={figure} aria-labelledby="growth-title"
      style={{ "--duration": duration + "ms", "--motion": started ? "running" : "paused" } as CSSProperties}>
      <div className={styles.chart}>
        <h3 className={styles.heading} id="growth-title">How we help<br/>you <span className="highlight">grow</span></h3>

        <svg className={styles.curve} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="growth-line" x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#128a88" />
              <stop offset="1" stopColor="#67b333" />
            </linearGradient>
            <linearGradient id="growth-area" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#93df89" stopOpacity=".20" />
              <stop offset="1" stopColor="#79dfc8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={path + " V100 H0 Z"} fill="url(#growth-area)" />
          <path d={path} stroke="url(#growth-line)" vectorEffect="non-scaling-stroke" strokeWidth="2" fill="none" />
        </svg>

        <ol className={styles.steps} onFocus={() => setStarted(true)}>
          {growthSteps.map((step, i) => {
            const x = 10 + 20 * i;
            return (
              <li key={step.id} style={{
                left: x + "%", top: heights[i] + "%", "--delay": (duration * x / 100 - 180) + "ms",
              } as CSSProperties}>
                <button type="button" onClick={() => setSelected(i)} aria-pressed={selected === i}
                  aria-label={step.label.join(" ")} aria-controls="growth-detail">
                  <Image src={`/growth/${step.id}.webp`} alt="" width={85} height={78} loading="eager" />
                  <span className={styles.label}>{step.label[0]}<br/>{step.label[1]}</span>
                  <span className={styles.compact}>{step.compact[0]}<br/>{step.compact[1]}</span>
                  <span aria-hidden="true" className={styles.point} />
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <figcaption className={styles.caption} id="growth-detail" aria-live="polite" aria-atomic="true">
        <p key={selected}>{growthSteps[selected].detail}</p>
      </figcaption>
    </figure>
  );
}
