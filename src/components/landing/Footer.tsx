import Link from "next/link";
import { Brand } from "./Brand";
import styles from "./Chrome.module.css";
import { ArrowRight, Instagram, Linkedin, Mail, Phone } from "lucide-react";

const contact = {
  name: "JaMoKo – Community First",
  zip: "22299",
  city: "Hamburg",
  email: "moin@jamoko.de",
  phone: "+49 160 5946574",
};

const footerNavItems = [
  { label: "Interviewbegleiter", href: "/interviewbegleiter" },
  { label: "Digital-Kompass", href: "/digital-kompass" },
  { label: "Website", href: "/mini-site" },
  { label: "Digitalbegleitung", href: "/#digitalbegleitung" },
  { label: "Projekte", href: "/projekte" },
  { label: "Preise", href: "/preise" },
  { label: "Über JaMoKo", href: "/ueber-jamoko" },
  { label: "Häufige Fragen", href: "/faq" },
];

const legalItems = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
  { label: "AGB", href: "/agb" },
];

// Brand symbols from Simple Icons (CC0), rendered in the same color as the existing links.
function WhatsAppIcon({ size, ...props }: { size: number; "aria-hidden"?: "true" }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" focusable="false" {...props}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>;
}

function GoogleIcon({ size, ...props }: { size: number; "aria-hidden"?: "true" }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" focusable="false" {...props}><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" /></svg>;
}

function FacebookIcon({ size, ...props }: { size: number; "aria-hidden"?: "true" }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" focusable="false" {...props}><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" /></svg>;
}

const socialItems = [
  {
    label: "JaMoKo auf Instagram",
    href: "https://www.instagram.com/jamoko.hamburg/",
    icon: Instagram,
  },
  {
    label: "JaMoKo auf LinkedIn",
    href: "https://www.linkedin.com/company/jamoko-webdesign-hamburg/about/",
    icon: Linkedin,
  },
  {
    label: "JaMoKo auf Facebook",
    href: "https://www.facebook.com/profile.php?id=61597059530600",
    icon: FacebookIcon,
  },
  {
    label: "JaMoKo per WhatsApp kontaktieren",
    href: "https://wa.me/491605946574",
    icon: WhatsAppIcon,
  },
  {
    label: "JaMoKo bei Google ansehen",
    href: "https://share.google/tdLLubo9U3IO9aaFN",
    icon: GoogleIcon,
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerGrid}>
          <div>
            <div className={styles.footerBrand}><Brand /></div>
            <h2>Digitale Lösungen, die zu deinem Alltag passen.</h2>
            <p className={styles.footerCopy}>Persönlich, verständlich und ohne mehr Technik als nötig.</p>
            <Link href="/kontakt" className={styles.footerLink}>Kostenlos kennenlernen <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <nav aria-label="Footer Navigation">
            <p className={styles.footerLabel}>Entdecken</p>
            <ul>{footerNavItems.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
          </nav>
          <div>
            <p className={styles.footerLabel}>Direkt erreichbar</p>
            <address>
              <a href={`mailto:${contact.email}`}><Mail size={18} aria-hidden="true" />{contact.email}</a>
              <a href="tel:+491605946574"><Phone size={18} aria-hidden="true" />{contact.phone}</a>
              <p>{contact.zip} {contact.city}</p>
            </address>
            <div className={styles.social}>{socialItems.map(({label,href,icon:Icon}) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon size={19} aria-hidden="true" /></a>)}</div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} {contact.name}</p>
          <nav aria-label="Rechtliche Hinweise"><ul>{legalItems.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul></nav>
        </div>
      </div>
    </footer>
  );
}
