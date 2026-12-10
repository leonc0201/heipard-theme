# Teil V: Bericht

**Stand:** Donnerstag, 10.12.2026, 13:02 Uhr (deutsche Zeit). Abschnitte 2, 3 (EN), 4 und 6.4/6.5 abgenommen.
Neu am 10.12.: Glossar für Abschnitt 5 (`docs/data/glossar-es-fr-it.md`, Commit `def4fd2`). Leons Punkte 2 bis 4
stehen unten bei Abschnitt 6.4/6.5. Abschnitt 6.1 und 6.2 erledigt, 6.3 bis auf die Meta-Description (Vorschlag bei
Leon). Abschnitt 5 (Übersetzungstest OLG) geschrieben und geprüft, Ergebnis unten.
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

## Abschnitt 6, Punkt 4 und 5: Prüfung nach den Entwürfen (vorgezogen)

**Ausgangslage:** Die Asset-Instanz hat am 09.12. um 20:49 Uhr hp-ol-15, hp-ol-75, hp-ol-100, hp-solm-12m-ww,
hp-vit-864l-eu-1 und hp-dgm-048 auf Entwurf gesetzt. Im Shop jetzt 110 aktiv, 9 Entwurf (dazu die älteren
hp-ol-15-g, hp-ols-s17-16, hp-stt-050). Geprüft per API und auf der Storefront um 21:20 Uhr, nur gelesen.

| Bereich | Ergebnis |
|---|---|
| Kollektionen | Keine zeigt ein Entwurfsprodukt, keine ist leer. Lichterketten 97, LED-Lichterketten 43, Eisregen 5, Solar & Garten 11, Weihnachten 52, Motif Lights 9, alle 110. Die Familien-Kollektion `familie-solm` ist leer, sie wird nur intern für die Serienleiste genutzt |
| Menüs | `main-menu` verlinkt nur Kollektionen, alle mit Produkten. Fuß und Kundenkonto ohne Produktlinks |
| Startseite | 6 Produkt- und Kollektionslinks, alle 200 |
| Serienleisten | OL, VIT und SOLM haben nur noch ein aktives Modell, die Leiste fällt dort weg (hp-ol-25, hp-vit-586l-eu-1). Keine Leiste zeigt ein Entwurfsprodukt, alle Links 200 (Stichprobe hp-ol-30, hp-ols-s11-16) |
| Weiterleitungen Teil U 5 | Die 10 Weiterleitungen auf Produktseiten zeigen auf aktive Produkte (API), die auf Kollektionen auf Kollektionen mit Produkten. Seiten, Rechtstexte und Startseite sind von Entwürfen nicht betroffen. Stichprobe von 7 auf der Storefront mit 200 |
| Weiterleitung älter | `/products/hp-ol-15-g` zeigt auf `/products/hp-ol-15`, das jetzt Entwurf ist: **404** |
| Kettenplan hp-npt-210 | Alle drei Farben Flächenplan „3 m breit, 2 m hoch“, Desktop und mobil. Warmweiß und Weiß mit „210 Lichtpunkte“, Multicolor ohne, weil dort `led_anzahl` fehlt |
| Kettenplan hp-rpm-200 | 20 m: „20 m Lichterkette, 20 m gesamt, 200 Lichtpunkte, 10 cm Abstand“. 40 m: „40 m Lichterkette, 40 m gesamt, 400 Lichtpunkte“, ohne Abstand, weil `birnenabstand_cm` an der Variante fehlt. Kein „ca.“, beide richtig |

Aufnahmen und Messdaten in `docs/data/teilv-entwuerfe/`.

**Fehlende Werte am Kettenplan:** Die Asset-Instanz ergänzt `led_anzahl` (Multicolor) und `birnenabstand_cm` (40 m)
nicht, weil der Beleg nicht eindeutig ist (NPT: Hauptbild 210, A+-Modul 200 LEDs; RPM-400: keine Quelle). Liegt bei
Leon, Asset-Bericht `reports/nach-dem-launch.md` Abschnitt 7. Die zwei Befunde unten gibt sie ebenfalls an Leon weiter.

**Texte, die jetzt nicht mehr stimmen** (gefunden beim Durchsehen aller Feature-Texte und Fragen):

