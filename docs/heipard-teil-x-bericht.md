# Teil X: Bericht

**Stand:** Mittwoch, 16.12.2026, 18:25 Uhr (deutsche Zeit). Abschnitt 2 erledigt (Lauf 1). Abschnitt 3 erledigt: Durchgang
in 5 Sprachen, Linkprüfung, Befunde behoben in Lauf 2 und 3. Abschnitt 4 wartet auf Leons Ja zu den 3 Beispielen.
**Auftrag:** `heipard-theme-auftrag-teil-x.md`.
**Vor jedem Schreibzugriff:** Shop-Name geprüft, jedes Mal „HeiPard“. Einmal, beim Veröffentlichen der Kollektion um
16:31 Uhr, liefen Prüfung und Schreiben gleichzeitig statt nacheinander. Die Prüfung ergab „HeiPard“, es ist nichts
passiert. Danach wieder strikt nacheinander. `git pull` vor der ersten Änderung und vor jedem Commit (Stand `7f1a1ca`),
Theme Check vor jedem Commit, Ergebnis gleich dem Grundstand (`tc2`, ab Lauf 2 `tc21`).
**Schreibzeiten** mit der Asset-Instanz abgestimmt (Auftrag 47): Lauf 1 von mir 16:30 bis 16:50 Uhr, Lauf 2 17:20 bis 17:40 Uhr, ihr Lauf 18:00 bis
18:15 Uhr, Lauf 3 nach ihrer Freigabe um 18:03 Uhr. Nach jedem Lauf ging die Liste mit vorher, nachher und IDs an sie.
Ihre Wache über Lauf 1 und 2 war ohne Befund (18:02 Uhr).

## Abschnitt 2: Favoriten, Anlässe, Momente

### 2.1 Unsere Favoriten

**Vorher:** Die Sektion `heipard_bestseller` hatte keine Kollektion. Sie zeigte 4 graue Platzhalterkarten unter
„Bestseller / Was unsere Kunden lieben“.

**Neue Kollektion** `favoriten`, „Unsere Favoriten“ (`gid://shopify/Collection/676531994957`), manuell, im Online Store,
nicht im Menü, ohne Beschreibung und ohne SEO-Felder (wie die Kollektion `weihnachten`). Titel-Übersetzungen EN „Our
Favorites“, ES „Nuestros favoritos“, FR „Nos favoris“, IT „I nostri preferiti“.

**Auswahl, 8 Produkte aus 8 Familien**, alle aktiv und in der Kollektion `weihnachten`:

| Produkt | Familie | Galerie | Warum |
|---|---|---|---|
| pec-150g, Künstlicher Weihnachtsbaum | PEC | 14 Bilder | Baum als Mittelpunkt der Festtage, echtes Produktfoto |
| hp-isl-264, LED-Eisregen | ISL | 38 Bilder | Fassade und Dach, starkes Abendbild |
| hp-fsf-120, LED-Schneemann | FSF | 7 Bilder | Figur für den Vorgarten, eigene Kategorie |
| hp-ctl-180, Baum-Lichterkette | CTL | 13 Bilder | Baummantel, der Klassiker zum Baum |
| hp-dct-200, LED-Lichtervorhang | DCT | 27 Bilder | Fenster, drinnen |
| hp-dfm-400-eu-2, Cluster-Lichterkette | DFM | 33 Bilder | dichter Effekt für Baum und Strauch |
| hp-npt-210, LED-Lichternetz | NPT | 28 Bilder | Hecke und Busch |
| hp-olt-300-eu, Lichterkette 30 bis 100 m | OLT | 17 Bilder | lange Kette für drinnen und draußen |

Prüfung je Produkt:
- Bild 1 ist ein echtes Produktfoto in guter Auflösung (Amazon-Hauptbild oder `_GAL_`, mindestens 1600 px), nicht das
  kleine Amazon-Bild von hp-olh-g40-15.
- Galerie mit mindestens 5 Bildern, Beschreibung vorhanden.
- Kein Feature-Bild steht auf der Liste der falschen Nahaufnahmen der Asset-Instanz (ihre Meidungsliste vom 16.12.,
  dazu Tylers Fotoliste vom 04.12.).
- In `bildpruefung_2026-12-04.csv` der Asset-Instanz steht bei allen Bildern dieser 8 Produkte „stimmt“.

Die Reihenfolge in der Kollektion hat Shopify beim Anlegen gesetzt: CTL, DCT, DFM, ISL, OLT, NPT, PEC, FSF.

