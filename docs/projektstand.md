# HeiPard — Projektstand & Einstieg (START HIER)

Kurzer Einstieg für eine frische Session (egal welcher Rechner). Verbindliche Regeln: **`../CLAUDE.md`**.
Vor jeder Session: **`git pull --ff-only`** (Daniel arbeitet parallel).

## Aktueller Stand (Stand 2026-10-19)

- **Theme:** komplett — Startseite, Header/Footer (Lichtschalter, DE/EN), PDP, Kollektionsseite, Saison-Block.
- **Taxonomie:** neu aufgebaut — **11 Smart Collections** (regelbasiert über `kat-`Tags) + **Mega-/Dropdown-Menü**.
  Solar-Doppelweg (`kat-stringlights` + `kat-solar`). Details: `heipard-taxonomie.md`.
- **Produkt-Import Welle 1:** **85 Produkte als Draft** angelegt (89 SKUs, 4 Varianten-Gruppen). Bilder rehosted,
  Metafelder `stromquelle`/`lichtfarbe` gesetzt. Details + todo-Listen: `heipard-import-welle1.md`.
- **Produkt-Import Welle 1b** (2026-10-02): 36 neue Produkte und 42 Varianten an bestehenden Produkten,
  Bericht `heipard-import-welle1b-bericht.md`. **Seit 2026-10-05 sind alle 119 Produkte aktiv** im Onlineshop
  (Shop weiter passwortgeschützt, nicht auf der Shop-App).
- **Produkt-Import Welle 2:** vorbereitet, **wartet auf Go** — batchweise mit Leons Kontrolle. Plan +
  Extraktions-Methodik + Batch-Gruppierung: `heipard-welle2-plan.md`.
- **PDP Feature-Baukasten:** Blöcke über Metaobjekte (`feature_set` → `feature_block`), Familien teilen ein Set.
  Seit 2026-10-01 Ausbau nach `heipard-block-vokabular.md` in drei Stufen. **Stufe 1 fertig:** Kettenplan,
  Zeitband, Serienleiter, Text schmal, Steuerung (Dimmregler + Modi), Icon-Grid aus Metafeldern, drei
  Dramaturgie-Vorlagen (`heipard.dramaturgie`), Referenz-Set OL-G40 an `hp-ol-30`/`hp-ol-50`.
  **Stufe 2 fertig:** Hotspot, Lieferumfang, Schieber Aus/An, Kelvin-Skala, Nachweise, Kennzahl, Fragen
  (Metaobjekt `product_question`, Metafelder `fragen`, `ce_kennzeichnung`, IP45 in der Auswahlliste).
  **Stufe 3 fertig:** Sequenz, Farbwechsel (Überblendung und RGB-Regler), Zäsur, B2 mit Variante sticky.
  Damit sind alle 20 Block-Typen umgesetzt. Offen sind Inhalte (Bilder, Texte, Fragen) je Familie.
  **Seit 2026-10-01 gilt:** leere Dramaturgie = `longtail`, die generischen Fallback-Blöcke im
  Produkt-Template sind geleert, Familien-Kollektionen (`familie-…`) sind ausgeblendet (Liste, noindex,
  Sitemap über `seo.hidden`), OL-G40 ist mit Bildern, Texten und Fragen befüllt.
  Anleitung: `heipard-feature-baukasten.md`.