| Wo | Feld | Text heute | Vorschlag |
|---|---|---|---|
| hp-ol-25, Set `ol` | Überschrift | Gemütliches Licht in vier Längen | Gemütliches Licht für drinnen und draußen |
| hp-ol-25, Block `ol-b1` | Text, 2. Satz | Je nach Länge trägt sie 15 bis 100 Birnen. | An 12 m hängen 25 Birnen. |
| hp-ol-25, Block `ol-b2` | Titel und Text | Die richtige Länge für deinen Platz / Ein kleiner Balkon braucht weniger Kette als eine große Terrasse. Es gibt sie mit 15, 25, 75 und 100 Birnen. | Lang genug für Balkon und Terrasse / Die Birnen verteilen sich auf 12 m, insgesamt misst die Kette 15 m. |
| hp-ol-25, Frage `ol-frage-1` | Antwort | Es gibt sie mit 15, 25, 75 oder 100 Birnen. | Frage aus der Liste von hp-ol-25 nehmen (nur eine Ausführung) |
| hp-dgm-002, Frage `dgm-w1-frage-1` | Antwort | Je nach Produkt 48 oder 70 LEDs. | 70 LEDs. |

Am 09.12. nicht geschrieben, Frage an Leon.

### Nachtrag 10.12.: Leons Entscheidungen umgesetzt

**Leon:**
- Die Entwürfe gelten, bis Bild bzw. Karton da sind.
- Die Texte gehen trotzdem jetzt live, DE und EN, nur mit Werten aus den Metafeldern.
- Die Weiterleitung zeigt vorübergehend auf hp-ol-25.
- Die Asset-Instanz setzt die zwei fehlenden Kettenplan-Werte.

**Wer hängt an den Texten** (API, vor dem Schreiben):
- Set `ol`, `ol-frage-1` und `ol-frage-2`: hp-ol-25 (aktiv) und die Entwürfe hp-ol-15, hp-ol-15-g, hp-ol-75, hp-ol-100.
- `ol-frage-3`: dieselben ohne hp-ol-15-g.
- Die Blöcke `ol-b1`, `ol-b2` und `ol-r1` stecken nur im Set `ol`.
- Die Szenen `ola-g40-r2` und `ola-g40-r3` stecken auch in `ol-g40` und `ola-g40`, haben aber keine Zahlen und bleiben.
- `dgm-w1-frage-1`: hp-dgm-002 (aktiv) und der Entwurf hp-dgm-048. Das Set `dgm-w1` hängt nur an hp-dgm-002.

Aktiv ist also je Text genau ein Produkt, und die neuen Texte passen zu ihm.

**Werte aus den Metafeldern von hp-ol-25:**
- `beleuchtete_laenge_m` 12,0
- `gesamtlaenge_m` 15,0
- `led_anzahl` 25
- `einsatzbereich` „Innen & Außen“
- `anzahl_leuchtmodi` 3: passt zu `ol-frage-3`, die bleibt.

**Wert an hp-dgm-002:** `led_anzahl` 70.

**Zusätzlich zum Vorschlag:** Der Kicker von `ol-b2` hieß „Vier Längen“. Jetzt heißt er „Zwölf Meter Licht“, EN
„Twelve meters of light“.

**Liste vor dem Schreiben:** `docs/data/teilv-ol25-dgm002.csv` (Commit `0445982`). Sie enthält je Feld vorher,
nachher und den neuen DE-Digest.

**Geschrieben** (Shop-Name vorher jedes Mal „HeiPard“):

| Uhrzeit | Was | Ergebnis |
|---|---|---|
| 12:16 | DE: `ol` heading, `ol-b1` body, `ol-b2` kicker, title und body, `dgm-w1-frage-1` antwort | ohne Fehler. Die 6 Digests vom Server sind gleich den berechneten |
| 12:16 | EN, dieselben 6 Felder, mit dem neuen DE-Digest | ohne Fehler, keines veraltet |
| 12:17 | hp-ol-25 `heipard.fragen`: `ol-frage-1` entfernt | ohne Fehler, abgesichert über den Digest des alten Werts |
| 12:17 | Weiterleitung `/products/hp-ol-15-g`: Ziel `/products/hp-ol-25` statt `/products/hp-ol-15` | ohne Fehler |

