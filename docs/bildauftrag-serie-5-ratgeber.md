# Bildauftrag Serie 5: Ratgeber

Nachauftrag an ChatGPT. Er ergänzt [Serie 3](bildauftrag-serie-3.md) und [Serie 4](bildauftrag-serie-4-medien.md) um **20 Motive**, eines für jeden Ratgeberartikel auf fdm-group.de. Die Einbindung in den Code übernimmt danach Claude.

## Warum dieser Auftrag

Der Ratgeber hat seit dem 02.12.2026 zwanzig Artikel. Nur vier davon haben ein eigens dafür erzeugtes Bild. Die übrigen sechzehn behelfen sich mit Motiven, die für Fachbereiche und Kurse gemacht wurden: Der Artikel zur Kündigung zeigt ein Bewerbungsgespräch, der Artikel zum Wiedereinstieg einen Computerkurs, der Artikel zu AVGS und Bildungsgutschein ein Coaching. Dieselben Bilder stehen außerdem auf Kursseiten; Leserinnen und Leser sehen sie also doppelt.

Serie 5 gibt dem Ratgeber eine eigene, zusammengehörige Bildreihe. Alle bestehenden Dateien bleiben und werden weiter auf den Kurs- und Fachbereichsseiten verwendet.

## Was du lieferst

1. Genau 20 Bilddateien, eine je Zeile der Tabellen unten, mit genau dem angegebenen Dateinamen.
2. Einen Abschnitt „Serie 5“ am Ende von `docs/bildredaktion.md` mit Dateiname und Alt-Text je Motiv (die Alt-Texte aus den Tabellen; passe sie an, wenn das fertige Bild etwas anderes zeigt).

Mehr nicht. Bitte ändere **keine Code-Dateien**: nicht `src/lib/bilder.ts`, nicht `src/lib/ratgeber.ts`, keine Seiten, keine Komponenten, keine Formulare, nicht `CLAUDE.md`. Die Zuordnung der Bilder zu den Artikeln trägt Claude ein.

## Technische Vorgaben

| Punkt | Vorgabe |
| --- | --- |
| Format | WebP |
| Größe | 1280 × 853 Pixel (Seitenverhältnis 3:2, Querformat) |
| Dateigröße | 80 bis 160 KB je Bild |
| Ablage | `public/bilder/` |
| Dateiname | wie in der Tabelle: klein, Bindestriche, ohne Umlaute, Endung `.webp`; alle beginnen mit `ratgeber-` |
| Branch | `preview/bildserie-5`, abgezweigt vom aktuellen `main` |
| Veröffentlichung | keine; kein Merge nach `main`, kein Push auf `main` |

Bestehende Dateien in `public/bilder/` nicht überschreiben, umbenennen oder löschen. Bilder werden mit einem Jahr Browser-Cache ausgeliefert; ein geändertes Motiv braucht deshalb immer einen neuen Dateinamen.

## Bildausschnitt

Die Website zeigt jedes Ratgeberbild in zwei Zuschnitten: 2:1 im Artikel und auf den Karten der Übersicht, dazu 3:2 als Vorschaubild für Suchmaschinen. Beschnitten wird oben und unten, die Mitte bleibt.

- Gesicht, Hände und der Gegenstand, um den es geht, liegen im mittleren waagerechten Band (etwa das mittlere Drittel der Bildhöhe).
- Oben und unten je rund ein Viertel der Höhe ohne Wichtiges: Decke, Fenster, Tischfläche.
- Kein Kopf am oberen Bildrand, keine wichtige Hand am unteren Bildrand.

## Bildsprache

Wie Serie 3 und 4 (Beispiele: `bildungsgutschein-antrag-unterlagen-ordnen.webp`, `weiterbildung-wochenplan-lernzeiten.webp`): fotorealistisch, Reportagestil, natürliches Tageslicht, helle Räume, Erwachsene bei einer erkennbaren Tätigkeit, niemand schaut in die Kamera. Frauen und Männer und unterschiedliche Herkunft über die Serie hinweg ausgewogen. Alter in der Regel zwischen 25 und 45 Jahren; Ausnahmen stehen beim Motiv.

