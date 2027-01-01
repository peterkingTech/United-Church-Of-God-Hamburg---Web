import Link from "next/link";
import { church, mapsHref, nav, vision } from "@/content/church";
import { Icon } from "@/components/ui/Icon";
import styles from "./Footer.module.css";

/** The logo appears only in the navigation bar; the footer carries the name in type. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer} data-surface="dark">
      <div className="container">
        <p className={styles.verse}>
          <span>
            That He might have the <span className="t-serif nowrap">pre-eminence</span> in all things.
          </span>
          <span className="ref">{vision.reference}</span>
        </p>

        <div className={styles.grid}>
          <div className={styles.brand}>
            <p className={styles.name}>United Church of God</p>
            <p className={styles.place}>Grace Arena · Hamburg</p>
          </div>

          <nav aria-label="Footer" className={styles.col}>
            <h2 className={styles.label}>Explore</h2>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h2 className={styles.label}>Find us</h2>
            <address>
              {church.address.street}
              <br />
              {church.address.postcode ? `${church.address.postcode} ` : ""}
              {church.address.city}, {church.address.country}
            </address>
            <a className="link-arrow" href={mapsHref} target="_blank" rel="noopener noreferrer">
              Open in Maps <Icon name="external" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <div className={styles.col}>
            <h2 className={styles.label}>Getting here</h2>
            <p>
              Bus {church.transit.buses.join(", ")}
              <br />
              Stop: {church.transit.stop}
              <br />
              {church.transit.walk}
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {church.fullName}
          </p>
          <nav aria-label="Legal" className={styles.legal}>
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
          </nav>
          <a href="#main" className={styles.toTop}>
            Back to top <Icon name="arrow-up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
