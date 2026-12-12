import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  MessageCircle,
  Store,
  Wrench,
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

const audiences = [
  {
    title: "Lokale Unternehmen",
    text: "Für Betriebe, die ihr Angebot verständlich zeigen und direkt erreichbar sein möchten.",
    icon: Store,
  },
  {
    title: "Handwerk",
    text: "Für gute Arbeit, die online genauso klar und vertrauenswürdig wirken soll.",
    icon: Wrench,
  },
  {
    title: "Selbstständige",
    text: "Für persönliche Arbeit, bei der Angebot, Haltung und Kontakt zusammenpassen müssen.",
    icon: HeartHandshake,
  },
];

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

const processSteps = [
  {
    title: "Zuhören",
    text: "Du erzählst uns, wie dein Betrieb wirklich funktioniert.",
  },
  {
    title: "Sortieren",
    text: "Wir finden heraus, was deine Kunden verstehen müssen.",
  },
  {
    title: "Umsetzen",
    text: "Wir bauen daraus eine klare Website, die zu deinem Betrieb passt.",
  },
];

const offerDetails = [
  {
    title: "Bis zu 5 Inhaltsseiten",
    text: "Genug Raum für Angebot, Vertrauen, Kontakt und wichtige Informationen.",
  },
  {
    title: "2–3 Wochen",
    text: "In der Regel nach vollständigem Onboarding.",
  },
  {
    title: "1 Korrekturrunde",
    text: "Eine gebündelte Korrekturrunde ist im Angebot enthalten.",
  },
  {
    title: "Klare Zahlung",
    text: "50 % zum Start · 50 % zum Abschluss",
  },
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
    <figure className="relative mt-7 overflow-hidden rounded-3xl bg-[#102c35] p-5 text-[#f4f4e8] sm:p-6">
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
    <section id="bestehende-website" className="scroll-mt-24 v3-paper px-6 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
        <div>
          <SectionHeading eyebrow={eyebrow} title={title} />
          <AnfrageVorschau />
        </div>
        <div className="space-y-5 text-base leading-8 text-jamoko-text-dim">
          {children}
        </div>
      </div>
    </section>
  );
}

