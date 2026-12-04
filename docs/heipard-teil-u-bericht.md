# Bericht Teil U: Launch als Showroom

**Stand:** Freitag, 04.12.2026, 03:20 Uhr (deutsche Zeit). Wird bis zum Launch fortgeschrieben.

**Aufträge:** `heipard-theme-auftrag-teil-u.md` (03.12.) und `heipard-theme-nachtrag-teil-u.md` (04.12., nachts).

**Kurz:**
- **Liste für Daniel:** Teil U 2 abgenommen. Nach dem Nachtrag nachgezogen, jetzt 2.906 Zeilen.
- **Pflege-Texte** (Nachtrag 3): Lichterkegel und Kunstbäume seit 02:15 live, DE und EN.
- **Feste Texte in Sprachschlüsseln** (Nachtrag 2): live seit 02:42. EN zeigt im Kopf und Fuß kein Deutsch mehr, ES,
  FR und IT zeigen bis zu Daniels Übersetzung Englisch.
- **vam-frage-1** (Nachtrag 4): seit 02:26 aus der Fragenliste, steht in `nach-tyler.md`.
- **dramaturgie** (Nachtrag 1.2): Die Asset-Instanz hat um 02:31 zurückgesetzt. Vier von fünf Hero-Produkten zeigen in
  allen Sprachen gleich viele Blöcke. Am fünften fehlt auf FR und IT das Zeitband, Ursache ist `stromquelle`.
- **Weiterleitungen** (Teil U 5): 63 angelegt, 65 von 66 Aufrufen geprüft, Liste mit IDs im Repo. Leon kann die Domain
  umstellen.
- **Vor dem Launch wichtig:** drei Funde an der Storefront (Abschnitt 8), darunter sichtbares `&#39;` in Überschriften
  auf FR und IT.
- **Vorschau-Theme:** #200416035149 „zz-vorschau Teil U Sprachschlüssel (kann weg)“. Löschen geht nur im Admin.
- **Nicht im Auftrag:** steht in `docs/nach-dem-launch.md`.

## Zeitleiste (04.12.2026, deutsche Zeit)

| Uhrzeit | Was |
|---|---|
| 02:12 | `git pull`, main = 4b7f26f |
| 02:14 | Liste Pflege-Texte committet (`c6fd581`), vorher Storefront-Aufnahmen mobil |
| 02:15:32 | DE `kat-weihnachtsbaum` und `kat-kunstbaum` geschrieben, 02:16 EN mit Digest |
| 02:18 | Storefront mobil DE und EN: 6 von 6 Seiten zeigen den neuen Text |
| 02:2x | Vorschau-Theme #200416035149 als Kopie von live, Sprachschlüssel DE/EN dort getestet |
| 02:25:56 | vam-frage-1 in `nach-tyler.md` committet (`fb07fbe`), danach 02:26:27 aus `heipard.fragen` genommen |
| 02:30 | Feldliste „Codes im Theme“ an die Asset-Instanz (Auftrag 42, 2.2) |
| 02:31 | Asset-Instanz setzt `dramaturgie` in allen Sprachen auf den Code |
| 02:40:07 | Commit 1 Sprachschlüssel live (`f178969`), Prüfsummen 02:40:13 gleich `main` |
| 02:41 | Blockzählung an fünf Hero-Produkten in fünf Sprachen |
| 02:42:31 | Commit 2 Sprachschlüssel live (`a769aa3`), Prüfsummen 02:42:38 gleich `main` |
| 02:45 | Live-Prüfung Kopf und Fuß: 3 Seiten, 5 Sprachen, Desktop und mobil |
| 02:51 | Daniels Liste nachgezogen (`07f2d74`) |
| 02:52:39 | Liste Weiterleitungen committet (`a36dd19`) |
| 02:53 bis 02:56 | 63 Weiterleitungen angelegt |
| 02:57 | Prüfung 66 Aufrufe, IDs in die Liste (`253bb44`) |

