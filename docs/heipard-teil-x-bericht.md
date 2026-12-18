# Teil X: Bericht

**Stand:** Freitag, 18.12.2026, 13:10 Uhr (deutsche Zeit). Abschnitt 2 erledigt (Lauf 1). Abschnitt 3 erledigt: Durchgang
in 5 Sprachen, Linkprüfung, Befunde behoben in Lauf 2 und 3. Leons Entscheidungen vom 16.12. umgesetzt: Kontaktformular,
404-Seite und Lichtfiguren in Lauf 4, Beschreibungen in Lauf 5 (34 von 36, 2 warten auf Tyler). Leons Entscheidungen vom 17.12.: Titel-Lauf in Lauf 6,
Alt-Texte der B2-Blöcke bei CL und BSL in Lauf 6b, am Abend die Restfunde aus Lauf 6 in Lauf 7. Leons Entscheidungen vom
18.12.: Restfunde aus Lauf 7, Telefonfeld und Produktlink in Lauf 8.
**Auftrag:** `heipard-theme-auftrag-teil-x.md`.
**Vor jedem Schreibzugriff:** Shop-Name geprüft, jedes Mal „HeiPard“. Einmal, beim Veröffentlichen der Kollektion um
16:31 Uhr, liefen Prüfung und Schreiben gleichzeitig statt nacheinander. Die Prüfung ergab „HeiPard“, es ist nichts
passiert. Danach wieder strikt nacheinander. In Lauf 7 fehlte die Prüfung vor zwei der drei
Übersetzungspakete, Einzelheiten dort. `git pull` vor der ersten Änderung und vor jedem Commit (Stand `7f1a1ca`, am 17.12. `6ea449e`, abends `efe9cab`,
am 18.12. `1dc91f3`), Theme Check vor jedem Commit, Ergebnis gleich dem Grundstand (`tc2`, ab Lauf 2 `tc21`, ab Lauf 8
`tc33`: dieselben 14 Meldungen, zwei davon in `main-product.liquid` um zwei Zeilen verschoben).
**Schreibzeiten** mit der Asset-Instanz abgestimmt (Auftrag 47): Lauf 1 von mir 16:30 bis 16:50 Uhr, Lauf 2 17:20 bis 17:40 Uhr, ihr Lauf 18:00 bis
18:15 Uhr, Lauf 3 nach ihrer Freigabe um 18:03 Uhr. Am
17.12.: ihr Lauf A 14:05 bis 14:07 Uhr, Lauf 6 und 6b von mir 14:30 bis 14:38 Uhr (Fenster bis 15:15 Uhr), ihr Lauf B ab
14:45 Uhr. Abends ihr Lauf 22:20 bis 22:21 Uhr, Lauf 7 von mir 22:21 bis 22:23 Uhr. Am 18.12.: ihr Lauf an
hp-vlm-100l 12:45 bis 12:46 Uhr, Lauf 8 von mir 12:47 Uhr (Übersetzungen) und 12:55 Uhr (Theme-Push, Minute vorher
angesagt). Nach jedem Lauf ging die Liste mit vorher, nachher und IDs an sie.
Ihre Wache über Lauf 1 und 2 war ohne Befund (18:02 Uhr). Lauf 4 um 20:29 Uhr und Lauf 5 von 21:13 bis 21:25 Uhr,
Einzelheiten dort.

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

Grundlage: Leons Ja vom 16.12. zu den drei Beispielen (hp-csl-300-w, hp-rgb-200a, hp-olh-g40-25, in
`docs/data/teilx-beispiele-abschnitt4.md`). Die Beispiele stehen wörtlich so im Shop. Bei hp-olh-g40-25 ist nur die
beleuchtete Länge dazugekommen, wie von Leon verlangt.

**Stand:** 34 von 36 Produkten haben eine Beschreibung und eine SEO-Beschreibung in DE, EN, ES, FR und IT.

- 32 Produkte in Lauf 5.
- hp-olh-g40-15 und hp-olh-g40-25 in Lauf 5b, nach Lauf A der Asset-Instanz. Sie hat dort die beleuchtete Länge und den
  Titel gesetzt.
- **Zurückgehalten:** hp-ols-g40-25 und hp-ols-g40-35. Ohne Birnenabstand gibt es keine beleuchtete Länge, bei der -35
  fehlt auch die Zuleitung. Titel und Felder bleiben, die Frage geht an Tyler.

**Muster:** Szene, Maße, Lichtfarbe, Stromquelle, Funktionen. Die SEO-Beschreibung hat höchstens 160 Zeichen und beginnt
mit „<Produktart> von HeiPard, …“ (EN „… by HeiPard“). ES, FR und IT folgen dem Glossar (`docs/data/glossar-es-fr-it.md`).
Ein Netzteil wird nirgends genannt, weil kein Lieferumfang eins aufführt. Bei Netzbetrieb steht darum „wird an eine
Steckdose angeschlossen“. Den SEO-Titel habe ich nicht angefasst: Wo er leer war, bleibt er leer.

**Nur belegte Werte.** Diese Angaben fehlen bewusst, weil die Felder sie nicht oder widersprüchlich belegen:

| Produkt | Was fehlt | Warum |
|---|---|---|
| hp-ol-25 | Fernbedienung | Feld `fernbedienung` ist an, der Lieferumfang nennt keine Fernbedienung |
| hp-ols-s17-16-eu | Einsatzbereich | Feld „Innen & Außen“, Titel „für außen“ |
| hp-rpm-200 | IP-Schutz, Einsatzbereich, Leuchtmodi | 20 m: IP67, „Innen & Außen“, 9 Modi. 40 m: nur „Außen“, ohne IP und Modi. FR ohne Wort für die Kabelrolle („rouleau“ oder „bobine“ wartet auf Daniel) |
| hp-fxf-001 | Lichtfarbe | kein Feld belegt |
| hp-wbf-180, hp-wbf-210 | Stromquelle | kein Feld belegt |
| hp-bsm-002, hp-bsx-002 | alles außer Netz und warmweiß | sonst nichts belegt |
| hp-tpm-400-eu-1 | Längen der Variante mit 300 LEDs | Variante ohne Längen |
| hp-uct-200-eu | Kelvin, Zuleitung | nur an den Varianten 3 x 2 m belegt |
| hp-scwl-10m2p-mc, hp-scwl-15m2p-mc | Solarpanel | nicht im Lieferumfang. Der Text sagt „die Sonne lädt den Akku“ |

**Längen der G40-Familie:** Beleuchtete Länge plus Zuleitung ergibt nicht immer genau die Gesamtlänge aus dem Feld:
-15 hat 7,4 + 2,5 = 9,9 m bei 10 m, -20 hat 9,9 + 3 = 12,9 m bei 13 m. Die Texte nennen die Feldwerte.