export default function JamokoWebsitePage() {
  return (
    <div className="v3-page relative overflow-hidden">
      <section className="v3-page-header px-6 py-16 sm:px-8 md:py-24">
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
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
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
          Wir klären einen konkreten Weg, vereinbaren Umfang und Preis und prüfen nach der Änderung, ob Kunden am Handy bis zum richtigen Kontakt kommen. Du erfährst, was sich geändert hat und wie du es weiter pflegst.
        </p>
        <p>
          Schick mir deinen Website-Link und eine kurze WhatsApp-Sprachnachricht:
          Was klappt auf deiner Seite nicht so, wie du es dir wünschst?
          Ich schaue mir die Stelle an. Wenn klar ist, was zu tun ist, bekommst du ein Angebot.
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

      <section
        id="praxisfall-terminbuchung"
        aria-labelledby="praxisfall-terminbuchung-title"
        className="scroll-mt-24 px-6 py-14 sm:px-8 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--jamoko-gold)]">
              Aus der Praxis · Hausmeisterservice
            </p>
            <h2
              id="praxisfall-terminbuchung-title"
              className="mt-4 text-3xl font-light leading-tight text-jamoko-text sm:text-4xl"
            >
              Nicht jeder Termin sollte direkt buchbar sein.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-jamoko-text-dim">
            <p>
              Für einen Hausmeisterservice haben wir zwei Wege eingerichtet:
              Eine kurze Rückfrage passt als Rückruf direkt in den Kalender.
              Eine Fahrt zum Objekt muss der Betrieb erst abstimmen.
            </p>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="border-t border-white/10 pt-3">
                <dt className="font-semibold text-jamoko-text">Rückruf</dt>
                <dd>15 Minuten, direkt buchbar</dd>
              </div>
              <div className="border-t border-white/10 pt-3">
                <dt className="font-semibold text-jamoko-text">Besichtigung</dt>
                <dd>Termin anfragen, der Betrieb bestätigt persönlich</dd>
              </div>
            </dl>

          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] px-6 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Für wen"
            title="Für lokale Betriebe, Handwerker und Selbstständige"
            intro="Für Unternehmen, die ihre Arbeit klar zeigen und den nächsten Schritt einfach machen möchten."
          />

          <div className="v3-facts mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map(({ title, text, icon: Icon }) => (
              <article
                key={title}
                className="v3-fact rounded-3xl border border-white/10 bg-white/[0.025] p-7"
              >
                <span className="v3-icon flex h-11 w-11 items-center justify-center rounded-2xl border border-[#1AC7A4]/20 bg-[#1AC7A4]/5 text-[var(--jamoko-teal)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-8 text-lg font-medium text-jamoko-text">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-jamoko-text-dim">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="neue-website" className="scroll-mt-24 px-6 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="Leistungsumfang"
            title="Was eine neue Website enthält"
            intro="Der Standardumfang ist klar definiert und auf einen ruhigen, verständlichen Auftritt ausgerichtet."
          />
          <div className="v3-list rounded-3xl border border-white/10 bg-white/[0.025] p-7 sm:p-8">
            <ul className="space-y-4">
              {includedItems.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-jamoko-text-dim">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--jamoko-teal)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] px-6 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Arbeitsweise"
            title="Zuhören. Sortieren. Umsetzen."
            intro="Drei klare Schritte führen von deinem Wissen über den Betrieb zu einer Website, die deine Kunden verstehen."
          />

          <div className="v3-facts mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <article
                key={step.title}
                className="v3-fact rounded-3xl border border-white/10 bg-white/[0.025] p-7"
              >
                <div className="mb-10">
                  <span className="text-sm tracking-[0.2em] text-[var(--jamoko-gold)]">
                    0{index + 1}
                  </span>
                </div>
                <h2 className="text-xl font-medium text-jamoko-text">
                  {step.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-jamoko-text-dim">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Angebot"
            title="JaMoKo Website"
            intro="Ein klarer Rahmen für lokale Betriebe, Handwerker und Selbstständige."
          />
          <p className="mt-8 text-4xl font-light text-[var(--jamoko-gold)] sm:text-5xl">
            ab 1.490 €
          </p>

          <div className="v3-facts mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {offerDetails.map((detail) => (
              <article
                key={detail.title}
                className="v3-fact rounded-3xl border border-white/10 bg-white/[0.025] p-7"
              >
                <h2 className="text-xl font-medium text-jamoko-text">
                  {detail.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-jamoko-text-dim">
                  {detail.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] px-6 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="Zusätzlicher Bedarf"
            title="Wenn dein Projekt mehr braucht"
            intro="Manche Vorhaben gehen über den klar definierten Standardumfang hinaus."
          />
          <div className="space-y-6 text-base leading-8 text-jamoko-text-dim">
            <p>
              Shops, komplexe Buchungssysteme, individuelle Web-Apps,
              umfangreiche Migrationen oder laufende Betreuung besprechen wir
              separat vor Projektstart.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <blockquote className="rounded-[2rem] border border-[#E5C58B]/30 bg-[#E5C58B]/[0.07] px-7 py-12 sm:px-10 md:px-14 md:py-16">
            <p className="max-w-4xl text-3xl font-light leading-tight text-jamoko-text sm:text-4xl md:text-5xl">
              Deine Arbeit verdient einen Auftritt,
            </p>
            <p className="mt-8 max-w-3xl text-3xl font-light leading-tight text-[var(--jamoko-gold)] sm:text-4xl md:text-5xl">
              der sie klar und ehrlich zeigt.
            </p>
          </blockquote>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-8 md:pb-28">
        <div className="v3-callout mx-auto max-w-6xl rounded-[2rem] border border-[#E5C58B]/30 bg-[#E5C58B] px-7 py-12 text-[#001821] sm:px-10 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#001821]/55">
            Kennenlernen
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-light leading-tight sm:text-4xl">
            Kostenlos kennenlernen
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-[#001821]/65">
            In einem kurzen Gespräch klären wir, was dein Betrieb braucht und
            ob die JaMoKo Website der richtige nächste Schritt ist.
          </p>
          <Link
            href="/kontakt"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-calm-navy px-7 py-4 text-sm font-medium text-jamoko-text transition hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Kostenlos kennenlernen
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