## 1. Pflege-Texte (Nachtrag 3, Teil U 3)

**Liste vorher:** `docs/data/teilu-pflege.csv` (Spalten vorher, nachher, Digest), committet vor dem Schreiben.

| Eintrag | wirkt an | DE vorher | DE nachher |
|---|---|---|---|
| `kat-weihnachtsbaum` | hp-rsp-180 (Lichterkegel) | Text für einen beleuchteten Kunstbaum (Teile, Segmente, Zweige) | Vorschlag aus Teil T: Kegel auf ebenen Boden, Erdspieß, vier Erdanker, 5 m Zuleitung, Reinigung, Lagerung der Lichtstränge |
| `kat-kunstbaum` | pec-150g, pvc-150g | „…, die Verbindungen rasten ein, Gewalt ist nicht nötig.“ | „…, Gewalt ist nicht nötig.“ (ohne „einrasten“, sonst gleich) |

- **Belege für den Kegeltext** (am 04.12. erneut gelesen): Lieferumfang mit Erdspieß und 4 Erdankern, `zuleitung_m` 5,0,
  `stromquelle` Netz, `material` Kupferdraht, Beschreibung „Lichtstränge aus Kupferdraht“. Kein Netzteil erwähnt.
- **EN** mit dem Digest des neuen DE-Werts, nach dem Glossar (power cord, outlet, ground stake).
- **Daniel:** ES, FR und IT zeigen am Kegel noch die alte (veraltete) Übersetzung, an den Kunstbäumen Deutsch. Der
  Hinweis „DE ändert sich“ ist aus seiner Liste raus.
- **Storefront live, mobil, DE und EN, vorher/nachher:** Kontaktbogen `docs/data/teilu-pflege-mobil.jpg`. Der Text im
  Block „Installation & Pflege“ ist an allen 6 Seiten wortgleich mit der Liste.
- **Rückweg:** Spalte „vorher“ der Liste per `metaobjectUpdate` zurückschreiben, danach EN mit dem Digest des alten
  DE-Werts.

## 2. Feste Texte in Sprachschlüsseln (Nachtrag 2)

**Stellen:** die 17 Zeilen aus Daniels Liste, dazu eine achtzehnte, die mein Lauf vom 03.12. nicht gefunden hatte:
„Alle Lichterketten ansehen“ unten im Mega-Menü (`snippets/header-dropdown-menu.liquid:93`). Dort stand auf EN „Alle
Fairy lights ansehen“, der Lauf prüfte nur Texte, die auf DE und EN gleich sind.

**Schlüssel (15):**

| Schlüssel | DE | EN |
|---|---|---|
| `heipard.mega_menu.desc_led_string_lights` | Der Allrounder für drinnen & draußen | The all-rounder for indoors & outdoors |
| `heipard.mega_menu.desc_christmas_tree_lights` | Für den Baum gemacht | Made for the tree |
| `heipard.mega_menu.desc_curtain` | Lichtervorhänge für Fenster & Wände | Curtain lights for windows & walls |
| `heipard.mega_menu.desc_icicle` | Eiszapfen-Effekt für Dach & Fassade | Icicle effect for roof & facade |
| `heipard.mega_menu.desc_cluster` | Dichte Lichtpunkte, voller Effekt | Dense points of light, full effect |
| `heipard.mega_menu.desc_net` | Lichternetze für Hecke & Busch | Net lights for hedges & bushes |
| `heipard.mega_menu.product_count.one` / `.other` | {{ count }} Produkt / Produkte | {{ count }} product / products |
| `heipard.mega_menu.highlight` | Bestseller entdecken | Discover bestsellers |
| `heipard.mega_menu.view_all` | Alle {{ title }} ansehen | View all {{ title }} |
| `heipard.mega_menu.moment_1` bis `_4` | Lange Tafeln, warmes Licht / Festlich von Baum bis Fenster / Warmes Licht für drinnen / Licht, das mitkommt | Long tables, warm light / Festive from tree to window / Warm light for indoors / Light that comes along |
| `heipard.footer.copyright` | © {{ year }} HeiPard, eine Marke der C&L Handels GmbH | © {{ year }} HeiPard, a brand of C&L Handels GmbH |