**Besonderheit dieser Serie:** Ratgeberartikel behandeln Lebenslagen und Entscheidungen, keine Fachtätigkeit. Viele Motive spielen deshalb zu Hause, am Küchen- oder Esstisch, oder in einem neutralen Beratungszimmer. Damit sich die zwanzig Bilder trotzdem klar unterscheiden, hat jedes **einen eigenen Gegenstand, der das Thema trägt**: Checkliste, markierte Stellenanzeigen, Brief, Kalender, Haftnotizen, Zeitstrahl, Wanduhr. Dieser Gegenstand ist groß genug, dass man ihn auch auf einer kleinen Karte erkennt.

Die Stimmung ist sachlich und zuversichtlich. Auch bei Ablehnung und Kündigung zeigt das Bild einen Menschen, der seine Sache in die Hand nimmt: gefasst, aufmerksam, bei einer Handlung. Keine Verzweiflung, keine Hände vor dem Gesicht, keine Umzugskartons mit Bürosachen, aber auch kein Jubel.

## Was nicht ins Bild darf

- **Keine amtlichen Vordrucke und keine Behördenkennzeichen:** kein Logo der Agentur für Arbeit oder des Jobcenters, kein rotes „A“, kein Bundesadler, kein nachgebauter Bildungsgutschein. Schriftstücke sind neutrale Blätter mit grauen Textbalken.
- **Keine lesbare Schrift**, keine Zahlen, keine Geldbeträge, keine Geldscheine und Münzen, keine Prozentzeichen. Checklisten zeigen Kästchen und Balken, Kalender farbige Felder ohne Ziffern, die man lesen könnte.
- Keine Programmoberflächen echter Hersteller, keine Logos, keine Markennamen. Bildschirme zeigen neutrale, erfundene Oberflächen.
- Keine Wahrzeichen und keine erkennbaren Orte; aus dem Fenster sieht man Bäume, Himmel oder unscharfe Wohnhäuser.
- Keine Kinder mit erkennbarem Gesicht. Beim Motiv zum Wiedereinstieg zeigen Gegenstände die Familie (Kinderzeichnung, Spielzeug), kein Kind.
- Keine Darstellung von Krankheit oder Behinderung, keine medizinischen Hilfsmittel als Bildthema.
- Keine Personen, die realen oder bekannten Menschen ähneln.
- Keine typischen KI-Fehler: Hände mit falscher Fingerzahl, verzogene Gesichter, unmögliche Stifte oder Kabel, Brillen, die mit dem Gesicht verschmelzen. Solche Bilder neu erzeugen.

## Abgrenzung zu vorhandenen Motiven

Diese Bilder gibt es schon; die neuen sollen ihnen nicht zum Verwechseln ähnlich sein:

- `bildungsgutschein-beratung-weiterbildung.webp`: Frau telefoniert am Schreibtisch mit Unterlagen.
- `bildungsgutschein-antrag-unterlagen-ordnen.webp`: Junger Mann sortiert Kursunterlagen.
- `weiterbildungsberatung-gespraech-vorbereiten.webp`: Frau übt mit einem Gesprächspartner.
- `weiterbildung-wochenplan-lernzeiten.webp`: Lernender plant farbige Blöcke im Wochenplan.
- `online-unterricht-rueckfrage-uebung.webp` und `live-online-weiterbildung-virtuelles-klassenzimmer.webp`: Einzelne Lernende am Laptop im Online-Unterricht.
- `weiterbildung-beschaeftigte-qualifizierungsplanung.webp`: Zwei Beschäftigte einer Werkstatt besprechen einen Plan.
- `ki-buero-textentwurf-pruefen.webp`: Einzelne Person prüft einen Textentwurf am Bildschirm.
- `personalentwicklung-teamworkshop-moderieren.webp`: Zwei Personen ordnen Themen an einer Workshoptafel.
- `finanzbuchhaltung-belege-ordnen.webp` und `buchhaltung-rechnung-pruefen.webp`: Belege und Rechnungen am Schreibtisch.
- `cad-konstruktion-prototyp-vergleichen.webp` und `technik-cad-bauteilkonstruktion.webp`: Bauteil neben CAD-Modell.
- `berufsbezogenes-deutsch-gespraech-ueben.webp` und `sprachtraining-online-gespraech.webp`: Gespräch üben, zu zweit oder mit Headset.

## Die 20 Motive

