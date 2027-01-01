"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 110;
const DELETE_MS = 60;
const HOLD_MS = 3200;
const RESTART_MS = 900;

/**
 * The church's name typing itself out and back in the navigation bar (the P2P Global treatment).
 * The full name is always laid out invisibly underneath, so the bar never changes width while it types.
 * Static for visitors who prefer reduced motion. Hidden from assistive technology: the link carries the name.
 */
export function TypewriterName({ text, className }: { text: string; className?: string }) {
  const [shown, setShown] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      setShown(text.slice(0, i));
      if (!deleting) {
        if (i < text.length) {
          i++;
          timer = setTimeout(tick, TYPE_MS);
        } else {
          timer = setTimeout(() => {
            deleting = true;
            tick();
          }, HOLD_MS);
        }
      } else if (i > 0) {
        i--;
        timer = setTimeout(tick, DELETE_MS);
      } else {
        deleting = false;
        timer = setTimeout(tick, RESTART_MS);
      }
    };
    // Start from the full name (what the server rendered), hold, then begin the loop.
    timer = setTimeout(() => {
      i = text.length;
      deleting = true;
      tick();
    }, HOLD_MS);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <span className={className} aria-hidden="true" style={{ display: "inline-grid" }}>
      <span style={{ gridArea: "1 / 1", visibility: "hidden" }}>{text}</span>
      <span style={{ gridArea: "1 / 1" }}>
        {shown ?? text}
      </span>
    </span>
  );
}
