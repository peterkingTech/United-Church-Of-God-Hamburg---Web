import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionRuntime } from "@/components/motion/MotionRuntime";
import { church } from "@/content/church";
import "./globals.css";

// Downloaded at build time and served from this site: visitors' browsers never contact Google.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], variable: "--font-instrument", display: "swap", weight: "400", style: ["normal", "italic"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = "United Church of God · Grace Arena Hamburg";

export const metadata: Metadata = {
  metadataBase: new URL(church.url),
  title: { default: title, template: `%s · Grace Arena Hamburg` },
  description: church.description,
  applicationName: "Grace Arena Hamburg",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: church.fullName, locale: "en_GB", url: "/", title, description: church.description },
  twitter: { card: "summary_large_image", title, description: church.description },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  // Edge to edge on phones; the navigation bar pads itself for the status bar (safe-area-inset-top).
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: church.fullName,
    alternateName: ["United Church of God, Grace Arena Hamburg", "Grace Arena Hamburg"],
    url: church.url,
    logo: `${church.url}/icon.png`,
    description: church.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: church.address.street,
      addressLocality: church.address.city,
      addressCountry: "DE",
      ...(church.address.postcode ? { postalCode: church.address.postcode } : {}),
    },
  };

  return (
    <html lang="en" data-surface="dark" data-scroll-behavior="smooth" className={`${jakarta.variable} ${instrument.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <MotionRuntime />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
