import type { Metadata } from "next";
import Link from "next/link";
import { cutouts, type Cutout } from "@/content/cutouts";
import { christmas2019 } from "@/content/photos";
import { PageHero } from "@/components/sections/PageHero";
import { Stage } from "@/components/media/Stage";
import { Film } from "@/components/media/Film";
import { PhotoSlides } from "@/components/media/PhotoSlides";
import { Words } from "@/components/motion/Words";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import s from "../inner.module.css";

export const metadata: Metadata = {
  title: "Community",
  description: "The church family of United Church of God, Grace Arena Hamburg: the choir, children and young people, women, men, and moments from our celebrations.",
  alternates: { canonical: "/community" },
};

const groups: Cutout[] = [cutouts.choir, cutouts.childrenYouth, cutouts.women, cutouts.men, cutouts.group1750, cutouts.group1741];

export default function CommunityPage() {
  return (
    <>
      <PageHero eyebrow="Community" title="One body, _one Spirit._" lead="The people of United Church of God, Grace Arena Hamburg." cut={cutouts.women} />

      <section className="section surface-light" data-surface="light" aria-labelledby="family-h">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                Our church family
              </p>
              <Words id="family-h" text="Together in _fellowship._" className="t-display" />
            </div>
            <div className="head__aside">
              <p className="t-lead" data-reveal="" style={{ color: "var(--c-ink)" }}>
                Integrating people into the fellowship of His church and helping them to grow into spiritual maturity is at the heart of our mission.
              </p>
            </div>
          </div>

          <ol className={s.groups}>
            {groups.map((g, i) => (
              <li key={i} className={cx(s.group, i % 2 === 1 && s.groupFlip)}>
                <div className={s.groupStage} data-parallax="slow">
                  <Stage cut={g} tone="light" sizes="(max-width: 62rem) 92vw, 58vw" />
                </div>
                <div className={s.groupText} data-reveal="">
                  <span className={s.groupNum}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{g.caption}</h3>
                </div>
              </li>
            ))}
          </ol>

          <p className="pending" data-reveal="">
            Details of the church’s groups and ministries, with meeting times, will be added here.
          </p>
        </div>
      </section>

      <section id="christmas-2019" className="section surface-dark" data-surface="dark" aria-labelledby="xmas-h">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                Christmas celebration&nbsp;· December&nbsp;2019
              </p>
              <Words id="xmas-h" text="Celebrating _together._" className="t-display" />
            </div>
            <div className="head__aside">
              <p data-reveal="">A short film and photographs from the church’s Christmas celebration: children and young people, song, worship and the whole congregation.</p>
            </div>
          </div>
        </div>
        <Film src="/media/film/christmas-2019-720.mp4" poster="/media/film/christmas-2019-poster.jpg" label="Film of the church’s Christmas celebration, December 2019" />
        <div style={{ marginTop: "var(--s-9)" }}>
          <PhotoSlides items={christmas2019} label="Photos from the Christmas celebration, December 2019" />
        </div>
      </section>

      <section className="section surface-stone" data-surface="light" aria-labelledby="join-h">
        <div className={cx("container", s.cta)}>
          <Words id="join-h" text="There is a place _for you._" className="t-display" />
          <div className={s.ctaActions} data-reveal="">
            <Link href="/visit" className="btn">
              Plan a visit <Icon name="arrow" />
            </Link>
            <Link href="/about" className="btn btn--ghost">
              About us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
