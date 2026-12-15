# Schlussmessung ES, FR, IT: Stand Dienstag, 15.12.2026, 21:42 Uhr

Teil W, §4 D. Gleicher Lauf wie am 06.12. (`launch-daniel-stand-2026-12-06-1600.md`): Admin API und echte
Storefront mit den Prüfungen aus Nachtrag 1, 5.2. Gemessen nach §4 A, §4 B und dem IT-Lauf von heute 21:20 bis
21:24 Uhr. Funde: `launch-daniel-stand-2026-12-15-2142.csv` (Semikolon, UTF-8, gleiche Spalten wie am 06.12., die
Vergleichsspalte heißt jetzt `vergleich_06_12`).

## Ergebnis in Kürze

**ES, FR und IT sind an allen aktiven Produkten und auf allen gemessenen Seiten übersetzt.** Die drei Sprachen
stehen gleich:

- **Fertig:** Theme-Sprachtexte (die 46 englischen Platzhalter sind übersetzt), Vorlagen, Produkte, Metafelder,
  Optionen, Kollektionen, Filter, Menüs, Seiten, Shop, Blog, Versandarten. Neu fertig seit 06.12.: die Metaobjekte
  (Feature-Blöcke, Fragen, Sets, Pflege-Texte) und die Alt-Texte der Bilder an aktiven Produkten.
- **An der Storefront:** Deutsche Reste auf ES, FR und IT sind nur noch 3 Alt-Texte auf der Startseite (06.12.:
  rund 2.000 deutsche Textstellen je Sprache). Englische Platzhalter: keine mehr.
- **Offen und gezählt: 63 Zeilen.** Sichtbar sind davon nur die 3 Alt-Texte der Startseite (im HTML, nicht als
  Fließtext).
  - Rang 1: 1 Zeile, das alte Vorlagenfeld der Trust-Kachel 4 (veraltet, mit Gedankenstrichen). Die Kachel zeigt
    an der Storefront inzwischen einen anderen, richtigen Text.
  - Rang 4: 62 Zeilen „fehlt (es, fr, it)“: 52 Alt-Texte der Kollektionsbilder, 3 Alt-Texte der Startseite, 7
    Felder an zwei Feature-Blöcken, die an keinem Produkt hängen.
- **In der Liste, zählen aber nicht:** die 5 Rechtstexte (nur geprüft, Befunde wie am 06.12.) und die
  Shop-Meta-Beschreibung, die am 11.12. um 20:42 Uhr fremd geändert wurde (liegt bei Leon).
- **Neue Fehler seit 06.12.:** keine. Die einzige neue Zeile ist die Shop-Meta-Beschreibung.

## Was gemessen wurde

| Teil | Umfang | Zeit |
|---|---|---|
| Admin API | alle übersetzbaren Felder: Theme, Produkte, Metafelder, Metaobjekte, Optionen, Kollektionen, Menüs, Filter, Seiten, Richtlinien, Shop, Bilder (58 Abfragen, gleicher Text wie am 03.12. und 06.12., Seiten frisch verkettet) | 21:32 bis 21:42 |
| Storefront DE, ES, FR, IT | 199 Adressen je Sprache: 16 feste Adressen (Startseite, Seiten, 6 Rechtstexte, Suche, Warenkorb, Blog, eine 404-Seite), /collections/all, 72 Kollektionen, 110 aktive Produkte; Desktop | 21:31 bis 21:46 |
| Storefront EN | dieselben 199 Adressen, nur zum Erkennen englischer Platzhalter | 21:32 bis 21:42 |

995 Seitenaufrufe, alle mit 200. Ausnahmen: die absichtlich falsche Adresse mit 404 (in allen fünf Sprachen) und
die deutsche Startseite einmal mit 304 (Inhalt vollständig da, 232 Texte). Keine Bot-Seiten („Verifying your
connection“), es musste nichts neu geladen werden. Am 06.12. waren es 205 Adressen, weil 116 Produkte aktiv waren.

Prüfungen nach 5.2 je vorhandener Übersetzung, wie am 06.12.: fremde Schriftzeichen, fehlende Platzhalter,
abweichende Zahlen, Zusagen ohne deutsches Gegenstück, falsche Ortsnamen, übersetzte Steuerwerte, deutsche Reste,
Gedankenstriche, Mailadressen. An der Storefront: Text auf ES, FR oder IT, der dem deutschen Text derselben Seite
gleicht (deutscher Rest) oder dem englischen (englischer Platzhalter).

## Abdeckung je Bereich (06.12. und 15.12.)

