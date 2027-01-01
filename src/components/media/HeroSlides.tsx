"use client";

import { useEffect, useRef, useState } from "react";
import type { Cutout } from "@/content/cutouts";
import { Stage } from "./Stage";
import { cx } from "@/lib/cx";
import styles from "./HeroSlides.module.css";

const DURATION = 6500;

/**
 * Cinematic slides of the church's groups for the hero. One group at a time stands on the stage;
 * the next cross-fades in with a slow push. Auto-advance can be paused (WCAG 2.2.2) and never
 * starts for visitors who prefer reduced motion. Each bar is also a button to jump to that group.
 */
export function HeroSlides({ slides }: { slides: Cutout[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [allowed, setAllowed] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setAllowed(!reduce.matches);
    apply();
    reduce.addEventListener("change", apply);
    return () => reduce.removeEventListener("change", apply);
  }, []);

  const running = playing && allowed;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => window.clearTimeout(id);
  }, [running, index, slides.length]);

  const current = slides[index];

  // Wash the whole hero in the colours of the group on stage.
  useEffect(() => {
    const host = wrap.current?.closest<HTMLElement>("[data-tone-host]");
    if (!host || !current) return;
    host.style.setProperty("--tone-glow", current.tone.glow);
    host.style.setProperty("--tone-deep", current.tone.deep);
  }, [current]);

  return (
    <div ref={wrap} className={styles.wrap} style={{ "--dur": `${DURATION}ms` } as React.CSSProperties}>
      <div className={styles.viewport} aria-roledescription="carousel" aria-label="Our church family">
        {slides.map((s, i) => (
          <div key={s.caption} className={cx(styles.slide, i === index && styles.active)} aria-hidden={i !== index} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}: ${s.caption}`}>
            <Stage cut={s} tone="dark" priority={i === 0} rise={false} backdrop={false} sizes="(max-width: 62rem) 92vw, 46vw" />
          </div>
        ))}
      </div>

      <div className={styles.bar}>
        <p className={styles.caption} aria-live="polite">
          <span className={styles.count}>
            {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          {current?.caption}
        </p>
        <div className={styles.controls}>
          <ol className={styles.ticks}>
            {slides.map((s, i) => (
              <li key={s.caption}>
                <button type="button" className={cx(styles.tick, i === index && styles.tickOn, i < index && styles.tickDone)} onClick={() => setIndex(i)} aria-label={`Show ${s.caption}`} aria-current={i === index ? "true" : undefined}>
                  <span key={`${index}-${running}`} className={cx(styles.fill, running && i === index && styles.run)} />
                </button>
              </li>
            ))}
          </ol>
          {allowed ? (
            <button type="button" className={styles.pause} onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
              {playing ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
                </svg>
              )}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
