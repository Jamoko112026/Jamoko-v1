import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Webdesign in Hamburg – Websites erstellen und überarbeiten",
  description:
    "Webdesign aus Hamburg für kleine Betriebe. Lass eine neue Website erstellen oder deine bestehende Seite gezielt verbessern. Umfang und Preis klären wir vorab.",
  alternates: {
    canonical: "https://jamoko.de/mini-site",
  },
  openGraph: {
    title: "Webdesign in Hamburg – Websites erstellen und überarbeiten",
    description:
      "Webdesign aus Hamburg für kleine Betriebe. Lass eine neue Website erstellen oder deine bestehende Seite gezielt verbessern. Umfang und Preis klären wir vorab.",
    url: "https://jamoko.de/mini-site",
    images: [
      {
        url: "/og-image-v2.png",
        width: 1200,
        height: 630,
        alt: "JaMoKo Website für lokale Unternehmen",
      },
    ],
  },
};

const includedItems = [
  "Persönliches Kennenlernen",
  "Strukturiertes Onboarding",
  "Seiten- und Inhaltsstruktur",
  "Individuelles Design passend zu deinem Betrieb",
  "Unterstützung bei Struktur und Texten",
  "Umsetzung bis zu 5 Inhaltsseiten",
  "Responsive Darstellung für Smartphone, Tablet und Desktop",
  "Kontaktmöglichkeiten und wichtige Unternehmensinformationen",
  "Technische SEO-Grundlagen",
  "Seitentitel und Meta-Descriptions",
  "Technische Einbindung von Impressum und Datenschutz",
  "Veröffentlichung",
  "Übergabe",
  "Abschließende Qualitätsprüfung",
];

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--jamoko-gold)]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-light leading-tight text-jamoko-text sm:text-4xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-5 text-base leading-8 text-jamoko-text-dim">{intro}</p>
      ) : null}
    </div>
  );
}

function AnfrageVorschau() {
  return (
    <figure className="relative overflow-hidden rounded-3xl bg-[#102c35] p-5 text-[#f4f4e8] sm:p-6">
      <svg
        aria-hidden="true"
        viewBox="0 0 360 260"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full text-[#e5c58b] opacity-[0.18]"
        fill="none"
      >
        <path d="M-25 46H149Q186 46 186 84V147Q186 183 223 183H390" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 7" />
        <path d="M-20 66H132Q159 66 159 99V163Q159 205 208 205H390" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="186" cy="147" r="13" stroke="currentColor" />
        <circle cx="186" cy="147" r="25" stroke="currentColor" />
      </svg>
      <div className="relative">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5c58b]">
          So kann der Anfrageweg aussehen
        </p>
        <ol className="space-y-4">
          <li className="rounded-2xl border border-[#547078] bg-[#193842] p-4">
            <p className="text-sm font-semibold text-[#e5c58b]">1. Auf der Website</p>
            <p className="mt-1 text-[15px] leading-6">„Könnt ihr euch meine klemmende Haustür ansehen?“</p>
          </li>
          <li className="rounded-2xl border border-[#547078] bg-[#193842] p-4">
            <p className="text-sm font-semibold text-[#e5c58b]">2. Im Betrieb</p>
            <p className="mt-1 text-[15px] leading-6">Die Anfrage landet beim Service. Das Team weiß, wer sich meldet.</p>
          </li>
        </ol>
        <figcaption className="mt-4 text-xs leading-5 text-[#d0ddd9]">
          Beispielansicht. Der Weg richtet sich danach, wie dein Betrieb arbeitet.
        </figcaption>
      </div>
    </figure>
  );
}

function TextSection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id="bestehende-website" className="scroll-mt-24 v3-paper px-6 py-10 sm:px-8 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.86fr_1.14fr] lg:items-start lg:gap-x-12">
        <div className="lg:col-start-1 lg:row-start-1">
          <SectionHeading eyebrow={eyebrow} title={title} />
        </div>
        <div className="space-y-4 text-base leading-7 text-jamoko-text-dim lg:col-start-2 lg:row-start-1 lg:row-span-2">
          {children}
        </div>
        <div className="lg:col-start-1 lg:row-start-2">
          <AnfrageVorschau />
        </div>
      </div>
    </section>
  );
}

