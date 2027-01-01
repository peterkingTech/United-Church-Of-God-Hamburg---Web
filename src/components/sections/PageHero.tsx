import type { Cutout } from "@/content/cutouts";
import { Words } from "@/components/motion/Words";
import { LightField } from "@/components/media/LightField";
import { Stage } from "@/components/media/Stage";
import styles from "./PageHero.module.css";

/**
 * Opening of an inner page: generated light on black, the words on the left and, when given,
 * a group of the church on its own stage on the right. Text and people never overlap.
 */
export function PageHero({ eyebrow, title, lead, cut }: { eyebrow: string; title: string; lead?: string; cut?: Cutout }) {
  return (
    <section className={`${styles.hero} grain`} data-surface="dark" aria-labelledby="page-title">
      <LightField intensity={0.8} />
      <div className={`container ${styles.grid} ${cut ? styles.withCut : ""}`}>
        <div className={styles.content}>
          <p className="eyebrow" data-reveal="" data-immediate="">
            {eyebrow}
          </p>
          <Words as="h1" id="page-title" text={title} className="t-display" immediate delay={150} />
          {lead ? (
            <p className={`t-lead ${styles.lead}`} data-reveal="" data-immediate="" style={{ "--d": 4 } as React.CSSProperties}>
              {lead}
            </p>
          ) : null}
        </div>
        {cut ? (
          <div className={styles.cut} data-reveal="" data-immediate="" style={{ "--d": 3 } as React.CSSProperties}>
            <Stage cut={cut} tone="dark" priority rise={false} sizes="(max-width: 62rem) 92vw, 46vw" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
