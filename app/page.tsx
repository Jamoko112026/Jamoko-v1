import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/landing/Hero";
import { StructuredData, homePageJsonLd } from "./structured-data";
import styles from "./Home.module.css";

export const metadata: Metadata = {
  title: { absolute: "JaMoKo – Websites & Digitalbegleitung" },
  description:
    "Websites, digitale Sichtbarkeit und Digitalbegleitung für lokale Unternehmen. Wir hören zu, ordnen und finden Lösungen, die zu deinem Alltag passen.",
  alternates: {
    canonical: "https://jamoko.de",
  },
  openGraph: {
    title: "JaMoKo – Websites & Digitalbegleitung",
    description:
      "Websites, digitale Sichtbarkeit und Digitalbegleitung für lokale Unternehmen. Wir hören zu, ordnen und finden Lösungen, die zu deinem Alltag passen.",
    url: "https://jamoko.de",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "JaMoKo – Websites & Digitalbegleitung",
      },
    ],
  },
};

const calendlyUrl =
  "https://calendly.com/moin-jamoko/jamoko-mini-site-kennenlernen-15-min";

function ServicesSection() {
  return (
    <section className={`${styles.band} ${styles.servicesBand}`} aria-labelledby="services-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Zwei Wege für deinen Betrieb</p>
        <h2 id="services-title" className={styles.heading}>Was brauchst du gerade?</h2>
        <div className={styles.services}>
          <article className={styles.serviceWebsite}>
            <p className={styles.index}>01 / Sichtbar werden</p>
            <h3>Websites &amp;<br />digitale Sichtbarkeit</h3>
            <figure className={styles.serviceFigure}>
              <div className={styles.serviceMedia}>
                <Image src="/ard/case-study/halle-1280.webp" alt="Werkstatthalle des Altonaer Reifendienstes mit Hebebühne, Felgen und Reifen" fill sizes="(min-width: 1440px) 630px, (min-width: 768px) 48vw, 92vw" />
              </div>
              <figcaption>Einblick beim Altonaer Reifendienst · Hamburg-Altona</figcaption>
            </figure>
            <p>Wir bauen neue Websites und verbessern bestehende: vom ersten Klick bis zur Anfrage im richtigen Postfach.</p>
            <Link className={styles.textLink} href="/mini-site#bestehende-website">Bestehende Website verbessern <ArrowRight size={19} aria-hidden="true" /></Link>
            <Link className={styles.textLink} href="/mini-site#neue-website">Neue Website ansehen <ArrowRight size={19} aria-hidden="true" /></Link>
            <div id="pricing" className={styles.offer}>
              <p className={styles.price}>Neue Website ab 1.490 €</p>
              <Link className={styles.textLink} href="/preise">Leistungsumfang &amp; Preise <ArrowRight size={19} aria-hidden="true" /></Link>
            </div>
          </article>
          <article id="digitalbegleitung" className={styles.serviceDigital}>
            <p className={styles.index}>02 / Klarheit gewinnen</p>
            <h3>Digitalbegleitung</h3>
            <figure className={styles.serviceFigure}>
              <div className={styles.serviceMedia}>
                <Image src="/ard/case-study/werkzeugwand-1280.webp" alt="Mit Reifen bestücktes Lagerregal beim Altonaer Reifendienst" fill sizes="(min-width: 1440px) 550px, (min-width: 768px) 42vw, 92vw" />
              </div>
              <figcaption>Alltag im Betrieb · Altonaer Reifendienst, Hamburg-Altona</figcaption>
            </figure>
            <p>Wir vereinfachen Anfragen, Kalender und Ablagen, damit dein Team den Alltag selbst im Griff behält.</p>
            <div id="digital-check" className={styles.check}>
              <Link className={styles.goldButton} href="/kontakt">Digital-Check anfragen <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </article>
        </div>
        <div className={styles.serviceLinks}>
          <Link href="/start">Ich weiß noch nicht, wo ich anfangen soll <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link href="/ueber-jamoko">Die Haltung hinter JaMoKo <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="beispiele" className={`${styles.band} ${styles.paper} ${styles.projectsBand}`} aria-labelledby="projects-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Aus der Praxis</p>
        <div className={styles.sectionHead}>
          <h2 id="projects-title" className={styles.heading}>So sieht das im Betrieb aus.</h2>
          <Link className={styles.textLink} href="/projekte">Alle Beispiele ansehen <ArrowRight size={19} aria-hidden="true" /></Link>
        </div>
        <Link href="/projekte/altonaer-reifendienst" className={styles.projectFeatured}>
          <figure>
            <div className={styles.projectImage}>
              <Image src="/ard/case-study/graffiti-garage-aussenansicht-1448.webp" alt="Graffiti-Fassade des Altonaer Reifendienstes in Hamburg-Altona" fill sizes="(min-width: 1440px) 1280px, (min-width: 768px) 92vw, 100vw" />
            </div>
            <figcaption className={styles.projectCaption}>
              <div><p className={styles.index}>Kundenprojekt · Hamburg-Altona</p><h3>Altonaer Reifendienst</h3></div>
              <p>Ein eigenständiger Webauftritt mit echten Werkstattfotos und klaren Kontaktwegen.<span className={styles.textLink}>Fallstudie ansehen <ArrowRight size={19} aria-hidden="true" /></span></p>
            </figcaption>
          </figure>
        </Link>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="kontakt" className={`${styles.band} ${styles.contact}`} aria-labelledby="contact-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Einfach anfangen</p>
        <h2 id="contact-title" className={styles.heading}>Moin sagen <span>reicht.</span></h2>
        <p className={styles.contactIntro}>Erzähl uns kurz von deinem Betrieb und davon, was du verändern möchtest.</p>
        <div className={styles.contactActions}>
          <Link href="/kontakt" className={styles.goldButton}>Kontakt aufnehmen <ArrowRight size={18} aria-hidden="true" /></Link>
          <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className={styles.textLink}>Kostenlos kennenlernen <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
        <a className={styles.email} href="mailto:moin@jamoko.de">moin@jamoko.de <ArrowRight aria-hidden="true" /></a>
        <div className={styles.contactMeta}>
          <a href="https://wa.me/4917682032127" target="_blank" rel="noopener noreferrer">WhatsApp schreiben</a><a href="tel:017682032127">0176 8203 2127</a><p>Das erste Kennenlernen dauert etwa 15 Minuten und ist kostenlos.</p>
        </div>
        <div className={styles.serviceLinks} aria-label="Digitale Werkzeuge">
          <Link href="/digital-kompass">Digital-Kompass öffnen <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link href="/interviewbegleiter">Interviewbegleiter ansehen <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return <><StructuredData data={homePageJsonLd} /><div className={styles.home}><Hero /><ServicesSection /><ProjectsSection /><ContactSection /></div></>;
}
