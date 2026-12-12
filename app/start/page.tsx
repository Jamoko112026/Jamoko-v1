import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DigitalStartForm } from "@/components/landing/DigitalStartForm";

export const metadata: Metadata = {
  title: "Digitale Orientierung für Selbstständige",
  description:
    "Du musst die digitale Lösung noch nicht kennen. JaMoKo hilft dir, deine Situation zu sortieren und den nächsten sinnvollen Schritt zu finden.",
  alternates: {
    canonical: "https://jamoko.de/start",
  },
  openGraph: {
    title: "Du musst die Lösung noch nicht kennen · JaMoKo",
    description:
      "Digitale Themen persönlich sortieren, verständlich entscheiden und sinnvoll umsetzen.",
    url: "https://jamoko.de/start",
    images: [
      {
        url: "/start-og.jpg",
        width: 1200,
        height: 630,
        alt: "JaMoKo – digitale Orientierung und persönliche Umsetzung",
      },
    ],
  },
};


const situations = [
  ["Deine Website passt nicht mehr.", "Anfragen oder Buchungen haken und du weißt nicht, ob eine kleine Änderung reicht."],
  ["Im Büro läuft zu viel nebeneinander.", "Dateien, Kalender oder Nachrichten liegen verteilt und niemand hat den Überblick."],
  ["Die Idee ist da, der Anfang fehlt.", "Du willst erst verstehen, welcher Schritt sich lohnt, bevor du ein neues Werkzeug kaufst."],
];

export default function DigitalStartPage() {
  return (
    <div className="v3-page v3-special relative overflow-hidden">
      <section id="hero" className="px-6 py-10 sm:px-8 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[1.14fr_0.86fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--jamoko-gold)]">Digitale Orientierung</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.04em] text-jamoko-text sm:text-5xl">
              Du musst die Lösung noch nicht kennen.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-7 text-jamoko-text-dim">
              Sag mir, was im Alltag hakt. Wir schauen gemeinsam, was du behalten kannst und was sich sinnvoll ändern lässt.
            </p>
            <a href="#situation" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#E5C58B] px-6 py-3 text-center text-sm font-semibold text-[#001821] transition hover:bg-[#efd49f]">
              Meine Situation schildern <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-video">
            <Image src="/startseite/ausgangspunkt.webp" alt="" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="ausgangslage" className="jmk-section-light jmk-section-paper px-6 py-10 sm:px-8 md:py-14">
        <div className="jmk-section-content mx-auto max-w-6xl">
          <h2 className="jmk-light-heading text-3xl font-semibold leading-tight sm:text-4xl">Drei typische Situationen</h2>
          <ul className="mt-5 grid gap-3 lg:grid-cols-3">
            {situations.map(([title, detail]) => (
              <li key={title} className="jmk-card-light rounded-2xl border p-4 sm:p-5">
                <h3 className="jmk-light-heading font-semibold">{title}</h3>
                <p className="jmk-light-copy mt-2 leading-6">{detail}</p>
              </li>
            ))}
          </ul>
          <div id="vorgehen" className="mt-7 scroll-mt-24">
            <h2 className="jmk-light-heading text-2xl font-semibold">So geht es weiter</h2>
            <p className="jmk-light-copy mt-2 max-w-3xl leading-7">
              Du beschreibst die Situation. Wir schauen uns einen konkreten Weg an und entscheiden, ob eine kleine Korrektur reicht. Bevor etwas kostet, kennst du Umfang und Preis.
            </p>
            <Link href="/faq" className="jmk-light-heading inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4">
              Häufige Fragen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="situation" className="jmk-section-light jmk-section-mist scroll-mt-24 px-6 py-10 sm:px-8 md:py-14">
        <div className="jmk-section-content mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <h2 className="jmk-light-heading text-3xl font-semibold leading-tight">Was möchtest du ändern?</h2>
            <p className="jmk-light-copy mt-3 max-w-md leading-7">
              Ein paar Sätze reichen. Ich schaue persönlich drauf und melde mich bei dir. Daraus entsteht noch kein Auftrag.
            </p>
          </div>
          <DigitalStartForm />
        </div>
      </section>
    </div>
  );
}
