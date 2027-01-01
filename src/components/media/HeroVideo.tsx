"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HeroVideo.module.css";

const POSTER = "/media/hero/hamburg-poster.jpg";
const SRC_1080 = "/media/hero/hamburg-1080.mp4";
const SRC_720 = "/media/hero/hamburg-720.mp4";

/**
 * Full-screen silent film of Hamburg behind the home hero (footage: Pexels, see docs/MEDIA-CREDITS.md).
 * The poster frame shows at once; the film starts only after hydration, never for visitors who prefer
 * reduced motion or have data saving on (they keep the still), picks 720p on phones, and pauses when the
 * hero scrolls out of view. No on-screen controls, by the owner's choice.
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(false);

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
      if (e.isIntersecting) void v.play().catch(() => undefined);
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [allowed]);

  return (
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
          onPlaying={() => setReady(true)}
        />
      ) : null}
      <span className={styles.shade} />
    </div>
  );
}
