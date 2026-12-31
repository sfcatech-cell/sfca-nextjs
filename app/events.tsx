"use client";

import { useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import styles from "./events.module.css";

// Both layouts reuse the same photos. Only the thumbnails are cropped.
const photos: Record<number, { alt: string; focus: string; portrait?: boolean }> = {
  1: { alt: "Guests chatting among rows of chairs", focus: "7%" },
  2: { alt: "A speaker addressing the Frontier Series audience at the fifth edition with Accel", focus: "50%", portrait: true },
  3: { alt: "Attendees gathered around a table with a laptop and papers", focus: "57%" },
  4: { alt: "A wide view of the audience seated around blue tables", focus: "50%" },
  5: { alt: "A guest raising his hand during a small group conversation", focus: "100%" },
  6: { alt: "Panellists discussing investment trends at GITEX AI Asia in Singapore", focus: "60%" },
  7: { alt: "Guests listening to a speaker in a networking circle", focus: "60%" },
  8: { alt: "Attendees watching the session from a round table", focus: "0%" },
  9: { alt: "The group posing together in two rows", focus: "50%" },
  10: { alt: "Attendees in conversation beside the conference tables", focus: "13%" },
  11: { alt: "Five guests posing together outside the venue", focus: "50%" },
  12: { alt: "The team standing together beside the projection screen", focus: "92%" },
  13: { alt: "Two speakers in conversation at the annual LP meet", focus: "50%" },
  14: { alt: "A speaker holding a microphone at the lectern", focus: "0%", portrait: true },
  15: { alt: "Two attendees in conversation beside the projection screen", focus: "51%" },
  16: { alt: "Three attendees seated together at a blue table", focus: "72%" },
  17: { alt: "Guests chatting with a woman in a white jacket", focus: "40%" },
  18: { alt: "Three guests smiling and talking at the event", focus: "50%" },
  19: { alt: "Audience members listening at small tables in a seminar room", focus: "55%" },
  20: { alt: "Four panellists discussing private and public investment opportunities in India", focus: "37%" },
  21: { alt: "Two speakers on stage during a fireside chat", focus: "94%" },
  22: { alt: "A panel discussion on accelerating entrepreneurship", focus: "36%" },
  23: { alt: "A wider view of the India Investment Opportunity panel", focus: "50%" },
};
// Keep the honeycomb sizes fixed. The viewer includes every photo on both layouts.
const desktopOrder = [9, 4, 3, 1, 8, 17, 2, 19, 6, 20, 14, 13, 21, 22, 7, 18, 11, 12];
const mobileOrder = [1, 2, 19, 9, 13, 6, 22, 11, 20, 10, 21, 12];
const gallery = [...desktopOrder.slice(0, 13), 23, ...desktopOrder.slice(13), 16, 5, 15, 10];
const desktopQuery = "(width > 700px)";

function subscribeToLayout(onChange: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export default function Events() {
  const viewer = useRef<HTMLDialogElement>(null);
  const desktop = useSyncExternalStore(
    subscribeToLayout,
    () => window.matchMedia(desktopQuery).matches,
    () => true,
  );
  const order = desktop ? desktopOrder : mobileOrder;
  const [selected, setSelected] = useState<number | null>(null);
  const index = selected === null ? 0 : gallery.indexOf(selected);
  const current = photos[gallery[index]];

  function step(delta: number) {
    setSelected(gallery[(index + delta + gallery.length) % gallery.length]);
  }

  return (
    <section id="events" aria-labelledby="events-title">
      <div className={styles.layout}>
        <div className={styles.quote}>
          <Image src="/events/4.webp" width={1800} height={1200} alt="" />
          <p className="label" id="events-title">Events</p>
          <h2>“Bringing people together.<br />Connecting ideas.<br /><span className="highlightLight">Creating opportunities</span>”</h2>
        </div>
        <div className={styles.honeycomb}>
          {order.map((id) => {
            const { alt, focus, portrait } = photos[id];
            return (
              <button key={id} className={styles.cell} type="button" aria-haspopup="dialog"
                data-mobile-slot={mobileOrder.indexOf(id) + 1}
                aria-label={`View photo ${gallery.indexOf(id) + 1} of ${gallery.length}: ${alt}`}
                onClick={() => {
                  setSelected(id);
                  viewer.current?.showModal();
                }}>
                <Image src={`/events/${id}-small.webp`} width={portrait ? 360 : 540} height={portrait ? 540 : 360}
                  style={{ "--focus": focus } as CSSProperties} alt={alt} />
              </button>
            );
          })}
        </div>
      </div>
      <dialog className={styles.viewer} ref={viewer} aria-label="Event photos"
        onClose={() => setSelected(null)}
        onClick={event => { if (event.target === event.currentTarget) viewer.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}>
        <div className={styles.controls}>
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft /></button>
          <span aria-live="polite">{selected !== null && `${index + 1} / ${gallery.length}`}</span>
          <button type="button" aria-label="Next photo" onClick={() => step(1)}><ChevronRight /></button>
          <button type="button" aria-label="Close photos" onClick={() => viewer.current?.close()}><X /></button>
        </div>
        {selected !== null && (
          <Image key={gallery[index]} src={`/events/${gallery[index]}.webp`} alt={current.alt}
            width={current.portrait ? 1200 : 1800} height={current.portrait ? 1800 : 1200} loading="eager" />
        )}
      </dialog>
    </section>
  );
}
