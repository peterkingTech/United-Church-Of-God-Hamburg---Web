import { church, mapsHref } from "@/content/church";
import { Icon } from "@/components/ui/Icon";
import styles from "./VisitPanel.module.css";

/** Address, directions and service times. Shows a neutral note where the church has not published details yet. */
export function VisitPanel({ layout = "stack" }: { layout?: "stack" | "row" }) {
  return (
    <div className={layout === "row" ? `${styles.panel} ${styles.row3}` : styles.panel}>
      <div className={styles.row} data-reveal="">
        <span className={styles.icon}>
          <Icon name="pin" />
        </span>
        <div>
          <h3 className={styles.label}>Address</h3>
          <p className={styles.value}>
            {church.address.street}
            <br />
            {church.address.postcode ? `${church.address.postcode} ` : ""}
            {church.address.city}
          </p>
          <a className="link-arrow" href={mapsHref} target="_blank" rel="noopener noreferrer">
            Open in Maps <Icon name="external" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div className={styles.row} data-reveal="" style={{ "--d": 1 } as React.CSSProperties}>
        <span className={styles.icon}>
          <Icon name="bus" />
        </span>
        <div>
          <h3 className={styles.label}>By bus</h3>
          <ul className={styles.buses} aria-label="Bus lines">
            {church.transit.buses.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p className={styles.note}>
            Stop: <strong>{church.transit.stop}</strong>, then {church.transit.walk}.
          </p>
        </div>
      </div>

      <div className={styles.row} data-reveal="" style={{ "--d": 2 } as React.CSSProperties}>
        <span className={styles.icon}>
          <Icon name="clock" />
        </span>
        <div>
          <h3 className={styles.label}>Service times</h3>
          {church.serviceTimes ? (
            <ul className={styles.times}>
              {church.serviceTimes.map((s) => (
                <li key={s.label}>
                  <strong>{s.label}</strong> {s.day}, {s.time}
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.note}>Service times will be published here shortly.</p>
          )}
        </div>
      </div>
    </div>
  );
}
