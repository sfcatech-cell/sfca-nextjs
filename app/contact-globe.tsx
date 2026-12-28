import { useEffect, useRef } from "react";
import styles from "./contact-globe.module.css";

// The endpoints match the projection in /contact/globe.svg.
const routes = [
  { d: "M673 431 Q728 395 738 473", delay: 120, duration: 720 },
  { d: "M673 431 C659 168 456 55 267 138", delay: 180, duration: 1450 },
  { d: "M738 473 C484 774 87 469 267 138", delay: 670, duration: 1550 },
];
const hubs = [
  { x: 673, y: 431, r: 8, delay: 0 },
  { x: 738, y: 473, r: 5, delay: 760 },
  { x: 267, y: 138, r: 5, delay: 1530 },
];

export default function ContactGlobe() {
  const overlay = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const globe = overlay.current;
    const section = globe?.closest("section");
    if (!globe || !section) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const traces = globe.querySelectorAll(`.${styles.trace}`);
    const rings = globe.querySelectorAll(`.${styles.ring}`);
    let lastMove = -Infinity;

    const illuminate = (event: PointerEvent) => {
      if (event.pointerType === "touch" || motion.matches) return;
      // A continuous pass across the form should only light up the routes once.
      const wasStill = event.timeStamp - lastMove > 650;
      lastMove = event.timeStamp;
      if (!wasStill || globe.getAnimations({ subtree: true }).length) return;

      traces.forEach((line, index) => {
        const { delay, duration } = routes[index];
        line.animate([
          { strokeDashoffset: ".14", opacity: 0 },
          { opacity: 1, offset: .15 },
          { opacity: 1, offset: .85 },
          { strokeDashoffset: "-1", opacity: 0 },
        ], { duration, delay, easing: "ease-in-out" });
      });
      rings.forEach((ring, index) => {
        ring.animate([
          { transform: "scale(.75)", opacity: .95 },
          { transform: "scale(3.8)", opacity: 0 },
        ], { duration: 980, delay: hubs[index].delay, easing: "ease-out" });
      });
    };

    const stop = () => globe.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
    section.addEventListener("pointermove", illuminate);
    motion.addEventListener("change", stop);
    return () => {
      section.removeEventListener("pointermove", illuminate);
      motion.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return (
    <>
      <GlobeBackdrop />
      <svg ref={overlay} className={`${styles.globe} ${styles.overlay}`} viewBox="0 0 900 800" aria-hidden="true" focusable="false" fill="none">
        {routes.map(({ d }, index) => (
          <path key={d} className={styles.trace} d={d} pathLength="1" stroke={index === 2 ? "#aff0ff" : "#d1ff98"} strokeWidth="2.8" strokeLinecap="round" />
        ))}
        {hubs.map(({ x, y, r }) => (
          <circle key={x} className={styles.ring} cx={x} cy={y} r={r + 4} stroke="#acffb9" />
        ))}
      </svg>
    </>
  );
}

// Keep the dotted map on a separate layer so the moving highlights don't blur it.
function GlobeBackdrop() {
  return (
    <svg className={styles.globe} viewBox="0 0 900 800" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="contact-light">
          <stop stopColor="#116ea7" stopOpacity=".14" />
          <stop offset=".68" stopColor="#147fba" stopOpacity=".18" />
          <stop offset="1" stopColor="#168ab6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="contact-sphere" cx=".4" cy=".54" r=".6">
          <stop stopColor="#061932" stopOpacity=".35" />
          <stop offset=".8" stopColor="#125a8f" stopOpacity=".12" />
          <stop offset="1" stopColor="#38b0c6" stopOpacity=".3" />
        </radialGradient>
        <linearGradient id="contact-orbit" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#58abe7" stopOpacity="0" />
          <stop offset=".65" stopColor="#6ecbff" />
          <stop offset="1" stopColor="#86e6b0" />
        </linearGradient>
        <radialGradient id="contact-beacon">
          <stop stopColor="#a8f68e" stopOpacity=".65" />
          <stop offset="1" stopColor="#66eda2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="450" cy="384" r="384" fill="url(#contact-light)" />
      <circle cx="450" cy="384" r="310" fill="url(#contact-sphere)" stroke="#71cafa" strokeOpacity=".48" />
      <image href="/contact/globe.svg" width="900" height="800" opacity=".65" />

      <g fill="none" stroke="url(#contact-orbit)">
        <circle cx="450" cy="384" r="334" strokeDasharray="2 7" opacity=".48" />
        <path d="M5 684 C220 785 875 463 800 183 C788 137 734 112 669 117" opacity=".45" />
        <circle cx="669" cy="117" r="3.5" stroke="none" fill="#89dfd2" opacity=".65" />
        <path d="M0 732 C252 767 643 668 784 330 C654 684 245 777 0 732" fill="url(#contact-orbit)" opacity=".27" />
      </g>

      <g fill="none" strokeLinecap="round">
        {routes.map(({ d }, index) => (
          <path key={d} d={d} stroke={index === 2 ? "#74c1ff" : "#9cf3ba"} strokeOpacity=".55" strokeWidth="1.4" />
        ))}
      </g>
      <g fill="#a7e878">
        <circle cx="652" cy="427" r="3" />
        <circle cx="670" cy="455" r="3" />
        {hubs.map(({ x, y, r }) => (
          <g key={x}>
            <circle cx={x} cy={y} r={r * 5} fill="url(#contact-beacon)" />
            <circle cx={x} cy={y} r={r + 5} fill="none" stroke="#aeffca" strokeOpacity=".75" />
            <circle cx={x} cy={y} r={r} stroke="#e3ffc7" strokeWidth="1.5" />
          </g>
        ))}
      </g>
    </svg>
  );
}
