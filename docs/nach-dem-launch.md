# Nach dem Launch

**Stand:** Mittwoch, 16.12.2026, 20:40 Uhr (deutsche Zeit). Angelegt in Teil U, ergänzt mit Nachtrag 2, Teil V (Abschnitt 8) und Teil X (Abschnitt 9).

**Wozu:** Im Launch-Modus (Teil U) mache ich nur, was im Auftrag steht. Alles andere, was mir dabei auffällt, steht
hier, mit Fundstelle und Vorschlag. Nichts davon ist umgesetzt. Funde, die vor dem Launch wichtig sind, stehen
zusätzlich im Bericht `docs/heipard-teil-u-bericht.md` (Abschnitt „Für die Launch-Prüfung“).

## 1. Steuerwerte gehören nicht in übersetzbare Textfelder

**Fundstelle:** Teil U, Nachtrag Abschnitt 6 (Leon bittet um einen Vorschlag). Feldliste an die Asset-Instanz vom
04.12., 02:30.

**Befund:** Das Theme vergleicht Werte, die in Textfeldern stehen. Shopify bietet Textfelder in Translate & Adapt zur
Übersetzung an, und jede maschinelle Übersetzung (auch das automatische Nachfüllen) kann sie ändern. So geschehen bei
`heipard.familie` (03.12., „Tribunal Superior de Justicia“) und `heipard.dramaturgie` (04.12., „héroe“, „eroe“). Betroffen
sind:
- Produkt: `heipard.dramaturgie`, `heipard.familie`, `heipard.ausfuehrung`, `heipard.stromquelle`,
  `heipard.ip_schutzart`.
- Metaobjekt `feature_block`: `layout`, `variant`, `media_type`, `media_side`, `overlay_theme`, die Codes in `data`.
- Metaobjekt `product_question`: der Platzhalter `{lieferumfang}` in `antwort`.

**Vorschlag:** Codes in Feldtypen legen, die Shopify nicht übersetzt.
1. **Verweise statt Text** für Werte mit Anzeigenamen: `stromquelle`, `familie` und `ausfuehrung` werden
   `metaobject_reference` auf je eine kleine Metaobjekt-Definition (Handle = Code, z. B. `solar`, `netz`; Feld `name`
   übersetzbar). Das Theme vergleicht den Handle, er ist in jeder Sprache gleich. Search & Discovery kann nach
   Metaobjekt-Verweisen filtern und zeigt dann den übersetzten Namen. Das löst auch den Zielkonflikt bei
   `stromquelle` (Filter übersetzt, Vergleich sprachfest).
2. **Reine Codes ohne Anzeige** (`dramaturgie`, die Steuerfelder in `feature_block`): ebenfalls als Verweis oder als
   Zahl (`number_integer`, z. B. 1 = hero, 2 = standard, 3 = longtail). Zahlen und Verweise erscheinen in Translate &
   Adapt nicht.
3. **Übergang:** Das Theme liest zuerst das neue Feld und fällt auf das alte zurück. So kann die Asset-Instanz Familie
   für Familie umstellen, ohne dass eine Seite zwischendurch anders aussieht. Danach alte Felder leeren.
4. Bis dahin: nach jedem Übersetzungslauf die Wache aus Teil U (Nachtrag Abschnitt 5) laufen lassen.

## 2. `stromquelle` wird in der Sprache der Seite verglichen

**Fundstelle:** `snippets/heipard-fb-zeitband.liquid:24` (`== 'Solar'`), `snippets/heipard-fb-icon-grid.liquid:91-97`
(`contains 'solar' / 'batterie' / 'akku' / 'battery'`). Teil U, Nachtrag 1.2 (Zählung 04.12., 02:41).

**Befund:** FR „Solaire“ und IT „Solare“ treffen den Vergleich nicht. Das Zeitband fällt auf Timer zurück und
verschwindet ohne Timer-Dauer. Gemessen an hp-sblb-60l-ww-new: DE, EN und ES 10 Blöcke, FR und IT 9. ES „Batería“ und
IT „Batteria“ bekommen im Icon-Grid das Stecker-Symbol. Die Asset-Instanz legt Leon die Entscheidung vor.

**Vorschlag:** Lösung wie in Punkt 1 (Verweis mit Handle). Schneller Zwischenschritt, falls Leon die übersetzten Werte
behält: Das Theme erkennt die Stromquelle über eine Liste je Sprache in den Sprachdateien statt über feste Wörter.

**Stand 04.12. (Nachtrag 2):** Zwischenschritt vor dem Launch umgesetzt, aber mit der festen Tabelle im Snippet
`heipard-stromquelle-code` statt in den Sprachdateien (die würden übersetzt). Die Werte bleiben übersetzt, die
Asset-Instanz hält sie fest. Offen nach dem Launch bleibt der Umbau auf Verweise (Punkt 1).

## 3. Lieferumfang: „nicht enthalten“ nur auf Deutsch und Englisch erkannt

**Fundstelle:** `snippets/heipard-fb-lieferumfang.liquid:31-43`, `snippets/heipard-fb-fragen.liquid:26-56`.

