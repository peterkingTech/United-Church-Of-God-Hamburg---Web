"use client";

import { useEffect, useRef, useState } from "react";
import { vision } from "@/content/church";
import { cx } from "@/lib/cx";
import { keepHyphenated } from "@/lib/keepWords";
import styles from "./ValuesSequence.module.css";

/**
 * The vision and its four values as a pinned sequence: while the section is held in place,
 * scrolling advances through values A–D. Narrow screens and reduced motion get a simple stack
 * (the same markup, with the sticky layout switched off in CSS).
 */
export function ValuesSequence() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const count = vision.values.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0;
      el.style.setProperty("--progress", p.toFixed(4));
      setActive(Math.min(count - 1, Math.floor(p * count * 0.999)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);

  return (
    <section ref={ref} className={cx("surface-dark", styles.section)} data-surface="dark" aria-labelledby="vision-title" style={{ "--count": count } as React.CSSProperties}>
      <div className={styles.sticky}>
        <div className={cx("container", styles.grid)}>
          <header className={styles.intro}>
            <p className="eyebrow" data-reveal="">
              Our vision
            </p>
            <h2 id="vision-title" className={cx("t-h2", styles.verse)} data-reveal="">
              That He might have the <span className="t-serif nowrap">pre-eminence</span> in all things.
            </h2>
            <p className="ref" data-reveal="">
              {vision.reference}
            </p>
            <p className={styles.statement} data-reveal="">
              {keepHyphenated(vision.statement)}
            </p>
            <div className={styles.rail} aria-hidden="true">
              <span />
            </div>
          </header>

          <ol className={styles.values} data-reveal="">
            {vision.values.map((v, i) => (
              <li key={v.key} className={cx(styles.value, i === active && styles.active, i < active && styles.past)} aria-current={i === active ? "step" : undefined}>
                <span className={styles.key} aria-hidden="true">
                  {v.key}
                </span>
                <div>
                  <h3 className={styles.title}>{v.title}</h3>
                  <p className={styles.text}>{v.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
