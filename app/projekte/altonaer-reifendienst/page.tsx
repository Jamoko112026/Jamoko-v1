import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

const liveUrl = "https://altonaerreifendienst.de/";
const imagePath = "/ard/case-study";

export const metadata: Metadata = {
  title: "Altonaer Reifendienst – Website als Kundenprojekt",
  description:
    "Einblicke in die Website für die Altonaer Reifendienst GmbH: Graffiti-Garage, echte Werkstattfotos, klare Kontaktwege und belegbare technische Verbesserungen.",
  alternates: {
    canonical: "https://jamoko.de/projekte/altonaer-reifendienst",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Altonaer Reifendienst – ein Kundenprojekt von JaMoKo",
    description:
      "Von der Graffiti-Garage zum eigenständigen Webauftritt: Gestaltung, Umsetzung und technische Ergebnisse für einen lokalen Betrieb in Hamburg-Altona.",
    url: "https://jamoko.de/projekte/altonaer-reifendienst",
    type: "article",
    locale: "de_DE",
    siteName: "JaMoKo",
    images: [{
      url: `${imagePath}/social.jpg`,
      width: 1200,
      height: 675,
      alt: "Die bunte Graffiti-Garage des Altonaer Reifendienstes",
    }],
  },
};

const workshopPhotos = [
  {
    file: "halle-1280.webp",
    alt: "Werkstatthalle mit freier Rampe, roten Stützen und Reifenstapeln",
    caption: "Die Werkstatt in der Norderreihe 59.",
  },
  {
    file: "reifenservice-1280.webp",
    alt: "Mitarbeiter beim Reifenservice an einem Fahrzeug zwischen den Hebebühnen",
    caption: "Ein Einblick in die tägliche Arbeit.",
  },
  {
    file: "werkzeugwand-1280.webp",
    alt: "Reifen auf mehreren Ebenen eines Lagerregals in der Werkstatt",
    caption: "Details aus dem Werkstattalltag.",
  },
];

const implementation = [
  {
    title: "Leistungen auf einen Blick",
    text: "Reifenwechsel, Montage und Auswuchten, Reifen und Felgen sowie der Luftdruckcheck haben klar benannte Bereiche. Häufige Fragen ergänzen die Orientierung.",
  },
  {
    title: "Der direkte Weg zur Werkstatt",
    text: "Öffnungszeiten, Adresse und Telefonnummer stehen zusammen. Ein Anruf lässt sich direkt starten; ein Routenlink führt zur Wegbeschreibung.",
  },
  {
    title: "Bewertungen und mobile Nutzung",
    text: "Ein eigener Bereich verweist auf Google-Bewertungen. Navigation, Bilder und Inhaltsblöcke passen sich an Smartphone, Tablet und Desktop an.",
  },
];

const technicalResults = [
  {
    title: "Acht Fotos, passend zum Bildschirm",
    text: "Die Kundenwebsite verwendet acht Motive als responsive WebP-Dateien. Unterschiedliche Bildbreiten und verzögertes Laden der weiteren Fotos vermeiden unnötig große Bildabrufe.",
  },
  {
    title: "Inhalte direkt im HTML",
    text: "Startseite, Impressum und Datenschutz enthalten jeweils eigene Titel, Beschreibungen, Inhalte und Canonical-URLs bereits im ausgelieferten HTML.",
  },
  {
    title: "Eindeutige Fehlerseiten",
    text: "Unbekannte URLs liefern HTTP 404 und eine Fehlerseite mit noindex. So werden fehlende Seiten nicht als reguläre Startseite ausgegeben.",
  },
  {
    title: "Lesbar auf kleinen Bildschirmen",
    text: "Überarbeitete mobile Textumbrüche halten auch längere Überschriften innerhalb des Bildschirms und machen die Inhalte leichter lesbar.",
  },
];

