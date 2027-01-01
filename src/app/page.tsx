import Link from "next/link";
import { church, goodNews, mission, vision } from "@/content/church";
import { cutouts, familyScroll, heroSlides } from "@/content/cutouts";
import { christmas2019 } from "@/content/photos";
import { Words } from "@/components/motion/Words";
import { Marquee } from "@/components/motion/Marquee";
import { ScrollSteps } from "@/components/motion/ScrollSteps";
import { Icon } from "@/components/ui/Icon";
import { Scripture } from "@/components/sections/Scripture";
import { ValuesSequence } from "@/components/sections/ValuesSequence";
import { VisitPanel } from "@/components/sections/VisitPanel";
import { LightField } from "@/components/media/LightField";
import { HeroSlides } from "@/components/media/HeroSlides";
import { PeopleScroller } from "@/components/media/PeopleScroller";
import { Stage } from "@/components/media/Stage";
import { Film } from "@/components/media/Film";
import { PhotoSlides } from "@/components/media/PhotoSlides";
import { cx } from "@/lib/cx";
import s from "./home.module.css";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export default function HomePage() {
  return (
    <>
      {/* 1 · Hero: generated light, words on the left, the church family on the right. */}
      <section className={cx(s.hero, "grain tone-wash")} data-surface="dark" data-tone-host="" aria-labelledby="hero-title">
        <LightField />
        <div className={cx("container", s.heroGrid)}>
          <div className={s.heroText}>
            <p className="eyebrow" data-reveal="" data-immediate="">
              <span className={s.longLabel}>{church.name} · </span>Grace Arena Hamburg
            </p>
            <h1 id="hero-title" className="t-hero">
              <span className="sr-only">
                {church.fullName}. Our vision: {vision.verse}
              </span>
              <Words as="span" text="That He might have the _pre-eminence_ in all things." immediate delay={300} />
            </h1>
            <p className={s.heroRef} data-reveal="" data-immediate="" style={d(7)}>
              <span className="ref">{vision.reference}</span>
              <span className={s.heroRefText}>Our vision</span>
            </p>
            <div className={s.heroActions} data-reveal="" data-immediate="" style={d(8)}>
              <Link href="/visit" className="btn btn--light">
                Plan a visit <Icon name="arrow" />
              </Link>
              <Link href="/about" className="btn btn--ghost">
                Who we are
              </Link>
            </div>
          </div>
          <div className={s.heroSlides} data-reveal="" data-immediate="" style={d(4)}>
            <HeroSlides slides={heroSlides} />
          </div>
        </div>
        <a href="#welcome" className={s.scrollCue} aria-label="Scroll to the welcome">
          <span className={s.scrollLine} aria-hidden="true" />
        </a>
      </section>

      <Marquee items={vision.values.map((v) => v.title)} label="Our values" />

      {/* 2 · Welcome */}
      <section id="welcome" className="section surface-light" data-surface="light" aria-labelledby="welcome-title">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                Welcome
              </p>
              <Words id="welcome-title" text="Welcome to United Church of God, _Grace Arena_ Hamburg." className="t-display" />
            </div>
            <div className="head__aside">
              <p className="t-lead" data-reveal="" style={{ color: "var(--c-ink)" }}>
                We are committed to the Great Commission to make disciples of all nations.
              </p>
              <p data-reveal="" style={d(1)}>
                That involves leading people to Christ by the testimony of our life and words, integrating them into the fellowship of His church and helping them
                to grow into spiritual maturity.
              </p>
              <Link href="/about" className="link-arrow" data-reveal="" style={d(2)}>
                About our church <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
        <div className={cx("container", s.welcomeStage)} data-parallax="rise">
          <Stage cut={cutouts.group1741} tone="light" sizes="(max-width: 62rem) 92vw, 60vw" />
        </div>
      </section>

      {/* 3 · Vision and values (pinned) */}
      <ValuesSequence />

      {/* 4 · Mission (pinned timeline) */}
      <section className="surface-light" data-surface="light" aria-labelledby="mission-title">
        <ScrollSteps steps={mission.steps}>
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                Our mission and our goal
              </p>
              <h2 id="mission-title" className="sr-only">
                {mission.heading}
              </h2>
              <Scripture text={mission.verse} reference={mission.reference} size="md" />
            </div>
            <div className="head__aside">
              <p data-reveal="">{mission.statement}</p>
            </div>
          </div>
        </ScrollSteps>
      </section>

      {/* 5 · Church family (pinned horizontal) */}
      <section className={cx("surface-dark grain", s.family)} data-surface="dark" aria-labelledby="family-title">
        <PeopleScroller items={familyScroll}>
          <div className="container">
            <div className={cx("head", s.tightHead)}>
              <div className="head__title">
                <p className="eyebrow" data-reveal="">
                  Our church family
                </p>
                <Words id="family-title" text="One body and _one Spirit._" className="t-h2" />
              </div>
              <div className="head__aside">
                <p className="ref" data-reveal="">
                  Ephesians 4:4
                </p>
                <Link href="/community" className="link-arrow" data-reveal="">
                  Meet our community <Icon name="arrow" />
                </Link>
              </div>
            </div>
          </div>
        </PeopleScroller>
      </section>

      {/* 6 · The film */}
      <section className={cx("surface-dark", s.filmSection)} data-surface="dark" aria-labelledby="film-title">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                Christmas celebration&nbsp;· December&nbsp;2019
              </p>
              <Words id="film-title" text="Worship, song and _celebration._" className="t-display" />
            </div>
            <div className="head__aside">
              <p data-reveal="">A short film made from the church’s own photographs of its Christmas celebration: the children, the singing and the whole congregation.</p>
            </div>
          </div>
        </div>
        <Film src="/media/film/christmas-2019-720.mp4" poster="/media/film/christmas-2019-poster.jpg" label="Film of the church’s Christmas celebration, December 2019" />
        <div className={s.slidesGap}>
          <PhotoSlides items={christmas2019} label="Photos from the Christmas celebration, December 2019" />
        </div>
      </section>

      {/* 7 · The Good News */}
      <section className="section surface-stone" data-surface="light" aria-labelledby="news-title">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                The Good News
              </p>
              <Words id="news-title" text="Man’s _greatest_ need." className="t-display" />
            </div>
            <div className="head__aside">
              <p className="t-lead" data-reveal="" style={{ color: "var(--c-ink)" }}>
                {goodNews.intro}
              </p>
              <p className={s.signature} data-reveal="">
                <span className="t-serif">In His vineyard,</span> {goodNews.author}
              </p>
            </div>
          </div>
          <ol className={s.reasons} aria-label="Why salvation is our greatest need">
            {goodNews.reasons.map((r, i) => (
              <li key={r.title} data-reveal="" style={d(i)}>
                <span className={s.reasonNum}>{["i", "ii", "iii"][i]}</span>
                <h3>{r.title}</h3>
                {"text" in r && r.text ? <p>{r.text}</p> : null}
                <span className="ref">{r.ref}</span>
              </li>
            ))}
          </ol>
          <div className={s.centerCta} data-reveal="">
            <Link href="/good-news" className="btn">
              Read the full message <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8 · Visit */}
      <section className="section surface-light" data-surface="light" aria-labelledby="visit-title">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                Plan your visit
              </p>
              <Words id="visit-title" text="Find us in _Hamburg._" className="t-display" />
            </div>
            <div className="head__aside">
              <Link href="/visit" className="btn" data-reveal="">
                Everything for your visit <Icon name="arrow" />
              </Link>
            </div>
          </div>
          <VisitPanel layout="row" />
        </div>
      </section>

      {/* 9 · Closing invitation: words above, people below. */}
      <section className={cx(s.closing, "grain")} data-surface="dark" aria-labelledby="closing-title">
        <LightField intensity={0.7} />
        <div className={cx("container", s.closingContent)}>
          <Words id="closing-title" text="You are _welcome_ here." className="t-mega" />
          <div className={s.closingActions} data-reveal="" style={d(3)}>
            <Link href="/visit" className="btn btn--light">
              Plan a visit <Icon name="arrow" />
            </Link>
            <Link href="/about" className="btn btn--ghost">
              What we believe
            </Link>
          </div>
        </div>
        <div className={cx("container", s.closingStage)}>
          <Stage cut={cutouts.childrenYouth} tone="dark" decorative sizes="(max-width: 62rem) 92vw, 64vw" />
        </div>
      </section>
    </>
  );
}
