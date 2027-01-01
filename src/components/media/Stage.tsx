import Image from "next/image";
import type { Cutout } from "@/content/cutouts";
import { cx } from "@/lib/cx";
import styles from "./Stage.module.css";

type Props = {
  cut: Cutout;
  tone?: "dark" | "light";
  sizes?: string;
  priority?: boolean;
  /** Decorative when the same people are described elsewhere (alt=""). */
  decorative?: boolean;
  rise?: boolean;
  /** For portraits cropped at the chest: the lower edge dissolves into the page. */
  fade?: boolean;
  /** Paint the group's own colour wash behind it (off where the whole section is already washed). */
  backdrop?: boolean;
  delay?: number;
  className?: string;
};

/**
 * A cut-out portrait standing on the page itself: no frame, no box. Behind the people a soft wash in
 * the colours of their own clothing (their "tone"), fading out to the section on every side, and a
 * floor shadow under them, ground each group in its own light.
 */
export function Stage({ cut, tone = "dark", sizes = "(max-width: 62rem) 92vw, 50vw", priority, decorative, rise = true, fade, backdrop = true, delay = 0, className }: Props) {
  return (
    <div
      className={cx(styles.stage, tone === "dark" ? styles.onDark : styles.onLight, fade && styles.fade, !backdrop && styles.plain, className)}
      style={{ "--t-deep": cut.tone.deep, "--t-glow": cut.tone.glow, "--t-soft": cut.tone.soft, "--t-mist": cut.tone.mist } as React.CSSProperties}
    >
      <span className={styles.light} aria-hidden="true" />
      <span className={styles.floor} aria-hidden="true" />
      <div className={styles.people} data-rise={rise ? "" : undefined} style={{ "--d": delay } as React.CSSProperties}>
        <Image src={cut.src} alt={decorative ? "" : cut.alt} sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}