**Sektion:** Kicker „Für die Festtage“, Überschrift „Unsere Favoriten“, Kollektion `favoriten`, 8 Karten (2 Spalten
mobil, 4 am Desktop). Hero-Knopf „Unsere Favoriten“ springt auf `#favoriten`; die Sektion hat dafür die ID `favoriten`
statt `bestseller`. Übersetzungen nach Glossar:

| Feld | EN | ES | FR | IT |
|---|---|---|---|---|
| Kicker | For the holidays | Para las fiestas | Pour les fêtes | Per le feste |
| Überschrift, Hero-Knopf | Our Favorites | Nuestros favoritos | Nos favoris | I nostri preferiti |

**„Bestseller“ überall gesucht**, in allen Sprachen:
- Theme: Sprachdateien, Sektionen, Vorlagen, Einstellungen und die Theme-Übersetzungen.
- Admin: Produkte, Kollektionen, Seiten, Menüs und Metaobjekte.
- Fertige Seiten: Durchgang in Abschnitt 3.

Gefundene Aussagen über Verkaufserfolg, alle umgestellt:

| Stelle | vorher (DE, EN, ES, FR, IT) | jetzt |
|---|---|---|
| Startseite, Kicker der Sektion | Bestseller, Bestseller, Los más vendidos, Meilleure vente, I più venduti | Für die Festtage usw. |
| Startseite, Überschrift der Sektion | Was unsere Kunden lieben, What Our Customers Love, Lo que aman nuestros clientes, Ce que nos clients aiment, Ciò che amano i nostri clienti | Unsere Favoriten usw. |
| Startseite, zweiter Hero-Knopf | Bestseller ansehen, View bestsellers, Ver los más vendidos, Voir les best-sellers, Vedi i più venduti | Unsere Favoriten usw. |
| Mega-Menü Lichterketten, Hinweis unten (`heipard.mega_menu.highlight`) | Bestseller entdecken, Discover bestsellers, Descubrir los más vendidos, Découvrir les best-sellers, Scopri i più venduti | Unsere Favoriten entdecken usw., Link jetzt auf `favoriten` (vorher leer, führte auf Lichterketten) |
| Vorgaben im Code (`heipard-bestseller.liquid`, `heipard-hero.liquid`, Schema-Name „HeiPard Bestseller“) | nur im Theme-Editor sichtbar | „HeiPard Favoriten“, Vorgaben wie oben |

Nicht geändert: Die Sortierung „meistverkauft“ (`shopify.collections.sorting.best_selling`) ist Shopifys Name für eine
Sortierart, keine Aussage über HeiPard. Produkte, Kollektionen, Seiten, Menüs und Metaobjekte enthalten kein „Bestseller“.

### 2.2 Anlässe und Menü „Momente“

Regel: Kachel und Menüpunkt desselben Anlasses führen zum selben Ziel.

| Anlass | Kachel vorher | Menü vorher | beide jetzt |
|---|---|---|---|
| Gartenparty | kein Link (führte auf alle Produkte) | `led-string-lights` | `led-string-lights` |
| Weihnachten | `weihnachten` | `christmas-tree-lights` | `weihnachten` |
| Gemütlicher Abend | kein Link (führte auf alle Produkte) | `lichterketten` | `lichterketten` |
| Camping & Unterwegs | `camping` | `led-string-lights` | `camping` |

Menü per `menuUpdate` mit allen bisherigen Item-IDs, damit die Übersetzungen der Punkte bleiben (vorher und nachher
gelesen, unverändert).

**Leere Felder im Menü „Momente“:** Am Desktop zeigte das Panel bei allen 4 Karten statt des Bildes eine graue Fläche
(`heipard-mega__fallback`), in allen 5 Sprachen. Das mobile Menü ist eine Textliste, dort fehlte nichts.
Ursache: Die vier Bilder (`moment_image_1` bis `_4`, HOME-07 bis HOME-10) stehen seit dem 24.08. in
`sections/header-group.json` im Repo. Der GitHub-Sync hatte die Datei damals nicht übernommen; der Live-Stand war vom
24.08., 19:30 Uhr, ohne die Bilder (MD5 `daa67b…` statt `bac97a…`). Wahrscheinlich kam das Schema der Bildfelder im
selben Commit. Behoben, indem die Datei mit dem Kopfkommentar des Live-Stands neu gepusht wurde; jetzt sind live und Repo
gleich.

### 2.3 Weitere leere Felder

