"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import styles from "./ScrollSteps.module.css";

export type Step = { title: string; text: string };

/**
 * A pinned timeline: the section holds while scrolling fills a line across the steps, and each
 * step lights up as the line reaches it. Large screens with motion only (CSS media query);
 * elsewhere a plain list.
 */
export function ScrollSteps({ steps, children }: { steps: readonly Step[]; children?: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const o = outer.current;
    if (!o) return;
    const query = window.matchMedia("(min-width: 62rem) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!query.matches) {
        o.style.removeProperty("--progress");
        setActive(steps.length - 1);
        return;
      }
      const r = o.getBoundingClientRect();
      const total = o.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      o.style.setProperty("--progress", p.toFixed(4));
      setActive(p <= 0.02 ? 0 : Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    query.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      query.removeEventListener("change", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [steps.length]);

  return (
    <div ref={outer} className={styles.outer} style={{ "--count": steps.length } as React.CSSProperties}>
      <div className={styles.sticky}>
        <div className="container">
          {children}
          <div className={styles.rail} aria-hidden="true">
            <span />
          </div>
          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <li key={s.title} className={cx(styles.step, i <= active && styles.on)}>
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