export default function JamokoWebsitePage() {
  return (
    <div className="v3-page relative overflow-hidden">
      <section className="v3-page-header px-6 py-10 sm:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--jamoko-gold)]">
              JaMoKo Website
            </p>
            <h1 className="mt-5 text-4xl font-light leading-tight text-jamoko-text sm:text-5xl md:text-6xl">
              Deine Arbeit ist gut.
              <span className="block text-jamoko-text-dim">
                Deine Website sollte das zeigen.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-jamoko-text-dim">
              Wir bauen Websites für kleine Betriebe. Wenn du schon eine hast, schauen wir zuerst, was sich gezielt verbessern lässt: vom Kontakt auf dem Handy bis zur Anfrage, die im richtigen Postfach ankommt.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="#bestehende-website"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#E5C58B] px-6 py-3 text-sm font-semibold text-[#001821] transition hover:-translate-y-0.5 hover:bg-[#efd49f]"
              >
                Bestehende Website verbessern
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="#neue-website" className="inline-flex min-h-12 items-center text-sm font-medium underline underline-offset-4">
                Neue Website planen
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TextSection
        eyebrow="Überarbeitung"
        title="Bestehende Website verbessern"
      >
        <p>
          Das Formular klappt nicht? Kunden finden am Handy die Telefonnummer nicht? Oder sie halten eine Terminanfrage für eine feste Buchung? Dafür brauchst du nicht gleich eine neue Website.
        </p>
        <p>
          Schick mir den Link und eine kurze Sprachnachricht: Wo kommen deine Kunden nicht weiter? Wir klären Umfang und Preis vorab. Nach der Änderung testen wir den Weg am Handy und zeigen dir, wie du ihn pflegst.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="https://wa.me/4917682032127"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#E5C58B] px-6 py-3 text-center text-sm font-semibold text-[#001821] transition hover:-translate-y-0.5 hover:bg-[#efd49f]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Sprachnachricht per WhatsApp
          </a>
          <Link href="/kontakt" className="inline-flex min-h-12 items-center text-sm font-medium underline underline-offset-4">
            Lieber das Kontaktformular nutzen
          </Link>
        </div>
        <p><Link href="/projekte/altonaer-reifendienst" className="underline underline-offset-4">Einblick in unsere Arbeit beim Altonaer Reifendienst</Link></p>
      </TextSection>

      <section id="praxisfall-terminbuchung" className="scroll-mt-24 px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-6xl">
          <details className="group rounded-2xl border border-white/10 bg-white/[0.025]">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-jamoko-text marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--jamoko-teal)] [&::-webkit-details-marker]:hidden">
              <span><span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--jamoko-gold)]">Praxisbeispiel</span> Rückruf direkt buchen, Besichtigung erst anfragen</span>
              <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="space-y-3 px-5 pb-5 text-base leading-7 text-jamoko-text-dim">
              <p>Für einen Hausmeisterservice haben wir zwei Wege eingerichtet: Ein kurzer Rückruf passt direkt in den Kalender. Eine Fahrt zum Objekt stimmt der Betrieb erst ab.</p>
              <dl className="grid gap-3 sm:grid-cols-2">
                <div><dt className="font-semibold text-jamoko-text">Rückruf</dt><dd>15 Minuten, direkt buchbar</dd></div>
                <div><dt className="font-semibold text-jamoko-text">Besichtigung</dt><dd>Termin anfragen, der Betrieb bestätigt persönlich</dd></div>
              </dl>
            </div>
          </details>
        </div>
      </section>

      <section id="neue-website" className="scroll-mt-24 v3-paper px-6 py-10 sm:px-8 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.86fr_1.14fr] lg:gap-x-12">
          <SectionHeading
            eyebrow="Neubau"
            title="Eine neue Website für deinen Betrieb"
            intro="Für kleine Betriebe, Handwerk und Selbstständige. Wir planen den Inhalt, setzen die Website um und übergeben sie dir."
          />
          <div className="space-y-4 text-base leading-7 text-jamoko-text-dim">
            <p className="text-3xl font-light text-jamoko-text">ab 1.490 €</p>
            <p>Bis zu 5 Inhaltsseiten, eine gebündelte Korrekturrunde. In der Regel 2–3 Wochen nach vollständigem Onboarding. 50 % zum Start, 50 % zum Abschluss.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/kontakt" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#E5C58B] px-6 py-3 text-center text-sm font-semibold text-[#001821] transition hover:-translate-y-0.5 hover:bg-[#efd49f]">
                Kostenlos kennenlernen <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/preise" className="inline-flex min-h-12 items-center text-sm font-medium underline underline-offset-4">Alle Preise ansehen</Link>
            </div>
            <details className="group rounded-2xl border border-white/10 bg-white/[0.025]">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-jamoko-text marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--jamoko-teal)] [&::-webkit-details-marker]:hidden">
                Was ist enthalten? <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="space-y-4 px-5 pb-5">
                <ul className="grid gap-x-4 gap-y-2 sm:grid-cols-2">
                  {includedItems.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-6">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--jamoko-teal)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm leading-6">Shops, komplexe Buchungssysteme, individuelle Web-Apps, umfangreiche Migrationen und laufende Betreuung besprechen wir separat.</p>
              </div>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
}