**Befunde in bestehenden Übersetzungen** (nicht geändert). Die Produkttypen von hp-rmp-180 und „Stacalozze“ nimmt die
Asset-Instanz in ihren Bericht für Leon auf. Die übrigen Titel liegen bei mir und folgen in einem abgestimmten Lauf nach
Leons Wort (offene Punkte):

- hp-dgm-002, IT Titel und SEO-Titel: „Stacalozze“ ist kein italienisches Wort (DE „Gartenstecker Spirale“).
- hp-rmp-180, Produkttyp: FR „Phare à LED“ und IT „Faro a LED“ heißen Scheinwerfer, DE ist „LED-Lichterturm“.
- hp-vam-400l-eu-1, IT „colorata“ für „bunt“: Das Glossar sagt „multicolore“, so steht es an 22 Stellen im Shop.
- Einige ES- und FR-Titel schreiben „LEDs“ statt „LED“.
- EN-Titel der Kollektionen gemischt: „Series OL-G40“ neben „DCT Series“.

**Lauf 5:**

- **Liste vorher und nachher:** `docs/data/teilx-lauf5-liste.csv` (32 Produkte, 320 Zeilen) und
  `docs/data/teilx-lauf5b-liste.csv` (2 Produkte, 20 Zeilen). Vorher war jedes dieser Felder leer.
- **Rückweg:** `docs/data/teilx-lauf5-rueckweg.json` und `docs/data/teilx-lauf5b-rueckweg.json`. `productUpdate` leert
  Beschreibung und SEO-Beschreibung und schickt den alten SEO-Titel mit, danach entfernt `translationsRemove`
  `body_html` und `meta_description` in en, es, fr und it.
- **Ablauf:**
  - Zeitfenster mit der Asset-Instanz: Ihr Lauf A setzte um 21:10 Uhr Titel und beleuchtete Länge von hp-olh-g40-15
    (7,4 m) und hp-olh-g40-25 (12 m). Danach hat sie Lauf 5 freigegeben. Ihr Lauf B ab 21:25 Uhr betrifft nur
    Alt-Texte an Medien, also keine Felder aus Lauf 5.
  - Frische-Lesung um 21:12 Uhr: alle 34 aktiv, Beschreibung und SEO-Beschreibung leer, SEO-Titel wie in der Liste.
  - DE mit `productUpdate`, je 4 Produkte, von 21:13 bis 21:15 Uhr. Übersetzungen mit `translationsRegister`, je 2
    Produkte mit 8 Einträgen, von 21:15 bis 21:25 Uhr. Vor jedem Paket war der Shop-Name als eigene Abfrage „HeiPard“.
    Keine `userErrors`, alle Übersetzungen `outdated: false`.
  - Um 21:25 Uhr gingen Liste, IDs und Rückweg an die Asset-Instanz, dazu die Befunde oben.
  - Ihre Wache w21 (21:34 bis 21:35 Uhr, nur Admin API) war ohne Befund. Alle 350 Änderungen seit ihrer Lesung von
    15:51 Uhr sind zugeordnet: 320 aus Lauf 5, 20 aus Lauf 5b, 10 ihre G40-Titel. 165 davon weichen nur im Leerraum
    ab, weil die CSV den Zeilenumbruch zwischen den Absätzen als Leerzeichen schreibt. Sonst ist nichts geändert, auch
    Daniels IT-Produkttyp an hp-rpm-200 nicht.
- **Prüfung an der Storefront** (21:25 bis 21:30 Uhr, ohne Browser, jede Seite einzeln mit 1,1 s Abstand): Ich habe
  jede Produktseite in DE, EN, ES, FR und IT abgerufen und dort drei Stellen mit dem geschriebenen Text verglichen:
  den Beschreibungsblock, die Meta-Description und die Beschreibung im JSON-LD `Product`.

| Prüfung | Ergebnis |
|---|---|
| Lauf 5, 32 Produkte × 5 Sprachen | 160 von 160 gleich, Status 200 |
| Lauf 5b, hp-olh-g40-15 und -25 × 5 Sprachen | 10 von 10 gleich, Status 200 |
| JSON-LD | Stichprobe hp-wbf-180 (DE) und hp-olh-g40-25 (FR): je ein Block `Organization` und ein Block `Product`, die Beschreibung im `Product` ist der neue Text |

**Storefront-Prüfung für Lauf B der Asset-Instanz** (Alt-Texte an Bild 1, ihre Liste
`Heipard Assets/reports/alt_position1_2026-12-16.csv`): Ich habe von 21:37 bis 21:46 Uhr 385 Seiten abgerufen, alle
nacheinander, und dabei 400 Stellen geprüft. Verglichen wurde jeweils das `img alt` im Galerie-Eintrag mit der Media-ID
aus der Liste, in 5 Sprachen. Alle 400 Alt-Texte stimmen. 380 Bilder stehen an Position 1. Die 20 übrigen stehen an
Position 2, beides ist erklärt:

- hp-olh-g40-15 und -25: 8127U5NieGL ist jetzt Bild 1 (geprüft, stimmt), das bisherige Bild 1 aus der Liste steht
  dahinter.
- hp-scwl-10m2p-mc und -15m2p-mc: Dawn zeigt das Bild der vorgewählten Variante „Multicolor“ (GAL_06, mit Alt) zuerst,
  Bild 1 des Produkts folgt danach.

## Lauf 4: Kontaktformular, 404-Seite, Lichtfiguren

Grundlage: Leons Entscheidungen vom 16.12., Punkte 3 bis 6.

- **Liste vorher und nachher:** `docs/data/teilx-lauf4-liste.csv` (10 Zeilen).
- **Rückweg:** `docs/data/teilx-lauf4-rueckweg.json`: `git revert 86772fe`, danach die Kollektion zurück auf „Motif
  Lights“ und die vier alten Übersetzungen gegen den dann neuen Digest.
- **Ablauf:**
  - Zeitfenster mit der Asset-Instanz: vereinbart ab 20:45 Uhr, auf meine Frage auf 20:32 Uhr vorgezogen. Ich habe
    direkt nach ihrer Zusage schon um 20:29 Uhr gepusht, drei Minuten vor der vereinbarten Zeit. Sie hat in der Zeit
    nicht geschrieben, ihre Wache um 20:31 Uhr war ohne Befund.
  - Theme Check vorher gleich `tc21`. Commit `86772fe`, gepusht 20:29 Uhr, alle 8 Theme-Dateien von 20:29:32 bis
    20:29:37 Uhr live, MD5 gleich Git.
  - Kollektion `motif-lights` (`gid://shopify/Collection/667015872845`) um 20:29:28 Uhr mit dem DE-Titel
    „Lichtfiguren“, Handle unverändert. Um 20:29:39 Uhr kamen die Übersetzungen dazu: EN „Light Figures“, ES „Figuras
    luminosas“, FR „Figurines lumineuses“, IT „Figure luminose“ (Glossar; EN wie „light figures“ in den Pflegetexten).
