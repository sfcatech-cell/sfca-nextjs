"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { firm, services } from "./content";
import ContactGlobe from "./contact-globe";
import styles from "./page.module.css";

export function draftEnquiry(form: FormData) {
  const value = (field: string) => String(form.get(field) ?? "").trim();
  const subject = "Consultation request – " + value("interest");
  const body = [
    "Hello Springforth,", "",
    value("message") || "I would like to arrange a consultation.",
    "", "Name: " + value("name"), "Email: " + value("email"),
    value("phone") && "Phone: " + value("phone"),
  ].join("\r\n").trim();
  return `mailto:${firm.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const [prepared, setPrepared] = useState(false);
  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrepared(true);
    window.location.href = draftEnquiry(new FormData(event.currentTarget));
  }
  return (
    <section id="contact" className={`section ${styles.contact}`} aria-labelledby="contact-title">
      <div className={`wrap ${styles.split}`}>
        <div className={styles.contactInfo}>
          <ContactGlobe />
          <p className="label">Get in touch</p>
          <h2 id="contact-title">Talk to our <span className="highlightLight">advisors</span></h2>
          <address>
            <a href={`tel:${firm.phone.replaceAll(" ", "")}`}><Phone size={20} />{firm.phone}</a>
            <a href={`mailto:${firm.email}`}><Mail size={20} />{firm.email}</a>
            <a href={firm.map} target="_blank" rel="noopener noreferrer"><MapPin size={20} />{firm.address} <ArrowUpRight size={15} /></a>
            <div><Clock3 size={20} /><p>Monday – Friday, 9 am – 6 pm IST<br/>Saturday, 10 am – 2 pm IST<br/>Closed on Sunday</p></div>
          </address>
          <div className={styles.locations}>
            <h3>Our presence</h3>
            <p>Hyderabad · Mumbai</p>
            <p>Singapore · USA</p>
          </div>
        </div>
        <form action={`mailto:${firm.email}`} method="post" encType="text/plain" onSubmit={compose} onChange={() => setPrepared(false)}>
          <h3>Request a consultation</h3>
          <label>Full name<input name="name" required pattern=".*\S.*" autoComplete="name" maxLength={80} /></label>
          <label>Email address<input type="email" name="email" required autoComplete="email" maxLength={150} /></label>
          <label>Phone (optional)<input type="tel" name="phone" autoComplete="tel" maxLength={25} /></label>
          <label>Area of interest<select name="interest">
            <option>General enquiry</option>
            {services.map(({name}) => <option key={name}>{name}</option>)}
          </select></label>
          <label>How can we help?<textarea rows={3} name="message" maxLength={750} /></label>
          <label className={styles.agreement}>
            <input type="checkbox" name="agreement" required />
            <span>I agree to the terms &amp; conditions of service.</span>
          </label>
          <button type="submit" className="button">Prepare email <ArrowUpRight size={17}/></button>
          <p aria-live="polite">{prepared ? <>Send the draft in your email app. If it didn’t open, write to <a href={`mailto:${firm.email}`}>{firm.email}</a>.</> : "Opens your email app so you can review and send your request."}</p>
        </form>
      </div>
    </section>
  );
}