- **Produktzahl:** kommt aus der Kollektion (`all_products_count`, wie vorher), jetzt mit Einzahl und Mehrzahl über den
  Schlüssel.
- **Jahr:** `'now' | date: '%Y'`, wie vorher.
- **„Bestseller entdecken“:** Die Einstellung „Highlight-Überschrift“ hatte im Schema den Standard „Bestseller
  entdecken“. Damit war sie nie leer und der Sprachschlüssel griff nicht (in der Vorschau auf EN gesehen). Den Standard
  habe ich aus dem Schema genommen (`sections/header.liquid`), dazu ein Hinweis im Editor. Im Admin war kein eigener
  Wert gespeichert. Ein Wert, den jemand im Editor einträgt, geht weiter vor.

**ES, FR, IT:**
- **Was die Seite ohne Wert zeigt:** In der Vorschau zeigte ES ohne Schlüssel den deutschen Text (Rückfall auf die
  Hauptsprache), kein „translation missing“.
- **Gewählt: Englisch.** Für Besucher aus Spanien, Frankreich und Italien ist Englisch eher lesbar als Deutsch, und die
  Wache für Daniel erkennt „noch Englisch“ eindeutig.
- **Nur neue Zeilen:** In den drei Dateien sind 19 Zeilen dazugekommen, keine bestehende geändert. Per Skript geprüft:
  alle alten Zeilen unverändert und in gleicher Reihenfolge.
- **Live-Stand der Dateien:** Die Prüfsummen von live und `git` wichen vorher schon ab (Dateien zuletzt vom
  Sprach-Editor geschrieben). Den Inhalt von live `it.json` habe ich geladen: byte-gleich mit dem Bot-Commit `a1e443e`.
  Es ging also keine Übersetzung verloren.

**Theme Check vor jedem Commit:** `main` vorher 1 Fehler, 14 Warnungen. Nach `f178969` und nach `a769aa3` gleich, kein
Befund in den geänderten Dateien. Ein erster Lauf hatte `UndefinedObject current_year` gemeldet, das war vor dem Commit
behoben.

**Vorschau-Theme #200416035149:** Kopie von live, die geänderten Dateien per Raw-URL des Commits, Prüfsummen gleich
`git`. Geprüft wie danach live: DE gleich live, EN/ES/FR/IT ohne Deutsch, kein „translation missing“.

**Live (02:45), Startseite, Kollektion lichterketten, hp-ctl-210-eu-1, fünf Sprachen, Desktop und mobil (30 Ansichten):**

| Prüfung | Ergebnis |
|---|---|
| Prüfsummen der 8 Dateien | gleich `main` |
| DE Texte im Kopf und Fuß gegen vorher | 6 von 6 Ansichten gleich |
| DE Bild Fuß (Desktop und mobil), Kopf mobil | pixelgleich |
| DE Bild Mega-Menü Desktop | Text gleich, Bild nur durch den Zeitpunkt der Überblendung verschieden |
| EN, ES, FR, IT deutscher Rest in den 15 Stellen | keiner |
| „translation missing“ | nirgends |
| EN, ES, FR, IT gegen die Vorschau | gleich |

Kontaktbogen `docs/data/teilu-sprachschluessel.jpg` (DE, EN, FR, Desktop, Mega-Menü offen und Fuß).

**Daniels Liste:** Die 17 Zeilen „Nur an der Storefront“ sind durch 15 Zeilen mit den Schlüsseln ersetzt (Bereich „Kopf
und Fuß (neue Sprachschlüssel)“, Rang 2).

**Rückweg:** `git revert a769aa3 f178969`. Hat der Sprach-Editor die Dateien ES, FR oder IT zwischendurch geändert
(Bot-Commit), nur die drei Code-Dateien zurücknehmen; ungenutzte Schlüssel stören nicht.