- **Feature-Sets Welle 2** (2026-10-21): 11 Sets für die zehn Welle-2-Familien, 40 Blöcke, 38 Fragen,
  Familien-Kollektionen für alle zehn Codes; zweiter Durchlauf mit Schieber-, Hotspot- und Kategoriebildern
  erledigt (HOME-11 live seit 21.10., 17:12 Uhr), offen DFM_B2_01. Neues PDP-Layout live seit 21.10.:
  Sektionskopf aus dem Set, schmale Blöcke paarweise, Daten-Zone mit Technischen Details (Tabelle aus Metafeldern)
  und Installation & Pflege (Metaobjekt je kat-Tag), die Aufklapper in der Kaufbox entfallen. Bericht `heipard-feature-sets-welle2-bericht.md`.
  **Durchlauf 3** (2026-10-22): 19 der 20 Produkte auf hero (DGM Long-Tail bis zu den Hermes-Bildern), neue
  Schieber, CTL-Farbwechsel, fünf Hotspots, Sticky-B2 bei DCT und NPT. **Welle-2-Texte** (2026-10-22): Titel,
  Beschreibung, subtitle und Meta-Description an allen 20 Produkten geschrieben und live geprüft.
  **Abschluss** (2026-10-23): SEO-Titel an allen 20, CTL in zwei Sets (WW/MC mit Farbwechsel, M mit Steuerung),
  Hotspots nur mit belegten Funktionen, Lieferumfang-Zeilen „nicht enthalten"/„ohne" ohne Häkchen. Welle 2 ist
  bis auf die Hermes-Bilder abgeschlossen.
- **Welle 1 Grundausbau** (2026-11-03): alle 97 Welle-1-Produkte (48 Familien) mit eigenem Set, 38 Standard
  und 10 Long-Tail, 126 Blöcke (B1 Kategoriebild, B2 Text mit leerem Bild, R1), 350 Metafelder (`familie`,
  `dramaturgie`, `lieferumfang`, Fachwerte), 149 Fragen, 46 Familien-Kollektionen; Hauptbilder RSP/RFM korrigiert,
  hp-stt-050 Entwurf. Leons Nachtrag am selben Tag: WWF Standard mit Szenen-B2, BSM Long-Tail, B1 RTM/TPM/RFM nach
  Sichtung, BSL „Batterien nicht enthalten“. **Fassung 07.11.:** echte Bilder aus Auftrag 16 in allen Sets (B1 21:9,
  B2 16:9, kein KAT-Platzhalter außer OLS-S11), `feature_b1`/`feature_b2` an 90 Produkten (neue Definitionen),
  Kollektionsbilder an 44 Familien, 36 Blocktexte an die Motive angepasst, eigenes Set `dgm-w1-048`, Lichtfarbe
  hp-ols-s17-16-eu. **Nachtrag 08.11.:** DGM-002 auf Standard mit B2 und Zeitband; RSP und WBF nach dem Test
  zurück auf Long-Tail (kein Timer-Wert), ihre B2-Blöcke sind vorbereitet. **Nachtrag 09.11.:** Nachzügler-Bilder
  eingesetzt (OL-S11 und OLS-S11 B1, OL-ST38 B2, DGM B1, Sticky VIT und OLAS14), drei B1-Texte an die Motive,
  `fernbedienung` an RSP. **Nachtrag 10.11.:** Set-Überschrift DGM-002 „Lichtspiralen für Weg und Beet“,
  Kollektionsbilder OL-S11/OLS-S11, `fernbedienung` an hp-ol-st38-25, -30, -50 und hp-ol-s11-50. Offen:
  hp-dgm-048, `fernbedienung` hp-dgm-002 (Shenzhen). Bericht `heipard-welle1-grundausbau-bericht.md`.
- **Feature-Sektion dichter, Schritt A** (2026-11-10, Auftrag `heipard-theme-auftrag-featuresektion-dichte.md`):
  Kaufbox-Kacheln nur mit Wert (kein [TBD]), Serie nur gleiche Bauart (Familie und Stromquelle), Icon-Grid bis vier
  Kacheln in fester Reihenfolge, Long-Tail mit B2 bei gesetztem `feature_b2` (Limit 4; RSP und WBF), R1 mit
  optionalem Bild (Block-Bild oder `feature_r1`, im Shop noch keins). Commits `a7d0a9f`, `79892b2`, `621f3ad`,
  `d0ff77f`, `bfb0605`. Bericht `heipard-featuresektion-dichte-bericht.md` mit den Listen für Schritt B.
  Am Abend Icon-Grid-Reihenfolge nach Leon: Timer, Dimmbar, Koppelbar, Leuchtmodi, Fernbedienung, Lichtpunkte,
  Schutzart, Lichtfarbe, Stromquelle (`dbe55bd`).