### Bildungsgutschein und Agentur für Arbeit (7)

| Nr. | Dateiname | Motiv | Artikel | Alt-Text |
| --- | --- | --- | --- | --- |
| 1 | `ratgeber-bildungsgutschein-checkliste-abhaken.webp` | Eine Frau hakt am Schreibtisch auf einem Klemmbrett eine Liste mit fünf Kästchen ab; drei sind schon abgehakt. Daneben eine geschlossene Mappe und ein zugeklappter Laptop. | `bildungsgutschein-beantragen` | Eine Frau hakt auf einem Klemmbrett die Schritte einer Checkliste ab. |
| 2 | `ratgeber-beratungsgespraech-stellenanzeigen-zeigen.webp` | In einem neutralen Beratungszimmer legt ein Mann einer Beraterin ausgedruckte Stellenanzeigen vor und zeigt auf eine mit Textmarker markierte Stelle; die Beraterin sieht auf das Blatt. Beide sitzen sich am Tisch gegenüber, man sieht sie von der Seite. | `gespraech-arbeitsagentur-weiterbildung` | Ein Mann zeigt einer Beraterin markierte Stellenanzeigen. |
| 3 | `ratgeber-ablehnung-brief-lesen-notizen.webp` | Eine Frau liest am Küchentisch aufmerksam einen Brief; in der anderen Hand hält sie einen Stift über einem Notizblock, auf dem schon einige Zeilen stehen. Der geöffnete Umschlag liegt daneben, eine Tasse steht am Rand. | `bildungsgutschein-abgelehnt` | Eine Frau liest einen Brief und macht sich dazu Notizen. |
| 4 | `ratgeber-zwei-gutscheine-mappen-vergleichen.webp` | Ein Mann hält zwei gleich große Dokumentenmappen nebeneinander, eine blaue und eine grüne, und sieht abwägend von der einen zur anderen. Heller Flur oder Wohnraum, kein Schreibtisch. | `avgs-oder-bildungsgutschein` | Ein Mann vergleicht zwei verschiedenfarbige Mappen. |
| 5 | `ratgeber-weiterbildung-zuhause-haushaltsbuch.webp` | Ein Mann sitzt am Esstisch vor einem Haushaltsbuch mit Spalten und einem Taschenrechner; der Laptop mit einer geöffneten Lektion steht aufgeklappt zur Seite geschoben. Er trägt etwas in das Buch ein. | `weiterbildung-waehrend-arbeitslosigkeit` | Ein Mann führt am Esstisch ein Haushaltsbuch, daneben steht der Laptop mit dem Kurs. |
| 6 | `ratgeber-kuendigung-frist-kalender-markieren.webp` | Eine Frau steht an einem Wandkalender und umkreist mit einem roten Stift ein Feld; in der anderen Hand hält sie einen gefalteten Brief. Das Smartphone liegt griffbereit auf der Kommode darunter. | `kuendigung-erhalten-weiterbildung` | Eine Frau markiert mit einem Brief in der Hand einen Termin im Wandkalender. |
| 7 | `ratgeber-foerderwege-haftnotizen-ordnen.webp` | Eine Frau ordnet an einer Glaswand oder hellen Wand Haftnotizen in vier senkrechte Gruppen, jede Gruppe in einer eigenen Farbe; sie setzt gerade eine Notiz um. Man sieht sie von schräg hinten. | `weiterbildung-finanzieren-foerdermoeglichkeiten` | Eine Frau ordnet farbige Haftnotizen in vier Gruppen an einer Wand. |

### Förderung für Beschäftigte und Unternehmen (2)

| Nr. | Dateiname | Motiv | Artikel | Alt-Text |
| --- | --- | --- | --- | --- |
| 8 | `ratgeber-betrieb-weiterbildung-jahresplaner.webp` | Im Büro eines kleinen Betriebs stehen die Inhaberin und ein Mitarbeiter an einem Jahresplaner an der Wand; sie zeigt auf einen farbig markierten Zeitraum, er hält ein Tablet. Im Hintergrund Regale mit Ordnern, keine Werkstatt. | `qualifizierungschancengesetz-foerderung-arbeitgeber` | Eine Inhaberin und ein Mitarbeiter planen an einem Jahresplaner einen Zeitraum. |
| 9 | `ratgeber-ki-schulung-besprechungsraum.webp` | Drei Beschäftigte sitzen in einem kleinen Besprechungsraum vor einem Wandbildschirm; dieser zeigt eine neutrale Oberfläche mit einem Eingabefeld und Antwortblöcken aus grauen Balken. Eine Kollegin zeigt auf den Bildschirm, die anderen haben Notizbücher vor sich. | `ki-weiterbildung-fuer-beschaeftigte` | Drei Beschäftigte besprechen an einem Wandbildschirm das Ergebnis eines KI-Werkzeugs. |

