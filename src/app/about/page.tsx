import type { Metadata } from "next";
import Link from "next/link";
import { church, faith, mission, vision } from "@/content/church";
import { cutouts } from "@/content/cutouts";
import { PageHero } from "@/components/sections/PageHero";
import { Scripture } from "@/components/sections/Scripture";
import { Stage } from "@/components/media/Stage";
import { Words } from "@/components/motion/Words";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { keepHyphenated } from "@/lib/keepWords";
import s from "../inner.module.css";

export const metadata: Metadata = {
  title: "About us",
  description: "The mission, vision, values and statement of faith of United Church of God, Grace Arena Hamburg.",
  alternates: { canonical: "/about" },
};

const chapters = [
  { id: "mission", label: "Mission" },
  { id: "vision", label: "Vision and values" },
  { id: "faith", label: "Statement of faith" },
  { id: "leadership", label: "Leadership" },
];

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Making disciples of _all nations._" lead="Who we are, what we believe, and the vision we live for." cut={cutouts.group1760} />

      <nav className={s.chapters} aria-label="On this page" data-surface="light">
        <ul className="container">
          {chapters.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mission */}
      <section id="mission" className="section surface-light" data-surface="light" aria-labelledby="mission-h">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                01 · Mission
              </p>
              <Words id="mission-h" text="Our mission and _our goal._" className="t-display" />
            </div>
            <div className="head__aside">
              <p data-reveal="">{mission.statement}</p>
            </div>
          </div>
          <Scripture text={mission.verse} reference={mission.reference} />
        </div>
      </section>

      {/* Vision and values */}
      <section id="vision" className="section surface-dark grain" data-surface="dark" aria-labelledby="vision-h">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                02 · Vision and values
              </p>
              <h2 id="vision-h" className="t-display" data-reveal="">
                That He might have the <span className="t-serif nowrap">pre-eminence</span> in all things.
              </h2>
              <p className="ref" data-reveal="">
                {vision.reference}
              </p>
            </div>
            <div className="head__aside">
              <p className="t-lead" data-reveal="">
                {keepHyphenated(vision.statement)}
              </p>
            </div>
          </div>
          <ol className={s.values}>
            {vision.values.map((v, i) => (
              <li key={v.key} data-reveal="" style={d(i)}>
                <span className={s.valueKey}>{v.key}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Statement of faith */}
      <section id="faith" className="section surface-light" data-surface="light" aria-labelledby="faith-h">
        <div className={cx("container", s.split)}>
          <div className={s.stickyCol}>
            <p className="eyebrow" data-reveal="">
              03 · Statement of faith
            </p>
            <Words id="faith-h" text="What we _believe._" className="t-display" />
            <Stage cut={cutouts.group1767} tone="light" sizes="(max-width: 62rem) 70vw, 30vw" className={s.faithStage} />
          </div>
          <div className={s.prose}>
            <Scripture text={faith.verse} reference={faith.reference} size="md" />
            <h3 className={s.subLabel} data-reveal="">
              We believe
            </h3>
            <ol className={s.beliefs}>
              {faith.beliefs.map((b, i) => (
                <li key={i} data-reveal="" style={d(i)}>
                  <span className={s.beliefNum}>{["i", "ii", "iii"][i]}</span>
                  <p>{b}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="section surface-stone" data-surface="light" aria-labelledby="leadership-h">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                04 · Leadership
              </p>
              <Words id="leadership-h" text="Pastoral _leadership._" className="t-display" />
            </div>
            <div className="head__aside">
              <p data-reveal="">Portraits and introductions of the pastoral and leadership team will be added here.</p>
            </div>
          </div>
          <article className={s.leaderCard} data-reveal="">
            <p className={s.role}>Pastor</p>
            <h3>{church.pastor.name}</h3>
            <p className={s.leaderQuote}>
              <span className="t-serif">“God richly bless you. In His vineyard.”</span>
            </p>
            <Link href="/good-news" className="link-arrow">
              Read the pastor’s message <Icon name="arrow" />
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