## 3. vam-frage-1 (Nachtrag 4)

- **Vorher:** `heipard.fragen` an hp-vam-400l-eu-1 = vam-frage-1, vam-frage-2. **Nachher:** nur vam-frage-2. Das
  Metaobjekt vam-frage-1 ist unverändert, es hängt an keinem anderen Produkt.
- **Eintrag „wieder anhängen“:** `docs/data/nach-tyler.md`, mit genauem Wert vorher und Rückweg, committet vor dem
  Schreiben.
- **Storefront mobil DE und EN:** Kontaktbogen `docs/data/teilu-vam-fragen-mobil.jpg`. Vorher zwei Fragen, nachher nur
  „Was ist im Lieferumfang?“ bzw. „What's in the box?“.
- **Keine deutsche Frage mehr auf EN:** Alle 191 Fragen geprüft (API-Stand 03.12., 12:45). Ohne EN sind nur die drei
  Fragen von hp-stt-050 (nicht aktiv). Zwölf Antworten sind auf EN gleich DE, weil sie nur aus Zahl und Einheit
  bestehen („2 m.“, „3000 Kelvin.“).
- **Daniels Liste:** die zwei Zeilen von vam-frage-1 sind raus.
- **Rückweg:** `heipard.fragen` auf den Wert „vorher“ setzen.

## 4. dramaturgie nach dem Zurücksetzen (Nachtrag 1.2)

Die Asset-Instanz hat 149 Übersetzungen an 107 Produkten um 02:31 auf den Code gesetzt (Auftrag 42). Gezählt live,
Desktop, 02:41, Feature-Blöcke je Sprache:

| Produkt | DE | EN | ES | FR | IT | am 03.12. auf ES/FR/IT |
|---|---|---|---|---|---|---|
| hp-ol-30 | 10 | 10 | 10 | 10 | 10 | |
| hp-dct-200 | 10 | 10 | 10 | 10 | 10 | |
| hp-ctl-210-eu-1 | 7 | 7 | 7 | 7 | 7 | 6 |
| hp-dfm-600 | 9 | 9 | 9 | 9 | 9 | 7 |
| hp-sblb-60l-ww-new | 10 | 10 | 10 | 9 | 9 | |

Bei SBLB fehlt auf FR und IT das Zeitband. Ursache: `stromquelle` FR „Solaire“, IT „Solare“, das Theme vergleicht
`== 'Solar'` (Abschnitt 8, Punkt 3). Die 107 Zeilen `dramaturgie` sind aus Daniels Liste raus.

## 5. Weiterleitungen (Teil U 5)

**Ausgelesen:** Yoast-Sitemap von heipard.com (9 Teil-Sitemaps, 59 Adressen) und alle von dort verlinkten Seiten bis
zwei Ebenen tief: 68 Adressen, alle mit 200 bis auf einen toten Link.

**Liste:** `docs/data/launch-weiterleitungen.csv` (alt, neu, grund, quelle, Status und Titel alt, redirect_id,
Prüfung). Committet vor dem Schreiben (`a36dd19`), IDs danach (`253bb44`).

| Art | Anzahl | Ziel |
|---|---|---|
| Produkte | 7 | Produktseite nach Artikelnummer. Alte Sammelseiten (z. B. HP-CTL-180/240/300/360) auf die erste vorhandene Größe, deren Serienleiste führt zu den übrigen |
| Variantenfilter „25/30/50 LED-Leuchtmittel“ | 3 | hp-ol-25, hp-ol-30, hp-ol-50 |
| Kategorien | 9 | passende Kollektion. outdoor und campinglichter haben kein Gegenstück (Kollektionen outdoor und camping sind leer) und führen zu LED String Lights, wie der Menüpunkt „Camping & Unterwegs“ |
| Seiten | 13 | Rechtstexte zu `/policies/…`, Widerrufsbutton zu „Vertrag widerrufen“, Kontaktformular zu Kontakt, Warenkorb und Kasse zu `/cart`, Rest zur Startseite |
| FAQ (Avada) | 19 | Kontakt, Versand oder Startseite je nach Frage (der neue Shop hat keine FAQ-Seite) |
| Baukasten-Adressen und Autorenseite | 12 | Startseite |
| ohne Weiterleitung | 5 | Startseite, drei Schreibweisen ohne Schrägstrich, ein toter Link |

