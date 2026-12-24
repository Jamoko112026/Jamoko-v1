import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/landing/ContactForm";
import { StructuredData, contactPageJsonLd } from "../structured-data";

export const metadata: Metadata = {
  title: "Kontakt für Websites & Digitalbegleitung",
  description:
    "Erzähl JaMoKo, wo es hakt – bei deiner Website oder im digitalen Arbeitsalltag. Gemeinsam klären wir, ob eine Zusammenarbeit passt.",
  alternates: {
    canonical: "https://jamoko.de/kontakt",
  },
  openGraph: {
    title: "Kontakt · JaMoKo",
    description:
      "Erzähl JaMoKo, wo es hakt – bei deiner Website oder im digitalen Arbeitsalltag. Gemeinsam klären wir, ob eine Zusammenarbeit passt.",
    url: "https://jamoko.de/kontakt",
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

export default function ContactPage() {
  return (
    <div className="v3-page">
      <StructuredData data={contactPageJsonLd} />
      <section className="v3-page-header px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--jamoko-gold)]">
              Kontakt
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-calm-ink sm:text-5xl">
              Direkter Kontakt
            </h1>
            <p className="mt-6 text-lg leading-8 text-calm-muted">
              Erzähl uns kurz, wo du bei deiner Website oder im digitalen Alltag Hilfe brauchst. Geht es um eine bestehende Seite? Schick uns den Link und sag uns, was deine Kunden dort leichter finden oder erledigen sollen.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <aside className="space-y-5">
              <div className="v3-contact-detail border-t border-white/10 py-6">
                <Mail className="h-5 w-5 text-[var(--jamoko-gold)]" aria-hidden="true" />
                <h2 className="mt-4 text-lg font-semibold text-calm-ink">
                  Kontaktinformationen
                </h2>
                <a
                  href="mailto:moin@jamoko.de"
                  className="mt-4 block text-[var(--jamoko-gold)] underline-offset-4 hover:underline"
                >
                  moin@jamoko.de
                </a>
                <a
                  href="tel:+491605946574"
                  className="mt-3 block text-[var(--jamoko-gold)] underline-offset-4 hover:underline"
                >
                  +49 160 5946574
                </a>
                <a
                  href="https://wa.me/491605946574"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-[var(--jamoko-gold)] underline-offset-4 hover:underline"
                >
                  WhatsApp schreiben
                </a>
                <p className="mt-3 text-calm-muted">
                  Antwort persönlich und ohne Verkaufsdruck.
                </p>
              </div>
              <div className="v3-contact-detail border-t border-white/10 py-6">
                <MapPin className="h-5 w-5 text-calm-blue" aria-hidden="true" />
                <h2 className="mt-4 text-lg font-semibold text-calm-ink">
                  Standort
                </h2>
                <p className="mt-4 text-calm-muted">Hamburg</p>
              </div>
            </aside>

            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
