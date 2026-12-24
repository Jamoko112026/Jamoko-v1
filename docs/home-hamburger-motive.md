# Startseite: Hamburger Motive zur Prüfung

Basis: `af31d42` auf `main`, geprüft am 13.12.2026.

## Befund

- Keine offenen PRs oder Issues im Repository bei der Prüfung.
- Am Basis-Commit keine Check Runs oder Commit-Statuses vorhanden; deshalb kein fehlgeschlagener Check zum Debuggen.
- Die Angebotsabschnitte verwendeten illustrative Bilder aus `/startseite/`.
- Das Hamburger Hero-Motiv stand direkt im Praxisbeispiel eines Hausmeisterservices, ohne sichtbare Zuordnung des Bilds.

## Umsetzung und Herkunft

Verwendet werden ausschließlich bereits im Repository veröffentlichte Kundenbilder. Die Herkunft und Einordnung als echte Werkstattmotive ist in [der Case-Study-Dokumentation](cases/altonaer-reifendienst.md) festgehalten.

| Platzierung | Datei unter `public/ard/case-study/` | Herkunft |
| --- | --- | --- |
| Hero | `graffiti-garage-aussenansicht-1448.webp` | Vom Auftraggeber bereitgestellte Außenansicht, dokumentiert am 23.09.2026 |
| Websites | `halle-1280.webp` | Werkstatthalle aus dem Kundenrepository |
| Digitalbegleitung | `werkzeugwand-1280.webp` | Reifenregal aus dem Kundenrepository; Alt-Text beschreibt das tatsächliche Motiv |

Sichtbare Bildunterschriften nennen Betrieb und Hamburg-Altona. Die Bilder illustrieren den Betriebsalltag; sie behaupten keine Digitalbegleitung für diesen Kunden. Das Hausmeister-Beispiel steht in einer separaten Karte. Die historischen Stadtcollagen werden nicht als dokumentarische Hamburg-Fotografie eingesetzt. Keine neuen Bilddateien oder externen Bilddienste.

## Validierung

- `npm run lint`, `npm run build`, `git diff --check`: erfolgreich.
- Chrome-Produktionsvorschau: 1440, 768 und 390 Pixel, jeweils hell und dunkel. Alle vier Inhaltsbilder geladen, genau eine H1, Preis ab 1.490 Euro vorhanden, kein horizontaler Überlauf, keine JavaScript-Seitenfehler.
- Desktop hell und Mobil dunkel zusätzlich visuell kontrolliert. Screenshots aller sechs Ansichten liegen im Chat als Prüfunterlagen vor.
- Browserprüfung mit reduzierter Bewegung; kein Test auf physischem Smartphone.
- Build meldet lediglich bestehende veraltete Browserslist-Daten.

Zur gestalterischen Prüfung: Alle Motive stammen bewusst aus einem belegten Hamburger Kundenprojekt. Für eine breitere Stadtteil-Bildwelt werden weitere Fotos mit gesicherter Herkunft benötigt.