Gezählt wie am 06.12.: Felder mit sichtbarem deutschem Text; Produkte, Metafelder und Optionen nur an aktiven
Produkten. Handles, „Default Title“, reine Code-Werte und das Testmenü von Punkt 5 zählen nicht. ES, FR und IT
unterscheiden sich nur in den veralteten Zahlen. Neu aufgeteilt: Metaobjekte nach Text und Steuerwerten,
Alt-Texte nach Bildern und Kollektionsbildern.

| Bereich | Felder 06.12. | Felder 15.12. | übersetzt 06.12. | übersetzt 15.12. | veraltet 15.12. (ES / FR / IT) |
|---|---|---|---|---|---|
| Theme-Sprachtexte | 4.986 | 5.033 | 4.984 (davon 46 Englisch) | 5.033 | 0 |
| Texte der Vorlagen (Startseite, Produktseite) | 65 | 65 | alle | alle | 1 / 1 / 1 (06.12.: 16 / 13 / 16) |
| Produkte | 476 | 452 | alle | alle | 0 |
| Metafelder | 883 | 843 | alle | alle | 0 |
| Optionen | 128 | 122 | alle | alle | 0 |
| Optionswerte | 110 | 110 | alle | alle | 0 |
| Kollektionen, Filter, Menüs, Menüpunkte | 99 | 106 | alle | alle | 0 |
| Seiten (Titel, SEO) | 4 | 4 | 2 | 4 | 0 (06.12.: 1) |
| Richtlinien | 6 | 6 | 6 | 6 | 2 / 0 / 2 (wie 06.12.) |
| Shop (Meta-Beschreibung) | 0 | 1 | | 1 | 0 |
| **Metaobjekte, Text** | 1.687 | 1.687 | 11 | **1.612** | 0 (06.12.: 7) |
| Metaobjekte, Steuerwerte | 1.178 | 1.178 | 0 | 0 | 0 |
| **Alt-Texte der Bilder** | 1.099 | 1.099 | 0 | **889** | 0 |
| Alt-Texte der Kollektionsbilder | 52 | 52 | 0 | 0 | 0 |
| Blog | 1 | 1 | 1 | 1 | 0 |
| Versandarten | 4 | 4 | 4 | 4 | 0 |

- Weniger Felder bei Produkten, Metafeldern und Optionen: 110 statt 116 aktive Produkte.
- Theme-Sprachtexte: 47 neue Checkout-Schlüssel (`shopify.checkout.*`) und 1 neuer Schlüssel im Fuß, alle
  übersetzt; 1 Schlüssel entfallen. Nicht übersetzt ist nur `general.share_image` (ein Bildverweis, kein Text,
  zählt nicht).
- Kollektionen, Filter, Menüs: Kollektionen 73 auf 79 Felder, Menüpunkte 16 auf 17.
- Vorlagen, veraltet 1 / 1 / 1: das alte Feld der Trust-Kachel 4 (siehe Rang 1).
- Metaobjekte Text, 75 offen: 68 an den Entwürfen SOLM, STT und DGM-048 (bewusst offen), 7 an den Blöcken
  `ctl-sticky` und `ols-s11-b1`, die an nichts verknüpft sind (Rang 4).
- Metaobjekte Steuerwerte (layout, label, media_type, variant, media_side, overlay_theme, data, kategorie): richtig
  nicht übersetzt, die Storefront nimmt den deutschen Wert. Zusammen mit dem Text sind es 2.865 Felder wie am 06.12.
- Alt-Texte der Bilder, 210 offen: 200 an Bildern ohne Produkt (197 an der Storefront nicht gesehen, 3 auf der
  Startseite), 10 an Bildern, die nur an Entwürfen hängen.

**Je Sprache an der Storefront** (verschiedene Texte, die einem deutschen oder englischen Text derselben Seite
gleichen):

| | ES | FR | IT |
|---|---|---|---|
| deutsche Texte 06.12. | 2.000 | 1.935 | 1.996 |
| deutsche Texte 15.12. | 68 | 5 | 68 |
| davon echte Reste | 3 | 3 | 3 |
| englische Texte 06.12. | 39 | 60 | 40 |
| englische Texte 15.12. | 0 | 21 | 1 |
| davon echte Platzhalter | 0 | 0 | 0 |

- Deutsch, keine Reste: 57 Seitentitel „Serie …“ der Familien-Kollektionen (ES und IT richtig „Serie“), 6 Stellen
  in Rechtstexten (ES, IT), die Spannungen „3,7 V“ und „4,5 V“ (in allen Sprachen gleich).