- **Änderungen:**
  - Kontaktformular: neues Thema „Händler werden“. Der Wert ist fest auf Deutsch, die Anzeige übersetzt: Become a
    retailer, Hacerse distribuidor, Devenir revendeur, Diventare rivenditore. Unter dem Senden-Knopf steht der
    Datenschutzhinweis ohne Häkchen. Er verlinkt `/policies/privacy-policy` in der Sprache der Seite. Sonst ist am
    Formular nichts geändert.
  - 404-Seite: Das Formular der EU-Widerrufsbutton-App war ein App-Block im Template `templates/404.json`, keine
    globale App-Einbettung. Ich habe den Abschnitt dort herausgenommen. Sonst steckt die App nur in
    `templates/page.vertrag-widerrufen.json`, der Link im Fuß bleibt.
  - `outdoor` bleibt unsichtbar und wird nicht gelöscht. Die Suche nach Unsinnswörtern steht in
    `docs/nach-dem-launch.md`, Abschnitt 9.
- **Prüfung an der Storefront** (20:30 Uhr):

| Prüfung | Ergebnis |
|---|---|
| Kontaktseite, 5 Sprachen | Thema an dritter Stelle, Wert „Händler werden“, Anzeige übersetzt. Hinweis unter dem Knopf, kein Häkchen. Link je Sprache auf die Datenschutzerklärung, Antwort 200 |
| Kontaktseite 390 px (DE, FR, IT) | 390 px breit, Hinweis 16 px unter dem Knopf, Schrift 14 px, Link unterstrichen |
| 404, 5 Sprachen | Status 404, kein Widerrufsformular, keine App-Blöcke |
| Seite `vertrag-widerrufen`, 5 Sprachen | App da, Link im Fuß da |
| Lichtfiguren, 5 Sprachen | Überschrift, Seitentitel und Karte in `/collections` in der Sprache der Seite, „Motif Lights“ 0 Treffer |

## Lauf 6: Titel, Produkttyp, SEO-Titel, EN-Kollektionen

Grundlage: Leons Entscheidung vom 17.12., Punkt 1.

- **Liste vorher und nachher:** `docs/data/teilx-lauf6-liste.csv` (58 Zeilen mit IDs).
- **Rückweg:** `docs/data/teilx-lauf6-rueckweg.json`: zuerst die alten Übersetzungen (Produkte, Kollektionen, Menü,
  Anlass-Karte), dann bei G40 die meta_title-Übersetzungen entfernen und `seo.title` leeren, die Meta-Beschreibung
  unverändert mitschicken.
- **Schreibzeit** mit der Asset-Instanz abgestimmt: 14:30 bis 15:15 Uhr. Ihr Lauf A (neue feature_b2-Bilder) lag
  davor, von 14:05 bis 14:07 Uhr. Geschrieben habe ich von 14:30 bis 14:34 Uhr, der Nachtrag folgte um 14:38 Uhr. Die
  Abschlussmeldung mit Listen und IDs ging gegen 14:40 Uhr an sie, ihr Lauf B und die Wache folgen ab 14:45 Uhr.

**So habe ich die Stellen gefunden:**

- Titel und Produkttyp aller 110 Produkte und Titel aller 73 Kollektionen in 5 Sprachen, aus `products.json` und
  `collections.json` der Storefront (13:42 Uhr).
- Seitentitel aller 110 Produktseiten in ES, FR und IT (13:46 bis 13:55 Uhr). Der Seitentitel ist der SEO-Titel, sonst
  der Produkttitel. Dazu die EN-Seitentitel aller G40-, S11- und ST38-Produkte und die EN-Startseite (Menü).
- Danach jede Stelle über die Admin API gelesen: Wert, `outdated` und Digest des deutschen Werts.

**Geändert:**

| Was | Wo | Neu |
|---|---|---|
| „LEDs“ → „LED“ im Titel | ES hp-fxf-001, hp-rfm-600, hp-rgb-200a, hp-rgb-300a, hp-rnm-200; FR hp-bsl-100-1p, hp-wbf-180 | Glossar Abschnitt 2 und 5 |
| „LEDs“ → „LED“ im SEO-Titel | ES hp-rgb-200a, hp-rgb-300a, hp-dgm-001; FR hp-ctl-180m, hp-olg-200, hp-olt-200 | wie oben, gefunden im Seitentitel |
| IT „colorata“ → „multicolore“ | hp-vam-400l-eu-1 (Titel), hp-vlm-100l (Titel und SEO-Titel) | Glossar „bunt, Multicolor“ |
| IT-Titel und IT-SEO-Titel hp-dgm-002 | statt „Stacalozze da giardino a spirale HeiPard LED …“ | „Picchetto da giardino a LED a spirale HeiPard con 70 LED, multicolore, per esterni“. Der SEO-Titel ohne „per esterni“, wie im DE |
| Produkttyp hp-rmp-180 | FR „Phare à LED“, IT „Faro a LED“ | „Colonne lumineuse LED“, „Torre luminosa a LED“, gleich dem Wort im Titel. ES war schon richtig („Torre de luces LED“) |
| SEO-Titel hp-olh-g40-15 und -25 | DE war leer (es galt der Titel), Übersetzungen gab es keine | siehe unten |
| EN-Kollektionstitel | 23 × „Series XY“ | „XY Series“, wie die übrigen 34 der 57 Familien |
| EN-Kollektionstitel | `lichterketten` „Fairy lights“, `weihnachtsbaeume` „Christmas trees“ | „String Lights“ (US-Begriff, so seit Teil K/L in Produkttypen, Bento und Hero), „Christmas Trees“ |
| EN-Menüpunkte (main-menu) | „Fairy lights“ (Lichterketten), „Cozy evening“ (Gemütlicher Abend) | „String Lights“, „Cozy Evening“ (Title Case wie „Garden Party“) |
| EN-Anlass-Karte auf der Startseite | `heipard_occasions` o3 „Cozy evening“ | „Cozy Evening“, wie Menüpunkt und Mega-Menü |

**Bei hp-rfm-600** habe ich im selben ES-Titel „con App“ zu „con app“ gemacht, wie im SEO-Titel und bei den
RGB-Geschwistern.

**Über Leons Liste hinaus** habe ich Stellen mit demselben Fehler nach derselben Regel geändert:

- hp-vlm-100l (IT „colorata“).
- Die sechs SEO-Titel mit „LEDs“.
- Die zwei EN-Menüpunkte. Sonst stünde im Menü „Fairy lights“ neben der Kollektion „String Lights“.
- Die Anlass-Karte. Die Storefront-Prüfung fand dort um 14:36 Uhr noch „Cozy evening“. Ich habe die Karte um 14:38
  Uhr angeglichen. Danach kam „Cozy evening“ auf der EN-Startseite nicht mehr vor (vorher einmal).

**SEO-Titel G40** (höchstens 60 Zeichen, nach dem Titelmuster):

