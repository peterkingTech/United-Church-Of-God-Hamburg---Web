import styles from "./Marquee.module.css";

/**
 * An endless ticker of large words (pure CSS). The list is rendered twice so the loop is seamless;
 * the copy is hidden from assistive technology, and the motion stops under reduced motion.
 */
export function Marquee({ items, label }: { items: readonly string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={i} className={i % 2 ? styles.outline : undefined}>
          {t}
          <span className={styles.sep} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={styles.marquee} role="region" aria-label={label}>
      <div className={styles.inner}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