**Angelegt:** 63 per `urlRedirectCreate`, 02:53 bis 02:56, keine Fehler. Shopify speichert den Pfad ohne Schrägstrich am
Ende. Im Shop jetzt 66 Weiterleitungen (3 ältere interne plus 63 neue).

**Geprüft auf heipard.myshopify.com:** alle 63 alten Pfade plus `/agb`, `/datenschutzerklaerung`, `/impressum` ohne
Schrägstrich, 65 von 66 mit 301 zum Ziel. Auch Großschreibung (`/AGB/`) wird weitergeleitet. Ausnahme `/shop/`:
Shopify liefert unter `/shop` selbst die Startseite aus (canonical `/`), die Weiterleitung greift dort nicht. Besucher
landen also auf der Startseite statt bei „Alle Produkte“, unschädlich. Alle 24 Ziele liefern 200.

**Vor dem Domainwechsel:** Die Weiterleitungen wirken auf heipard.myshopify.com nur auf Pfade, die es dort nicht gibt.
Auf heipard.com wirken sie erst nach dem Wechsel. Stichprobe von 20 am Launchtag (Teil U 6).

**Rückweg:** `urlRedirectDelete` für jede ID der Spalte `redirect_id`.

## 6. Daniels Liste nachgezogen

`docs/data/launch-daniel-es-fr-it.csv` und `.md`, Commit `07f2d74`:

| Rang | 03.12. | 04.12. | Änderung |
|---|---|---|---|
| 1 | 11 | 11 | Rechtstexte mit Hinweis „DE ändert sich“ (Nachtrag 5.6) |
| 2 | 139 | 30 | 107 dramaturgie raus, 17 feste Texte durch 15 Schlüssel ersetzt |
| 3 | 5 | 5 | |
| 4 | 2.862 | 2.860 | vam-frage-1 raus, Pflege-Texte mit endgültigem DE |
| Summe | 3.017 | 2.906 | an der Storefront gesehen 2.802 |

Die Übersicht nennt jetzt auch die Codes in Feature-Blöcken und den Platzhalter `{lieferumfang}` als „nicht
übersetzen“.

## 7. Feldliste für die Asset-Instanz (Auftrag 42, 2.2)

Auf ihre Frage habe ich um 02:30 alle Felder geschickt, deren Wert das Theme vergleicht oder als Schalter liest, mit
Datei, Zeile und erwarteten Codes. Dazu getrennt die Felder, die in der Sprache der Seite verglichen werden. Neu
gegenüber ihrer Liste: `lieferumfang` (Wendungen „nicht enthalten“), die Steuerfelder von `feature_block`, der
Platzhalter `{lieferumfang}`, die Optionsnamen. Grundlage für `docs/nach-dem-launch.md`, Punkt 1.

## 8. Für die Launch-Prüfung (Teil U 4, Samstag): Funde von heute

Alle drei gab es schon vor heute. Nichts davon ist geändert.

1. **`&#39;` sichtbar in Überschriften auf FR und IT.** Beispiele an hp-ctl-210-eu-1: „Toutes les données en un coup
   d&#39;œil“, „C&#39;est dans le carton“, „Tutti i dati a colpo d&#39;occhio“, „Ecco come mantenerne vivo
   l&#39;entusiasmo a lungo“. Dazu Alt-Text des Gewährleistungsbilds und die Beschriftung des Pausenknopfs.
   - Ursache: `t` maskiert den Apostroph bereits, `snippets/heipard-fb-head.liquid` maskiert noch einmal. Betrifft jede
     Überschrift der Datenblöcke, sobald eine Übersetzung einen Apostroph hat, also auch Daniels kommende Texte.
   - Vorschlag: Die Aufrufer geben den Titel unmaskiert weiter (so wie es `heipard-fb-pflege` beim Kicker schon für
     `&` macht), dann Vorschau, Theme Check, live.
   - Wartet auf Leons Ja, steht nicht in meinen Freigaben.