### Die passende Weiterbildung finden (5)

| Nr. | Dateiname | Motiv | Artikel | Alt-Text |
| --- | --- | --- | --- | --- |
| 10 | `ratgeber-umschulung-weiterbildung-zeitstrahl.webp` | Ein Mann zeichnet mit Lineal und Stift auf einem großen Blatt zwei waagerechte Zeitstrahlen untereinander, einen kurzen und einen deutlich längeren, jeder mit einigen Markierungen. Von oben schräg gesehen, Hände und Blatt im Mittelpunkt. | `umschulung-oder-weiterbildung` | Ein Mann zeichnet einen kurzen und einen langen Zeitstrahl auf ein Blatt. |
| 11 | `ratgeber-vollzeit-teilzeit-tagesplaene-uhr.webp` | Eine Frau hält zwei Tagespläne nebeneinander: Auf dem einen ist der ganze Tag farbig gefüllt, auf dem anderen nur der Vormittag. Hinter ihr hängt gut sichtbar eine schlichte Wanduhr ohne Ziffern. | `vollzeit-oder-teilzeit-weiterbildung` | Eine Frau vergleicht einen ganztägig und einen halbtags gefüllten Tagesplan. |
| 12 | `ratgeber-virtuelles-klassenzimmer-gruppenansicht.webp` | Über die Schulter einer Teilnehmerin mit Headset sieht man einen großen Monitor: links eine geteilte Folie mit einem einfachen Diagramm, rechts eine Leiste mit sechs kleinen Videokacheln, in denen Personen nur unscharf zu erkennen sind. Sie hebt die Hand zur Maus. | `online-weiterbildung-ablauf` | Eine Teilnehmerin verfolgt am Monitor den Unterricht mit Folie und Videokacheln der Gruppe. |
| 13 | `ratgeber-wiedereinstieg-lernen-esstisch-familie.webp` | Eine Frau lernt am Esstisch am Laptop und schreibt in ein Heft. Im Hintergrund hängen Kinderzeichnungen am Kühlschrank, auf einem Stuhl liegt ein Kinderrucksack, am Tischrand ein paar Bausteine. Kein Kind im Bild. | `wiedereinstieg-nach-elternzeit-weiterbildung` | Eine Frau lernt am Esstisch am Laptop, im Hintergrund hängen Kinderzeichnungen. |
| 14 | `ratgeber-weiterbildung-ab-50-online-kurs.webp` | Ein Mann von etwa 55 Jahren mit grauem Haar und Lesebrille sitzt aufrecht und aufmerksam am Schreibtisch vor dem Laptop und notiert etwas in ein Notizbuch. Im Regal hinter ihm stehen Fachbücher und ein Ordner. | `weiterbildung-ab-50` | Ein Mann Mitte fünfzig nimmt am Laptop an einem Kurs teil und macht Notizen. |

### Berufsfelder und Fachthemen (6)

