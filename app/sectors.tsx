"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from "lucide-react";
import { sectors, firm } from "./content";
import styles from "./hero.module.css";

type Sector = (typeof sectors)[number];
const rotationInterval = 3000;

export default function Sectors() {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [cards, setCards] = useState<readonly Sector[]>(sectors);
  const [current, setCurrent] = useState<Sector>(sectors[0]);
  const [playing, setPlaying] = useState(true);
  const [interacting, setInteracting] = useState(false);

  const move = useCallback((direction: -1 | 1) => {
    const el = track.current;
    if (!el || el.children.length < 2) return;
    const end = el.scrollWidth - el.clientWidth;
    if (end <= 0) return;
    const step = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left;
    const last = Math.round(end / step);
    let index = Math.round(el.scrollLeft / step);

    // At either end, move the offscreen cards to the other side before sliding.
    // This preserves the visible cards without duplicating focusable buttons.
    if (index + direction < 0 || index + direction > last) {
      const cut = direction * last;
      flushSync(() => setCards(items => [...items.slice(cut), ...items.slice(0, cut)]));
      index = direction === 1 ? 0 : last;
      el.scrollTo({ left: index * step, behavior: "instant" });
    }
    el.scrollTo({ left: (index + direction) * step });
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const row = track.current;
    if (!row || !playing || interacting) return;
    let timer: number;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = window.setInterval(() => {
        if (!document.hidden && !dialog.current?.open && !row.querySelector(":focus-visible")) move(1);
      }, rotationInterval);
    });
    observer.observe(row);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [playing, interacting, move]);

  return (
    <section className={styles.sectors} aria-labelledby="sector-title" id="sectors">
      <div className={styles.tools}>
        <h2 className="caption" id="sector-title">Sectors we serve</h2>
        <div className={styles.rule} />
        <button type="button" aria-label={playing ? "Pause sector rotation" : "Play sector rotation"}
          aria-controls="sector-cards" onClick={() => setPlaying(value => !value)}>
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
        <button type="button" aria-label="Previous sectors" aria-controls="sector-cards" onClick={() => move(-1)}><ArrowLeft size={17} /></button>
        <button type="button" aria-label="Next sectors" aria-controls="sector-cards" onClick={() => move(1)}><ArrowRight size={17} /></button>
      </div>
      <div className={styles.track} id="sector-cards" ref={track}
        onPointerEnter={() => setInteracting(true)} onPointerLeave={() => setInteracting(false)}>
        {cards.map((sector) => (
          <button key={sector.id} type="button" aria-haspopup="dialog" className={styles.sector}
            onClick={() => { setCurrent(sector); dialog.current?.showModal(); }}>
            <Image src={`/sectors/${sector.id}.webp`} width={106} height={64} alt="" loading="eager" />
            <span>{sector.name}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className={styles.detail} aria-labelledby="sector-name"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div>
          <button className={styles.close} aria-label="Close sector" type="button" onClick={() => dialog.current?.close()}><X /></button>
          <div className={styles.cover}><Image src={`/sectors/${current.id}.webp`} width={205} height={130} alt="" /></div>
          <div className={styles.details}>
            <div className="label">Sector expertise</div>
            <h2 id="sector-name">{current.name}</h2>
            <p>{current.description}</p>
            <a className="button" href={`mailto:${firm.email}?subject=${encodeURIComponent(current.name + " advisory enquiry")}`}>Email an advisor <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </dialog>
    </section>
  );
}