- **R1-Bilder, Schritt B** (2026-11-16, Auftrag `heipard-theme-auftrag-r1-bilder.md`): R1-Bilder aus Auftrag 18 an
  39 Familien und 87 Seiten (Block-Bild plus `feature_r1`; DGM-002 nur Metafeld), Bild rechts gegenüber B2, Alt-Text
  aus der Datei (`6d1dee2`), Limits unverändert. Acht Familien ohne R1-Block (fehlender R1-Text). Lichtfarbe
  hp-wbf-210 gesetzt. Bericht `heipard-r1-bilder-bericht.md`.
  Am Abend R1 mit Szenentext (kein Fakt) für BAUM-PEC, BAUM-PVC, BSX, DPT, FXF, TPM, VAM, WBF, DE und EN
  (Bericht Abschnitt 9).
  Alt-Text auf `/en/`: Blockfeld `alt` (übersetzbar) an 156 Blöcken, DE/EN aus Files, Theme `f586ffd`
  (Bericht Abschnitt 10). Am 17.11. EN an den 27 übrigen Blöcken (Bericht Abschnitt 11), damit alle
  Feature-Bilder auf `/en/` mit englischem Alt.
- **Showroom-Modus** (2026-11-16, Auftrag `heipard-theme-auftrag-showroom-modus.md`): Theme-Schalter
  `showroom_mode` (Standard an) blendet Preise, Warenkorb und Kauf aus, Kaufbox mit Hinweis und Kontakt-Button,
  `/cart` Hinweisseite, JSON-LD ohne `offers`. Commits `058c578`, `37fa17a`, `64ac89a`. Bericht
  `heipard-showroom-modus-bericht.md`. Nachtrag 17.11. (`4540112`): „Featured collection“ auf `/cart` im
  Showroom-Modus aus, Titel deutsch mit Übersetzung.
- **PDP-Galerie** (2026-10-19): Vorschaubilder als Spalte links, Farbfilter über `heipard.galerie_medien`,
  live geprüft. Details im Abschnitt „PDP-Galerie" unten.

## Gedruckte Adressen

Diese Adressen stehen gedruckt auf Verpackungen (QR-Code aus Shenzhen) und dürfen **nie ins Leere führen**.

| Adresse | führt heute auf | Weiterleitung | seit |
|---|---|---|---|
| `heipard.com/help` | Seite „Hilfe & Kontakt“ (`/pages/contact`, Vorlage `page.contact`, Sektion `heipard-hilfe`) | URL-Weiterleitung `/help` → `/pages/contact`, ID in `docs/data/launch-weiterleitungen.csv` | Teil U, Nachtrag 2 (Dezember 2026) |

Regeln:
- `/help` wird **nie gelöscht**. Zieht die Seite um, ändert sich nur das Ziel der Weiterleitung.
- Den Handle `contact` nicht ändern, ohne vorher das Ziel von `/help` umzustellen (auch Showroom-Kasten und
  Warenkorb-Hinweis zeigen auf diese Seite).
- Nach jeder Änderung `heipard.com/help` in allen veröffentlichten Sprachen aufrufen.

## Pflicht vor dem Ende des Showroom-Modus