- Englisch FR: „Page 1“ bis „Page 10“, „Collection:“, „Collections“, „8 modes“ und ähnliche (richtiges
  Französisch), 2 Stellen in Rechtstexten. IT: 1 Stelle in einem Rechtstext.
- Gedankenstriche an der Storefront (ES 8, FR 4, IT 8) und Platzhalter (je 2) stehen nur in Rechtstexten.

## Funde nach Rang (CSV)

| Rang | Inhalt | Zeilen | davon zählen | seit 06.12. |
|---|---|---|---|---|
| 1 | Rechtstexte, Trust-Leiste | 6 | 1 | unverändert (06.12.: 11) |
| 2 | keine | 0 | 0 | alle 62 erledigt |
| 3 | Shop-Meta-Beschreibung | 1 | 0 | neu (06.12.: 6, alle erledigt) |
| 4 | Alt-Texte, zwei Feature-Blöcke ohne Verknüpfung | 62 | 62 | unverändert (06.12.: 2.802) |
| | **Summe** | **69** | **63** | 06.12.: 2.881 |

Alle 62 Zeilen in Rang 4 sind „fehlt in allen drei Sprachen“. Falsch übersetzte Texte gibt es außerhalb der
Rechtstexte und des alten Trust-Felds keine mehr.

**Rang 1:**
- **Trust-Leiste, Kachel 4, Vorlagenfeld `subline`** (DE „Mo. bis Fr., 9 bis 16 Uhr“): ES, FR und IT veraltet,
  mit Gedankenstrichen zwischen Tagen und Uhrzeiten. Zählt, ist aber nicht mehr sichtbar: Die Kachel zeigt an der
  Storefront die Servicezeiten aus dem Sprachtext (Mo. bis Do. 8 bis 16:30 Uhr, Fr. 8 bis 13:30 Uhr), auf ES, FR
  und IT richtig.
- **Rechtstexte** (zählen nicht, nur geprüft, nichts geändert, alle unverändert seit 06.12.):
  - AGB: ES und IT veraltet; Platzhalter in eckigen Klammern in ES, FR und IT; deutsche Wörter in ES und IT; FR
    mit abweichender Mailadresse.
  - Datenschutzerklärung: deutsche Wörter in ES, FR und IT.
  - Impressum FR: Platzhalter („[Telephone]“, „[Registration Number …]“), „Kamer van Koophandel“ und „KVK“,
    abweichende Zahlen.
  - Versand ES und IT: Gedankenstriche.
  - Widerrufsbelehrung ES und IT: veraltet.

**Rang 3:**
- **Shop-Meta-Beschreibung** (zählt nicht): am 11.12. um 20:42 Uhr fremd geändert, in DE und allen Sprachen (nicht
  von uns). DE jetzt: „Lichterketten, Eisregen, Lichtervorhänge, Solarleuchten und Camping-Lichter von HeiPard.
  Licht für Weihnachten, Garten, Terrasse und unterwegs.“ ES, FR und IT sind übersetzt, IT schreibt noch „Catene di
  luci“ statt „catena luminosa“. Das Feld erscheint als Meta- und og:description auf allen Seiten ohne eigene
  Meta-Beschreibung. Der IT-Lauf von heute hat es nicht angefasst, die Entscheidung liegt bei Leon.

**Rang 4** (alle unverändert seit 06.12.):
- 52 Alt-Texte der Kollektionsbilder. ES, FR und IT fehlen an allen 52. Der deutsche Text ist bei 6 davon Englisch
  („LED String Lights“, „Christmas Tree Lights“, „Curtain“, „Icicle“, „Cluster“, „Net“), bei den übrigen 46 ein
  deutscher Satz (gegengelesen von der Asset-Instanz, 22:00 Uhr). An der Storefront nicht gesehen.
- 3 Alt-Texte von Bildern in Files, die an keinem Produkt hängen, aber auf der Startseite stehen (Hero und Story):
  Dateien 64418342306125, 66045477519693, 66895960408397. Auf ES, FR und IT steht der deutsche Alt-Text im HTML.
  Inhalt DE und EN kommt von der Asset-Instanz (Auftrag 41).
- 7 Felder an den Feature-Blöcken `ctl-sticky` (Titel, Text, Kicker) und `ols-s11-b1` (Titel, Text, Kicker,
  Alt-Text). Beide hängen an keinem Produkt und keinem Set (referencedBy leer) und sind an der Storefront nicht zu
  sehen.

## Seit 06.12. erledigt

