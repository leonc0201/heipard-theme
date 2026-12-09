# Teil V: Bericht

**Stand:** Mittwoch, 09.12.2026, 21:25 Uhr (deutsche Zeit).
**Auftrag:** `heipard-theme-auftrag-teil-v.md`. Heute Abschnitt 3, 4 und 2, bis Freitag 5 und 6.
**Vor jedem Schreibzugriff:** Shop-Name geprüft, jedes Mal „HeiPard“. Vor jedem Commit `git pull` und Theme Check.

## Abschnitt 3: Gedankenstriche in den Rechtstexten

**Vorher:** 17 Stellen in DE und EN (Liste `docs/data/teilv-rechtstexte-striche.md`, Commit `e9dd5d1`, vor dem Schreiben):
- DE: Datenschutzerklärung 4 (drei Einschübe, „Stephanstraße 14 – 16“), AGB 3 (zwei Einschübe, „- im Folgenden:
  Anbieter -“), Kontaktinformationen 5 Zeiten „08:00 - 16:30“ und „08:00 - 13:30“.
- EN: dieselben Stellen in Datenschutzerklärung und Kontaktinformationen.
- Zusätzlich gefunden: Versand EN „1–3“ und „3–10 working days“ (DE schreibt dort schon „1-3“) und ein unsichtbarer
  HTML-Kommentar „HEIPARD – LEGAL TEXTS – ENGLISH (EN)“ am Anfang von drei EN-Texten.
- Nicht geändert: Ergänzungsstriche („Liefer- und Rechnungsadressen“), Bindestriche in Wörtern, Adressen, Links,
  Zahlungsarten. Impressum und Widerrufsbelehrung DE haben keinen Strich, AGB EN auch nicht.

**Sicherung:** alle sechs Richtlinien DE und EN vollständig in `docs/data/teilv-rechtstexte-vorher/` (Commit `e9dd5d1`).
Die neuen Fassungen liegen in `docs/data/teilv-rechtstexte-neu/` (Commit `97044dd`). Ein Skript hat nur die Stellen
der Liste ersetzt und jede Stelle gezählt. Der Vergleich alt gegen neu zeigt nur diese Stellen.

**Geschrieben und geprüft (EN):**

| Rechtstext | Sprache | Uhrzeit | Prüfung |
|---|---|---|---|
| Versand | EN | 20:56 | zurückgelesen, Zeichen für Zeichen gleich der Datei, nicht veraltet |
| Widerrufsbelehrung | EN | 20:57 | zurückgelesen, Zeichen für Zeichen gleich der Datei, nicht veraltet |

Alle anderen Richtlinien in DE und EN sind danach unverändert (Zeichen für Zeichen gegen die Sicherung).

**Offen, bei Leon:** Die deutschen Texte kann ich nicht schreiben. Shopify lehnt `shopPolicyUpdate` ab, dem Connector
fehlt die Berechtigung `write_legal_policies`. Geändert wurde dabei nichts. Den Weg über eine Bulk-Mutation sperrt der
Connector, den habe ich nicht weiter versucht. Leon fügt die drei Dateien im Admin ein (Anleitung in
`teilv-rechtstexte-striche.md`, vier Schritte je Text). Danach vergleiche ich DE Zeichen für Zeichen, trage EN für
Datenschutz, AGB und Kontakt mit dem neuen Digest ein und lese DE und EN auf der Storefront.

**ES, FR, IT:** nicht angefasst. In Daniels Liste steht, dass Datenschutz, AGB und Kontakt nach Leons Änderung als
veraltet gelten.

**Rückweg:** DE mit den Dateien aus `teilv-rechtstexte-vorher/` im Admin. EN mit `translationsRegister` und dem Text
aus `teilv-rechtstexte-vorher/<TYP>_en.html`.

## Abschnitt 4: Falsche Zusagen auf ES, FR und IT

**Vorher** (Liste `docs/data/teilv-zusagen-es-fr-it.md`, Commit `db519d5`, vor dem Schreiben):
- Trust-Leiste Kachel 3: „30 días de derecho de devolución / Sin peros“, „Droit de retour de 30 jours / Sans aucune
  hésitation“, „30 giorni di diritto di reso / Senza se e senza ma“. DE: „Lichterketten & Solarleuchten / Für drinnen
  und draußen“.
- Story der Startseite: alte Übersetzung mit „Bajo Rin“, „Bas-Rhin“, „Basso Reno“, der Zusage „jede Kette wird
  geprüft“ und (ES, IT) „der Service spricht deine Sprache“. Der deutsche Text sagt das alles nicht.
- Markenzeile im Fuß: FR „du Bas-Rhin“ (Elsass), ES „del Bajo Rin“, IT „dal Basso Reno“ ohne Land.
- Trust-Leiste Kachel 1 FR „J'arrive tout de suite“ („Ich komme sofort“), ebenfalls Rang 1 in Daniels Liste.

