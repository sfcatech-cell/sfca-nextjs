import Image from "next/image";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import Header from "./header";
import Hero from "./hero";
import GrowthPath from "./growth-path";
import Services from "./services";
import PeopleGrid from "./people-grid";
import Transactions from "./transactions";
import Events from "./events";
import Contact from "./contact";
import Footer from "./footer";
import { articleUrl, articleTitle, strengths } from "./content";
import styles from "./page.module.css";

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className={`wrap ${styles.split}`}>
        <div>
          <p className="label">About us</p>
          <h2 id="about-title">A <span className="highlight">partner-led</span> <span className={styles.keepTogether}>mid-market</span> investment bank</h2>
          <p className={styles.copy}>Springforth Capital Advisors works with founders, promoters and shareholders at turning points in the life of a business. We help them raise capital, buy or sell a company, or bring in a strategic partner.</p>
          <p className={styles.copy}>Founded in 2011, our team brings together industry specialists, chartered accountants, CFA charterholders and graduates of the IITs and IIMs. Our partners stay involved from the first valuation through negotiations and closing.</p>
          <a className="textLink" href="#leadership">Meet our leadership <ArrowRight size={18} /></a>
        </div>
        <GrowthPath />
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="section" id="why" aria-labelledby="why-title">
      <div className={`wrap ${styles.split} ${styles.why}`}>
        <div>
          <p className="label">Why Springforth</p>
          <h2 id="why-title">A partner at <span className="highlight">every stage</span> of the deal</h2>
          <div className={styles.partner}>
            <Image alt="IDFC FIRST Bank" src="/partner.webp" width={139} height={50} />
            <span>Strategic partnership</span>
          </div>
        </div>
        <ul className={styles.strengths}>
          {strengths.map(({ icon, title, description }) => (
            <li key={title}>
              <Image src={`/icons/${icon}.webp`} width={56} height={56} alt="" />
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function People({ leaders = false }: { leaders?: boolean }) {
  const id = leaders ? "leadership" : "team";
  return (
    <section id={id} aria-labelledby={id + "-title"} className={`section ${leaders ? styles.leaders : styles.team}`}>
      <div className="wrap">
        <div className={styles.heading}>
          <div>
            <p className="label">{leaders ? "Board & partners" : "Advisory & operations"}</p>
            <h2 id={id + "-title"}>Our <span className="highlight">{leaders ? "leadership" : "team"}</span></h2>
          </div>
          <a className="textLink" href={leaders ? "#team" : "#leadership"}>
            {leaders ? "Meet the team" : "View leadership"} {leaders ? <ArrowRight size={17}/> : <ArrowUp size={17}/>}
          </a>
        </div>
        <PeopleGrid leaders={leaders} />
      </div>
    </section>
  );
}

function Insights() {
  return (
    <section id="insights" aria-labelledby="insights-title" className={`section ${styles.insights}`}>
      <div className="wrap">
        <p className="label">Research & perspectives</p>
        <h2 id="insights-title">Market <span className="highlight">insights</span></h2>
        <article>
          <Image src="/bridge.webp" width={1100} height={619} alt="Looking up at the cables of a modern bridge" />
          <div>
            <p className={styles.byline}><span>Structured Finance</span><time dateTime="2026-08-03">3 August 2026</time></p>
            <h3>{articleTitle}</h3>
            <p className={styles.copy}>What does a new investment mean for ownership, repayments and the freedom to fund your next expansion? Our advisors examine the trade-offs.</p>
            <a href={articleUrl} className="textLink">Read article <ArrowUpRight size={17}/></a>
          </div>
        </article>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Why />
        <People leaders />
        <People />
        <Transactions />
        <Events />
        <Insights />
      </main>
      <Footer>
        <Contact />
      </Footer>
    </>
  );
}
