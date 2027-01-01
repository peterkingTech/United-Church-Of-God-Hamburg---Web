"use client";

import { useEffect, useRef } from "react";
import styles from "./Film.module.css";

/**
 * A full-bleed silent film, edge to edge with no frame and no on-screen controls. It loads only as it
 * nears the screen, plays muted while visible and pauses when scrolled away. Visitors who prefer
 * reduced motion see the poster frame only.
 */
export function Film({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        if (e.isIntersecting) {
          if (!v.src) v.src = src;
          void v.play().catch(() => undefined);
        } else if (!v.paused) {
          v.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return <video ref={video} className={styles.video} poster={poster} muted loop playsInline preload="none" aria-label={label} />;
}