2.734 der 2.881 Zeilen vom 06.12. sind erledigt, 79 entfallen, 68 unverändert offen.

| Rang | erledigt | Inhalt |
|---|---|---|
| 1 | 5 | Fuß FR „Bas-Rhin“, Story der Startseite, Trust-Leiste Kachel 1 und Kachel 3 (Titel und Unterzeile, die falsche Zusage „30 Tage Rückgabe“ ist weg) |
| 2 | 61 | 45 englische Platzhalter (Kopf und Fuß 15, Hilfe-Seite 30), ES „Multicolor“ mit fremden Schriftzeichen, Zeitband „Stunden an/aus“ (4), Fragen „mehr“ und „zwei“, Menüpunkt Icicle FR, Filter Material FR, Versandzeiten der Produktseite (3), SEO-Titel und SEO-Beschreibung der Hilfe-Seite, Überschrift Service im Fuß, Knopf der Story |
| 3 | 6 | Seitentitel Hilfe & Kontakt, Hero-Badge, Hero-Überschrift, Saison-Kicker, Story-Überschrift, Kicker „Passt dazu“ |
| 4 | 2.662 | Alt-Texte 1.340, Feature-Blöcke 942, Fragen 364, Pflege-Texte 9, Anlass-Kacheln 4 (jetzt richtig zugeordnet), Lieferumfang 3 (IT „Portabatterie“ statt „PortapBatterie“) |

Entfallen (79): 78 Zeilen an Entwürfen, bewusst offen (hp-solm-12m-ww 28, hp-dgm-048 26, hp-stt-050 19,
hp-ols-s17-16 5), und FR „Message“ bei `heipard.hilfe.nachricht` (richtiges Französisch; ES und IT sind
übersetzt).

## Hinweise zur CSV

- `vergleich_06_12`: „unverändert“ heißt, ES, FR und IT zeigen denselben Text wie in der Liste vom 06.12., „neu“
  heißt, die Zeile gab es am 06.12. nicht. „geändert“ kommt nicht vor.
- Spalte `hinweis`: Die 5 Rechtstexte und die Shop-Meta-Beschreibung beginnen mit „Zählt nicht als Fehler:“.
- Nicht in der CSV, wie am 06.12.: die Zeilen meines Testmenüs von Punkt 5, die zwei FR-Zahltreffer (hp-dct-200
  „quatre niveaux“, hp-ol-s11-50 „2 200 kelvins“, beide richtig übersetzt) und die Seitentitel „Serie …“.
- Neu nicht in der CSV:
  - Entwürfe SOLM, STT und DGM-048 (bewusst offen), dazu hp-ols-s17-16 (nicht aktiv, 5 Alt-Texte). Metaobjekte,
    die nur an diesen Entwürfen hängen (`solm-b1`, `stt-b1`, `dgm-w1-048-b1`, `dgm-w1-frage-3`), habe ich über
    referencedBy zugeordnet. `dgm-w1-frage-1` hängt auch am aktiven hp-dgm-002 und zählt normal mit.
  - FR „Message“ (siehe oben).
  - 8 Zeilen, die meine Handregeln vom 06.12. nach dem Schlüssel weiter markieren, obwohl der Wert inzwischen neu
    ist. Ich habe jede von Hand gelesen, alle sind richtig: Trust-Kachel 1 FR „Rapidement chez vous“, Filter FR
    „Matériau“, Zeitband an/aus (4 Zeilen: ES „apagado/encendido“, FR „d'arrêt/de marche“, IT „spento/acceso“),
    „Passt dazu“ (ES „Combina bien“, FR „À associer“, IT „Da abbinare“), Hero FR „Laissez votre monde …“. Sie
    stehen unter „erledigt“.
- Daniels Handübersetzungen (kat-led, hp-rpm-200 vom 11.12., 11:22 Uhr) bestehen alle Prüfungen, keine Zeile.
- Die vier Zeilen von Hand vom 06.12. (`heipard.hilfe.name`, IT-Lieferumfang „PortapBatterie“ an 3 Produkten) sind
  erledigt.

## Was das heißt

ES, FR und IT zeigen an der Storefront keine deutschen oder englischen Texte mehr, bis auf 3 Alt-Texte der
Startseite. Offen für den Launch bleiben die Rechtstexte ES, FR und IT und die Shop-Meta-Beschreibung, beide bei
Leon. FR „rouleau“ oder „bobine“ wartet auf Daniel und ist nicht Teil dieser Messung. Nach dieser Messung folgt die tägliche
Stichprobe nach §4 C.