| Stelle | Befund | Änderung |
|---|---|---|
| Bento t1 „Party & Terrasse“ | kein Link, führte auf alle Produkte | `led-string-lights` (Bild: Pergola mit Lichterkette, wie Gartenparty) |
| Bento t2 „Eiszapfen & Vorhang“ | kein Link | `curtain` (Bild: Lichtervorhang am Fenster, Kicker „Festlich am Fenster“) |
| `acc_guarantee` in `templates/product.json` | Überschrift im Editor leer | keine Änderung: `main-product.liquid` setzt sie aus dem Sprachschlüssel `products.product.heipard.guarantee_tab.heading`. Durchgang: an keiner Produktseite ein Akkordeon ohne Überschrift |
| `heipard_story` `heading_accent` | leer | keine Änderung: Die Überschrift steht ohne leeres Element („Licht, das Abende länger macht.“ usw.), es entsteht keine Lücke |

### Lauf 1: Liste, Rückweg, Prüfung

- **Liste vorher und nachher:** `docs/data/teilx-lauf1-liste.csv` (40 Zeilen mit IDs).
- **Rückweg:** `docs/data/teilx-lauf1-rueckweg.json`, in dieser Reihenfolge:
  1. Theme per `git revert 0f90664`.
  2. Die alten Theme-Übersetzungen gegen die alten Digests neu registrieren (stehen in der Datei).
  3. Das Menü mit den alten Zielen.
  4. Die Kollektion `favoriten` aus dem Online Store nehmen oder löschen.
- **Ablauf:**
  - Kollektion 16:30 Uhr, veröffentlicht 16:31 Uhr, Titel-Übersetzungen 16:32 Uhr, Menü 16:33 Uhr.
  - Theme-Commit `0f90664`, gepusht 16:31 Uhr, alle 9 Dateien um 16:31 Uhr live (MD5 gleich Git).
  - 12 Theme-Übersetzungen 16:35 Uhr.
- **Prüfung an der Storefront** (Edge headless, 16:36 Uhr), DE, EN, ES, FR und IT, je 1440 und 390 px:

| Prüfung | Ergebnis |
|---|---|
| Startseite, Favoriten | 10 von 10: Kicker und Überschrift in der Sprache, 8 Karten mit Bild, kein Platzhalter, kein „Bestseller“ im Seitentext |
| Hero-Knopf | 5 von 5 „Unsere Favoriten“ usw., Ziel `#favoriten` |
| Bento und Anlässe | 5 von 5: t1 `led-string-lights`, t2 `curtain`, Gartenparty `led-string-lights`, Weihnachten `weihnachten`, Gemütlicher Abend `lichterketten`, Camping `camping` |
| Menü „Momente“, Desktop | 5 von 5: 4 Bilder geladen (HOME-07 bis HOME-10), keine graue Fläche, Ziele wie in der Tabelle |
| Menü „Momente“, mobil | 5 von 5: Ziele wie in der Tabelle |
| Hinweis im Mega-Menü Lichterketten | 5 von 5 in der Sprache, Ziel `/…/collections/favoriten` |
| `/collections/favoriten` | 5 von 5: Status 200, Titel in der Sprache, 8 Produkte |

## Abschnitt 3: Durchgang an der Storefront

**Umfang:** Edge headless, angemeldet mit dem Storefront-Passwort, jede Seite bei 1440 und 390 px, Abrufe nacheinander
mit Pause.

| Durchgang | Seiten | Zeit |
|---|---|---|
| Alle 110 aktiven Produkte DE und EN | 220 | bis 16:21 Uhr (vor Lauf 1) |
| Startseite, Übersicht `/collections`, alle verlinkten Kollektionen, Suche (Treffer, ohne Treffer, leer), Hilfe, Widerruf, Rechtstexte, 404, Warenkorb, je 5 Sprachen | 155 | 16:40 bis 16:58 Uhr (nach Lauf 1) |
| Alle 110 aktiven Produkte ES, FR und IT | 330 | 16:58 bis 17:49 Uhr (ab 17:20 Uhr mit Lauf 2) |
| Interne Links aus allen drei Durchgängen (Status nach Weiterleitung, Produktzahl je Kollektion) | 1244 | 17:54 bis 18:19 Uhr |