| Nr. | Dateiname | Motiv | Artikel | Alt-Text |
| --- | --- | --- | --- | --- |
| 15 | `ratgeber-buchhaltung-lernen-t-konten.webp` | Eine Frau übt Buchungen: Auf einem karierten Block hat sie mehrere T-förmige Konten gezeichnet und trägt etwas ein; daneben ein aufgeschlagenes Lehrbuch mit Tabellen und ein Taschenrechner. Keine Belege, keine Rechnungen. | `quereinstieg-buchhaltung-weiterbildung` | Eine Frau übt mit gezeichneten T-Konten und einem Lehrbuch das Buchen. |
| 16 | `ratgeber-quereinstieg-it-rechner-aufbauen.webp` | Ein Mann setzt an einem geöffneten Tischrechner ein Speichermodul oder eine Steckkarte ein; neben ihm liegen ein Schraubendreher und ein Netzwerkkabel, dahinter ein Laptop mit farbigen Codezeilen als Balken. | `quereinstieg-it-weiterbildung` | Ein Mann setzt ein Bauteil in einen geöffneten Rechner ein. |
| 17 | `ratgeber-projektmanagement-balkenplan-aufgabentafel.webp` | Ein Projektleiter steht an einer Tafel mit drei Spalten voller Karten und versetzt eine Karte in die nächste Spalte; auf einem großen Monitor daneben ist ein Balkenplan mit gestaffelten farbigen Balken zu sehen. Eine Kollegin sieht vom Tisch aus zu. | `projektmanagement-weiterbildung-scrum` | Ein Projektleiter versetzt eine Karte an einer Aufgabentafel, daneben zeigt ein Monitor einen Balkenplan. |
| 18 | `ratgeber-qualitaetsmanagement-audit-gespraech.webp` | Eine Auditorin mit Klemmbrett steht im Gespräch mit einem Mitarbeiter an dessen Arbeitsplatz in einem hellen Büro oder Lager; er zeigt ihr einen aufgeschlagenen Ordner mit einem Ablaufdiagramm aus Kästchen und Pfeilen. Kein Bauteil, kein Messwerkzeug. | `qualitaetsmanagement-weiterbildung` | Eine Auditorin lässt sich von einem Mitarbeiter einen Ablauf im Ordner zeigen. |
| 19 | `ratgeber-cad-zeichnung-modell-zwei-monitore.webp` | Ein Konstrukteur arbeitet an zwei Monitoren: Der linke zeigt eine zweidimensionale technische Zeichnung mit Maßlinien, der rechte dasselbe Teil als dreidimensionales Modell. Auf dem Tisch liegt ein großer, teils eingerollter Planausdruck. Kein Prototyp in der Hand. | `cad-weiterbildung-autocad-solidworks` | Ein Konstrukteur arbeitet an zwei Monitoren mit Zeichnung und 3D-Modell desselben Teils. |
| 20 | `ratgeber-deutsch-beruf-email-woerterbuch.webp` | Eine Frau schreibt am Laptop eine Nachricht, zu sehen als Textbalken in einem neutralen Fenster. Neben der Tastatur liegt ein aufgeschlagenes Wörterbuch, am Monitorrand kleben drei Haftnotizen, davor steht ein Karteikasten mit Karten. Sie arbeitet allein, ohne Headset. | `berufsbezogenes-deutsch-weiterbildung` | Eine Frau schreibt am Laptop eine Nachricht und schlägt im Wörterbuch nach. |

## Prüfung vor der Abgabe

- [ ] Genau 20 neue Dateien in `public/bilder/`, jede mit dem Namen aus der Tabelle.
- [ ] Jede Datei ist WebP, 1280 × 853 Pixel, zwischen 80 und 160 KB.
- [ ] Keine zwei Dateien sind identisch; keine bestehende Datei wurde verändert.
- [ ] Die zwanzig Bilder unterscheiden sich auf den ersten Blick: anderer Gegenstand, anderer Raum, andere Person. Lege sie als Übersicht nebeneinander und tausche jedes Bild aus, das einem anderen zu ähnlich ist.
- [ ] Kein neues Bild gleicht einem der Bilder aus dem Abschnitt „Abgrenzung“.
- [ ] Jedes Bild funktioniert beschnitten auf 2:1.
- [ ] Kein Behördenlogo, kein amtlicher Vordruck, keine lesbare Schrift, keine Zahlen, kein Geld, kein Herstellerlogo, kein Wahrzeichen.
- [ ] Kein Kind mit erkennbarem Gesicht; keine Darstellung von Krankheit.
- [ ] Hände, Stifte, Brillen und Gesichter ohne Bildfehler.
- [ ] Außer den 20 Bildern und `docs/bildredaktion.md` ist keine Datei geändert.

## Übergabe

Nenne nach der Abgabe den Branch und den Commit. Weicht ein Bild vom beschriebenen Motiv ab oder ließ sich ein Motiv nicht sauber erzeugen, schreibe das dazu. Claude prüft danach die Bilder, trägt die Zuordnung in `artikelMotive` in `src/lib/bilder.ts` ein und veröffentlicht.
