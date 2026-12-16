import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ConceptPlaceholder } from "@/components/landing/ConceptPlaceholder";

export const metadata: Metadata = {
  title: "Projekte, Demos und Konzepte",
  description:
    "Kundenprojekte, Konzepte und Demos von JaMoKo: individuelle Websites für lokale Unternehmen, Handwerk und persönliche Dienstleistungen.",
  alternates: {
    canonical: "https://jamoko.de/projekte",
  },
  openGraph: {
    title: "Projekte, Demos und Konzepte · JaMoKo",
    description:
      "Kundenprojekte, Konzepte und Demos für lokale Unternehmen, Handwerk und Dienstleistung.",
    url: "https://jamoko.de/projekte",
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

const caseCards = [
  {
    label: "Kundenprojekt · Hamburg-Altona",
    title: "Altonaer Reifendienst",
    description: "Öffnungszeiten, Anruf und Anfahrt an einem Ort. Echte Werkstattfotos zeigen, welche Garage gemeint ist.",
    image: "/ard/case-study/graffiti-garage-aussenansicht-1448.webp",
    alt: "Graffiti-Fassade des Altonaer Reifendienstes",
    href: "/projekte/altonaer-reifendienst",
    link: "Reifendienst-Projekt ansehen",
  },
  {
    label: "Kundenprojekt · Kaltenkirchen",
    title: "WIESE Hausmeisterservice",
    description: "Wer nur eine Frage hat, kann einen Rückruf buchen. Für die Besichtigung gibt es einen eigenen Terminweg.",
    href: "/mini-site#praxisfall-terminbuchung",
    link: "Praxisfall WIESE ansehen",
  },
];

export default function ProjectsPage() {
  return (
    <div className="v3-page relative overflow-hidden">
      <section className="v3-page-header px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--jamoko-gold)]">Portfolio</p>
          <h1 className="mt-4 text-4xl font-light leading-tight text-jamoko-text sm:text-5xl md:text-6xl">Unsere Projekte</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-jamoko-text-dim">Was ein Betrieb brauchte und was wir dafür umgesetzt haben.</p>
        </div>
      </section>

      <section className="v3-paper px-6 py-8 sm:px-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-light text-jamoko-text">Aus der Praxis</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
            {caseCards.map((project) => (
              <article key={project.title} className="v3-fact overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025]">
                {project.image ? (
                  <div className="relative aspect-[2/1]">
                    <Image src={project.image} alt={project.alt ?? ""} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover object-center" />
                  </div>
                ) : null}
                <div className="p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--jamoko-gold)]">{project.label}</p>
                  <h3 className="mt-2 text-2xl font-medium text-jamoko-text">{project.title}</h3>
                  <p className="mt-2 leading-relaxed text-jamoko-text-dim">{project.description}</p>
                  <Link href={project.href} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--jamoko-gold)] hover:underline">
                    {project.link} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-8 sm:px-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <details className="rounded-2xl border border-white/15 p-5 sm:p-6">
            <summary className="cursor-pointer text-lg font-semibold text-jamoko-text">Weitere Beispiele, Demos und Konzepte</summary>
            <p className="mt-3 text-jamoko-text-dim">Die Demo und die beiden Konzepte sind keine Kundenreferenzen.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <article className="overflow-hidden rounded-xl border border-white/10">
                <div className="relative aspect-video"><Image src="/physio/physio_hero.jpg" alt="Website-Demo für eine Physiotherapiepraxis" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover" /></div>
                <div className="p-4"><h3 className="font-semibold text-jamoko-text">Physiotherapie · Demo</h3><Link href="/demos/physio" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--jamoko-gold)] underline">Physio-Demo ansehen</Link></div>
              </article>
              <article className="overflow-hidden rounded-xl border border-white/10">
                <div className="relative aspect-video"><Image src="/slb-logo.png" alt="Logo von SL Bautec" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-contain p-6" /></div>
                <div className="p-4"><h3 className="font-semibold text-jamoko-text">SL Bautec</h3><p className="mt-2 text-sm text-jamoko-text-dim">Website für ein Bauunternehmen.</p></div>
              </article>
              <article className="overflow-hidden rounded-xl border border-white/10">
                <div className="relative aspect-video overflow-hidden"><ConceptPlaceholder variant="goldsmith" /></div>
                <h3 className="p-4 font-semibold text-jamoko-text">Goldschmiede · Konzept</h3>
              </article>
              <article className="overflow-hidden rounded-xl border border-white/10">
                <div className="relative aspect-video overflow-hidden"><ConceptPlaceholder variant="consulting" /></div>
                <h3 className="p-4 font-semibold text-jamoko-text">Beratungspraxis · Konzept</h3>
              </article>
            </div>
          </details>
          <Link href="/kontakt" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E5C58B] px-5 py-2 text-sm font-semibold text-[#001821]">
            Eigenes Projekt besprechen <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
