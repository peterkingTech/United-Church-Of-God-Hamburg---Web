"use client";

import { useEffect, useRef, useState } from "react";
import type { Cutout } from "@/content/cutouts";
import { Stage } from "./Stage";
import { cx } from "@/lib/cx";
import styles from "./PeopleScroller.module.css";

/**
 * Pinned horizontal sequence: while the section holds still, scrolling down carries the church's
 * groups sideways across the stage, and a counter and progress line follow. The pinned layout comes
 * from a CSS media query (large screens, motion allowed), so page height never changes after load.
 * Phones and reduced motion get a native swipeable row with the same content.
 */
export function PeopleScroller({ items, children }: { items: Cutout[]; children?: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const o = outer.current;
    const t = track.current;
    if (!o || !t) return;
    const query = window.matchMedia("(min-width: 62rem) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!query.matches) {
        t.style.removeProperty("transform");
        o.style.removeProperty("--progress");
        return;
      }
      const r = o.getBoundingClientRect();
      const total = o.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      const distance = Math.max(0, t.scrollWidth - t.clientWidth);
      t.style.transform = `translate3d(${-p * distance}px,0,0)`;
      o.style.setProperty("--progress", p.toFixed(4));
      setActive(Math.min(items.length - 1, Math.round(p * (items.length - 1))));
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
  }, [items.length]);

  // Wash the section in the colours of the group in focus.
  useEffect(() => {
    const host = outer.current;
    const tone = items[active]?.tone;
    if (!host || !tone) return;
    host.style.setProperty("--tone-glow", tone.glow);
    host.style.setProperty("--tone-deep", tone.deep);
  }, [active, items]);

  return (
    <div ref={outer} className={styles.outer} style={{ "--count": items.length } as React.CSSProperties}>
      <div className={cx(styles.sticky, "tone-wash")}>
        {children}
        <ol ref={track} className={styles.track} aria-label="Groups of the church">
          {items.map((c, i) => (
            <li key={i} className={cx(styles.item, i === active && styles.on)}>
              <Stage cut={c} tone="dark" sizes="(max-width: 62rem) 85vw, 52vw" rise={false} backdrop={false} />
              <p className={styles.caption}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                {c.caption}
              </p>
            </li>
          ))}
        </ol>
        <div className={cx("container", styles.meter)} aria-hidden="true">
          <span className={styles.line}>
            <span />
          </span>
          <span className={styles.counter}>
            {String(active + 1).padStart(2, "0")} — {String(items.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}
