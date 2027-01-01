import type { Metadata } from "next";
import Link from "next/link";
import { church } from "@/content/church";
import { LegalPage, Pending } from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum (legal notice) of United Church of God, Grace Arena Hamburg.",
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  const { legal, address, email, phone } = church;
  return (
    <LegalPage eyebrow="Rechtliches · Legal" title="Impressum" subtitle="Legal notice" updated="Stand: Januar 2027">
      <h2>Angaben gemäß § 5 DDG</h2>
      <address>
        {legal.name ?? <Pending>Name des Trägers, z. B. eingetragener Verein</Pending>}
        <br />
        {church.fullName}
        <br />
        {address.street}
        <br />
        {address.postcode ?? <Pending>PLZ</Pending>} {address.city}
        <br />
        Deutschland
      </address>

      <h3>Vertreten durch</h3>
      <p>{legal.representedBy ?? <Pending />}</p>

      <h3>Kontakt</h3>
      <p>
        Telefon: {phone ?? <Pending />}
        <br />
        E-Mail: {email ? <a href={`mailto:${email}`}>{email}</a> : <Pending />}
      </p>

      <h3>Registereintrag</h3>
      <p>{legal.register ?? <Pending>Registergericht und Registernummer, falls eingetragen</Pending>}</p>

      <h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
      <p>{legal.contentResponsible ?? <Pending>Name und Anschrift</Pending>}</p>

      <h2>Bildnachweise</h2>
      <p>
        Fotos: {church.fullName}. Film der Stadt Hamburg: Aufnahmen von Pexels (Pexels-Lizenz). Einzelnachweise siehe{" "}
        <a href="https://github.com/peterkingTech/United-Church-Of-God-Hamburg---Web/blob/main/docs/MEDIA-CREDITS.md" target="_blank" rel="noopener noreferrer">
          Medienverzeichnis
        </a>
        .
      </p>

      <h2>Datenschutz</h2>
      <p>
        Informationen zum Umgang mit personenbezogenen Daten finden Sie in der <Link href="/datenschutz">Datenschutzerklärung</Link>.
      </p>
    </LegalPage>
  );
}