- [ ] **Preise für 16 Varianten ohne Preis** (angelegt 22.11.2026 von der Asset-Instanz, Auftrag 30, Abschnitt 3). Sie stehen auf
  0,00 € als Platzhalter, Bestand 0, nicht kaufbar. Im Showroom ist der Preis unsichtbar (geprüft Teil J, 1.9.2). Ohne
  Showroom würde 0,00 € angezeigt. Vor dem Abschalten des Showroom-Modus jeden Preis setzen:
  - hp-ucp-200: HP-UCP-200W (Kaltweiß / 3 x 2 m), HP-UCP-200M (Multicolor / 3 x 2 m), HP-UCP-300 (Warmweiß / 3 x 3 m),
    HP-UCP-300W (Kaltweiß / 3 x 3 m), HP-UCP-300M (Multicolor / 3 x 3 m)
  - hp-uct-200-eu: HP-UCC-300 (Warmweiß / Kupferdraht / 3 x 3 m), HP-UCC-300W (Kaltweiß / Kupferdraht / 3 x 3 m)
  - hp-dpm-300: HP-DPM-400 (Warmweiß / 40 m), HP-DPM-400M (Multicolor / 40 m), HP-DPM-800 (Warmweiß / 80 m),
    HP-DPM-800M (Multicolor / 80 m)
  - hp-dpt-300: HP-DPT-800 (80 m / Warmweiß), HP-DPT-200 (20 m / Warmweiß), HP-DPT-200M (20 m / Multicolor),
    HP-DPT-400M (40 m / Multicolor)
  - hp-rmp-180: HP-RMP-250 (2,5 m)
  - **Dazu die Blocktexte von hp-dpm-300 und hp-dpt-300** (Teil K 2.13): Sie nennen nur 30 und 60 m, also den Stand vor
    den neuen Varianten. Sobald die Varianten Preise haben, die Blocktexte auf alle Längen bringen (DPM 30 bis 80 m, DPT
    20 bis 80 m).
- [ ] **UK-Varianten hp-dpt-300** (Leon, gemeldet von der Asset-Instanz, Auftrag 31): HP-DPT-200, HP-DPT-200M und HP-DPT-400M
  sind UK-Fassungen und bleiben vorerst als nicht kaufbare Platzhalter. Vor dem Ende des Showroom-Modus braucht es die
  EU-Fassung (Tyler, D12), sonst kommen die drei wieder heraus. Register: `reports/shopify_varianten.csv` im Asset-Ordner.

## Pflicht vor dem Launch

- [ ] **Übersetzungen Spanisch, Französisch, Italienisch** (Teil K 1.1). Die drei Sprachen sind veröffentlicht, ihre
  Texte sind veraltet oder falsch, darunter falsche Zusagen (30 Tage Rückgabe in der Trust-Leiste, „Niederrhein“ bzw.
  „Bas-Rhin“ in der Story, Platzhalter in AGB und Impressum). Liste für Daniel: `docs/data/teilk-uebersetzungen-es-fr-it.md`.
  Vor dem Launch: Übersetzungsweg klären (Translate & Adapt übersetzt fehlende Werte offenbar automatisch, zuletzt
  donnerstags gegen 21:20 Uhr), Liste abarbeiten oder die Sprachen abschalten.
- [ ] **Rechtstexte, zwei Links** (Teil K 2.7, Richtlinien im Admin, der Connector darf sie nicht schreiben):
  - Kontakt: Der Mail-Link zeigt „info@heipard.com“, führt aber zu `mailto:info@ozeanos.com`; dazu ein leerer Link auf
    `info@lumo-nova.de`. Soll: `mailto:info@heipard.com`, leerer Link weg.
  - Widerrufsbelehrung: Der Link zum Online-Widerruf zeigt „https://www.heipard.com/pages/vertrag-widerrufen“, führt aber
    zu `https://www.lumo-nova.de/…`. Soll: `https://www.heipard.com/pages/vertrag-widerrufen` (die Seite gibt es im Shop).
  - Der Link funktioniert erst, wenn heipard.com auf den Shop zeigt (heute WordPress-Seite). Nach dem Domainwechsel
    testen.

## Titelmuster Produkte (Stand 2026-11-23, Teil L)

- **Aufbau:** HeiPard, Produktart (gleich dem Produkttyp), Bauform oder Birne, Länge, Anzahl LEDs oder Birnen, Lichtfarbe,
  Einsatzbereich oder Merkmal. Beispiel: „HeiPard Außenlichterkette G40, 27 m mit 50 Birnen, warmweiß“. Englisch in
  US-Schreibweise, Wörter groß („HeiPard Outdoor String Lights G40, 27 m with 50 Bulbs, Warm White“).
- **Längen:** Titel höchstens 90 Zeichen, SEO-Titel höchstens 60 Zeichen. Kein Titel und kein SEO-Titel doppelt. Passt
  der SEO-Titel nicht, fällt die Angabe weg, die im Paar gleich ist: zuerst die Anzahl, dann das Maß (Teil K 2.1).
