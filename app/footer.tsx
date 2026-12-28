import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import styles from "./page.module.css";

export default function Footer({ children }: { children?: React.ReactNode }) {
  return (
    <footer className={styles.footer}>
      {children}
      <div className={`wrap ${styles.footerRow}`}>
        <a className={styles.footerLogo} href="/#home" aria-label="Springforth home">
          <Image src="/springforth-footer.png" width={1983} height={793} alt="Springforth" />
        </a>
        <small>© 2026 Springforth Capital Advisors. <span>All rights reserved.</span></small>
        <div className={styles.footerLinks}>
          <a className={styles.linkedin} href="https://www.linkedin.com/company/springforth-capital-advisors/" target="_blank" rel="noopener noreferrer">
            Follow us on LinkedIn <ArrowUpRight size={16} aria-hidden />
          </a>
          <a className={styles.backToTop} href="#main" aria-label="Back to top"><ArrowUp size={19} aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}
