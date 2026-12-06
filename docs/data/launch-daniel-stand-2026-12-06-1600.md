# Schlussmessung ES, FR, IT: Stand Sonntag, 06.12.2026, 16:00 Uhr

Nachtrag 1, Abschnitt 5 und Nachtrag 3, Abschnitt 3.6. Lauf über Admin API und echte Storefront mit den Prüfungen
aus Nachtrag 1, 5.2, wie bei Daniels Liste (`launch-daniel-es-fr-it.md`). Funde: `launch-daniel-stand-2026-12-06-1600.csv`
(Semikolon, UTF-8, gleiche Spalten wie Daniels Liste, dazu `vergleich_05_12`).

## Ergebnis in Kürze

**Keine der drei Sprachen ist fertig übersetzt.** ES, FR und IT stehen gleich:

- **Fertig:** Theme-Sprachtexte (bis auf die 46 englischen Zeilen unten), Produkte (Titel, Beschreibung, SEO),
  Metafelder, Optionen, Kollektionen, Filter, Menüs.
  Die 47 veralteten Produktbeschreibungen und 3 SEO-Beschreibungen sind erneuert.
- **Nicht übersetzt (Translate & Adapt hat sie bis 16 Uhr nicht angefasst):**
  - Feature-Blöcke, Fragen, Sets und Pflege-Texte (Metaobjekte): von 2.865 Feldern je Sprache 11 übersetzt, genau
    wie am 03.12.
  - Alt-Texte der Bilder: 1.099 Felder, je Sprache 0 übersetzt.
  - An der Storefront heißt das: Auf ES, FR und IT stehen die Feature-Sektion, die Fragen und die Pflege-Texte auf
    Deutsch (2.000 Textstellen auf ES, 1.935 auf FR, 1.996 auf IT, fast alle in der Feature-Sektion).
- **Handarbeit, die der Lauf nicht macht (wie erwartet):** die 46 englischen Platzhalter-Zeilen (Kopf 14, Fuß 1,
  Hilfe-Seite 31) stehen unverändert auf Englisch, dazu die falschen und veralteten Texte unten.
- **Neue Fehler seit Samstag:** keine.

## Was gemessen wurde

| Teil | Umfang | Zeit |
|---|---|---|
| Admin API | alle übersetzbaren Felder: Theme, Produkte, Metafelder, Metaobjekte, Optionen, Kollektionen, Menüs, Filter, Seiten, Richtlinien, Bilder (58 Abfragen, gleicher Text wie am 03.12., Seiten frisch verkettet) | 16:03 bis 16:12 |
| Storefront DE, ES, FR, IT | 205 Adressen je Sprache (Startseite, 116 Produkte, 72 Kollektionen, Seiten, 6 Rechtstexte, Suche, Warenkorb, Blog, eine 404-Seite), Desktop | 16:01 bis 16:18 |
| Storefront EN | dieselben 205 Adressen, nur zum Erkennen englischer Platzhalter | 16:04 bis 16:14 |

1.025 Seitenaufrufe, alle mit 200, nur die absichtlich falsche Adresse mit 404.

Prüfungen nach 5.2 je vorhandener Übersetzung: fremde Schriftzeichen, fehlende Platzhalter, abweichende Zahlen,
Zusagen ohne deutsches Gegenstück, falsche Ortsnamen, übersetzte Steuerwerte, deutsche Reste, Gedankenstriche, Mail-
adressen. An der Storefront: Text auf ES, FR oder IT, der dem deutschen Text derselben Seite gleicht (deutscher
Rest) oder dem englischen (englischer Platzhalter).

## Abdeckung je Bereich (03.12. und 06.12.)

Gezählt sind Felder mit sichtbarem deutschem Text an aktiven Produkten. Handles, „Default Title“ und reine Code-Werte
zählen nicht. ES, FR und IT unterscheiden sich nur in den veralteten Zahlen.

| Bereich | Felder | übersetzt 03.12. | übersetzt 06.12. | veraltet 06.12. (ES / FR / IT) |
|---|---|---|---|---|
| Theme-Sprachtexte | 4.986 | 4.961 | 4.984 (davon 46 Englisch) | 0 |
| Texte der Vorlagen (Startseite, Produktseite) | 65 (03.12.: 67) | alle | alle | 16 / 13 / 16 |
| Produkte | 476 | 476 | 476 | 0 (03.12.: 49) |
| Metafelder | 883 | 883 | 883 | 0 |
| Optionen | 128 | 128 | 128 | 0 |
| Kollektionen, Filter, Menüs, Menüpunkte | 99 | 99 | 99 | 0 |
| Seiten (Titel, SEO) | 4 | 2 | 2 | 1 (Seitentitel Hilfe & Kontakt); SEO-Titel und SEO-Beschreibung der Hilfe-Seite fehlen |
| Richtlinien | 6 | ES 5, FR 3, IT 5 | 6 | 2 / 0 / 2 |
| **Metaobjekte (Blöcke, Fragen, Sets, Pflege)** | **2.865** | **11** | **11** | 7 |
| **Alt-Texte der Bilder** | **1.099** | **0** | **0** | 0 |

Menüs ohne die 3 Menüs und 13 Menüpunkte meines Testmenüs von Punkt 5 (nicht verlinkt, kann weg).

## Funde nach Rang (CSV)

