import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Jan-Moritz Koch – persönlich vorgestellt",
  description:
    "Lernen Sie Jan-Moritz Koch kennen: persönlicher Ansprechpartner hinter JaMoKo und Entwickler ruhiger, verständlicher Websites in Hamburg.",
  alternates: {
    canonical: "https://jamoko.de/mo",
  },
  openGraph: {
    title: "Jan-Moritz Koch · JaMoKo",
    description:
      "Der persönliche Ansprechpartner hinter JaMoKo – ruhig, direkt und verständlich.",
    url: "https://jamoko.de/mo",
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

export default function MoPage() {
  return (
    <div className="v3-page v3-special relative overflow-hidden">
      <section id="hero" className="px-6 py-12 sm:px-8 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.28fr_0.72fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--jamoko-gold)]">
              Persönlich vorgestellt
            </p>
            <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-jamoko-text sm:text-5xl md:text-6xl">
              Moin, ich bin Jan-Moritz Koch.
              <span className="mt-3 block font-light text-[var(--jamoko-gold)]">
                Die meisten nennen mich Mo.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-jamoko-text-dim">
              Ich habe JaMoKo in Hamburg gegründet und bin dein Ansprechpartner vom ersten Gespräch bis zur Übergabe.
            </p>
          </div>

          <aside className="relative rounded-[2rem] border border-[#E5C58B]/25 bg-white/[0.035] p-7 sm:p-9">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-[#E5C58B]/20 bg-calm-navy">
              <Image
                src="/mo-portrait-v1.webp"
                alt="Jan-Moritz Koch, persönlicher Ansprechpartner bei JaMoKo"
                fill
                priority
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 70vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <p className="mt-8 text-xl font-semibold text-jamoko-text">
              Jan-Moritz Koch
            </p>
            <p className="mt-2 leading-relaxed text-jamoko-text-dim">
              Kaufmann im E-Commerce · Webdesign · digitale Projekte
            </p>
            <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-jamoko-text-dim">
              <MapPin className="h-4 w-4 text-[var(--jamoko-teal)]" aria-hidden="true" />
              Hamburg
            </div>
          </aside>
        </div>
      </section>

      <section className="jmk-section-light jmk-section-paper px-6 py-10 sm:px-8 md:py-14">
        <div className="jmk-section-content mx-auto grid max-w-6xl gap-5 lg:grid-cols-[0.7fr_1.3fr] lg:gap-10">
          <h2 className="jmk-light-heading text-3xl font-semibold leading-tight sm:text-4xl">Mein Weg zu JaMoKo.</h2>
          <div className="jmk-light-copy space-y-4 text-lg leading-8">
            <p>
              Meine Ausbildung zum Kaufmann im E-Commerce habe ich 2025 abgeschlossen. Bei JaMoKo verbinde ich dieses Wissen mit Webdesign und der praktischen Arbeit an digitalen Projekten.
            </p>
            <p>
              Ich habe JaMoKo gegründet, weil ich immer wieder gesehen habe, wie viel gute Arbeit in kleinen Betrieben steckt und wie wenig davon online sichtbar ist. Mich interessiert, wie man das ändert, ohne den Menschen im Betrieb neue Umwege zu bauen.
            </p>
            <Link href="/ueber-jamoko" className="inline-flex items-center gap-2 py-1 text-sm font-semibold underline underline-offset-4">
              So arbeitet JaMoKo <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#E5C58B]/30 bg-[#E5C58B] px-7 py-12 text-[#001821] sm:px-10 md:px-14 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#001821]/55">
            Persönlich erreichbar
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">
            Lass uns kurz sprechen.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#001821]/68">
            Ein unverbindliches Gespräch dauert etwa 15 Minuten. Du brauchst nichts vorzubereiten.
          </p>
          <details className="mt-4 max-w-2xl rounded-xl border border-[#001821]/25 px-4 py-3">
            <summary className="cursor-pointer text-sm font-semibold">Über meinen Brief hier?</summary>
            <p className="mt-2 text-sm leading-6">
              Die Beobachtung in Ihrem Brief stammt von mir. Ich habe mir Ihre Website selbst angesehen. Wenn Sie darüber sprechen möchten, erreichen Sie mich hier direkt.
            </p>
          </details>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-calm-navy px-7 py-4 text-sm font-semibold text-jamoko-text transition hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Kontakt aufnehmen
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="mailto:moin@jamoko.de"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-[#001821]/25 px-7 py-4 text-sm font-semibold text-[#001821] transition hover:border-[#001821]/50"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              moin@jamoko.de
            </a>
            <a
              href="tel:+4917682032127"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-[#001821]/25 px-7 py-4 text-sm font-semibold text-[#001821] transition hover:border-[#001821]/50"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              0176 82032127
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
