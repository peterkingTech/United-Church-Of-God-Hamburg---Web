import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/brand/logo.png";
import { cx } from "@/lib/cx";
import { TypewriterName } from "./TypewriterName";
import styles from "./Logo.module.css";

/**
 * The church's official emblem (unchanged), shown only here in the navigation bar, beside the
 * church's name, which types itself out and back. The emblem file is 138×175 px, so it stays small.
 */
export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <Link href="/" className={cx(styles.logo, className)} aria-label="United Church of God, Grace Arena Hamburg: home" onClick={onNavigate}>
      <span className={styles.mark}>
        <Image src={logo} alt="" sizes="32px" priority />
      </span>
      <span className={styles.type} aria-hidden="true">
        <TypewriterName text="United Church of God" className={styles.name} />
        <span className={styles.place}>Grace Arena · Hamburg</span>
      </span>
    </Link>
  );
}
