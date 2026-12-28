"use client";

import { useEffect } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { services, firm } from "./content";
import styles from "./page.module.css";

export default function Services() {
  useEffect(() => {
    const showService = () => {
      const id = window.location.hash.slice(1);
      if (!services.some(service => service.id === id)) return;
      const row = document.getElementById(id) as HTMLDetailsElement;
      row.open = true;
      row.scrollIntoView({ block: "nearest" });
    };
    showService();
    window.addEventListener("hashchange", showService);
    return () => window.removeEventListener("hashchange", showService);
  }, []);

  return (
    <section className={`section ${styles.serviceArea}`} id="services" aria-labelledby="service-title">
      <div className={`wrap ${styles.split}`}>
        <div>
          <p className="label">Our services</p>
          <h2 id="service-title">From <span className="highlightLight">strategy</span> to closing</h2>
          <p className={styles.copy}>Whether you’re planning an acquisition, funding expansion or weighing an exit, our partners help you compare options and negotiate terms.</p>
          <a href="#contact" className="button">Talk to an advisor <ArrowUpRight size={18}/></a>
        </div>
        <div className={styles.services}>
          {services.map((service, i) => (
            <details name="service" key={service.id} id={service.id} open={i === 0}
              onToggle={e => {
                if (!e.currentTarget.open && location.hash === "#" + service.id) {
                  history.replaceState(null, "", "#services");
                }
              }}>
              <summary><span>0{i+1}</span>{service.name}<Plus size={22}/></summary>
              <div>
                <span className="caption">{service.stage}</span>
                <p>{service.intro}</p>
                <ul>{service.capabilities.map(item => <li key={item}><Check size={16} />{item}</li>)}</ul>
                <a className="textLink" href={`mailto:${firm.email}?subject=${encodeURIComponent(service.name + " enquiry")}`}>Enquire about this service <ArrowUpRight size={16}/></a>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