ES, FR und IT hatten an diesen Feldern keine Übersetzung. Sie zeigen den neuen deutschen Text, wie vorher den alten.

**Storefront** (12:18 bis 12:19 Uhr, hp-ol-25 und hp-dgm-002, in fünf Sprachen, Desktop 1440 und mobil 390):
- In keiner Ansicht steht noch eine alte Fassung, an hp-ol-25 stehen die fünf neuen Texte.
- hp-ol-25 zeigt 2 Fragen (Strom, Leuchtmodi). hp-dgm-002 antwortet „70 LEDs.“
- Blockzahl überall 6, wie vorher.
- Der Kettenplan von hp-ol-25 sagt dasselbe wie die Texte: 12 m Lichterkette, 15 m gesamt, 25 Lichtpunkte.
- Die Weiterleitung `/products/hp-ol-15-g` endet mit 200 auf `/products/hp-ol-25`, auch unter `/en` und `/fr`.
- Aufnahmen in `docs/data/teilv-entwuerfe/` (`ol25_*`).

Nebenbei gesehen: Die Fragen von hp-ol-25 und hp-dgm-002 sind auf ES, FR und IT deutsch. Sie haben dort keine
Übersetzung, das war vorher schon so. Das gehört zum Übersetzungstest und Leons Entscheidung danach.

**Kettenplan nach den zwei Werten der Asset-Instanz** (gesetzt 12:10, Storefront 12:14 Uhr, Desktop und mobil):
- hp-npt-210 Multicolor zeigt jetzt „210 Lichtpunkte“.
- hp-rpm-200 40 m zeigt „10 cm Abstand“.
- Die anderen drei Varianten sind unverändert.
- Aufnahmen `plan_*_1214.png`.

**Für die Zeit nach dem Launch:** Die alten Fassungen DE und EN, die Fragenliste und das alte Ziel der Weiterleitung
stehen in `docs/nach-dem-launch.md`, Abschnitt 8. Sie gelten als „zurück, sobald OL-15/75/100 bzw. DGM-048 wieder
aktiv“.

**Rückweg:** über `docs/data/teilv-ol25-dgm002.csv`.
1. DE mit `metaobjectUpdate` auf den Wert in der Spalte `vorher`.
2. EN mit `translationsRegister` und dem Digest des alten DE-Werts.
3. `heipard.fragen` mit allen drei Fragen.
4. Weiterleitung zurück auf `/products/hp-ol-15`.

## Abschnitt 6, Punkt 1 und 2: dpm-b2 und Camping

**Liste vor dem Schreiben:** `docs/data/teilv-restpunkte-6.csv`, je Feld vorher, nachher und der neue DE-Digest.

| Uhrzeit | Was | Vorher | Nachher |
|---|---|---|---|
| 12:25 | `dpm-b2` body DE | … Es gibt sie mit 300 LEDs auf 30 m oder 600 LEDs auf 60 m. | … Es gibt sie von 30 m mit 300 LEDs bis 80 m mit 800 LEDs. |
| 12:25 | `dpm-b2` body EN, mit dem neuen DE-Digest | keine Übersetzung | … They come in lengths from 30 m with 300 LEDs to 80 m with 800 LEDs. |
| 12:25 | Kollektion `camping`, Quelle von Hand | keine Quelle, 0 Produkte | hp-cl-1-eu und hp-cl-2-eu |

Shop-Name vorher jedes Mal „HeiPard“, alle drei ohne Fehler. `outdoor` bleibt bis nach dem Launch, wie im Auftrag.

**Storefront** (12:26 bis 12:27 Uhr, fünf Sprachen, Desktop 1440 und mobil 390):
- hp-dpm-300 zeigt auf DE und EN den neuen Satz, 7 Blöcke wie vorher. ES, FR und IT zeigen den deutschen Satz,
  dort gab es keine Übersetzung.
- `/collections/camping` zeigt in allen fünf Sprachen hp-cl-1-eu und hp-cl-2-eu.
- Beide Kacheln der Startseite (Bento „Camping & Outdoor“, Anlässe „Camping & Unterwegs“) führen auf
  `/collections/camping`, Antwort 200.
- Aufnahmen in `docs/data/teilv-entwuerfe/` (`r6_*`).

