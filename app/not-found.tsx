import Footer from "./footer";
import styles from "./page.module.css";

export const metadata = { title: "404: This page could not be found." };

export default function NotFound() {
  return (
    <div className={styles.notFound}>
      <main id="main">
        <h1>404</h1>
        <p>This page could not be found.</p>
      </main>
      <Footer />
    </div>
  );
}
