"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { church, nav } from "@/content/church";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedFor, setOpenedFor] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the menu when the route changes (state derived from props, no effect needed).
  if (openedFor !== pathname) {
    setOpenedFor(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={cx(styles.header, open && styles.isOpen, open && "menu-open")}>
      <div className={cx("container", styles.bar)}>
        <Logo className={styles.logo} onNavigate={close} />

        <nav aria-label="Main" className={styles.desktopNav}>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.navLink} aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/visit" className={cx("btn btn--ghost", styles.cta)}>
          Plan a visit
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className={styles.burger} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div id="mobile-menu" className={styles.panel} hidden={!open}>
        <nav aria-label="Mobile" className={styles.mobileNav}>
          <ol>
            <li style={{ "--i": 0 } as React.CSSProperties}>
              <Link href="/" onClick={close} aria-current={pathname === "/" ? "page" : undefined}>
                <span className={styles.num}>01</span>Home
              </Link>
            </li>
            {nav.map((item, i) => (
              <li key={item.href} style={{ "--i": i + 1 } as React.CSSProperties}>
                <Link href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined}>
                  <span className={styles.num}>{String(i + 2).padStart(2, "0")}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className={styles.panelFoot}>
          <p>
            <Icon name="pin" />
            {church.address.street}, {church.address.city}
          </p>
          <p>
            <Icon name="bus" />
            {church.transit.stop} · {church.transit.walk}
          </p>
        </div>
      </div>
    </header>
  );
}