**Befund:** Zeilen wie „Batterien nicht enthalten“ bekommen kein Häkchen und fehlen im `{lieferumfang}` der Fragen.
Erkannt werden nur „nicht enthalten“, „ohne “, „not included“, „without “. Sobald Daniel den Lieferumfang übersetzt,
bekommen „no incluido“, „non inclus“, „senza …“ ein Häkchen und stehen in der Antwort „Im Paket sind …“.

**Vorschlag:** Die Wendungen je Sprache in die Sprachdateien (z. B. `heipard.blocks.lieferumfang.ohne`), oder ein
eigenes Feld für nicht enthaltene Teile.

**Stand 04.12. (Nachtrag 2):** vor den Launch gezogen und umgesetzt, Wendungen aller fünf Sprachen im gemeinsamen
Snippet `heipard-lieferumfang-ohne` (nicht in den Sprachdateien). Nach dem Launch bleibt nur die Frage, ob ein eigenes
Feld für nicht enthaltene Teile besser ist.

## 4. Optionsnamen fest im Theme

**Fundstelle:** `snippets/heipard-fb-serienleiter.liquid:113-115`, `snippets/heipard-lichtfarbe.liquid:11`.

**Befund:** Die Serienleiste erkennt Maß und Lichtfarbe am Namen der Option in fünf Sprachen. Übersetzt jemand einen
Optionsnamen anders (z. B. „Couleur de la lumière“), erkennt das Theme ihn nicht mehr. Die zwei Listen weichen schon
voneinander ab („Light Color“ steht nur in der zweiten).

**Vorschlag:** Namen in die Sprachdateien oder die Option über ein Produkt-Metafeld (Position der Maß- und der
Lichtfarben-Option) bestimmen.

## 5. Kleinere Punkte

- **Leere Kollektionen `outdoor` und `camping`:** keine Produkte, nicht verlinkt (Weiterleitungen führen woandershin).
  Löschen oder befüllen. Fundstelle: Teil U 5.
  Leon am 16.12. (Teil X): `outdoor` bleibt unsichtbar und wird nicht gelöscht.
- **Toter Link der alten Seite:** `/produkt/klimaanlage-ot-ac-9000H/` (Fremdprodukt, schon vor dem Wechsel 404). Keine
  Weiterleitung. Fundstelle: `docs/data/launch-weiterleitungen.csv`.
- **`/shop` liefert Shopify selbst als Startseite aus:** Die Weiterleitung `/shop/` → `/collections/all` greift
  deshalb nicht, Besucher landen auf der Startseite (canonical `/`). Unschädlich. Fundstelle: Teil U 5.
- **Pfeil im Mega-Menü:** Der Auslöser hatte auf DE nie einen sichtbaren Pfeil (0 x 0 px), die Drehung beim Öffnen war
  also wirkungslos. Seit Nachtrag 2 haben alle Sprachen dieselbe feste Größe wie DE. Soll überall ein kleiner Pfeil
  sichtbar sein, ist das eine Zeile in `assets/heipard-header.css`, DE ändert sich dann sichtbar. Fundstelle: Nachtrag 2,
  Abschnitt 3.
- **IT-Lieferumfang „PortapBatterie“** an den vier BSL-Produkten (Tippfehler in der Übersetzung, Sache der
  Asset-Instanz). Fundstelle: Messung Nachtrag 2, Abschnitt 4.

## 6. Preise im Shop

**Fundstelle:** Nachtrag 2, Abschnitt 1.8 und 7 (Wunsch von Tyler, Shenzhen).

Shenzhen wünscht Preise im Shop. Leon hat entschieden: Der Showroom bleibt am Montag ohne Preise, Preise kommen mit
dem Verkaufsstart. Die Pflichtpunkte dafür stehen in `docs/projektstand.md` unter „Pflicht vor dem Ende des
Showroom-Modus“ (16 Varianten mit 0,00 € als Platzhalter, UK-Varianten von hp-dpt-300, Blocktexte DPM/DPT).

## 7. Bewertungen

**Fundstelle:** Nachtrag 2, Abschnitt 1.8 und 7 (Wunsch von Tyler).

- Shopifys eigene Bewertungs-App gibt es nicht mehr, es braucht eine Fremd-App.
- Bei den Bewertungen muss sichtbar stehen, ob und wie ihre Echtheit geprüft wird.
- Amazon-Bewertungen werden nur mit Leons ausdrücklicher Freigabe übernommen.
- Die Seite „Hilfe & Kontakt“ (QR-Code auf der Verpackung) bittet nie um Bewertungen (Amazon-Regel für Beileger).

## 8. Zurück, sobald die Entwürfe wieder aktiv sind

**Fundstelle:** Teil V, Abschnitt 6.4 und 6.5, Leons Entscheidung vom 10.12. (Punkte 2 und 3). Geschrieben am 10.12.
zwischen 12:16 und 12:17 Uhr. Alle Werte, vorher und nachher, stehen in `docs/data/teilv-ol25-dgm002.csv`. Der Rückweg
läuft über diese Liste.

