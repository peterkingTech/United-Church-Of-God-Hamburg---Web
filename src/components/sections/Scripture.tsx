import { cx } from "@/lib/cx";
import styles from "./Scripture.module.css";

/** A scripture passage set as a statement: large italic serif, gold rule, reference below. */
export function Scripture({ text, reference, size = "lg", className }: { text: string; reference: string; size?: "md" | "lg"; className?: string }) {
  return (
    <figure className={cx(styles.scripture, styles[size], className)}>
      <span className={styles.rule} data-rule="" aria-hidden="true" />
      <blockquote data-reveal="">
        <p>“{text}”</p>
      </blockquote>
      <figcaption data-reveal="" style={{ "--d": 2 } as React.CSSProperties}>
        <span className="ref">{reference}</span>
      </figcaption>
    </figure>
  );
}
