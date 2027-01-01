"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Film.module.css";

/**
 * A full-bleed silent film, edge to edge with no frame. It loads only as it nears the screen,
 * plays muted while visible, pauses when scrolled away, and never autoplays for visitors who
 * prefer reduced motion (they get the poster and a play button).
 */
export function Film({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    v.muted = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        if (e.isIntersecting) {
          if (!v.src) v.src = src;
          if (!reduce && !userPaused) void v.play().catch(() => undefined);
        } else if (!v.paused) {
          v.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src, userPaused]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (!v.src) v.src = src;
    if (v.paused) {
      setUserPaused(false);
      void v.play().catch(() => undefined);
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  return (
    <div className={styles.film}>
      <video
        ref={video}
        className={styles.video}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="container">
        <button type="button" className={styles.toggle} onClick={toggle} aria-label={playing ? "Pause film" : "Play film"}>
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          )}
          <span>{playing ? "Pause" : "Play"}</span>
        </button>
      </div>
    </div>
  );
}
