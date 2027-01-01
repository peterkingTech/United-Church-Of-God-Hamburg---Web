import type { ReactNode } from "react";
import styles from "./LegalPage.module.css";

/** Plain, readable layout for the legal pages (Impressum, Datenschutz). */
export function LegalPage({ eyebrow, title, subtitle, updated, children }: { eyebrow: string; title: string; subtitle: string; updated: string; children: ReactNode }) {
  return (
    <>
      <header className={`${styles.hero} surface-dark`} data-surface="dark">
        <div className="narrow">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="t-display">{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </header>
      <article className="section surface-light" data-surface="light">
        <div className={`narrow ${styles.body}`}>
          {children}
          <p className={styles.updated}>{updated}</p>
        </div>
      </article>
    </>
  );
}

/** A fact only the church can supply; shown clearly until it is filled in (src/content/church.ts). */
export function Pending({ children = "wird ergänzt" }: { children?: ReactNode }) {
  return <span className={styles.pending}>[{children}]</span>;
}