export default function AltonaerReifendienstPage() {
  return (
    <article data-no-reveal className="v3-page v3-case relative overflow-hidden">
      <section className="v3-page-header px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-6xl">
          <Link href="/projekte" className="inline-flex min-h-11 items-center gap-2 text-sm text-jamoko-text-dim hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Alle Projekte
          </Link>
          <div className="mt-3 grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--jamoko-gold)]">Kundenprojekt · Hamburg-Altona</p>
              <h1 className="mt-4 text-4xl font-light leading-tight text-jamoko-text sm:text-5xl">Altonaer Reifen&shy;dienst GmbH</h1>
              <p className="mt-4 max-w-prose text-lg leading-8 text-jamoko-text-dim">
                Wer unterwegs nach der Werkstatt sucht, findet Öffnungszeiten, Telefonnummer und Route auf einen Blick. Das Foto der bunten Garage zeigt, wonach man vor Ort Ausschau halten kann.
              </p>
              <a href={liveUrl} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E5C58B] px-5 py-2 text-sm font-semibold text-[#001821] transition hover:bg-[#efd49f]">
                Website des Reifendienstes ansehen <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <figure>
              <Image
                src={`${imagePath}/graffiti-garage-aussenansicht-1448.webp`}
                alt="Graffiti-Fassade des Altonaer Reifendienstes mit geöffnetem Garagentor"
                width={1448}
                height={1086}
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="h-auto w-full rounded-3xl border border-white/10"
              />
              <figcaption className="mt-2 text-sm leading-6 text-jamoko-text-dim">Die Garage am Wohlers Park.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="v3-paper px-6 py-9 sm:px-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-light text-jamoko-text">Was JaMoKo umgesetzt hat</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-jamoko-text-dim">
            Für den eigenen Webauftritt haben wir Konzept, Gestaltung und Entwicklung übernommen. Die Graffiti-Fassade lieferte die Farben, die Werkstatt die Fotos.
          </p>
          <ul className="v3-facts mt-5 grid gap-4 lg:grid-cols-3">
            {implementation.map((item) => (
              <li key={item.title} className="v3-fact rounded-2xl border border-white/10 p-5">
                <h3 className="text-lg font-medium text-jamoko-text">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-jamoko-text-dim">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-9 sm:px-8 md:py-12">
        <div className="mx-auto max-w-6xl space-y-3">
          <h2 className="mb-4 text-3xl font-light text-jamoko-text">Einblicke ins Projekt</h2>
          <details className="rounded-2xl border border-white/15 p-5">
            <summary className="cursor-pointer font-semibold text-jamoko-text">Drei Fotos aus der Werkstatt</summary>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {workshopPhotos.map((photo) => (
                <figure key={photo.file}>
                  <Image src={`${imagePath}/${photo.file}`} alt={photo.alt} width={1280} height={960} sizes="(min-width: 640px) 32vw, 100vw" className="h-auto w-full rounded-2xl border border-white/10" />
                  <figcaption className="mt-2 text-sm text-jamoko-text-dim">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </details>
          <details className="rounded-2xl border border-white/15 p-5">
            <summary className="cursor-pointer font-semibold text-jamoko-text">Technische Details und Bildvergleich</summary>
            <div className="mt-4">
              <p className="text-lg font-semibold text-[var(--jamoko-teal)]">Acht Bilddateien zusammen rund 86 % kleiner</p>
              <p className="mt-2 max-w-3xl leading-relaxed text-jamoko-text-dim">
                Die größten WebP-Varianten der acht verwendeten Fotos umfassen zusammen rund 1,6 MB statt 11,5 MB für die Originaldateien. Das ist ein Vergleich der Bilddateien, keine Messung der Ladezeit oder der gesamten Seitengröße.
              </p>
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {technicalResults.map((item) => (
                  <li key={item.title} className="border-t border-white/10 pt-3">
                    <h3 className="font-medium text-jamoko-text">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-jamoko-text-dim">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </details>
          <Link href="/kontakt" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E5C58B] px-5 py-2 text-sm font-semibold text-[#001821]">
            Eigene Website besprechen <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