**Befunde, nicht geschrieben, Frage an Leon:**
1. Die Frage `dpm-frage-1` nennt in der Antwort nur 30 und 60 m. Vorschlag: „30 m mit 300 LEDs, 40 m mit 400 LEDs,
   60 m mit 600 LEDs und 80 m mit 800 LEDs.“
2. Auf der Startseite in ES, FR und IT sind Übersetzungen veraltet und sichtbar:
   - Hero-Badge „Temporada 2026 — recién llegado“, „Saison 2026 — fraîchement arrivée“, „Stagione 2026 — appena
     arrivato“. DE sagt „Weihnachten 2026“. Dazu der Strich U+2014 und eine Aussage, die DE nicht macht.
   - Kicker der Saison-Sektion: ES „Temporada“, IT „Stagione“, DE „Advent & Weihnachten“.
   - Die vier Anlässe sind verschoben. DE: Gartenparty, Weihnachten, Gemütlicher Abend, Camping & Unterwegs. ES:
     Navidad, Jardín y balcón, Camping, Boda y fiesta. FR und IT ebenso, nur FR „Soirée douillette“ passt. Dadurch
     steht auf der Camping-Kachel ES „Boda y fiesta“, FR „Mariage & Fête“, IT „Matrimonio e festa“.

**Rückweg:**
1. `dpm-b2` DE mit `metaobjectUpdate` auf den Wert in der Spalte `vorher`.
2. EN mit `translationsRemove`, Schlüssel `body`, Sprache `en`.
3. Camping mit `collectionUpdate` und `sourcesToDelete` [`gid://shopify/CollectionConditionsSource/56892621133`].

## Abschnitt 6, Punkt 3: Startseite

**Vorher** (Storefront 12:30 Uhr): Die Startseite hat kein `og:image` und keine Meta-Description.
- `og:description` und `twitter:description` sagen nur „HeiPard“.
- Die Shop-Felder `meta_title` und `meta_description` sind leer, in DE wie in EN.
- Im Theme gab es kein Feld für ein Bild für soziale Medien. Dawn nimmt `page_image`, auf der Startseite ist das leer.
- Die Admin-API kann weder das Bild aus den Shop-Einstellungen noch die Meta-Description der Startseite setzen.

**Bild für soziale Medien** (Commit `7f64f0e`, live 12:35 Uhr, MD5 der drei Dateien gleich Git):
- In den Theme-Einstellungen gibt es jetzt unter „Soziale Medien“ das Feld „Bild für soziale Medien“ (`share_image`).
- Gesetzt ist es auf das Hero-Bild `HOME-03_Bento_gross_Party_Terrasse.webp` (5504 × 3072). Im Tag steht es 1200 px
  breit.
- `snippets/meta-tags.liquid` nimmt zuerst das Bild der Seite (Produkt, Kategorie mit Bild, Beitrag), sonst dieses.
- Leon kann es im Theme-Editor tauschen. Setzt er später im Admin ein Bild unter Onlineshop, Einstellungen, geht das
  vor, weil es als `page_image` ankommt.
- Theme Check vorher und nachher 1 Fehler, 14 Warnungen.

**Nachher** (Storefront 12:36 Uhr):
- Startseite DE, EN, ES, FR und IT: `og:image` mit dem Hero-Bild, 1200 × 670. Das Bild antwortet mit 200.
- Auch `/pages/help` und `/collections/camping` zeigen es, weil sie kein eigenes Bild haben.
- hp-ol-25 zeigt weiter sein eigenes Galeriebild (2048 × 2048).
- Kein „Liquid error“ auf den 8 geprüften Seiten.

**Meta-Description, Vorschlag an Leon** (nur Aussagen, die auf der Startseite und in den Kategorien stehen):

| | Text | Zeichen |
|---|---|---|
| DE | Lichterketten, Eisregen, Lichtervorhänge, Solarleuchten und Camping-Lichter von HeiPard. Licht für Weihnachten, Garten, Terrasse und unterwegs. | 143 |
| EN | String lights, icicle lights, curtain lights, solar lights and camping lights from HeiPard. Light for Christmas, the garden, the patio and on the go. | 149 |