**Nachher** (16 Felder, 21:02 Uhr, `translationsRegister` mit dem Digest des deutschen Textes):
- Kachel 3: „Guirnaldas de luces y lámparas solares / Para interior y exterior“, „Guirlandes lumineuses et lampes
  solaires / Pour l'intérieur et l'extérieur“, „Catene luminose e lampade solari / Per interni ed esterni“.
- Story: Überschrift und Text sind die Übersetzung des heutigen deutschen Textes („Licht, das Abende länger macht.“).
- Fuß: „del Bajo Rin (Alemania)“, „du Rhin inférieur (Allemagne)“, „dal Basso Reno (Germania)“, Rest unverändert.
- Kachel 1 FR: „Rapidement chez vous“.
- Begriffe wie in den Produkttiteln der Sprache, Anrede wie bisher in diesen Feldern (ES und IT du, FR Sie).
- Kachel 4 (Servicezeiten) nicht nötig: Der Block zeigt seit 05.12. den Schlüssel `heipard.kontakt.zeiten`.

**Prüfung:** API zurückgelesen, alle 16 Felder gleich der Liste und nicht veraltet. Storefront ES, FR, IT, Desktop
(1440) und mobil (390): Startseite (Trust-Leiste, Story), Produktseite `hp-npt-210` und Fuß zeigen die neuen Texte.
Kein Treffer für „30 días“, „30 jours“, „30 giorni“, „Bas-Rhin“, „Sin peros“, „hésitation“, „senza se“, „J'arrive“
und keine Gedankenstriche in diesen Bereichen. Layout ohne Überlauf, der längere spanische Titel bricht mobil um.

**Daniels Liste:** Eintrag „gesetzt, bitte prüfen“ oben in `launch-daniel-es-fr-it.md`.

**Rückweg:** `translationsRegister` mit den Werten „vorher“ und den Digests aus `teilv-zusagen-es-fr-it.md`.

## Abschnitt 2: Menü und Kategorien deutsch

**Vorher** (Liste `docs/data/teilv-menue.md` und Schnappschuss `teilv-menue-vorher.json`, Commit `228fdf7`, vor dem
Schreiben): Die sechs Unterpunkte unter „Lichterketten“ und die sechs Kollektionen hießen auch auf DE englisch
(„LED String Lights“, „Christmas Tree Lights“, „Curtain“, „Icicle“, „Cluster“, „Net“). SEO-Titel der Kollektionen leer.
ES, FR und IT mit wörtlichen Übersetzungen wie „Carámbano“, „Glace“, „Ghiacciolo“ oder „Clúster“.

**Nachher** (21:08 bis 21:11 Uhr):
- Menü DE: LED-Lichterketten, Für den Weihnachtsbaum, Lichtervorhänge, Eisregen, Cluster-Lichterketten, Lichternetze.
  `menuUpdate` mit allen IDs, die übrigen Punkte unverändert mitgeschickt.
- Kollektionen DE: LED-Lichterketten, Lichterketten für den Weihnachtsbaum, Lichtervorhänge, Eisregen-Lichterketten,
  Cluster-Lichterketten, Lichternetze, dazu SEO-Titel nach der Liste. Handles gleich, SEO-Beschreibung weiter leer.
- EN: Oberpunkt „Fairy lights“ bleibt, darunter LED String Lights, Christmas Tree Lights, Curtain Lights, Icicle
  Lights, Cluster Lights, Net Lights. Kollektionen gleich.
- ES, FR, IT: Begriffe wie in den Produkttiteln der Sprache (zum Beispiel „Lluvia de hielo“, „Pluie de glace“,
  „Pioggia di ghiaccio“). Oberpunkt nur in IT angepasst („Catene luminose“ statt „Catene di luci“).
- Zusätzlich zum Auftrag: SEO-Titel in EN, ES, FR und IT. Sonst zeigt der Tab dort den deutschen SEO-Titel.
- 73 Übersetzungen (25 Menüpunkte, 48 Kollektionen) mit dem Digest des neuen deutschen Werts.
- 21:11 Testmenü `zz-menuetest-punkt-5` gelöscht. Das Vorschau-Theme #200475672909 zeigt im Kopf jetzt das
  Standardmenü, es bleibt bis zu Leons Freigabe.

**Prüfung:** API zurückgelesen, alle Werte gleich der Liste, nichts veraltet, nicht berührte Punkte unverändert.
Storefront in DE, EN, ES, FR und IT: Mega-Menü am Desktop, Menü mobil, Kollektionsseite und die Tab-Titel der sechs
Seiten zeigen die neuen Namen (Auswahl der Aufnahmen in `docs/data/teilv-menue/`).

**Offen (Daniel, Rang 2):** Die Unterzeilen im Mega-Menü (`heipard.mega_menu.*`) sind auf ES, FR und IT weiter
englisch. Nach den Entwürfen der Asset-Instanz zeigt das Mega-Menü 43 Produkte bei LED-Lichterketten und 5 bei
Eisregen.

**Daniels Liste:** Eintrag „gesetzt, bitte prüfen“ oben in `launch-daniel-es-fr-it.md`.

**Rückweg:** über `teilv-menue.md` (Abschnitt Rückweg) und `teilv-menue-vorher.json`.
