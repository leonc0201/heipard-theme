# Nach dem Launch

**Stand:** Freitag, 04.12.2026, 03:00 Uhr (deutsche Zeit). Angelegt in Teil U.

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

## 3. Lieferumfang: „nicht enthalten“ nur auf Deutsch und Englisch erkannt

**Fundstelle:** `snippets/heipard-fb-lieferumfang.liquid:31-43`, `snippets/heipard-fb-fragen.liquid:26-56`.

**Befund:** Zeilen wie „Batterien nicht enthalten“ bekommen kein Häkchen und fehlen im `{lieferumfang}` der Fragen.
Erkannt werden nur „nicht enthalten“, „ohne “, „not included“, „without “. Sobald Daniel den Lieferumfang übersetzt,
bekommen „no incluido“, „non inclus“, „senza …“ ein Häkchen und stehen in der Antwort „Im Paket sind …“.

**Vorschlag:** Die Wendungen je Sprache in die Sprachdateien (z. B. `heipard.blocks.lieferumfang.ohne`), oder ein
eigenes Feld für nicht enthaltene Teile.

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
- **Toter Link der alten Seite:** `/produkt/klimaanlage-ot-ac-9000H/` (Fremdprodukt, schon vor dem Wechsel 404). Keine
  Weiterleitung. Fundstelle: `docs/data/launch-weiterleitungen.csv`.
- **`/shop` liefert Shopify selbst als Startseite aus:** Die Weiterleitung `/shop/` → `/collections/all` greift
  deshalb nicht, Besucher landen auf der Startseite (canonical `/`). Unschädlich. Fundstelle: Teil U 5.
