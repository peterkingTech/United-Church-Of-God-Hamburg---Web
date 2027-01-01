import type { Metadata } from "next";
import Link from "next/link";
import { goodNews } from "@/content/church";
import { Words } from "@/components/motion/Words";
import { LightField } from "@/components/media/LightField";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import s from "../inner.module.css";

export const metadata: Metadata = {
  title: "The Good News: Man’s greatest need",
  description: "“Man’s Greatest Need (Salvation)”, a message from Pastor S. Enofe of United Church of God, Grace Arena Hamburg.",
  alternates: { canonical: "/good-news" },
  openGraph: { type: "article" },
};

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export default function GoodNewsPage() {
  return (
    <>
      <div className={s.progress} aria-hidden="true" />

      <header className={cx("surface-dark grain", s.articleHero)} data-surface="dark">
        <LightField intensity={0.7} />
        <div className={cx("narrow", s.articleHeroInner)}>
          <p className="eyebrow" data-reveal="" data-immediate="">
            The Good News · {goodNews.subtitle}
          </p>
          <Words as="h1" text="Man’s _greatest_ need." className="t-display" immediate delay={150} />
          <p className="t-lead" data-reveal="" data-immediate="" style={d(4)}>
            What salvation is, why we need it, and how to receive it.
          </p>
          <p className={s.byline} data-reveal="" data-immediate="" style={d(5)}>
            A message from <strong>{goodNews.author}</strong>
          </p>
        </div>
      </header>

      <article className="section surface-light" data-surface="light">
        <div className={cx("narrow", s.article)}>
          {goodNews.sections.map((sec, i) => (
            <section key={sec.heading} className={s.articleSection} aria-labelledby={`gn-${i}`}>
              <h2 id={`gn-${i}`} data-reveal="">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, j) => (
                <p key={j} className={i === 0 && j === 0 ? s.dropcap : undefined} data-reveal="">
                  {p}
                </p>
              ))}
            </section>
          ))}

          <section className={s.articleSection} aria-labelledby="gn-why">
            <h2 id="gn-why" data-reveal="">
              Why is salvation my greatest need?
            </h2>
            <ol className={s.reasonGrid}>
              {goodNews.reasons.map((r, i) => (
                <li key={r.title} data-reveal="" style={d(i)}>
                  <span className="ref">{r.ref}</span>
                  <h3>{r.title}</h3>
                  {"text" in r && r.text ? <p>{r.text}</p> : null}
                </li>
              ))}
            </ol>
          </section>

          <section className={s.articleSection} aria-label="No shortcut to salvation">
            {goodNews.closing.map((p, i) => (
              <p key={i} data-reveal="">
                {p}
              </p>
            ))}
          </section>

          <section className={cx("surface-dark", s.prayer)} aria-labelledby="gn-prayer" data-reveal="">
            <h2 className="eyebrow" id="gn-prayer">
              A prayer you may sincerely pray
            </h2>
            <p>“{goodNews.prayer}”</p>
          </section>

          <footer className={s.signoff} data-reveal="">
            {goodNews.signoff.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span className={s.signName}>{goodNews.author}</span>
          </footer>
        </div>
      </article>

      <section className="section surface-dark grain" data-surface="dark" aria-labelledby="gn-next">
        <div className={cx("container", s.cta)}>
          <Words id="gn-next" text="Come and worship _with us._" className="t-display" />
          <div className={s.ctaActions} data-reveal="">
            <Link href="/visit" className="btn btn--light">
              Plan a visit <Icon name="arrow" />
            </Link>
            <Link href="/about#faith" className="btn btn--ghost">
              What we believe
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