Belege: die Kategorien Lichterketten, Eisregen-Lichterketten, Lichtervorhänge, Solar & Garten und Camping, die
Hero-Unterzeile („Lichterketten, Solarlaternen und Camping-Lichter“) und die Anlässe (Gartenparty, Weihnachten, Camping
& Unterwegs).

Leon trägt DE im Admin ein: Onlineshop, Einstellungen, Titel und Meta-Beschreibung der Startseite. EN setze ich danach
mit seinem OK per `translationsRegister` an der Shop-Ressource (Schlüssel `meta_description`) mit dem neuen DE-Digest.
Translate & Adapt füllt fehlende Sprachen maschinell nach. ES, FR und IT prüfe ich deshalb danach mit.

**Rückweg:** `git revert 7f64f0e`. Damit sind Feld und Snippet wie vorher, und die Startseite hat wieder kein `og:image`.

## Abschnitt 5: Übersetzungstest OLG

Ausführlich für Leon und Daniel in `docs/data/uebersetzung-test-olg.md`: Beispiele mit je 15 Zeilen pro Sprache, Zahlen,
Dauer und die Schätzung für alle 2.865 Felder.

**Vorher** (API-Lesung 12:37 Uhr, Asset-Instanz Lesung w1 12:37 bis 12:40 Uhr):
- Auf den 8 OLG-Produkten waren Sets, Blöcke und Fragen in ES, FR und IT leer. Die Storefront zeigte dort DE.
- Der Pflege-Text `kat-christmas-tree-lights` hatte eine veraltete Fassung vom 27.11., mit Netzteil am Fuß des Baums und
  FR mit „tu“.

**Geschrieben** (Liste `docs/data/uebersetzung-test-olg.csv` vorher committet, 5e090b5; Shop-Name 12:40:59 „HeiPard“):
- 18 Metaobjekte: 3 Sets, 11 Blöcke, 3 Fragen, 1 Pflege-Text.
- 55 Felder je Sprache, 165 Werte, je 1 Aufruf translationsRegister mit DE-Digest, 12:41:26 bis 12:44:11 Uhr.
- Keine userErrors. Die Asset-Instanz war vorher und nachher informiert.

**Nachher:**
- Gegenlesung über die API, 12:44 Uhr: 165 von 165 gleich der Liste, nicht veraltet.
- Asset-Instanz, Lesung w2 12:46 bis 12:49 Uhr:
  - zwischen w1 und w2 genau diese 165 Änderungen, sonst keine;
  - Steuerwerte gleich DE (dramaturgie und familie je 476, ausfuehrung 48), Stromquelle 460 von 460;
  - ihre 135 Galerie-Alt-Werte unverändert.
- Storefront 12:53 bis 12:58 Uhr, 8 Produkte in DE, ES, FR und IT, Desktop und mobil, also 64 Seiten:
  - Blockfolge, Bildseite, Kettenplan, Symbolleiste und Serienleiste wie DE;
  - alle Soll-Texte sichtbar, Fragen und Pflege vollständig;
  - kein deutscher Rest in der Feature-Sektion.
- Galerie-Alt der Asset-Liste: ES, FR, IT je 34 von 34. An die Asset-Instanz gemeldet um 12:54 Uhr.
- Prüfungen aus Nachtrag 1, 5.2: 0 Funde.
- Belege: `docs/data/uebersetzung-test-olg-belege/`.
- Glossar berichtigt: 3 IT-Einträge hatten den typografischen Apostroph, laut Abschnitt 3 gilt in IT der gerade.
  Die geschriebenen Werte waren schon richtig.

**Befunde außerhalb des Tests** (Theme-Sprachtexte, die ich nicht ändere; Einzelheiten in der Testdatei):
- FR duzt in 5 Theme-Texten.
- IT „catena di luci“ statt „catena luminosa“ in Theme-Texten, im Lieferumfang von hp-olg-200m und im Titel von
  hp-olg-100.
- IT „30 fino a 100 m“ in der Serienleiste.

**Rückweg:** `docs/data/uebersetzung-test-olg-rueckweg.json`. Darin stehen 18 Aufrufe translationsRemove für genau
die geschriebenen Schlüssel in es, fr und it. Die alte Pflege-Fassung stellt das nicht wieder her. Sie steht für
diesen Fall in derselben Datei.