- **Länge im Titel = beleuchtete Länge** (Leons Entscheidung, Teil L 1.3, ersetzt die Regel „Gesamtlänge“ aus Teil J 2
  und Teil K 2.4). Der Titel nennt, was leuchtet: Wer nach dem Titel sein Geländer abmisst, soll nicht weniger Licht
  bekommen als gedacht.
  - Zuleitung und Gesamtlänge stehen im Text und in den Technischen Details (Metafelder `zuleitung_m`,
    `gesamtlaenge_m`, Kettenplan).
  - Der Text nennt beide Zahlen, etwa „10 m beleuchtet, mit der 3 m langen Zuleitung 13 m“. Ist die Gesamtlänge nicht
    belegt, nennt der Text nur beleuchtete Länge und Zuleitung.
  - Mehrere Längen im Produkt: „7,5 m oder 12,5 m“, ab drei Längen „9 bis 25 m“.
  - Flächen (Vorhang, Netz) und Höhen (Baum, Kegel) bleiben „3 x 2 m“ bzw. „1,8 m“.
  - Quelle der Werte: Längenliste der Asset-Instanz (`reports/laengen_2026-11-24.csv`). Nur belegte Werte schreiben,
    unsichere bleiben und kommen als [prüfen] in den Bericht. Stand und offene Fälle: `heipard-teil-l-bericht.md`.
- **Theme:** Serienwähler und Kettenplan lesen zuerst `beleuchtete_laenge_m`, sonst `gesamtlaenge_m` (seit `c249933`).

## Nächste Schritte / offen

1. **Welle 2** starten (auf Leons Go), Vorschlag Batch 1 = OLA/OLH G40-Ketten. Danach restliche Serien.
2. ~~Dubletten `HP-SBLB-100L-WW` / `HP-SBLB-60L-WW`~~ in Welle 1b gelöscht (2026-10-02), die -NEW-Fassungen bleiben.
3. **Fehlende Bilder** (Shenzhen) für 9 `todo-bild`-Produkte nachhängen.
4. ~~IP45 zur `ip_schutzart`-Auswahlliste ergänzen~~ erledigt am 2026-10-01.
5. **Leere Kategorien** (Smart/Motif/Weihnachtsbäume) ins Menü, sobald bestückt; `outdoor`/`camping` (leer) aufräumen.
6. ~~Aktivierung~~ auf Leons Freigabe am 2026-10-05 erledigt (alle 119 aktiv, Shop passwortgeschützt).
7. **Bento-Grid** auf Startseite an neue Taxonomie angleichen.
8. Restliche gebündelte `[TBD]` (Versand/Telefon/Rechtstexte/DSGVO-Fonts/Search-&-Discovery-Facetten): `heipard-offene-punkte.md`.

## Doku-Landkarte (`docs/`)

| Datei | Inhalt |
|---|---|
| `projektstand.md` | **dieser** Einstieg/Status |
| `heipard-taxonomie.md` | Collections, Handles, kat-Tag-Regeln, Navi |
| `heipard-import-welle1.md` | Welle-1-Import: Ergebnis, Felder, todo-Listen |
| `heipard-welle2-plan.md` | Welle-2-Plan, Metafeld-Extraktion, Batches |
| `heipard-feature-baukasten.md` | PDP-Feature-Baukasten für die Content-Produktion |
| `heipard-block-vokabular.md` | Block-Vokabular (20 Typen), Dramaturgien, Bildspezifikation, Vorgabe fürs Theme |
| `heipard-import-welle1b*.md` | Welle 1b: Spezifikation, Trockenlauf-Plan, Abschlussbericht |
| `heipard-welle1-feature-stand.md`, `heipard-welle1-grundausbau-bericht.md` | Welle 1: Stand vor dem Ausbau, Bericht Grundausbau (Sets, Metafelder, Fragen, URLs) |
| `heipard-offene-punkte.md` | laufende [TBD]-Liste |
| `design-brief.md`, `lovable-reference/`, `../PRODUCT.md` | Design-Grundlage (vor UI-Arbeit lesen) |