| Sprache | hp-olh-g40-15 | hp-olh-g40-25 |
|---|---|---|
| DE | HeiPard Außenlichterkette G40, 7,4 m, warmweiß (46) | HeiPard Außenlichterkette G40, 12 m, warmweiß (45) |
| EN | HeiPard Outdoor String Lights G40, 7.4 m, Warm White (52) | HeiPard Outdoor String Lights G40, 12 m, Warm White (51) |
| ES | Guirnalda de luces de exterior HeiPard G40, 7,4 m (49) | Guirnalda de luces de exterior HeiPard G40, 12 m (48) |
| FR | Guirlande lumineuse extérieure HeiPard G40, 7,4 m (49) | Guirlande lumineuse extérieure HeiPard G40, 12 m (48) |
| IT | Catena luminosa da esterno HeiPard G40, 7,4 m, bianco caldo (59) | Catena luminosa da esterno HeiPard G40, 12 m, bianco caldo (58) |

- **Alle fünf Sprachen ohne Birnenzahl** (Regel aus Teil K 2.1: Kürzen beginnt bei der Anzahl). Mein erster Plan war
  der volle Titel als DE-SEO-Titel, weil er mit 60 und 59 Zeichen passt. Shopify speichert aber keinen `seo.title`,
  der gleich dem Produkttitel ist: Mein `productUpdate` um 14:30 Uhr kam ohne Fehler zurück, `seo.title` blieb leer
  und nichts änderte sich. Ohne deutschen SEO-Titel gibt es auch kein übersetzbares Feld `meta_title`. Darum ist DE
  jetzt ebenfalls ohne Anzahl, wie EN und IT. Der zweite Versuch kurz danach wurde gespeichert, die
  Meta-Beschreibung blieb gleich.
- **ES und FR** wären auch ohne Anzahl noch 61 bis 64 Zeichen lang. Hätte ich als Nächstes das Maß gestrichen, wären
  -15 und -25 gleich gewesen. Darum fällt dort die Lichtfarbe weg, die bei beiden gleich ist.
- **Kein SEO-Titel ist danach doppelt.** Geprüft gegen alle Seitentitel in ES, FR und IT und gegen die EN-Seitentitel
  der G40-, S11- und ST38-Produkte.

**Länge der übrigen SEO-Titel:** Die Übersetzungen folgen dem deutschen SEO-Titel. Gekürzt habe ich nur bei G40, wie
Leon es vorgegeben hat. Sieben der übrigen geänderten SEO-Titel waren schon vorher über 60 Zeichen und sind es noch.
Beispiele: ES hp-rgb-200a 68, FR hp-ctl-180m 70. Zwei sind etwas länger geworden, weil „multicolore“ länger ist als
„colorata“: IT hp-vlm-100l von 61 auf 64, IT hp-dgm-002 von 68 auf 69. Das bleibt ein Befund.

**Nicht geändert, nur Befund:**

- „LEDs“ steht noch in den ES-Beschreibungen von hp-rgb-500a, hp-rnm-200 und hp-rit-280 und in den
  ES-Meta-Beschreibungen von hp-olg-200 und hp-olt-200. Leons Entscheidung betraf die Titel.
- FR hp-wbf-180: Titel und Produkttyp sagen „Sapin lumineux“ (Tanne), obwohl es eine Birke ist. Die
  Meta-Beschreibung sagt „Arbre lumineux“.
