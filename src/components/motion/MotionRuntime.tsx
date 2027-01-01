"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL = "[data-reveal], [data-words], [data-rise], [data-rule]";

/**
 * The site's one motion runtime, mounted once in the root layout.
 *  - Sets html[data-motion] only when JS runs and reduced motion is not requested, so content is
 *    never hidden without JS.
 *  - Adds .is-in to reveal targets as they enter the viewport (one shared IntersectionObserver).
 *    Targets marked data-immediate are revealed on the next frame (hero headlines).
 *  - Tracks which section is under the header and mirrors its data-surface on <html>, so the
 *    header can switch between light and dark treatments.
 */
export function MotionRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (reduce.matches) document.documentElement.removeAttribute("data-motion");
      else document.documentElement.setAttribute("data-motion", "");
    };
    apply();
    reduce.addEventListener("change", apply);
    return () => reduce.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(REVEAL)).filter((el) => !el.classList.contains("is-in"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const immediate = items.filter((el) => el.hasAttribute("data-immediate"));
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => immediate.forEach((el) => el.classList.add("is-in"))));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    items.filter((el) => !el.hasAttribute("data-immediate")).forEach((el) => io.observe(el));
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-surface]"));
    if (!sections.length) return;
    const first = sections[0]?.dataset.surface;
    if (first) root.dataset.surface = first;
    // A thin band where the header sits.
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const s = (entry.target as HTMLElement).dataset.surface;
            if (s) root.dataset.surface = s;
          }
        }
      },
      { rootMargin: "-36px 0px -96% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));

    const onScroll = () => root.toggleAttribute("data-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
