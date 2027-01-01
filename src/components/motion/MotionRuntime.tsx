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
    const header = document.querySelector("header");
    const theme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const colours = { dark: "#0a0a0a", light: "#f4f3ef" } as const;
    let frame = 0;

    // Whatever section sits directly under the navigation bar decides its light or dark treatment,
    // and the browser's own top bar (theme-color) is tinted to match, so the two read as one.
    const update = () => {
      frame = 0;
      root.toggleAttribute("data-scrolled", window.scrollY > 2);
      const y = (header?.getBoundingClientRect().bottom ?? 60) + 2;
      const under = document
        .elementsFromPoint(window.innerWidth / 2, y)
        .find((el) => !header?.contains(el))
        ?.closest<HTMLElement>("[data-surface]");
      const surface = under?.dataset.surface === "light" ? "light" : "dark";
      if (root.dataset.surface !== surface) root.dataset.surface = surface;
      if (theme && theme.content !== colours[surface]) theme.content = colours[surface];
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
