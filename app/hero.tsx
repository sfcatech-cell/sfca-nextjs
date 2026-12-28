import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { facts } from "./content";
import Sectors from "./sectors";
import styles from "./hero.module.css";

export default function Hero() {
  return (
    <div id="home">
      <div className={styles.hero}>
        <Image src="/skyline.webp" className={styles.skyline} alt="" fill preload />
        <div className={`wrap ${styles.inner}`}>
          <div className={styles.intro}>
            <p className="label">Springforth Capital Advisors</p>
            <h1>Strategic capital.<br/><span className="highlightLight">Enduring</span> growth.</h1>
            <p className={styles.summary}>Partner-led investment banking for companies raising capital, pursuing acquisitions or planning an exit.</p>
            <div className={styles.actions}>
              <a href="#services" className="button">Explore services <ArrowRight size={18}/></a>
              <a href="#about" className="button outline">About us <ArrowDown size={17}/></a>
            </div>
          </div>
          <Sectors />
        </div>
      </div>
      <div className={styles.stats}>
        <dl className={`wrap ${styles.facts}`}>
          {facts.map(({ icon, label, value, suffix }) => (
            <div key={label}>
              <dt>
                <Image src={`/icons/${icon}.webp`} width={64} height={64} alt="" />
                <span>{label}</span>
              </dt>
              <dd>{value}<span>{suffix}</span></dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