**Gesucht:**
- sichtbare Platzhalter und Rückfallbilder;
- leere Überschriften, Akkordeons und Sektionen;
- Marker (`TBD`, `[prüfen`, `Lorem`, `null`, `undefined`, `Translation missing`);
- leere und tote Links, Links auf leere Kollektionen, Bildfehler;
- Deutsch in EN/ES/FR/IT und Englisch in DE;
- Gedankenstriche (ohne Rechtstexte), Preise trotz Showroom-Modus, Überlauf bei 390 px.

**Admin:** Theme-Texte in allen Sprachen, Vorlagen und Sektionen im Repo ohne `TBD`, `[prüfen` und `Lorem`. Die
Metaobjekte waren schon im Durchgang von Teil W sauber.

### Ergebnis

| Prüfung | Ergebnis |
|---|---|
| Status | alle Seiten 200, die 404-Seite 404 |
| Platzhalter sichtbar | „Passt dazu“ mit 4 grauen Platzhalterkarten an 8 Produkten: hp-blm-100-eu, hp-bsm-002, hp-bsx-002, hp-dpm-300, hp-dpt-300, hp-rsp-180, pec-150g, pvc-150g (je nach Sprache). Behoben in Lauf 2. Sonst keine |
| Platzhalter unsichtbar | im Durchgang DE/EN (vor Lauf 1) 8 graue Flächen je Seite im Menü „Momente“, seit Lauf 1 weg (Durchgänge danach: 0) |
| Leere Überschriften, Akkordeons, Sektionen | Akkordeons und Sektionen: keine. Überschriften nur in den Rechtstexten (22 leere `h1`, 2 leere `h2`) und die Überschrift der mobilen Filter (Schublade zu, Text vorhanden) |
| Marker | keine. Das „null“ in den englischen AGB ist Rechtstext („null and void“) |
| Leere Links | nur die aktuelle Seitenzahl der Seitennavigation (Dawn, kein Link gewollt) |
| Preise | keine an Produkten, Karten, Kollektionen oder Suche. Im Rechtstext Versand stehen 5,99 € und 13,99 €. Die übrigen Treffer sind Fehlalarme: französische Großbuchstaben-Kicker mit „EUR“ im Wort (EXTÉRIEUR, MINUTEUR, LONGUEUR) |
| Bildfehler | keine |
| Gedankenstriche | keine außerhalb der Rechtstexte |
| Überlauf 390 px | Datenschutzerklärung 638 px (lange Links), behoben in Lauf 2. Widerrufsbelehrung 405 px (Punktreihen im Muster-Widerrufsformular), Lauf 3 |
| Englisch in DE | Überschrift „Collections“ auf `/collections` (behoben in Lauf 2). Kollektionstitel „Outdoor“ und „Motif Lights“ (Frage an Leon). Bento „Camping & Outdoor“ ist übliches Deutsch, bleibt |
| Deutsch in EN/ES/FR/IT | nur in Rechtstexten: Ortsnamen und Firmenzusätze (München, Schweden, Großbritannien, Zweigniederlassung, Sofortüberweisung) |
| Uneinheitliche Begriffe | IT-Titel der Kollektion `lichterketten` „Catene di luci“, Menü sagt „Catene luminose“. Lauf 3 |
| Übersicht `/collections` | Seite 2 leer, Seite 3 mit 5 Einträgen (die 55 Familien-Kollektionen fallen erst nach dem Blättern weg), dazu „Home page“ und „Outdoor“ (0 Produkte). Behoben in Lauf 2. Die Übersicht ist von keiner Seite verlinkt |
| Suche | ohne Treffer und leer: Seite mit Hinweis, kein Fehler. Unsinnswörter (xqzvwk, qqqqqq, blablubb) liefern immer dieselben 5 Produkte (hp-uct-200-eu, hp-dpm-300, hp-dpt-300, hp-ucp-200, hp-rmp-180). EN „refrigerator“ 10 Treffer, ES „nevera“ 12, IT „frigorifero“ 6, DE „kühlschrank“ 0. In den Feldern dieser Produkte steht nichts dazu, es ist die Shopify-Suche nach Bedeutung. Frage an Leon |
| 404 | Text und Links in der Sprache. Darunter steht das Formular der EU-Widerrufsbutton-App („Widerruf erklären …“). Frage an Leon |
| Links | 1244 von 1244 mit Status 200, keine Weiterleitung, keine Passwortseite. Einziger Befund: `outdoor` (0 Produkte) in 5 Sprachen, verlinkt nur aus der Übersicht `/collections`, dort seit Lauf 2 ausgeblendet |

### Lauf 2: Liste, Rückweg, Prüfung

