import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "../header";
import Footer from "../footer";
import { articleTitle, articleUrl } from "../content";
import styles from "./article.module.css";

export const metadata: Metadata = {
  title: articleTitle + " | Springforth Capital Advisors",
  description: "A founder’s guide to comparing equity and structured debt, from ownership and governance to the timing of repayments.",
  alternates: { canonical: articleUrl },
  openGraph: { title: articleTitle, type: "article", images: ["/bridge.webp"], publishedTime: "2026-08-03" },
};

export default function Insight() {
  return (
    <>
      <Header article />
      <main id="main" className={styles.main}>
        <article className={styles.article}>
          <a className="textLink" href="/#insights"><ArrowLeft size={17}/> Market insights</a>
          <div className="label">Structured finance</div>
          <h1>{articleTitle}</h1>
          <p className={styles.byline}>Springforth Capital Advisors <span>·</span> <time dateTime="2026-08-03">3 August 2026</time></p>
          <Image src="/bridge.webp" alt="The supporting cables of a bridge" width={1100} height={619} preload/>
          <p>A founder raising capital faces two different commitments. How much of the business are you willing to share? And how much cash can the business reliably set aside for repayments?</p>
          <h2>What an equity investor receives</h2>
          <p>New shareholders participate in the company’s future growth. They may also ask for a board seat or a say in major decisions. Without scheduled loan repayments, management can give a new market or product more time to generate cash.</p>
          <h2>What a lender expects</h2>
          <p>Structured debt can tie repayments to the timing of expected receipts. Owners can retain their equity, but interest, principal and any restrictions in the loan agreement still apply if revenue falls short.</p>
          <h2>Compare the terms in a slower year</h2>
          <p>Model a delay in customer payments. How much cash would remain after servicing the debt? Under the equity proposal, which decisions would require investor consent? Consider how each arrangement would affect the next round of financing, too.</p>
          <aside>For general information only. Seek professional advice specific to your business before making financing decisions.</aside>
          <a className="button" href="/#contact">Talk to an advisor <ArrowUpRight size={18}/></a>
        </article>
      </main>
      <Footer />
    </>
  );
}