- FR-Produkttyp von hp-dgm-001 und hp-dgm-002 ist „Pic de jardin“. Titel und Glossar sagen „Piquet de jardin“.
- Der FR-Titel von hp-rmp-180 hat einen geraden Apostroph („l'extérieur“). Das Glossar verlangt den typografischen.
- Der ES-Titel von hp-fxf-001 beginnt mit „HeiPard reno LED …“. Die übrigen ES-Titel beginnen mit der Produktart.

## Lauf 6b: Alt-Texte der B2-Blöcke bei CL und BSL

Grundlage: Leons Entscheidung vom 17.12., Punkt 2. Die Asset-Instanz hat feature_b2 in ihrem Lauf A ersetzt, von
14:05 bis 14:07 Uhr: OLH-G40 mit OLHG40_B2_02, CL mit CL_B2_03, BSL mit BSL_B2_03. Der Alt-Text kommt aus dem Feld
`alt` des Block-Metaobjekts (`feature_block`).

- **Liste vorher und nachher:** `docs/data/teilx-lauf6b-liste.csv` (10 Zeilen).
- **Rückweg:** `docs/data/teilx-lauf6b-rueckweg.json`. Zuerst `metaobjectUpdate` mit dem alten DE-Alt, danach die
  alten Übersetzungen mit dem dann wieder alten Digest.
- **Geschrieben:** DE per `metaobjectUpdate` um 14:33:31 Uhr, danach EN, ES, FR und IT (8 Übersetzungen, alle
  `outdated` false). DE und EN sind Leons Texte. ES, FR und IT folgen dem Glossar und den Datei-Alts der
  Asset-Instanz („ante una tienda“, „su un comodino“):

| Block | ES | FR | IT |
|---|---|---|---|
| cl-b2 | Farol de camping HeiPard de borde verde oliva y guirnalda de luces LED en una mesa de madera ante una tienda. | Lanterne de camping HeiPard cerclée de vert olive sur une table en bois devant une tente, avec une guirlande lumineuse LED. | Lanterna da campeggio HeiPard con bordo verde oliva e catena luminosa LED su un tavolo di legno davanti a una tenda. |
| bsl-b2 | Primer plano: guirnalda de luces micro LED HeiPard blanco cálido, cable plateado, sobre marco y libro en mesita de noche. | Gros plan : guirlande lumineuse micro LED HeiPard blanc chaud sur fil argenté, cadre et livre sur une table de nuit. | Primo piano: catena luminosa micro LED HeiPard bianco caldo su filo argentato, cornice e libro su un comodino. |

- olh-g40-b2 bleibt, wie Leon es entschieden hat. Laut Asset-Instanz passt der Text zum neuen Bild. Eine kleine
  Abweichung im EN-Text steht als Befund in ihrem Bericht.

**Prüfung an der Storefront** (alle Abrufe nacheinander, 1,2 s Pause):

| Prüfung | Ergebnis |
|---|---|
| Lauf 6: Titel (`.js` und Überschrift), Produkttyp, Seitentitel, G40 DE (SEO-Titel und Meta-Beschreibung), Kollektionen (`collections.json`, Überschrift, Seitentitel), EN-Menü. 14:34 bis 14:36 Uhr | 118 von 119. Abweichung: „Cozy evening“ noch einmal auf der EN-Startseite, an der Anlass-Karte. Nach dem Nachtrag um 14:38 Uhr 119 von 119 (alte Schreibweise 0, „Fairy lights“ 0) |
| Lauf 6b: Familien OLH-G40 (5 Produkte), CL (2), BSL (4) × 5 Sprachen, 14:36 bis 14:37 Uhr | 55 von 55: neues B2-Bild mit dem Block-Alt, kein B2_01 mehr |
| Vorlauf vor dem Schreiben (14:09 und 14:20 Uhr) | Alle Abweichungen erklärt: die „vorher“-Werte der Listen, dazu die G40-Felder, die es noch nicht gab, und „Cozy Evening“, das noch fehlte. Das versteckte „Collection:“ vor der Kollektionsüberschrift lässt die Prüfung seitdem weg. OLH-G40 stimmte schon (25 von 25) |

**Wache der Asset-Instanz** (w22 gegen w21, 14:46 bis 14:48 Uhr, nach ihrem Lauf B von 14:45 bis 14:46 Uhr): ohne
Befund. Alle Änderungen an Produkten, Kollektionen, Menü, Anlass-Karte und Blöcken stammen aus den Listen und stimmen
zeichengleich. Die Meta-Beschreibung von G40 und Daniels Wert an hp-rpm-200 sind unverändert. Dazu kommen 149 neue
Checkout-Schlüssel (`shopify.checkout.*`), die Shopify selbst angelegt hat. Ihre Frage nach updatedAt 09:10 bis 09:14 Uhr
an hp-olh-g40-15, -20, -25, -35, -50, hp-bsl-100-1p und hp-scwl-15m2p-mc: Das kam weder von mir (erster Schreibzugriff
heute 14:30 Uhr) noch von ihr (Protokolle des Tages beginnen erst um 13:42 Uhr). In ihrer Lesung um 14:52 Uhr trägt kein
Metafeld, kein Medium, keine Variante und kein InventoryItem der sieben Produkte einen Zeitstempel von 09:1x Uhr,
sichtbar geändert hat sich also nichts. Sie meldet es Leon als ungeklärt, vermutlich Admin oder App.

## Lauf 7: Restfunde aus Lauf 6

Grundlage: Leons Entscheidung vom 17.12. (nach der Abnahme von Lauf 6 und 6b). Das betrifft „LEDs“ in den drei
ES-Beschreibungen und zwei ES-Meta-Beschreibungen, die Birke in FR bei hp-wbf-180 und „Piquet“ im FR-Produkttyp von
hp-dgm-001 und -002. Dazu kommen das Kürzen der sieben SEO-Titel über 60 Zeichen und der Block-Alt cl-b2 mit „steht“
statt „liegt“.

- **Liste vorher und nachher:** `docs/data/teilx-lauf7-liste.csv` (35 Zeilen, mit Spalte `grund`).
- **Rückweg:** `docs/data/teilx-lauf7-rueckweg.json`. Zuerst die alten Produkt-Übersetzungen, dann `metaobjectUpdate`
  mit den alten DE-Alts. Danach die alten Block-Übersetzungen mit dem dann wieder alten Digest.
- **Vorlauf an der Storefront** um 22:08 Uhr: Alle 31 „vorher“-Werte der Produkte sind zeichengleich mit der
  Storefront.
- **Schreibzeit** mit der Asset-Instanz abgestimmt: ihr Lauf (Datei-Alts CL_B2_03 und BSL_B2_03) 22:20 bis 22:21 Uhr,
  danach ihre Freigabe.
- **Geschrieben** von 22:21 bis 22:23 Uhr: 25 Produkt-Übersetzungen an 18 Produkten in drei Paketen, dann zwei
  `metaobjectUpdate` (alt DE) und acht Block-Übersetzungen mit dem neuen Digest. Alle `outdated` false, keine
  `userErrors`. Keine Medien, keine DE-Felder an Produkten.
- **Fehler beim Schreiben, sofort behoben:** Im ersten `metaobjectUpdate` an cl-b2 stand durch einen Abschreibfehler
  ein weiches Trennzeichen (U+00AD) in „olivgrünem“. Ich habe es Sekunden später mit einem zweiten `metaobjectUpdate`
  korrigiert, noch vor den Block-Übersetzungen. Danach waren beide DE-Digests gleich denen der Liste (cl-b2 `5059ba40…`,
  gleich dem Datei-Digest der Asset-Instanz; bsl-b2 `072448db…`). Die Storefront-Prüfung danach fand in allen fünf
  Sprachen den richtigen Text.
- **Shop-Name** geprüft vor dem ersten der drei Übersetzungspakete. Vor dem zweiten und dritten Paket habe ich die
  Prüfung nicht wiederholt, alle drei liefen innerhalb einer Minute. Vor jedem Block-Schreibzugriff habe ich wieder
  einzeln geprüft, auch vor der Korrektur.

**Zusätze, die Leon nicht genannt hat.** Sie stehen in der Liste mit „Zusatz“, als eindeutige Glossarfehler nach Auftrag
§5. Gefunden habe ich sie beim Lesen und bei einer Suche über alle 220 ES- und FR-Produktseiten (21:58 bis 22:03 Uhr):

- „LEDs“ in weiteren ES-Meta-Beschreibungen: hp-rit-280, hp-dfm-750-eu, hp-olg-200m, hp-olg-200w, hp-olg-800,
  hp-u20-200. Mein Befund aus Lauf 6 nannte sie nicht, er war unvollständig. Die Nachsuche nach dem Lauf fand in
  ES und FR kein „LEDs“ mehr in übersetzten Texten.
- hp-wbf-210, die Schwester von hp-wbf-180: FR-Titel und FR-Produkttyp „Sapin lumineux“ → „Arbre lumineux“, wie bei
  -180.
- FR-Beschreibung von hp-dgm-001: „le pic de jardin“ → „le piquet de jardin“.

**SEO-Titel:** Gekürzt nach dem Titelmuster (`docs/projektstand.md`): Zuerst fällt die Anzahl weg, dann das Maß.

| Produkt | Sprache | vorher | nachher |
|---|---|---|---|
| hp-rgb-200a | ES | Guirnalda de luces RGB inteligente HeiPard con app, 20 m con 200 LED (68) | Guirnalda de luces RGB inteligente HeiPard con app, 20 m (56) |
| hp-rgb-300a | ES | … 30 m con 300 LED (68) | … 30 m (56) |
| hp-dgm-001 | ES | Estaca de jardín LED HeiPard Estrella con 120 LED, blanco cálido (64) | Estaca de jardín LED HeiPard Estrella, blanco cálido (52) |
| hp-ctl-180m | FR | Guirlande lumineuse pour arbre HeiPard 1,5 m avec 180 LED, multicolore (70) | Guirlande lumineuse pour arbre HeiPard 1,5 m, multicolore (57) |
| hp-olt-200 | FR | Guirlande lumineuse HeiPard 20 m avec 200 LED, câble transparent (64) | Guirlande lumineuse HeiPard 20 m, câble transparent (51) |
| hp-vlm-100l | IT | Catena luminosa HeiPard da 10 a 30 m, bianco caldo e multicolore (64) | Catena luminosa HeiPard, bianco caldo e multicolore (51) |
| hp-dgm-002 | IT | Picchetto da giardino a LED a spirale HeiPard con 70 LED, multicolore (69) | Picchetto da giardino a LED a spirale HeiPard, multicolore (58) |

- hp-vlm-100l hat keine Anzahl im Titel, darum fiel nach der Regel das Maß weg. Ohne „da “ wären es noch 61 Zeichen.
- Kein neuer SEO-Titel ist doppelt, geprüft gegen alle 330 Seitentitel in ES, FR und IT.

**FR-Produkttypen und Titel:**

- hp-wbf-180 und -210: Titel „Arbre lumineux LED HeiPard Bouleau …“, Produkttyp „Arbre lumineux LED bouleau“. Das
  Glossar sagt „arbre lumineux (LED) bouleau“, die Meta-Beschreibungen sagten es schon.
- hp-dgm-001 und -002: Produkttyp „Piquet de jardin LED étoile“ und „Piquet de jardin LED en spirale“. Das Glossar
  sagt „piquet de jardin“, Titel und Meta-Beschreibungen sagten es schon.

**Block-Alts cl-b2 und bsl-b2, höchstens 125 Zeichen.** Die Asset-Instanz hatte im Bericht A49 gefragt, ob sie
CL EN und BSL DE kürzen soll: „Dann gilt das auch für den Block (Theme-Instanz).“ Leons Antwort zu A49 war, beide auf
höchstens 125 Zeichen zu kürzen, ohne Inhalt zu verlieren, und ES/FR/IT mitzuprüfen. Darum gilt die Grenze auch hier.
Leons DE-Text mit „steht“ hat mit Punkt 126 Zeichen.

- **cl-b2:** Alle fünf Sprachen sind wortgleich mit den neuen Datei-Alts von CL_B2_03 (Asset-Instanz, A50), ohne
  Schlusspunkt: DE 125, EN 125, ES 119, FR 125, IT 125. In ES, FR und IT steht jetzt auch das Stehen („de pie sobre“,
  „debout sur“, „in piedi su“).
- **bsl-b2:** DE ist jetzt „Nahaufnahme: warmweiße HeiPard Mikro-LED-Lichterkette auf silbernem Draht über
  Bilderrahmen und Buch auf einem Nachttisch.“ Das ist der neue Datei-Alt von BSL_B2_03 plus Punkt, 122 Zeichen statt
  128. EN, ES, FR und IT sind im Wortlaut gleich (110 bis 121 Zeichen) und mit dem neuen Digest neu registriert.

**Prüfung an der Storefront** (alle Abrufe nacheinander, 1,2 s Pause):

| Prüfung | Ergebnis |
|---|---|
| Vorlauf 22:07 bis 22:08 Uhr | 16 von 61 schon richtig (bsl-b2 EN/ES/FR/IT, Wortlaut gleich). Alle 31 Produktwerte zeigten den „vorher“-Wert der Liste |
| Lauf 7, 22:23 bis 22:25 Uhr: Titel (`.js` und Überschrift), Produkttyp (`.js` und Zeile über dem Titel), Seitentitel, Meta-Beschreibung, Beschreibung (`.js`), Block-Alts an CL (2 Produkte) und BSL (4) in 5 Sprachen | 61 von 61 zeichengleich |
| Nachsuche über alle 220 ES- und FR-Produktseiten, 22:26 bis 22:31 Uhr, 41 Seiten einzeln nachgeholt 22:33 bis 22:35 Uhr | Kein „LEDs“ und kein „Pic de jardin“ mehr. „Sapin lumineux“ noch bei hp-wwf-180 (siehe unten). Die übrigen „sapin“ meinen den Tannenbaum und sind richtig |

**Fehler bei der Nachsuche:** Ich habe sie ein zweites Mal gestartet, während die erste noch lief. Deren Ausgabedatei
war noch leer, und ich hielt den Lauf für gescheitert. Von etwa 22:28 bis 22:31 Uhr liefen darum zwei Abrufreihen
gleichzeitig, gegen die Regel. 41 Seiten der ersten Reihe kamen mit Status 429 (zu viele Anfragen) zurück. Die zweite
Reihe habe ich gestoppt und geprüft, dass kein Prozess mehr läuft. Nach 90 Sekunden Pause habe ich die 41 Seiten einzeln
nachgeholt, mit 2 s Abstand, alle mit Status 200.

**hp-wwf-180, nicht mehr geändert:** Auch das ist eine Birke („LED-Lichterbaum Birke 1,8 m oder 2,1 m“). FR sagt in
Titel, SEO-Titel, Meta-Beschreibung und Produkttyp noch „Sapin lumineux“. Gefunden habe ich es erst bei der Nachsuche,
da lief die Wache der Asset-Instanz schon. Darum habe ich heute nicht mehr geschrieben. Vorschlag: im nächsten
abgestimmten Schreibfenster angleichen wie bei -180 und -210.

**Nicht geändert, weil nicht Teil der Entscheidung:** der gerade Apostroph im FR-Titel von hp-rmp-180 und die
Wortstellung im ES-Titel von hp-fxf-001.

**Neue Befunde, nicht geändert:**

- ES-Beschreibung von hp-dgm-001: „el estaca de jardín“, „Colocado …“ und „Está diseñado“. „Estaca“ ist weiblich,
  richtig wäre „la estaca“, „Colocada“ und „diseñada“.
- Seitentitel über 60 Zeichen gibt es in ES, FR und IT noch viele. In der Lesung um 13:50 Uhr waren es 224 von 330
  (ES 78, FR 82, IT 64), meist übersetzte SEO-Titel, die dem langen deutschen SEO-Titel folgen. Lauf 6 und 7 haben nur
  die Fälle aus Leons Entscheidung gekürzt. Vorschlag für die Zeit nach dem Launch: ein eigener Lauf nach dem
  Titelmuster, Liste vorher.

## Lauf 8: Restfunde aus Lauf 7, Telefonfeld und Produktlink

Grundlage: Leons Antwort vom 18.12. Lauf 7 ist abgenommen, die Zusätze bleiben, die Grenze von 125 Zeichen gilt auch
für die Blöcke. Umgesetzt sind die Punkte 2a bis 2d (Übersetzungen) und 4 bis 6 (Kontaktformular, Produktlink).
Punkt 3, die langen Seitentitel, steht in `docs/nach-dem-launch.md`.

- **Liste vorher und nachher:** `docs/data/teilx-lauf8-liste.csv` (13 Zeilen: 7 Übersetzungen, 6 Theme-Zeilen).
- **Rückweg:** `docs/data/teilx-lauf8-rueckweg.json`: `git revert 600a2b7`, danach `translationsRegister` mit den alten
  Werten (die Digests gelten, solange sich der DE-Wert nicht ändert).
- **Ablauf:**
  - Die Asset-Instanz wusste vorab von der Theme-Änderung (Nachricht gegen 12:30 Uhr). Ihr Lauf an hp-vlm-100l ging
    von 12:45 bis 12:46 Uhr, ihr „fertig“ kam um 12:46 Uhr.
  - Vorlauf 12:37 Uhr: Alle 11 alten Werte stimmen an der Storefront Zeichen für Zeichen mit der Liste.
  - 12:47 Uhr: Shop-Name „HeiPard“, danach ein einziges Paket `translationsRegister` (4 Produkte, 7 Werte), ohne
    `userErrors`. Storefront direkt danach: 11 von 11.
  - Theme: Theme Check gleich `tc33`, Commit `600a2b7`, gepusht um 12:55:00 Uhr, wie der Asset-Instanz angesagt. Alle 10
    Dateien waren von 12:55:14 bis 12:55:17 Uhr live, MD5 gleich Git. `templates/product.json` ist unverändert.
  - Die Liste mit IDs ging gegen 13:00 Uhr an die Asset-Instanz. Ihre Wache w24 war ohne Befund zu Lauf 8: genau die
    7 Übersetzungen der Liste, sonst keine Produktänderung, Daniels Wert an hp-rpm-200 unverändert. Die drei neuen
    Schlüssel sind in allen fünf Sprachen da. Blöcke und Datei-Alts von CL und BSL sind unverändert, hp-vlm-100l hat 0
    Abweichungen.
  - Nebenbefund der Wache, ohne Bezug zu Lauf 8: Seit 11:23 Uhr sind alle 110 aktiven Produkte im Kanal „Shopify
    Catalog“ veröffentlicht (Publication 358399803725, autoPublish an), die 74 Kollektionen schon seit 17.12., 10:19 Uhr.
    Daher kommt das updatedAt 11:23 Uhr an allen Produkten. Inhalte und Online Store sind unverändert. Die
    Asset-Instanz meldet es Leon, geändert wird nichts.
- **Mein Fehler:** Im Schreibaufruf standen die Werte mit `\u`-Escapes. Genau das soll ich seit dem U+00AD-Fehler
  vermeiden. Die Storefront-Prüfung gegen die Werte aus der Datei ergab 11 von 11 gleich, verfälscht ist nichts.

**Übersetzungen:**

| Punkt | Produkt | Feld | vorher | nachher |
|---|---|---|---|---|
| 2a | hp-wwf-180 | FR Titel, Produkttyp, SEO-Titel, Meta-Beschreibung | „Sapin lumineux …“ | „Arbre lumineux …“, sonst unverändert (beide Wörter männlich) |
| 2b | hp-dgm-001 | ES Beschreibung | „Colocado …, el estaca …“, „Está diseñado …“ | „Colocada …, la estaca …“, „Está diseñada …“ |
| 2c | hp-rmp-180 | FR Titel | „… pour l'extérieur“ | „… pour l’extérieur“ |
| 2d | hp-fxf-001 | ES Titel | „HeiPard reno LED con trineo y 180 LED“ | „Reno LED HeiPard con trineo y 180 LED“ |

- **2a:** Der FR-Titel von hp-wwf-180 hat 91 Zeichen (Grenze 90), der SEO-Titel 62. Das war schon vorher so und gehört
  zu den langen Titeln für die Zeit nach dem Launch.
- **2b:** Titel, Produkttyp, SEO-Titel und Meta-Beschreibung in ES haben keinen Artikel und kein Wort, das sich auf
  „estaca“ bezieht. Sie bleiben, wie sie sind.
- **2c, Zählung:** Gezählt am 18.12. von 12:30 bis 12:34 Uhr. Gezählt habe ich Apostrophe zwischen zwei Buchstaben,
  ohne den Titel von hp-rmp-180. Quellen: `products.json` und `collections.json` der FR-Storefront, die 110
  FR-Produktseiten (Seitentitel und Meta-Beschreibung) und `locales/fr.json`.

| Quelle | typografisch ’ | gerade ' |
|---|---|---|
| Produkte (Titel, Typ, Beschreibung, Varianten) | 538 | 89 |
| Seitentitel und Meta-Beschreibungen | 108 | 9 |
| Kollektionen | 0 | 1 |
| Theme `fr.json` | 60 | 49 |
| **Summe** | **706** | **148** |

- **2d:** 109 von 110 ES-Titeln beginnen mit der Produktart, hp-fxf-001 war der einzige mit „HeiPard“ vorn. Der neue
  Titel folgt dem Aufbau von hp-dgm-001 („Estaca de jardín LED HeiPard con estrella …“).

**Kontaktformular und Produktlink:**

- **Telefonfeld:** „Telefonnummer (freiwillig)“ steht zwischen E-Mail und „Produkt oder Artikelnummer“, mit
  `name="contact[Telefonnummer]"`, `type="tel"` und `autocomplete="tel"`. Es ist kein Pflichtfeld und hat kein
  `pattern`. Der Zusatz „(freiwillig)“ ist so gestaltet wie „(Pflichtfeld)“. Beschriftung: EN „Phone number
  (optional)“, ES „Número de teléfono (opcional)“, FR „Numéro de téléphone (facultatif)“, IT „Numero di telefono
  (facoltativo)“.
- **Produktlink:** Er steht unter den Kaufknöpfen (`snippets/heipard-produkt-frage.liquid`, aufgerufen in
  `sections/main-product.liquid`). Er führt auf `/pages/contact?produkt=…#nachricht` in der Sprache der Seite. Der Wert
  ist der Produkttitel in der Sprache der Seite und dahinter in Klammern die SKU der gewählten Variante, höchstens 200
  Zeichen. Nach einem Variantenwechsel tauscht `heipard-variant.js` den Absatz aus der neu gerenderten Sektion
  (`data-heipard-vswap`, wie bei den Technik-Kacheln). Auf der Hilfe-Seite setzt ein Skript den Wert nur über `.value`,
  höchstens 200 Zeichen. Ohne Parameter bleibt das Feld leer.
- **Linktext:** EN „Question about this product?“, ES „¿Tienes una pregunta sobre este producto?“, FR „Une question
  sur ce produit ?“ (geschütztes Leerzeichen), IT „Hai una domanda su questo prodotto?“. ES und IT stehen in der
  Du-Form wie die übrigen Texte dort.
- **Gestaltung:** Sprechblase in Terracotta, Text halbfett in der Schriftfarbe, Unterstrich in Terracotta. Terracotta
  als Textfarbe hätte auf Creme nur etwa 3,4:1 Kontrast.
- **Erst über product.json, dann im Code:** Zuerst stand der Link als eigener Block in `templates/product.json`. Theme
  Check meldete das Snippet dann als unbenutzt, wie schon `heipard-gpsr` und `heipard-product-specs`. Darum ruft
  jetzt `main-product.liquid` das Snippet auf, und das Template bleibt unverändert.

**Prüfung im Browser** (headless Edge, 12:58 bis 12:59 Uhr, `hp-wwf-180` mit 1,8 m und 2,1 m):

| Prüfung | Ergebnis |
|---|---|
| Kontaktseite, 5 Sprachen, 1440 und 390 px | Telefonfeld zwischen E-Mail und Produkt, Attribute wie oben, Beschriftung je Sprache, Produktfeld ohne Parameter leer, kein Querscrollen |
| Produktseite, 5 Sprachen, 1440 und 390 px | Link sichtbar, Text je Sprache, Ziel `/<Sprache>/pages/contact#nachricht`, Wert gleich Titel und SKU der gewählten Variante, kein Querscrollen |
| Variantenwechsel auf 2,1 m | Wert wechselt auf die SKU der neuen Variante, in allen 10 Durchläufen |
| Klick auf den Link | Kontaktseite in derselben Sprache, Feld vorgefüllt, Formular oben im Blick |
| `?produkt=` mit HTML und Skript | steht als Text im Feld, kein Bild, kein Skript ausgeführt |
| `?produkt=` mit 250 Zeichen | im Feld 200 Zeichen |
| **Summe** | **164 von 164** |

- Mobil lag beim Klick das Cookie-Banner über dem Link. Bis zur Einwilligung ist das normal. Am Desktop sitzt das
  Banner rechts unten und verdeckt den Link nicht.
- **Showroom-Modus:** Er ist im Theme standardmäßig an (`showroom_mode`). Darum steht auf der Produktseite zurzeit
  „Bald im Shop erhältlich“ mit dem Knopf „Bei Fragen schreiben“ (auf `/pages/contact`, ohne Vorfüllen) und direkt
  darunter der neue Link. Mit dem Launch fällt der Knopf weg. Bis dahin sind es zwei Wege übereinander, Frage an Leon
  in den offenen Punkten.

**Für die Asset-Instanz geprüft** (12:48 bis 12:51 Uhr, vor dem Push, DE und FR): hp-vlm-100l zeigt als Bild 1 und bei
10, 20 und 30 m die Retusche `HP-VLM-100L_91npxAPUuxL_retusche.jpg`. Auf der Fernbedienung unten links (Ausschnitt aus
dem Original, 2000 × 2000) sind weder GP-Zeichen noch Herstellerschrift zu sehen. „6639H“ auf der Timer-Taste ist echt,
siehe Tyler in den offenen Punkten.

**Neue Befunde, nicht geändert:**

- Gerader Apostroph in weiteren FR-Titeln: hp-dlm-100h („d'Halloween“, auch im Produkttyp und im SEO-Titel), hp-isl-264,
  hp-isl-360-eu, hp-isl-486 und hp-sblb-100l-ww-new („pour l'extérieur“). Dazu 83 Stellen in 22 FR-Beschreibungen,
  8 Meta-Beschreibungen, der Kollektionstitel „Page d'accueil“ und 49 Texte in `locales/fr.json`.

## Offene Punkte

| Wer | Punkt |
|---|---|
| Leon | Drei Testmails über das Formular auf Hilfe & Kontakt, eine davon über den Link „Frage zu diesem Produkt?“ auf einer Produktseite. Bitte im Postfach prüfen, ob Thema, Telefonnummer (wenn ausgefüllt) und „Produkt oder Artikelnummer“ ankommen. Aus Lauf 4 noch offen: eine Mail mit dem Thema „Händler werden“ |
| Leon | Showroom-Modus: Bis zum Launch stehen auf der Produktseite der Knopf „Bei Fragen schreiben“ und darunter der neue Link. So lassen, den Link im Showroom-Modus ausblenden, oder den Knopf ebenfalls mit Titel und SKU vorfüllen? |
| Leon | Rechtstexte (nicht angefasst): leere Überschriften, deutsche Ortsnamen in EN/ES/FR/IT, Versandpreise im Showroom-Modus. Die Zahlungsarten nennen giropay/paydirekt und Sofortüberweisung. giropay wurde nach meinem Stand Ende 2024 eingestellt, bitte mit dem Checkout abgleichen |
| Tyler | hp-ols-g40-25 und hp-ols-g40-35: Birnenabstand fehlt, bei der -35 auch die Zuleitung. Ohne diese Werte gibt es keine beleuchtete Länge, darum noch ohne Beschreibung |
| Tyler | Timer: Die Fernbedienung trägt „6639 H“ (hp-olt-300-eu nennt es so), die Beschreibung von hp-dpt-300 deutet es als „6 an, 6 aus, 3 an und 9 aus“. Was macht der Timer genau? |
| Tyler | Kettenplan ohne Längen bei HP-TPM-300 (G63) und hp-ol-s11-50 (G06), Befund der Asset-Instanz |
| Daniel | FR „rouleau“ oder „bobine“ (in der FR-Beschreibung von hp-rpm-200 fehlt das Wort darum). Stichproben 4 C vom 16.12. mit den Nachträgen zu Lauf 4 und 5 (`docs/data/uebersetzung-stichprobe-2026-12-16.md`) vom 17.12. zu Lauf 6, 6b und 7 (`docs/data/uebersetzung-stichprobe-2026-12-17.md`) und vom 18.12. zu Lauf 8 (`docs/data/uebersetzung-stichprobe-2026-12-18.md`). Im Teil vom 16.12. steht auch der IT-Hero-Knopf mit der Alternative „I nostri prodotti preferiti“ |
| Leon | Gerader Apostroph in weiteren FR-Titeln (Befund Lauf 8, nicht geändert): hp-dlm-100h, hp-isl-264, hp-isl-360-eu, hp-isl-486, hp-sblb-100l-ww-new. Bei Bedarf im nächsten abgestimmten Fenster wie hp-rmp-180? Die Beschreibungen und `fr.json` gehören eher zu Daniels FR-Runde |
| Asset-Instanz | Angaben, die in Abschnitt 4 fehlen, weil Felder sie nicht oder widersprüchlich belegen (Tabelle dort), z. B. Fernbedienung bei hp-ol-25, Einsatzbereich bei hp-ols-s17-16-eu. Wird ein Feld nachgetragen, ergänze ich den Text |
| Asset-Instanz | G40-Längen: Beleuchtete Länge plus Zuleitung ist bei -15 und -20 um 0,1 m kürzer als die Gesamtlänge im Feld. Die Texte nennen die Feldwerte |
| Asset-Instanz | 8 offene Optionsnamen (z. B. hp-tpm-400-eu-1 „LED-Anzahl“, hp-uct-200-eu „Ausführung“), ihr Befund, sie klärt |
| Asset-Instanz | Variantenfelder hp-rpm-200: 20 m „Innen & Außen“ mit IP67 und 9 Leuchtmodi, 40 m nur „Außen“ ohne IP und Modi. Gewollt oder Lücke? Die Beschreibung lässt IP, Einsatzbereich und Modi darum weg |
| Bekannt | hp-bsm-002 liegt nur in `familie-bsm`, darum ohne „Passt dazu“. Schema-Sprachdateien weichen vom Dawn-Stand ab (Theme Check, Grundstand). 28 Metaobjekte ohne Übersetzung, alle Entwürfe oder nicht verwendet |