- **Liste vorher und nachher:** `docs/data/teilx-lauf2-liste.csv` (8 Zeilen).
- **Rückweg:** `docs/data/teilx-lauf2-rueckweg.json`: `git revert 8800e88`, danach die 4 alten Übersetzungen gegen den Digest
  von „Collections“.
- **Ablauf:**
  - Schreibzeit mit der Asset-Instanz 17:20 bis 17:40 Uhr. Theme Check vorher gleich dem Grundstand `tc21`. `tc21` ist
    `tc2` ohne die alte Warnung `moduloResult` in `main-list-collections.liquid`, also ohne neuen Befund.
  - Commit `8800e88`, gepusht 17:20 Uhr, alle 4 Dateien 17:20 Uhr live (MD5 gleich Git).
  - 4 Theme-Übersetzungen (EN Collections, ES Colecciones, FR Collections, IT Collezioni) 17:21 Uhr, Digest von
    „Kollektionen“ vorher im Theme gelesen.
- **Änderungen:**
  - `sections/heipard-related.liquid`: Quelle ist jetzt die erste Kollektion des Produkts mit mindestens einem weiteren
    Produkt, nicht `favoriten`. Ohne verwandte Produkte entfällt die Sektion, es gibt keine Platzhalterkarten mehr.
  - `templates/list-collections.json`: Überschrift DE „Kollektionen“.
  - `sections/main-list-collections.liquid`: eine Seite mit bis zu 100 Einträgen, ohne `frontpage` und ohne Kollektionen
    ohne Produkte.
  - `assets/heipard-sections.css`: Links im Rechtstext brechen um.
- **Prüfung an der Storefront** (17:22 Uhr kurz, 17:52 Uhr voll), DE, EN, ES, FR und IT:

| Prüfung | Ergebnis |
|---|---|
| „Passt dazu“ an den 8 Produkten, dazu hp-ctl-180 und hp-olt-300-eu | 50 von 50 ohne Platzhalter. 45 mit echten Karten (Überschrift in der Sprache, kein Verweis auf das Produkt selbst), hp-bsm-002 in 5 Sprachen ohne Sektion (liegt nur in der eigenen Familie) |
| Kartenzahl | meist 4. In IT bei hp-rsp-180, pec-150g und pvc-150g 2 Karten: IT sortiert die Kollektionen des Produkts nach italienischem Titel, die erste passende hat dort nur 3 Produkte |
| `/collections` | 5 von 5: eine Seite, 14 Einträge, keine Seitennavigation, ohne „Home page“, ohne „Outdoor“, ohne Familien. Überschrift „Kollektionen“, „Collections“, „Colecciones“, „Collections“, „Collezioni“ |
| Datenschutzerklärung 390 px | 5 von 5: 390 px breit (vorher 638) |
| Übrige Rechtstexte 390 px | AGB, Versand, Impressum 390 px. Widerrufsbelehrung 405 px, siehe Lauf 3 |

### Lauf 3: Liste, Rückweg, Prüfung

- **Liste vorher und nachher:** `docs/data/teilx-lauf3-liste.csv` (2 Zeilen).
- **Rückweg:** `docs/data/teilx-lauf3-rueckweg.json`: `git revert 41ee86b`, danach die IT-Übersetzung „Catene di luci“
  gegen den Digest von „Lichterketten“.
- **Ablauf:**
  - Zeitfenster mit der Asset-Instanz 18:45 bis 18:55 Uhr. Sie hat nach ihrer Wache (ohne Befund) um 18:02 Uhr früher
    freigegeben. Theme Check vorher gleich `tc21`.
  - Commit `41ee86b`, gepusht 18:03 Uhr, `assets/heipard-sections.css` 18:04 Uhr live (MD5 gleich Git).
  - IT-Titel der Kollektion `lichterketten` (`gid://shopify/Collection/667015577933`) 18:03 Uhr: „Catene luminose“ statt
    „Catene di luci“. Grundlage ist Leons Entscheidung „catena luminosa“ überall. Der Menüpunkt hieß schon so, andere
    IT-Stellen mit „di luci“ gibt es nicht (Theme-Texte, Menüs, Kollektionen gelesen).
- **Änderung:** `.shopify-policy__body .rte` bricht lange Zeichenfolgen um. Die Punktreihen im Muster-Widerrufsformular
  haben keine Umbruchstelle. Rechtstext unverändert.
- **Prüfung an der Storefront** (18:20 Uhr):