## PDP-Galerie (Stand 2026-10-19)

- **Vorschaubilder als Spalte links** (Desktop ab 990 px): sechs Kacheln neben dem quadratischen Hauptbild,
  Spalte plus Hauptbild so breit wie die Medienhälfte. Ist das Hauptbild durch Dawns „constrain to viewport"
  begrenzt, richtet sich die Kachelgröße nach dieser Höhe. Rest per Mausrad, Touch und zwei Pfeilen
  (vorheriges/nächstes Bild); die aktive Kachel gleitet bei Klick, Pfeil und Variantenwahl in den sichtbaren
  Bereich. Tablet und Handy unverändert (Streifen unter dem Bild). Dateien: `snippets/product-media-gallery.liquid`
  (Parameter `heipard_rail`), CSS in `assets/heipard-product.css`, Logik in `assets/heipard-gallery.js`.
- **Farbfilter über `heipard.galerie_medien`** (Varianten-Metafeld, `list.file_reference`, gepflegt von der
  Asset-Instanz): Sichtbar sind die Liste der gewählten Variante, ihr Variantenbild und alle Medien, die in keiner
  Liste stehen. Ohne Liste für die gewählte Variante wird nicht gefiltert. Beim Laden filtert Liquid (Klasse
  `heipard-media--filtered`), beim Variantenwechsel `heipard-gallery.js` aus dem JSON `script[data-heipard-galerie]`,
  ohne zusätzlichen Serverabruf. Gefiltert werden Hauptbilder, Vorschaubilder und Lightbox. Kein
  Storefront-API-Aufruf; das Feld hat Storefront-Zugriff NONE, Liquid liest es trotzdem.
- **Ausnahme von Dawns `hide_variants`:** Hat die gewählte Variante eine Liste, gelten Position 1 und alle Medien
  der eigenen Liste nicht als Bilder anderer Varianten (`hp_keep_media` in `sections/main-product.liquid`, an
  Galerie und Lightbox übergeben). Reihenfolge bleibt Dawn-Standard: Variantenbild vorn und aktiv, Position 1 an
  zweiter Stelle.
- **Drei Korrekturen aus dem Live-Test (2026-10-19):**
  1. Die Ausnahme gilt für die ganze eigene Liste, nicht nur für Position 1 (hp-dct-200: das Variantenbild von
     3 x 2 m Kaltweiß steht in der Liste von 3 x 3 m Kaltweiß und wurde ausgeblendet).
  2. Die Vorschaubilder folgen nach dem Wechsel der Reihenfolge der Hauptbilder. Dawn sortiert nur die
     Hauptbilder neu und stellt bei den Vorschaubildern lediglich das neue Variantenbild nach vorn.
  3. Die Spalte hat weder Scroll-Verankerung noch Einrasten (`overflow-anchor: none`, `scroll-snap-type: none`),
     sonst springt sie beim Variantenwechsel erst um eine Kachelhöhe.
- **Akzeptierte Eigenheit:** Schrumpft die Spalte beim Variantenwechsel stark (z. B. 13 auf 7 Kacheln), kürzt der
  Browser die Scrollposition im Moment des Wechsels; danach gleitet sie nach oben.
- **Geprüft** live an hp-npt-210, hp-dct-200, hp-ola-s14-15-eu, hp-isl-264 und hp-dfm-400-eu-2, Desktop und Handy,
  mit echter Variantenwahl: sichtbare Medien je Variante gegen eine aus den Admin-Daten berechnete Erwartung,
  Lightbox- und Handy-Zähler, Laufruhe der Spalte. Offene Punkte: `heipard-offene-punkte.md`, Abschnitt Produktgalerie.

## Auf einem anderen Rechner weiterarbeiten (z. B. Home-PC)