2. **Mega-Menü auf EN, ES, FR und IT (Desktop).** Der Menüpunkt „Fairy lights“ bzw. „Guirlandes lumineuses“ bricht in
   zwei Zeilen um, das Pfeilsymbol daneben wird sehr groß, das Panel erscheint blass.
   - Ursache: Das Pfeilsymbol hat in unserem Link keine feste Größe (Dawn setzt sie nur in `summary`), und der Text
     darf umbrechen.
   - Vorschlag: feste Größe für `.heipard-nav__trigger .icon-caret` und kein Umbruch im Auslöser
     (`assets/heipard-header.css`). Danach Panel erneut prüfen.
   - Wartet auf Leons Ja.
3. **`stromquelle` übersetzt** (Abschnitt 4): Auf FR und IT fehlt an Solar-Produkten das Zeitband, auf ES und IT zeigt
   das Icon-Grid bei Batterie/Akku das Stecker-Symbol. Die Entscheidung legt die Asset-Instanz Leon vor. Vorschlag in
   `docs/nach-dem-launch.md`, Punkt 2.

Weitere Beobachtungen für Samstag, nur zum Melden:
- **DE-Menü teils englisch:** Unter „Lichterketten“ heißen die Unterkategorien auch auf DE „LED String Lights“,
  „Christmas Tree Lights“, „Curtain“, „Icicle“, „Cluster“, „Net“. Das sind die Titel der Kollektionen.
- **Kontaktseite:** heißt auf DE „Contact“.

## Commits

| Commit | Inhalt | Theme Check |
|---|---|---|
| `c6fd581` | Liste Pflege-Texte (vor dem Schreiben) | keine Theme-Datei |
| `fb07fbe` | vam-frage-1 in `nach-tyler.md`, Kontaktbogen Pflege | keine Theme-Datei |
| `f178969` | Sprachschlüssel DE/EN, Mega-Menü, Copyright (live 02:40) | 1 Fehler, 14 Warnungen wie `main`, keiner in geänderten Dateien |
| `a769aa3` | Sprachschlüssel ES/FR/IT, Schema Highlight (live 02:42) | wie oben |
| `07f2d74` | Daniels Liste nachgezogen, Kontaktbögen | keine Theme-Datei |
| `a36dd19` | Liste Weiterleitungen (vor dem Schreiben) | keine Theme-Datei |
| `253bb44` | Weiterleitungen: IDs und Prüfung | keine Theme-Datei |
| (dieser) | Bericht, `nach-dem-launch.md` | keine Theme-Datei |

## Offen

**Bei Leon:**
1. **`&#39;` auf FR/IT** (Abschnitt 8, Punkt 1): Darf ich das vor dem Launch beheben?
2. **Mega-Menü EN/ES/FR/IT** (Abschnitt 8, Punkt 2): ebenso?
3. **`stromquelle`:** Entscheidung über die Asset-Instanz.
4. **Domain:** Die Weiterleitungen stehen, du kannst umstellen.
5. **Vorschau-Theme #200416035149** löschen (Admin).

**Bei mir:**
- Test für Daniel (Nachtrag 5.1), sobald du meldest, dass seine erste Familie übersetzt ist.
- Samstag: Launch-Prüfung der ganzen Seite (Teil U 4).
- Sonntag, 16 Uhr: Schlussmessung (Nachtrag 5.4).
- Montag: Prüfung nach dem Domainwechsel (Teil U 6).

Nichts ging an Shenzhen oder Tyler.