| Prüfung | Ergebnis |
|---|---|
| Widerrufsbelehrung und Datenschutzerklärung 390 px | 10 von 10: 390 px breit (Widerruf vorher 405) |
| IT „Catene di luci“ | 0 Treffer auf `/it/collections/lichterketten`, `/it/collections` und `/it` (Menü); Überschrift „Collezione: Catene luminose“ |
| Stichprobe Schreiblauf der Asset-Instanz 18:00 Uhr | hp-fsf-120 „Lichtpunkte 120“, hp-ola-s14-30-eu „58 cm“, hp-csl-200-c „Innen“, hp-ols-s11-16 „50 cm“ und „Außen“, wie in ihrer Liste |

## Abschnitt 4: Beschreibungen der 36 Produkte

Die drei Beispiele (hp-csl-300-w, hp-rgb-200a, hp-olh-g40-25, je DE und EN mit Belegen) stehen in
`docs/data/teilx-beispiele-abschnitt4.md`. Sie warten auf Leons Ja, vorher wird keine Beschreibung geschrieben.

Vorbereitet: Die Felder der 36 Produkte sind gelesen. Bei hp-bsm-002, hp-bsx-002, hp-rpm-200, hp-tpm-400-eu-1,
hp-wbf-210 und hp-fxf-001 sind die Daten dünn. Diese kommen auf eine Liste für Leon, statt Werte zu raten.

## Offene Punkte

| Wer | Punkt |
|---|---|
| Leon | 404-Seite zeigt das Formular der EU-Widerrufsbutton-App. So lassen oder App-Block dort ausblenden? |
| Leon | Kollektion `outdoor` ist veröffentlicht und hat 0 Produkte. In der Übersicht seit Lauf 2 ausgeblendet, über die Adresse aber leer erreichbar. Füllen, aus dem Online Store nehmen oder lassen? |
| Leon | DE-Titel „Outdoor“ und „Motif Lights“ sind Englisch. Deutscher Titel gewünscht, und welcher? |
| Leon | Suche: Unsinnswörter zeigen immer dieselben 5 Produkte, „Kühlschrank“ findet in EN/ES/IT Lichterketten. Das ist die Shopify-Suche nach Bedeutung, Einstellung in Search & Discovery |
| Leon | Rechtstexte (nicht angefasst): leere Überschriften, deutsche Ortsnamen in EN/ES/FR/IT, Versandpreise im Showroom-Modus. Die Zahlungsarten nennen giropay/paydirekt und Sofortüberweisung. giropay wurde nach meinem Stand Ende 2024 eingestellt, bitte mit dem Checkout abgleichen |
| Leon | Abschnitt 4: Ja zu den 3 Beispielen. Dazu Titel der G40-Familie: „15 m“ ist bei hp-olh-g40-25 laut Feld die Gesamtlänge mit Zuleitung, nach dem Titelmuster gehört die beleuchtete Länge in den Titel (kein Feld vorhanden) |
| Tyler | Timer: Die Fernbedienung trägt „6639 H“ (hp-olt-300-eu nennt es so), die Beschreibung von hp-dpt-300 deutet es als „6 an, 6 aus, 3 an und 9 aus“. Was macht der Timer genau? |
| Tyler | Kettenplan ohne Längen bei HP-TPM-300 (G63) und hp-ol-s11-50 (G06), Befund der Asset-Instanz |
| Daniel | FR „rouleau“ oder „bobine“; Stichproben 4 C vom 16.12. (`docs/data/uebersetzung-stichprobe-2026-12-16.md`), dort auch IT-Hero-Knopf mit der Alternative „I nostri prodotti preferiti“ |
| Asset-Instanz | 8 offene Optionsnamen (z. B. hp-tpm-400-eu-1 „LED-Anzahl“, hp-uct-200-eu „Ausführung“), ihr Befund, sie klärt |
| Asset-Instanz | Variantenfelder hp-rpm-200: 20 m „Innen & Außen“ mit IP67 und 9 Leuchtmodi, 40 m nur „Außen“ ohne IP und Modi. Gewollt oder Lücke? Wichtig für die gemeinsame Beschreibung in Abschnitt 4 |
| Bekannt | hp-bsm-002 liegt nur in `familie-bsm`, darum ohne „Passt dazu“. Schema-Sprachdateien weichen vom Dawn-Stand ab (Theme Check, Grundstand). 28 Metaobjekte ohne Übersetzung, alle Entwürfe oder nicht verwendet |
