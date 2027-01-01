"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HeroVideo.module.css";

const POSTER = "/media/hero/hamburg-poster.jpg";
const SRC_1080 = "/media/hero/hamburg-1080.mp4";
const SRC_720 = "/media/hero/hamburg-720.mp4";

/**
 * Full-screen silent film of Hamburg behind the home hero (footage: Pexels, see docs).
 * The poster frame shows at once; the film starts only after hydration, never for visitors who prefer
 * reduced motion or have data saving on (they keep the still), picks 720p on phones, pauses when the
 * hero scrolls out of view, and can be paused with its own button (WCAG 2.2.2).
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setAllowed(!reduce && !saveData), 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!allowed || !v) return;
    v.muted = true;
    v.defaultMuted = true;
    if (!v.src) v.src = window.matchMedia("(min-width: 48rem)").matches ? SRC_1080 : SRC_720;
    const io = new IntersectionObserver(([e]) => {
      if (!e) return;
      if (e.isIntersecting && !userPaused) void v.play().catch(() => undefined);
      else if (!e.isIntersecting) v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [allowed, userPaused]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      void v.play().catch(() => undefined);
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  return (
    <>
      <div className={styles.media} aria-hidden="true" style={{ backgroundImage: `url(${POSTER})` }}>
        {allowed ? (
          <video
            ref={video}
            className={styles.video}
            data-ready={ready ? "" : undefined}
            poster={POSTER}
            muted
            loop
            playsInline
            preload="auto"
            tabIndex={-1}
            onPlaying={() => {
              setReady(true);
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
          />
        ) : null}
        <span className={styles.shade} />
      </div>
      {allowed ? (
        <button type="button" className={styles.toggle} onClick={toggle} aria-label={playing ? "Pause the Hamburg film" : "Play the Hamburg film"}>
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
    </>
  );
}
