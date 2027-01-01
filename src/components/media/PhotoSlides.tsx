"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/photos";
import { Icon } from "@/components/ui/Icon";
import styles from "./PhotoSlides.module.css";

const INTERVAL = 4200;

/**
 * Edge-to-edge photo slides: the pictures sit side by side across the full width with no frames
 * or rounded corners, and slide on by one at a time. Swipe or use the arrows; auto-advance pauses
 * on hover, on focus, on the pause button, and never runs for visitors who prefer reduced motion.
 */
export function PhotoSlides({ items, label }: { items: Photo[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setAllowed(!reduce.matches);
    apply();
    reduce.addEventListener("change", apply);
    return () => reduce.removeEventListener("change", apply);
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      const el = track.current;
      if (!el) return;
      const card = el.querySelector("li");
      const w = card ? card.getBoundingClientRect().width : el.clientWidth / 3;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: reduce ? "auto" : "smooth" });
      else el.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" });
    },
    [],
  );

  useEffect(() => {
    if (!allowed || !playing || hold) return;
    const id = window.setInterval(() => go(1), INTERVAL);
    return () => window.clearInterval(id);
  }, [allowed, playing, hold, go]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.querySelector("li");
      const w = card ? card.getBoundingClientRect().width : 1;
      setIndex(Math.round(el.scrollLeft / w));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={styles.wrap} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <ul ref={track} className={styles.track} aria-label={label} tabIndex={0}>
        {items.map((p, i) => (
          <li key={i} className={styles.slide}>
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 48rem) 80vw, (max-width: 80rem) 34vw, 26vw" style={{ objectPosition: p.focus ?? "50% 40%" }} />
          </li>
        ))}
      </ul>
      <div className={`container ${styles.bar}`}>
        <p className={styles.count} aria-hidden="true">
          {String(Math.min(index + 1, items.length)).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <div className={styles.controls}>
          {allowed ? (
            <button type="button" className={styles.btn} onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slides" : "Play slides"}>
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
          <button type="button" className={styles.btn} onClick={() => go(-1)}>
            <Icon name="arrow-left" label="Previous photos" />
          </button>
          <button type="button" className={styles.btn} onClick={() => go(1)}>
            <Icon name="arrow" label="Next photos" />
          </button>
        </div>
      </div>
    </div>
  );
}
