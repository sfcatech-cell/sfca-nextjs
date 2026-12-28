"use client";

import { useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import styles from "./events.module.css";

// Both layouts reuse the same photos. Only the thumbnails are cropped.
const photos: Record<number, { alt: string; focus: string; portrait?: boolean }> = {
  1: { alt: "Guests chatting among rows of chairs", focus: "7%" },
  2: { alt: "Two guests holding a gift together in front of the screen", focus: "47%" },
  3: { alt: "Attendees gathered around a table with a laptop and papers", focus: "57%" },
  4: { alt: "A wide view of the audience seated around blue tables", focus: "50%" },
  5: { alt: "A guest raising his hand during a small group conversation", focus: "100%" },
  6: { alt: "Four guests posing for a gift presentation", focus: "75%" },
  7: { alt: "Guests listening to a speaker in a networking circle", focus: "60%" },
  8: { alt: "Attendees watching the session from a round table", focus: "0%" },
  9: { alt: "The group posing together in two rows", focus: "50%" },
  10: { alt: "Attendees in conversation beside the conference tables", focus: "13%" },
  11: { alt: "Five guests posing together outside the venue", focus: "50%" },
  12: { alt: "A presenter and participants standing beside the projection screen", focus: "92%" },
  13: { alt: "Two guests holding a canvas bag at the presentation", focus: "34%" },
  14: { alt: "A speaker holding a microphone at the lectern", focus: "0%", portrait: true },
  15: { alt: "Two attendees in conversation beside the projection screen", focus: "51%" },
  16: { alt: "Three attendees seated together at a blue table", focus: "72%" },
  17: { alt: "Guests chatting with a woman in a white jacket", focus: "40%" },
  18: { alt: "Three guests smiling and talking at the event", focus: "50%" },
};
const desktopOrder = [9, 2, 3, 1, 5, 17, 15, 8, 6, 7, 14, 4, 13, 10, 16, 18, 11, 12];
const mobileOrder = [1, 2, 3, 9, 5, 6, 7, 8, 4, 10, 11, 12];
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
  // Keep the same photo when resizing, or show the first if it is desktop-only.
  const index = selected === null ? 0 : Math.max(0, order.indexOf(selected));
  const current = photos[order[index]];

  function step(delta: number) {
    setSelected(order[(index + delta + order.length) % order.length]);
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
          {order.map((id, position) => {
            const { alt, focus, portrait } = photos[id];
            return (
              <button key={id} className={styles.cell} type="button" aria-haspopup="dialog"
                data-mobile-slot={mobileOrder.indexOf(id) + 1}
                aria-label={`View photo ${position + 1} of ${order.length}: ${alt}`}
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
          <span aria-live="polite">{selected !== null && `${index + 1} / ${order.length}`}</span>
          <button type="button" aria-label="Next photo" onClick={() => step(1)}><ChevronRight /></button>
          <button type="button" aria-label="Close photos" onClick={() => viewer.current?.close()}><X /></button>
        </div>
        {selected !== null && (
          <Image key={order[index]} src={`/events/${order[index]}.webp`} alt={current.alt}
            width={current.portrait ? 1200 : 1800} height={current.portrait ? 1800 : 1200} loading="eager" />
        )}
      </dialog>
    </section>
  );
}
