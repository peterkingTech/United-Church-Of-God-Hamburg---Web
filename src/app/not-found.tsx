import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <section className="section surface-dark" data-surface="dark" style={{ minHeight: "80svh", display: "grid", alignItems: "center", paddingTop: "calc(var(--header-h) + 4rem)" }}>
      <div className="narrow stack" style={{ textAlign: "center", justifyItems: "center", display: "grid" }}>
        <p className="eyebrow" style={{ color: "var(--c-grey-300)", justifySelf: "center" }}>
          Page not found
        </p>
        <h1 className="t-display">
          This page <span className="t-serif">isn’t here.</span>
        </h1>
        <p className="t-lead">The page may have moved when the website was renewed.</p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/" className="btn btn--light">
            Go to the home page <Icon name="arrow" />
          </Link>
          <Link href="/visit" className="btn btn--ghost">
            Plan a visit
          </Link>
        </div>
      </div>
    </section>
  );
}
