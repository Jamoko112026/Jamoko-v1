import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "JaMoKo Preise – Website ab 1.490 €",
  description:
    "Klare Website-Angebote für lokale Betriebe, Handwerker und Selbstständige. Bis zu 5 Inhaltsseiten, persönliche Umsetzung und transparenter Projektumfang ab 1.490 €.",
  alternates: {
    canonical: "https://jamoko.de/preise",
  },
  openGraph: {
    title: "JaMoKo Preise – Website ab 1.490 €",
    description:
      "Klare Website-Angebote für lokale Betriebe, Handwerker und Selbstständige. Bis zu 5 Inhaltsseiten, persönliche Umsetzung und transparenter Projektumfang ab 1.490 €.",
    url: "https://jamoko.de/preise",
    images: [
      {
        url: "/jamoko-vorschau-2026.jpg",
        width: 1200,
        height: 630,
        alt: "JaMoKo – Websites & Digitalbegleitung in Hamburg",
      },
    ],
  },
};


const included = [
  "Kennenlernen, Vorbereitung und eine klare Seitenstruktur",
  "Individuelles Design und Hilfe bei Inhalten und Texten",
  "Bis zu 5 Inhaltsseiten, optimiert für Smartphone, Tablet und Desktop",
  "Kontakt, Öffnungszeiten und wichtige Informationen zum Betrieb",
  "Technische SEO-Grundlagen inklusive Seitentitel und Meta-Beschreibungen",
  "Impressum und Datenschutz technisch eingebunden",
  "Eine gebündelte Korrekturrunde",
  "Qualitätsprüfung, Veröffentlichung und Übergabe",
];

export default function PricingPage() {
  return (
    <div className="v3-page relative overflow-hidden">
      <section className="v3-page-header px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--jamoko-gold)]">Preise &amp; Leistungsumfang</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-light leading-tight text-jamoko-text sm:text-5xl">
            Was kostet deine Website?
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-jamoko-text-dim">
            Für eine neue Website gibt es einen klaren Einstiegspreis. Bei einer bestehenden Website vereinbaren wir den Preis für die konkrete Änderung vorab.
          </p>
        </div>
      </section>

      <section id="neue-website-preis" className="v3-paper scroll-mt-24 px-6 py-10 sm:px-8 md:py-14" aria-labelledby="neubau-preis-title">
        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 id="neubau-preis-title" className="text-3xl font-light text-jamoko-text">Neue Website</h2>
            <p className="mt-3 text-4xl font-light text-jamoko-text">ab 1.490 €</p>
            <ul className="mt-4 space-y-1 text-base leading-7 text-jamoko-text-dim">
              <li>In der Regel 2–3 Wochen nach vollständigem Onboarding</li>
              <li>50 % zum Start, 50 % zum Abschluss</li>
            </ul>
            <Link href="/kontakt" className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#E5C58B] px-6 py-3 text-center text-sm font-semibold text-[#001821] transition hover:bg-[#efd49f]">
              Kostenlos kennenlernen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-jamoko-text">Das ist enthalten</h3>
            <ul className="mt-3 space-y-2.5">
              {included.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-base leading-6 text-jamoko-text-dim">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--jamoko-teal)]" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 py-10 sm:px-8 md:py-14" aria-label="Überarbeitung und zusätzlicher Bedarf">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2 lg:gap-x-12">
          <div className="space-y-3">
            <h2 className="text-2xl font-light text-jamoko-text">Bestehende Website verbessern</h2>
            <p className="text-base leading-7 text-jamoko-text-dim">
              Wir schauen uns die konkrete Stelle an. Danach bekommst du ein eigenes Angebot für die Änderung. Der Einstiegspreis für eine neue Website gilt hier nicht.
            </p>
            <Link href="/mini-site#bestehende-website" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4">
              Mehr zur Überarbeitung <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-light text-jamoko-text">Wenn dein Projekt mehr braucht</h2>
            <p className="text-base leading-7 text-jamoko-text-dim">
              Shops, komplexe Buchungen, individuelle Web-Apps, umfangreiche Umzüge und laufende Betreuung besprechen wir separat vor Projektstart. Neue Wünsche nach der Abnahme stimmen wir als Erweiterung mit dir ab.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