1. **Repo holen:** `git clone https://github.com/leonc0201/heipard-theme` → dann immer `git pull` vor der Arbeit.
   Damit sind CLAUDE.md + alle `docs/` sofort da (das Projekt-„Gehirn" reist im Git mit).
2. **Shopify-Zugriff (Store-Daten):** in Claude den **Shopify-MCP-Connector** (claude.ai → Connectors) mit dem
   heipard-Store verbinden. Vor Schreibzugriffen `get-shop-info` prüfen (Connector war anfangs mal auf LUMOnova).
3. **Shopify CLI** (für `theme dev`/`push`): mit dem **Konto einloggen, das heipard-Zugriff hat** — ein Konto
   ohne Zugriff bricht mit „you don't have access to this dev store" ab (`shopify auth logout` + neu einloggen).
4. **gh CLI** (GitHub) einmal authentifizieren.
5. **Maschinen-spezifisch:** Node-/CLI-Pfade unterscheiden sich pro Rechner. Die konkreten Pfade in `CLAUDE.md`
   (z. B. `shopify.cmd`-Ort) gelten für den Firmen-PC — auf dem Home-PC ggf. anpassen.
6. **Claudes lokales Gedächtnis** (Präferenzen wie „Deutsch", Marken-Content-Regeln) liegt pro Rechner lokal und
   reist NICHT im Repo. Die entscheidenden Regeln stehen aber in `CLAUDE.md` — daher genügt das Repo fürs Projekt.

## Theme-Änderungen prüfen (Stand 2026-10-01)

- **Sync-Kontrolle:** Die GitHub-Integration überträgt nur Dateien, die sich in einem Commit ändern. Scheitert
  ein Sync, fehlt die Datei im Theme dauerhaft, bis sie erneut geändert wird (so geschehen bei
  `layout/theme.liquid` und `snippets/heipard-feature-block.liquid`). Kontrolle per Admin-API:
  `theme(id).files { filename checksumMd5 }` gegen `git show HEAD:<datei> | md5sum` vergleichen.
- **Rendering abrufen trotz Shop-Passwort:** `product.onlineStorePreviewUrl` (Admin-API) liefert einen Link mit
  `preview_key` und `_bt` (Passwort-Bypass, eine Stunde gültig). Erst
  `https://heipard.myshopify.com/?_bt=<token>&preview_theme_id=<theme>` mit Cookie-Jar aufrufen, danach
  `https://heipard.myshopify.com/products_preview?preview_key=<key>&preview_theme_id=<theme>`. So lassen sich auch
  Entwurfs-Produkte auf dem Preview-Theme `zz-feature-preview` (#194736095565) als HTML prüfen.
- **Live-Seiten mit Storefront-Passwort:** Seit alle Produkte aktiv sind, liefert `onlineStorePreviewUrl` keinen
  `_bt` mehr (den gibt es nur für Entwürfe). Stattdessen `/password` aufrufen, das Storefront-Passwort eintragen
  (bei Leon, gehört nicht ins Repo) und das Cookie weiterverwenden (curl `-c`/`-b` oder Puppeteer). Für Aufnahmen
  den Cookie-Banner per CSS ausblenden, nicht zustimmen.
- **Preview-Theme ohne CLI befüllen:** Branch zu GitHub pushen, dann `themeFilesUpsert` mit `body.type: URL` und
  der Raw-URL der Datei (geht nur, solange das Repo öffentlich ist; Stand 2026-10-19 öffentlich, Umstellung auf
  privat geplant, dann Inhalt direkt als `body.type: TEXT` senden). Das Live-Theme lässt sich so nicht beschreiben, dafür gibt es den Sync.
- **Lokaler Vorab-Test:** LiquidJS (`npm i liquidjs`) verhält sich wie Shopify-Liquid. python-liquid nicht
  (`3 >= 3` ist dort falsch, `nil == blank` ebenfalls).

## Nicht im Git (bei Bedarf mitnehmen)

- **Import-Quelldaten** für Welle 2: `HeiPard_Shopify_Import.json` (aktuell im Downloads-Ordner des Firmen-PCs)
  + das aufbereitete `records.json` (Amazon-Original-Texte als Referenz). Für Welle 2 auf einem anderen Rechner
  entweder mitnehmen oder das Aufbereitungs-Skript erneut laufen lassen. (Bei Bedarf ins Repo unter `docs/data/` legen.)
