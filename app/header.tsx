"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { navigation, services } from "./content";
import styles from "./header.module.css";

export default function Header({ article = false }: { article?: boolean }) {
  const root = article ? "/" : "";
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(article ? "insights" : "home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  function close() {
    setMobileOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    const sections = [...navigation.map(([id]) => id), "contact"].map((id) => document.getElementById(id));
    function update() {
      if (article) return;
      const edge = (header.current?.offsetHeight ?? 0) + 80;
      const section = sections.filter((el) => el && el.getBoundingClientRect().top <= edge).pop();
      setActive(section?.id ?? "home");
    }
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [article]);

  return (
    <header className={styles.header} ref={header}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (servicesOpen) {
          setServicesOpen(false);
          servicesButton.current?.focus();
        } else if (mobileOpen) {
          setMobileOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className={`wrap ${styles.inner}`}>
        <a className={styles.skip} href="#main" onClick={close}>Skip to content</a>
        <a href={root + "#home"} aria-label="Springforth Capital Advisors home" onClick={close}>
          <Image className={styles.logo} src="/springforth.webp" width={164} height={65} alt="Springforth" preload />
        </a>
        <nav id="navigation" aria-label="Main" className={`${styles.navigation} ${mobileOpen ? styles.open : ""}`}>
          {navigation.map(([id, label]) => (
            <div key={id} className={styles.item} onBlur={e => {
              if (id === "services" && !e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
            }}>
              <a href={`${root}#${id}`} onClick={close} aria-current={active === id ? "location" : undefined}>{label}</a>
              {id === "services" && <>
                <button type="button" ref={servicesButton} aria-label="Service menu" aria-controls="service-list"
                  aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>
                  <ChevronDown size={14} />
                </button>
                <div className={styles.dropdown} id="service-list" hidden={!servicesOpen}>
                  {services.map(service => (
                    <a key={service.id} href={`${root}#${service.id}`} onClick={close}>{service.name}</a>
                  ))}
                </div>
              </>}
            </div>
          ))}
        </nav>
        <a href={root + "#contact"} className={`button ${styles.cta}`} onClick={close}>Get in touch <ArrowUpRight size={17} /></a>
        <button type="button" ref={menuButton} className={styles.toggle} aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-controls="navigation"
          onClick={() => { setMobileOpen(!mobileOpen); setServicesOpen(false); }}>
          {mobileOpen ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}
