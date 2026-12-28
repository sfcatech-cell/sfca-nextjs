"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Building2, Droplets, HeartPulse, Landmark, Layers, Pill, Truck } from "lucide-react";
import { transactions } from "./transactions-data";
import styles from "./transactions.module.css";

const icons = {
  Pharmaceuticals: Pill,
  "Financial Services": Landmark,
  Logistics: Truck,
  Infrastructure: Building2,
  Healthcare: HeartPulse,
  "Water & Wastewater Solutions": Droplets,
  "Glass Manufacturing": Layers,
};

const total = transactions.length;

// Keep the entire string in the layout so words stay on their final lines as they appear.
function Reveal({ text, delay = 0, duration }: { text: string; delay?: number; duration: number }) {
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    const start = performance.now() + delay;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number;
    function tick(now: number) {
      const progress = preference.matches ? 1 : Math.max(0, Math.min((now - start) / duration, 1));
      setVisible(Math.round(progress * text.length));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [delay, duration, text]);
  return <>{text.slice(0, visible)}<span className={styles.pending}>{text.slice(visible)}</span></>;
}

export default function Transactions() {
  const [selected, setSelected] = useState(0);
  const [animated, setAnimated] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  function select(index: number) {
    const next = (index + total) % total;
    if (next !== selected) {
      setAnimated(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      setSelected(next);
    }
    return next;
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, number> = {
      ArrowLeft: selected - 1, ArrowRight: selected + 1, Home: 0, End: total - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = select(keys[event.key]);
    (event.currentTarget.children[next] as HTMLButtonElement).focus();
  }

  return (
    <section id="transactions" aria-labelledby="transactions-title" className={styles.section}>
      <div className={`wrap ${styles.inner}`}>
        <p className="label">Our work</p>
        <h2 id="transactions-title">Selected <span className="highlightLight">Transactions</span></h2>
        <div className={styles.rail} role="tablist" aria-label="Companies" onKeyDown={navigate}>
          {transactions.map(({ id, name }, i) => (
            <button key={id} id={`company-${id}`} type="button" role="tab"
              aria-selected={i === selected} aria-controls={`transaction-${id}`}
              aria-label={name} title={name} tabIndex={i === selected ? 0 : -1} className={styles[id]}
              onClick={() => select(i)}>
              <Image src={`/transactions/logos/${id}.webp`} width={104} height={50} alt="" />
            </button>
          ))}
        </div>
        <div className={styles.panels}
          onTouchStart={({ touches }) => {
            touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
          }}
          onTouchEnd={({ changedTouches }) => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const dx = changedTouches[0].clientX - start.x;
            const dy = changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) select(selected + (dx < 0 ? 1 : -1));
          }}
        >
          {transactions.map(({ id, name, sector, transaction, description }, i) => {
            const Icon = icons[sector];
            const active = i === selected;
            const reveal = animated && active;
            return (
              <article key={id} id={`transaction-${id}`} role="tabpanel" aria-labelledby={`company-${id}`}
                className={styles.panel} inert={!active} aria-hidden={!active}>
                <div className={styles.details}>
                  <div className={styles.meta}>
                    <span><Icon size={16} aria-hidden />{sector}</span>
                    {transaction && <strong>{transaction}</strong>}
                  </div>
                  <h3>{reveal ? <Reveal text={name} duration={230} /> : name}</h3>
                  <p>{reveal ? <Reveal text={description} delay={230} duration={480} /> : description}</p>
                  <a className="textLink" href="#contact">Discuss a transaction <ArrowUpRight size={18} aria-hidden /></a>
                </div>
                <div className={styles.art}>
                  <Image src={`/transactions/${id}.webp`} width={400} height={320} alt="" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
