import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Über JaMoKo",
  description:
    "So arbeitet JaMoKo in Hamburg: gemeinsam klären, was deine Website leisten soll, den Kundenweg testen und die Lösung verständlich übergeben.",
  alternates: {
    canonical: "https://jamoko.de/ueber-jamoko",
  },
  openGraph: {
    title: "Über JaMoKo · Webdesign Hamburg",
    description:
      "Erst Mensch, dann Marke, dann Mechanik. Die Haltung hinter JaMoKo.",
    url: "https://jamoko.de/ueber-jamoko",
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

const steps = [
  {
    title: "Verstehen, was im Alltag passiert",
    text: "Was suchen deine Kunden? Wo fragen sie unnötig nach? Wir schauen gemeinsam, an welcher Stelle eine Änderung hilft.",
  },
  {
    title: "Den Kundenweg ausprobieren",
    text: "Wir gehen den Weg am Handy selbst durch: vom ersten Blick auf die Website bis zur Anfrage oder Buchung.",
  },
  {
    title: "Die Lösung verständlich übergeben",
    text: "Mo bleibt dein Ansprechpartner. Bei der Übergabe klären wir, was du selbst pflegen kannst und wer sich um den Rest kümmert.",
  },
];

export default function AboutJamokoPage() {
  return (
    <div className="v3-page relative overflow-hidden">
      <section className="v3-page-header px-6 py-12 sm:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--jamoko-gold)]">Über JaMoKo · Hamburg</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-light leading-tight text-jamoko-text sm:text-5xl md:text-6xl">So arbeitet JaMoKo.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-jamoko-text-dim">
            Community First heißt für uns: Wir hören erst zu, wie dein Betrieb wirklich arbeitet. Dann entscheiden wir gemeinsam, was sich online ändern soll.
          </p>
        </div>
      </section>

      <section className="v3-paper px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-light text-jamoko-text">Vom Gespräch bis zur Übergabe</h2>
          <ol className="v3-facts mt-6 grid gap-4 md:grid-cols-3">
            {steps.map(({ title, text }, index) => (
              <li key={title} className="v3-fact rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-6">
                <span aria-hidden="true" className="text-sm font-semibold text-[var(--jamoko-gold)]">0{index + 1}</span>
                <h3 className="mt-2 text-xl font-medium text-jamoko-text">{title}</h3>
                <p className="mt-2 leading-relaxed text-jamoko-text-dim">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl leading-relaxed text-jamoko-text-dim">
            Bei WIESE haben wir zum Beispiel Rückruf und Besichtigung getrennt. Für eine kurze Rückfrage reichen 15 Minuten am Telefon. Eine Besichtigung braucht ihren eigenen Termin.
          </p>
          <Link href="/mini-site#praxisfall-terminbuchung" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--jamoko-gold)] hover:underline">
            Praxisfall WIESE ansehen <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="px-6 py-10 sm:px-8 md:py-14">
        <div className="v3-callout mx-auto max-w-6xl rounded-[2rem] bg-[#E5C58B] p-7 text-[#001821] sm:p-9">
          <h2 className="text-2xl font-light sm:text-3xl">Wo hakt es gerade bei dir?</h2>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link href="/kontakt" className="inline-flex items-center gap-2 rounded-full bg-calm-navy px-6 py-3 text-sm font-semibold text-jamoko-text">
              Kostenlos kennenlernen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/mo" className="py-2 text-sm font-semibold underline underline-offset-4">Wer ist Mo?</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