**Warum:** Die Entwürfe gelten, bis Bild bzw. Karton da sind. Bis dahin sind hp-ol-25 und hp-dgm-002 die einzigen
aktiven Produkte an diesen Texten, und die Texte nennen nur ihre Werte aus den Metafeldern.

**Zurück, sobald OL-15, OL-75 und OL-100 wieder aktiv sind** (Set `ol` hängt auch an hp-ol-15, hp-ol-15-g, hp-ol-75
und hp-ol-100):

| Wo | Feld | heute (seit 10.12.) | zurück auf DE | zurück auf EN |
|---|---|---|---|---|
| Set `ol` | heading | Gemütliches Licht für drinnen und draußen | Gemütliches Licht in vier Längen | Cozy light in four lengths |
| Block `ol-b1` | body, 2. Satz | An 12 m hängen 25 Birnen. | Je nach Länge trägt sie 15 bis 100 Birnen. | Depending on the length, it carries 15 to 100 bulbs. |
| Block `ol-b2` | kicker | Zwölf Meter Licht | Vier Längen | Four lengths |
| Block `ol-b2` | title | Lang genug für Balkon und Terrasse | Die richtige Länge für deinen Platz | The right length for your spot |
| Block `ol-b2` | body | Die Birnen verteilen sich auf 12 m, insgesamt misst die Kette 15 m. | Ein kleiner Balkon braucht weniger Kette als eine große Terrasse. Es gibt sie mit 15, 25, 75 und 100 Birnen. | A small balcony needs shorter string lights than a large terrace. They come with 15, 25, 75 and 100 bulbs. |
| hp-ol-25 | `heipard.fragen` | ol-frage-2, ol-frage-3 | ol-frage-1 wieder an den Anfang | |

Den ersten Satz von `ol-b1` lässt der Rückweg, wie er ist. Zuerst DE schreiben, dann EN mit dem neuen Digest
registrieren. Gibt es dann schon ES, FR oder IT an diesen Feldern, gelten sie danach als veraltet.

**Zurück, sobald DGM-048 wieder aktiv ist** (Frage hängt auch an hp-dgm-048):

| Wo | Feld | heute | zurück auf DE | zurück auf EN |
|---|---|---|---|---|
| Frage `dgm-w1-frage-1` | antwort | 70 LEDs. | Je nach Produkt 48 oder 70 LEDs. | Depending on the product, 48 or 70 LEDs. |

**Weiterleitung:** `/products/hp-ol-15-g` zeigt vorübergehend auf `/products/hp-ol-25`. Zurück auf `/products/hp-ol-15`,
sobald hp-ol-15 aktiv ist (UrlRedirect 1118212686157).

## 9. Suche nach Bedeutung findet auch Unsinn

**Fundstelle:** Teil X, Abschnitt 3 (Durchgang am 16.12.). Leon am 16.12. (Punkt 6): nach dem Launch.

**Befund:** Die Suche im Shop zeigt auch bei Unsinnswörtern Produkte.
- „xqzvwk“, „qqqqqq“ und „blablubb“ zeigen immer dieselben 5 Produkte: hp-uct-200-eu, hp-dpm-300, hp-dpt-300,
  hp-ucp-200 und hp-rmp-180.
- „refrigerator“ findet in EN 10 Produkte, „nevera“ in ES 12, „frigorifero“ in IT 6, „kühlschrank“ in DE keines.
- In den Feldern dieser Produkte steht nichts dazu. Es ist Shopifys Suche nach Bedeutung, nicht das Theme.

**Vorschlag:** In Search & Discovery nachsehen, ob sich die Suche nach Bedeutung abschalten oder enger stellen lässt.
Danach dieselben Wörter in allen 5 Sprachen noch einmal suchen. Gibt es keine solche Einstellung, bleibt es bei
Shopifys Verhalten: Die Suchseite zeigt dann Produkte statt „keine Treffer“.

## 10. Lange Seitentitel in ES, FR und IT

**Fundstelle:** Teil X, Lauf 7 (17.12.). Leon am 18.12. (Punkt 3): eigener Lauf nach dem Launch, vorher nichts ändern.

**Befund:** In der Lesung vom 17.12. um 13:50 Uhr waren 224 von 330 Seitentiteln in ES, FR und IT länger als
60 Zeichen (ES 78, FR 82, IT 64). Meist sind es übersetzte SEO-Titel, die dem langen deutschen SEO-Titel folgen. Lauf 6
und 7 haben nur die Fälle aus Leons Entscheidungen gekürzt. Auch der FR-Titel von hp-wwf-180 hat 91 Zeichen
(Grenze 90).

**Vorschlag:** Ein eigener Lauf nach dem Titelmuster in `docs/projektstand.md`: zuerst fällt die Anzahl weg, dann das
Maß. Liste vorher mit allen Titeln und Längen, Rückweg, Schreibzeit mit der Asset-Instanz abstimmen. Beim Schreiben
von `seo.title` die Meta-Beschreibung mitschicken, sonst wird sie geleert.
