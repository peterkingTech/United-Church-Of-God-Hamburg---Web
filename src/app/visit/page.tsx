import type { Metadata } from "next";
import Link from "next/link";
import { church, mapsHref } from "@/content/church";
import { cutouts } from "@/content/cutouts";
import { LightField } from "@/components/media/LightField";
import { Stage } from "@/components/media/Stage";
import { VisitPanel } from "@/components/sections/VisitPanel";
import { Words } from "@/components/motion/Words";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import s from "../inner.module.css";

export const metadata: Metadata = {
  title: "Visit",
  description: "How to find United Church of God, Grace Arena Hamburg: Osterrade 12, Hamburg. Bus 12, 29, 134, 534, X32 or X80 to BG Klinikum Boberg.",
  alternates: { canonical: "/visit" },
};

const osmHref = `https://www.openstreetmap.org/search?query=${encodeURIComponent("Osterrade 12, Hamburg")}`;

const route: { icon: IconName; title: string; text: string }[] = [
  { icon: "bus", title: "Take the bus", text: `Lines ${church.transit.buses.join(", ")}.` },
  { icon: "pin", title: "Get off", text: `At ${church.transit.stop}.` },
  { icon: "walk", title: "Walk", text: "About 5 minutes on foot." },
  { icon: "pin", title: "Arrive", text: `${church.address.street}, ${church.address.city}.` },
];

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export default function VisitPage() {
  return (
    <>
      {/* Hero: words on the left, the welcoming couple on the right (no text over faces). */}
      <section className={cx(s.visitHero, "grain")} data-surface="dark" aria-labelledby="page-title">
        <LightField intensity={0.8} />
        <div className={cx("container", s.visitHeroGrid)}>
          <div className={s.visitHeroText}>
            <p className="eyebrow" data-reveal="" data-immediate="">
              Plan your visit
            </p>
            <Words as="h1" id="page-title" text="We look forward to _welcoming you._" className="t-display" immediate delay={150} />
            <p className="t-lead" data-reveal="" data-immediate="" style={d(4)}>
              {church.address.street}, {church.address.city}
            </p>
            <div className={s.mapActions} data-reveal="" data-immediate="" style={d(5)}>
              <a className="btn btn--light" href={mapsHref} target="_blank" rel="noopener noreferrer">
                Google Maps <Icon name="external" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a className="btn btn--ghost" href={osmHref} target="_blank" rel="noopener noreferrer">
                OpenStreetMap <Icon name="external" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <div className={s.visitHeroCut} data-reveal="" data-immediate="" style={d(3)}>
            <Stage cut={cutouts.welcomeCouple} tone="dark" priority rise={false} fade sizes="(max-width: 62rem) 92vw, 48vw" />
          </div>
        </div>
      </section>

      <section className="section surface-light" data-surface="light" aria-labelledby="where-h">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                Where and when
              </p>
              <Words id="where-h" text="Finding _Grace Arena._" className="t-display" />
            </div>
            <div className="head__aside">
              <p data-reveal="">The church meets at {church.address.street} in Hamburg, a short walk from the BG Klinikum Boberg bus stop.</p>
            </div>
          </div>
          <VisitPanel layout="row" />
        </div>
      </section>

      <section className="section surface-dark grain" data-surface="dark" aria-labelledby="route-h">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                By public transport
              </p>
              <Words id="route-h" text="Your way _to church._" className="t-display" />
            </div>
          </div>
          <ol className={s.route}>
            {route.map((r, i) => (
              <li key={r.title} data-reveal="" style={d(i)}>
                <span className={s.routeNum}>{String(i + 1).padStart(2, "0")}</span>
                <Icon name={r.icon} className={s.routeIcon} />
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section surface-stone" data-surface="light" aria-labelledby="contact-h">
        <div className="container">
          <div className="head">
            <div className="head__title">
              <p className="eyebrow" data-reveal="">
                Contact
              </p>
              <Words id="contact-h" text="Questions before _your visit?_" className="t-display" />
            </div>
            <div className="head__aside">
              {church.email || church.phone ? (
                <p className="t-lead" data-reveal="">
                  {church.email ? <a href={`mailto:${church.email}`}>{church.email}</a> : null}
                  {church.phone ? <a href={`tel:${church.phone.replace(/\s/g, "")}`}>{church.phone}</a> : null}
                </p>
              ) : (
                <p data-reveal="">The church’s phone number and email address will be published here shortly.</p>
              )}
              <Link href="/good-news" className="link-arrow" data-reveal="">
                Read the Good News <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