| Rang | Inhalt | Zeilen | seit 05.12. |
|---|---|---|---|
| 1 | Rechtstexte, Trust-Leiste, falsche Zusagen, Ortsnamen | 11 | 8 unverändert, 3 Rechtstexte neu gefasst (Fehler bleiben) |
| 2 | Navigation, Knöpfe, Kopf und Fuß, Hilfe-Seite, Filter, Versandzeiten | 62 | unverändert |
| 3 | Titel und SEO-Titel | 6 | unverändert |
| 4 | Blöcke, Fragen, Pflege-Texte, Alt-Texte, Anlass-Kacheln, Lieferumfang | 2.802 | 2.800 unverändert, 2 Zeilen vam-frage-1 (siehe unten) |
| | **Summe** | **2.881** | |

Davon „fehlt in allen drei Sprachen“: 2.792 Zeilen (Rang 2: 4, Rang 4: 2.788).

**Rang 1, alle weiter offen:**
- **Rechtstexte:**
  - AGB ES und IT veraltet und mit Platzhaltern in eckigen Klammern, FR ein fremder Text.
  - Impressum FR mit „[Telephone]“ und „Kamer van Koophandel“.
  - Widerrufsbelehrung ES und IT veraltet.
  - Datenschutzerklärung mit deutschen Resten.
  - Versand ES und IT mit Gedankenstrichen.
  - Neu gefasst am 04.12. zwischen 13:05 und 13:09 Uhr (Zeitstempel der API): Datenschutzerklärung FR,
    Widerrufsbelehrung FR, Versand ES, FR, IT. Das ist die offene Frage an Leon, wer die Rechtstexte übersetzt hat.
- **Trust-Leiste:**
  - Kachel 3 verspricht auf ES, FR und IT weiter „30 Tage Rückgabe, ohne Wenn und Aber“.
  - Kachel 4 hat Gedankenstriche („Lu–Vi 9–16 h“).
  - Kachel 1 FR „J'arrive tout de suite“.
- **Story der Startseite** und **Fuß FR:** „Bas-Rhin“ statt Niederrhein, Story mit Zusagen ohne deutsches
  Gegenstück.

**Rang 2 bis 4, sichtbar und falsch (nicht nur fehlend):**
- ES „Multicolor彩在线“ (fremde Schriftzeichen) bei `heipard.blocks.farbwechsel.multi`, 2 Produktseiten.
- Zeitband „Stunden an/aus“: ES „horas restantes“, FR „heures d'utilisation“, FR und IT brechen ab.
- Menüpunkt Icicle FR „Glace“, Filter Material FR „Matériel“, Kicker „Passt dazu“ unvollständig, Hero FR
  „Lâche ton monde“.
- **Anlass-Kacheln der Startseite (Rang 4, aber sichtbar falsch):**
  - Die alten Übersetzungen passen zu anderen Kacheln: „Gartenparty“ zeigt „Navidad/Noël/Natale“,
    „Weihnachten“ zeigt „Jardín y balcón“, „Camping & Unterwegs“ zeigt „Boda y fiesta“.
  - „Gemütlicher Abend“ zeigt auf ES und IT „Camping“.
- Versandzeiten der Produktseite ES und IT mit Gedankenstrichen („1–3 días“).
- Hilfe-Seite: Seitentitel veraltet („Contacto“, „Contact“, „Contatti“), SEO-Titel und SEO-Beschreibung fehlen.
- Pflege-Texte: 7 von 9 veraltet.

## Seit Daniels Liste vom 05.12. erledigt

- 47 Produktbeschreibungen und 3 SEO-Beschreibungen: veraltet, jetzt vom Lauf erneuert. Die Prüfung nach 5.2 findet
  darin keinen Fehler. Zwei Zahl-Treffer in FR (hp-dct-200 „quatre niveaux“, hp-ol-s11-50 „2 200 kelvins“, „cinq
  guirlandes“) sind richtig übersetzt und nicht in der CSV.
- `heipard.kontakt.zeiten`: ES, FR und IT unverändert richtig, keine Zeile mehr nötig.
- 13 Alt-Text-Zeilen entfallen, weil die Bilder an keinem Produkt mehr hängen oder umgestellt sind. Übersetzt ist dort
  nichts.

## Hinweise zur CSV

- `vergleich_05_12`: „unverändert“ heißt, ES, FR und IT zeigen denselben Text wie in Daniels Liste vom 05.12.
- Die 46 englischen Platzhalter stehen als Sprachschlüssel (Rang 2, Bereiche „neue Sprachschlüssel“), nicht als
  „Nur an der Storefront“.
- Vier Zeilen aus Daniels Liste finden die Prüfregeln nicht, ich habe sie von Hand gegen den heutigen Wert geprüft
  (`vergleich_05_12` = „unverändert (von Hand geprüft)“): `heipard.hilfe.name` steht in ES, FR und IT auf „Name“,
  der IT-Lieferumfang heißt an 3 Produkten weiter „PortapBatterie“.
- `vam-frage-1` (Frage und Antwort) erscheint wieder in der Liste, weil sie im Shop besteht. Sie ist seit dem 04.12.
  nicht auf der Seite (bis zu Tylers Antwort). Der Treffer an der Storefront ist dieselbe Frage an anderen Produkten.
- Nicht in der CSV: die Zeilen meines Testmenüs (16) und die Seitentitel „Serie …“ der Familien-Kollektionen, die auf
  ES und IT richtig „Serie“ heißen.

## Was das für Montag heißt

ES, FR und IT zeigen auf jeder Produktseite den großen Teil der Inhalte auf Deutsch, dazu Englisch in Kopf und
Hilfe-Seite und die Fehler aus Rang 1. Ohne Fertig-Meldung von Daniel ist keine der drei Sprachen launchfertig. Den
Lauf nach Nachtrag 3, 3.4 mache ich je Sprache, sobald die Fertig-Meldung kommt.
