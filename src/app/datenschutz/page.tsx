import type { Metadata } from "next";
import Link from "next/link";
import { church } from "@/content/church";
import { LegalPage, Pending } from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung (privacy policy) of United Church of God, Grace Arena Hamburg.",
  alternates: { canonical: "/datenschutz" },
};

/**
 * Privacy policy. Describes only what this site verifiably does: no cookies, no analytics or tracking,
 * no forms, no third-party embeds; fonts, images and videos are served from the site itself; hosting by
 * Netlify (server logs). The controller's details come from src/content/church.ts.
 */
export default function DatenschutzPage() {
  const { legal, address, email, phone } = church;
  return (
    <LegalPage eyebrow="Rechtliches · Legal" title="Datenschutz" subtitle="Privacy policy" updated="Stand: Januar 2027">
      <h2>1. Verantwortlicher</h2>
      <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
      <address>
        {legal.name ?? <Pending>Name des Trägers</Pending>}
        <br />
        {church.fullName}
        <br />
        {address.street}, {address.postcode ?? <Pending>PLZ</Pending>} {address.city}
        <br />
        Telefon: {phone ?? <Pending />}
        <br />
        E-Mail: {email ? <a href={`mailto:${email}`}>{email}</a> : <Pending />}
      </address>

      <h2>2. Das Wichtigste in Kürze</h2>
      <ul>
        <li>Diese Website setzt keine Cookies.</li>
        <li>Es gibt keine Analyse-, Statistik- oder Tracking-Dienste und keine Werbung.</li>
        <li>Es gibt keine Kontakt- oder Anmeldeformulare; wir erheben über die Website keine Angaben von Ihnen.</li>
        <li>
          Schriftarten, Bilder und Videos werden direkt von dieser Website geladen. Beim Besuch werden keine Daten an Google, YouTube, Facebook oder
          vergleichbare Anbieter übermittelt.
        </li>
      </ul>

      <h2>3. Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird bei Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, USA, gehostet. Beim Aufruf der Website verarbeitet
        Netlify automatisch Daten, die Ihr Browser übermittelt und die für die Auslieferung und Sicherheit der Website technisch erforderlich sind:
      </p>
      <ul>
        <li>IP-Adresse,</li>
        <li>Datum und Uhrzeit des Aufrufs,</li>
        <li>aufgerufene Adresse (URL) und zuvor besuchte Seite (Referrer),</li>
        <li>Browsertyp, Browserversion und Betriebssystem.</li>
      </ul>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der sicheren und stabilen Bereitstellung der Website. Da
        Netlify seinen Sitz in den USA hat, können Daten dorthin übermittelt werden. Die Übermittlung erfolgt auf Grundlage geeigneter Garantien nach
        Art. 44 ff. DSGVO (Vertrag zur Auftragsverarbeitung mit EU-Standardvertragsklauseln).
      </p>

      <h2>4. Verschlüsselung</h2>
      <p>Die Verbindung zu dieser Website ist per TLS verschlüsselt (erkennbar an „https://“ in der Adresszeile).</p>

      <h2>5. Links zu Kartendiensten</h2>
      <p>
        Auf der Seite <Link href="/visit">Visit</Link> verlinken wir auf Google Maps und OpenStreetMap. Die Karten sind nicht eingebettet: Erst wenn Sie
        einen dieser Links anklicken, öffnet sich der jeweilige Dienst in einem neuen Fenster, und es gelten dessen Datenschutzbestimmungen.
      </p>

      <h2>6. Ihre Rechte</h2>
      <p>Sie haben im Rahmen der gesetzlichen Bestimmungen das Recht auf</p>
      <ul>
        <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO),</li>
        <li>Berichtigung (Art. 16 DSGVO) und Löschung (Art. 17 DSGVO),</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
        <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO).</li>
      </ul>
      <p>
        Wenden Sie sich dazu an den oben genannten Verantwortlichen. Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu
        beschweren, in Hamburg beim Hamburgischen Beauftragten für Datenschutz und Informationsfreiheit.
      </p>

      <h2>7. Änderungen</h2>
      <p>Wir passen diese Datenschutzerklärung an, wenn sich die Website oder die Rechtslage ändert.</p>
    </LegalPage>
  );
}
