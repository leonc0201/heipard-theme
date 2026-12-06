# Bericht Teil U: Launch als Showroom

**Stand:** Sonntag, 06.12.2026, 16:25 Uhr (deutsche Zeit). Wird bis zum Launch fortgeschrieben. Der zweite Nachtrag (04.12. früh), der dritte (04.12. mittags) und Leons Entscheidungen vom 05.12. nachts stehen am Ende.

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


---

# Zweiter Nachtrag (04.12.2026 früh)

**Auftrag:** `heipard-theme-nachtrag-2-teil-u.md`. Reihenfolge nach dessen Abschnitt 8. Stand dieses Teils: 04:30 Uhr.

**Kurz:**
- **`&#39;` auf FR/IT** (Abschnitt 2): live seit 03:45. Vorher 84 sichtbare Entitäten in 20 von 70 Ansichten, jetzt 0. DE und EN unverändert.
- **Mega-Menü** (Abschnitt 3): live seit 04:02. Kein Menüpunkt bricht mehr um, in 5 Sprachen und 3 Breiten. DE ist pixelgleich. Das blasse Panel war ein Effekt der Aufnahme.
- **Stromquelle und „nicht enthalten“ sprachfest** (Abschnitt 4): live seit 04:08. Zeitband auf FR/IT wieder da, Symbole und Häkchen stimmen in allen Sprachen.
- **Seite „Hilfe & Kontakt“** (Abschnitt 5): live seit 04:13 unter `/pages/contact`, `/help` leitet in allen Sprachpfaden dorthin.
  - Kontaktdaten kommen aus einer Quelle für Fuß und Seite.
  - Der Testversand scheitert am Bot-Schutz von Shopify, **Leon testet am Handy**.
  - Formular-Mails gehen an **info@heipard.com**.
- **Bilder** (Abschnitt 6): Liste der Feature-Bilder an die Asset-Instanz geschickt. Nach jeder ihrer vier Meldungen die betroffenen Produkte live geprüft, alles in Ordnung.
- **Vorschau-Theme:** #200416035149 „zz-vorschau Teil U Sprachschlüssel (kann weg)“, für diesen Nachtrag weiter genutzt. Es enthält eine Testvorlage `templates/page.zzesc.liquid` (nur dort, das Löschen lehnt der Connector ab). Zum Löschen im Admin.

## Zeitleiste

| Uhrzeit | Was |
|---|---|
| 03:28 | `git pull` (main 3e8559a), Shop-Name HeiPard |
| 03:3x | Vorschau-Test: `t` maskiert die ganze Ausgabe samt eingesetzter Werte, `image_tag` maskiert den Alt-Text selbst |
| 03:45:42 | Abschnitt 2 live (`70840c1`), 34 Prüfsummen 03:45:49 bis :53 gleich `main` |
| 03:43:16 | Asset-Instanz löst G40-/RNM-Nahaufnahmen; 14 Produkte live geprüft |
| 03:5x | Liste der Feature-Bilder an die Asset-Instanz (`teilu-blockbilder.csv`) |
| 04:00 | Weiterleitung `/help` angelegt, 8 Aufrufe geprüft |
| 04:02:44 | Abschnitt 3 live (`c679f48`), Prüfsumme 04:02:51 |
| 04:08:57 | Abschnitt 4 live (`e2b2189` plus Doku), 9 Prüfsummen 04:09:03 bis :04 |
| 04:13:44 | Abschnitt 5 live (`ca98a6d` bis `dbb1eca`), 13 Prüfsummen 04:13:51 bis :55 |
| 04:14 | Seitentitel, SEO-Titel und SEO-Beschreibung der Seite `contact`, DE und EN |
| 04:16 bis 04:18 | Testversand, gestoppt vom Bot-Schutz (hCaptcha) |
| 04:21 | Daniels Liste ergänzt (`f98bc26`) |
| 04:2x | Prüfungen nach den Meldungen der Asset-Instanz (Hero-Lauf, RIT, Lauf g2) |

## N2.2 `&#39;` auf FR und IT

**Ursache, im Vorschau-Theme belegt** (Testvorlage, nicht im Repo):
- `t` liefert die ganze Ausgabe maskiert, auch eingesetzte Werte (`'… view_all' | t: title: "A & B 'x'"` ergibt
  `A &amp; B &#39;x&#39;`).
- `| escape` danach maskiert ein zweites Mal.
- `image_tag` maskiert den Alt-Text selbst. Ein Alt aus `t` wird also ebenfalls doppelt maskiert.

**Behebung** (`70840c1`, 34 Dateien):
- **A:** Sprachtexte, die danach noch einmal maskiert werden (an `heipard-fb-head`, als `image_tag`-Alt oder mit
  `| escape` ausgegeben), werden vorher zurückverwandelt (`&#39;`, `&quot;`, `&lt;`, `&gt;`, zuletzt `&amp;`). Die
  Senke maskiert dann genau einmal. Betroffen sind:
  - die Standard-Kicker und -Titel aller Datenblöcke,
  - Hotspot-Beschriftungen, Icon-Grid-Werte, Kennzahl-Beschriftung und Serienleisten-Karten,
  - Gewährleistungsbild (Alt), Showroom-Kasten und -Warenkorb, Reiter Gewährleistung, Sequenz-Alt.
- **B:** Wo `t … | escape` direkt in HTML oder einem Attribut steht, fällt `| escape` weg. Das betrifft:
  - Hero-Hinweise und Pausenknopf (`data-label-*`, `aria-label`),
  - 26 Dawn-Stellen: Mengenknöpfe, Warenkorb, Karten, Video, Blog.
- Texte aus Metaobjekten und Metafeldern sind nicht berührt und bleiben genau einmal maskiert. Der Kopf
  `heipard-fb-head` nennt die Regel jetzt im Kommentar.

**Prüfung:** Startseite, `/cart` und fünf Produkte aus verschiedenen Familien (hp-ol-30, hp-dct-200, hp-ctl-210-eu-1,
hp-sblb-60l-ww-new, hp-isl-360-eu). Je fünf Sprachen, Desktop und mobil, also 70 Ansichten. Gezählt werden
Entitäten im Text, im Alt-Text, im `aria-label`, im `title` und in `data-label`/`data-text`.

| | Ansichten mit Entität | Entitäten |
|---|---|---|
| live vorher | 20 | 84 (nur FR und IT) |
| Vorschau | 0 | 0 |
| live nachher | 0 | 0 |

- **DE und EN:** Alle Überschriften, Alt-Texte und Beschriftungen sind gleich wie vorher. Einzige Ausnahme ist
  hp-ol-30, dort fehlt Galeriebild 12, das die Asset-Instanz um 03:43 gelöst hat.
- **FR und IT:** 38 bzw. 44 Texte jetzt mit richtigem Apostroph, zum Beispiel „C'est dans le carton“, „Jusqu'à 4
  chaînes“, „Continua l'animazione“.

**Theme Check:** 1 Fehler, 14 Warnungen, wie `main`. **Rückweg:** `git revert 70840c1`.

## N2.3 Mega-Menü auf EN, ES, FR und IT

**Befund vorher:**
- Der Pfeil hatte in unserem Link keine Größe. Auf DE war er 0 × 0 px groß, auf EN 38 × 23, auf ES 61 × 37, auf FR
  78 × 47 und auf IT 44 × 27, weil der umbrechende Text ihm Platz ließ.
- „Fairy lights“, „Guirnaldas de luces“, „Guirlandes lumineuses“ und „Catene di luci“ standen zweizeilig.

**Blasses Panel: Effekt der Aufnahme, kein echter Zustand.**
- Die Deckkraft ist in DE, EN und FR nach 300 ms 1.
- Es gibt nur ein `mouseenter` und keinen laufenden Übergang. Die Helligkeit gleicht DE.
- Eine saubere Aufnahme zeigt das Panel voll deckend. Bei der blassen Aufnahme stand der Pfeil mitten in der Drehung:
  Die Aufnahme selbst hatte den Hover neu ausgelöst.

**Behebung** (`c679f48`, `assets/heipard-header.css`): Kein Umbruch im Auslöser, und der Pfeil hat in allen Sprachen
die feste Größe wie auf DE (0 × 0). So bleibt DE pixelgleich. Ein sichtbarer Pfeil wäre eine Zeile und würde DE
verändern; das steht als Option in `nach-dem-launch.md`.

**Prüfung:** 990, 1200 und 1440 px, fünf Sprachen.

| | Ansichten mit Befund (Umbruch, Pfeil, außerhalb der Leiste, Panel nicht deckend) |
|---|---|
| live vorher | 12 von 15 (EN, ES, FR, IT bei allen Breiten) |
| Vorschau | 0 von 15 |
| live nachher | 0 von 15 |

**DE:**
- Logo und Menüzeile sind ruhend bei allen drei Breiten pixelgleich, Vorschau gegen live und live vorher gegen live
  nachher.
- Mit offenem Panel weicht kein Pixel deutlich ab (Schwelle 40). Die kleinen Restunterschiede sind Kantenglättung im
  Hover-Übergang. Den Unterschied am Lichtschalter rechts (Glimmen) gibt es auch ohne die Änderung.

**Rückweg:** `git revert c679f48`.

## N2.4 Stromquelle und „nicht enthalten“ sprachfest

**Stromquelle** (`e2b2189`):
- **`snippets/heipard-stromquelle-code.liquid`:** feste Tabelle der Asset-Instanz vom 04.12., 03:29. Sie übersetzt
  den Wert der Seite in `netz`, `usb`, `solar`, `batterie`, `akku` oder leer. Verglichen wird der ganze Wert, klein
  geschrieben, ohne Leerzeichen am Rand.
- **`snippets/heipard-stromquelle-icon.liquid`:**
  - solar ergibt die Sonne, batterie/akku die Batterie, netz/usb den Stecker.
  - **Ein unbekannter Wert ergibt das neue neutrale Symbol „strom“ (Blitz)** in `heipard-fb-icon`.
- Zeitband und Icon-Grid nutzen beide Snippets. Ein unbekannter Wert setzt das Zeitband wie bisher auf Timer.
- **Die übrigen vier Dateien mit `stromquelle`:**
  - Produktkarte, Kacheln und Technik zeigen den Wert nur an.
  - Die Serienleiste vergleicht Produkte untereinander, ist mit der festen Tabelle je Sprache einheitlich und bleibt
    unverändert.

**„nicht enthalten“:**
- **Gemessen:** 5 Felder schließen auf DE ein Teil aus (vier BSL „Batterien nicht enthalten“, hp-blt-050 „3 x
  AA-Batterien nicht enthalten“). Auf ES/FR/IT („Pilas no incluidas“, „Piles non incluses“, „Batterie non incluse“)
  erkannte das Theme sie nicht, sie bekamen ein Häkchen.
- **Gemeinsames Snippet `heipard-lieferumfang-ohne`** für Block und Fragen, mit allen fünf Sprachen. Am Anfang oder
  Ende der Zeile zählen „nicht enthalten“, „not included“, „no incluido/a/os/as“, „non inclus/e/es“,
  „non incluso/a/i/e“. Nur am Anfang zählen „ohne“, „without“, „sin“, „sans“, „senza“.

**Testvorlage im Vorschau-Theme:**
- Stromquelle: alle 18 Tabellenwerte richtig, dazu „ Solaire “ (Leerzeichen) und „RÉSEAU“. „Wind“, „Solarpanel“ und
  „Batterie AA“ ergeben keinen Code und das Blitz-Symbol. Damit ist auch der unbekannte Wert geprüft.
- Lieferumfang: alle 14 Wendungen erkannt; „1 × Télécommande sans fil“, „Batterie AA incluse“ und „No incluye nada“
  bleiben richtig unerkannt.

**Storefront**, 23 Produkte (12 Solar aktiv, 9 Batterie, 2 Akku), fünf Sprachen:

| | vorher live | Vorschau und live nachher |
|---|---|---|
| Zeitband SBLB 60l/100l | DE/EN/ES ja, FR/IT nein (9 statt 10 Blöcke) | alle 5 Sprachen, 10 Blöcke |
| Symbol SCWL 10/15, SOLM | Stecker auf FR | Sonne überall |
| Symbol CL-1/CL-2 | Stecker auf ES und IT | Batterie überall |
| „ohne“ BSL ×4, BLT-050 | nur DE/EN | alle 5 Sprachen |
| DE und EN | | unverändert |

Keine dieser fünf Produkte hat eine Frage mit `{lieferumfang}`. Der Weg über die Fragen nutzt dasselbe Snippet und
ist über die Testvorlage belegt. **Rückweg:** `git revert e2b2189`.

**Daniels Übersicht:** neuer Abschnitt „Genau so übernehmen“ mit Stromquelle je Sprache, den Wendungen für „nicht
enthalten“/„ohne“ und den Optionsnamen (Maß, Lichtfarbe).
- Die Asset-Instanz hat die Optionsnamen im Shop dagegen geprüft: alle 46 Optionen passen, es gibt kein „Light
  Color“.
- Sie hält Optionsnamen und Stromquelle nach jedem Lauf von Daniel fest.

## N2.5 Seite „Hilfe & Kontakt“

**Adresse:**
- Die Seite bleibt `contact`. Die Weiterleitung `/help` → `/pages/contact` hat die ID
  `gid://shopify/UrlRedirect/1123921199437` und steht in `launch-weiterleitungen.csv`.
- Geprüft auf heipard.myshopify.com:
  - `/help`, `/help/`, `/HELP` und `/help?x=1` leiten mit 301 um, der Abfrageteil bleibt erhalten.
  - `/en/help`, `/es/help`, `/fr/help` und `/it/help` landen auf der Seite in der jeweiligen Sprache. Eigene
    Weiterleitungen je Sprache sind nicht nötig.
- Abschnitt „Gedruckte Adressen“ in `docs/projektstand.md` angelegt.

**Sprache:** Shopify leitet nicht selbst nach der Browsersprache um (getestet mit Browser FR). Die Seite leitet
deshalb einmal um:

| Fall | Ergebnis |
|---|---|
| Browser FR, direkter Aufruf (wie nach dem Scan) | `/fr/pages/contact` |
| Browser FR, über `/help` | `/fr/pages/contact` |
| Browser IT, direkt | `/it/pages/contact` |
| Browser FR, Besuch aus dem Shop | bleibt DE |
| Browser FR, eigene Wahl DE in der Sprachzeile | bleibt DE |
| Browser DE | bleibt DE |

- Die Sprachzeile kommt aus `localization.available_languages`, jede Sprache in ihrem eigenen Namen.

**Inhalt:**
- Titel und Einleitung, zwei Einstiege.
- „Dein Produkt“: Suche nur nach Produkten, mit Treffern nach Name, Artikelnummer (HP-OLG-200 findet die drei OLG
  200) und Handle. FR zeigt französische Titel. Ein Treffer springt zu `#pflege`, dem Block Installation & Pflege,
  geprüft an hp-olg-200 (der Block steht unter dem festen Kopf). Ohne Treffer kommt eine Meldung.
- „Schreib uns“: das Formular ohne Telefonfeld, dazu der Satz zum Foto.
- „Direkter Kontakt“ und „Rückgabe“ mit Links zu Widerrufsrecht und Vertrag widerrufen.
- **„Schnelle Hilfe“ entfällt:** Kein Satz aus Pflege-Texten und Fragen stimmt für jedes Produkt (Begründung je
  Kandidat in `docs/data/hilfe-entwurf.md`). Die Fragen an Shenzhen stehen in `nach-tyler.md`.

**Eine Quelle:**
- Support-Mail und Telefon stehen jetzt in den Theme-Einstellungen „Kontakt“, die Servicezeiten im Sprachschlüssel
  `heipard.kontakt.zeiten`.
- Der Fuß liest dieselbe Quelle; seine alten vier Einstellungen sind aus Schema und `footer-group.json` entfernt. Die
  Live-Fassung von `footer-group.json` war vorher gleich dem Repo, es ging nichts aus dem Editor verloren.
- Auf ES/FR/IT zeigt der Fuß die Zeiten jetzt bis zu Daniels Übersetzung englisch, statt „Lu–Vi 9–16 h“ mit
  Gedankenstrichen.

**Texte:**
- DE und EN gesetzt, ES/FR/IT nur als neue Schlüssel mit englischem Text.
- Seitentitel, SEO-Titel und SEO-Beschreibung nach der Liste `docs/data/teilu-hilfe-texte.csv` (vorher committet):
  DE „Hilfe & Kontakt“, EN „Help & Contact“.
- ES/FR/IT zeigen als Überschrift noch die alten Übersetzungen („Contacto“, „Contact“, „Contatti“) und als SEO-Text
  Deutsch. Das sind 33 neue Zeilen in Daniels Liste, Rang 2.

**Gestaltung:** nur vorhandene Tokens.
- Bei 390 px enden die zwei Einstiege bei 418 von 844 px, also ohne Scrollen.
- Tippflächen mindestens 44 px, jedes Feld mit sichtbarer Beschriftung.

**Prüfung:** Vorschau und live, je fünf Sprachen, mobil und Desktop, Tag und Abend, also je 20 Ansichten. 0 Befunde:
- kein „translation missing“,
- keine Bitte um Bewertung, kein Gutschein, kein Newsletter,
- direkter Kontakt gleich dem Fuß.

Showroom-Kasten (Produktseite) und Warenkorb-Hinweis führen auf `/pages/contact` bzw. `/fr/pages/contact`.

**Formular:**
- **Empfänger** laut Shop-Einstellungen: **info@heipard.com** (Kontakt-Adresse des Shops). Die Support-Adresse im Fuß
  ist service@heipard.com.
- **Testversand:** Shopifys Bot-Schutz zeigt beim automatischen Senden eine hCaptcha-Bildaufgabe. Es ist nichts
  gesendet worden. Leon testet am Handy (Wort TEST in der Nachricht).

**Theme Check:** 1 Fehler, 14 Warnungen, wie `main`.

**Rückweg:**
- `git revert` von `ca98a6d` (Template, Sektion, Fuß, Einstellungen, Sprachschlüssel).
- Weiterleitung per `urlRedirectDelete` mit der ID oben.
- Titel und SEO über die Liste „vorher“.

## N2.6 Bilder (dein Anteil an Auftrag 43)

- **Liste an die Asset-Instanz:** `docs/data/teilu-blockbilder.csv`, 754 Zeilen, 116 aktive Produkte, mit Platz,
  Quelle, Feld, Datei-ID und Dateiname.
  - Stichprobe: B1 laut Liste gleich B1 an der Storefront an 14 Produkten.
  - Hinweis an sie: An 10 Produkten verdeckt das Bild am Block (Clip-Blöcke isl-b1, olg-b1, dpm-b1) das Produktfeld B1.
- **Prüfung nach jeder ihrer Meldungen** (keine leere Galerie, kein Block ohne Bild, B1 vorn, Variantenwechsel):

  | Lauf | Produkte | Ergebnis |
  |---|---|---|
  | 03:43 | 14 (G40-Familien, RNM) | in Ordnung, hp-rnm-200 hat nur noch 1 Bild (meldet sie Leon) |
  | 04:08 | hp-rit-280 | in Ordnung |
  | 04:13 | BLM, BLT ×2, CTL-210, CTL-400 | in Ordnung, Lichtfarbe beim Variantenwechsel richtig (CTL: Warmweiß 16, Multicolor 9/10 Bilder) |
  | 04:23 | BSL ×4, CL ×2 | in Ordnung |
  | 04:28 | DGM-001/-002/-048, pvc-150g, BSM, BSX | in Ordnung (Galerie und Blöcke); pvc-150g siehe unten |
  | 04:33 | hp-ucp-200 (letzter Galerie-Lauf) | in Ordnung, alle 6 Varianten: Warmweiß je 5 Bilder, Kaltweiß/Multicolor je 1 eigenes, keine fremde Lichtfarbe |

  Damit sind alle Galerie-Läufe der Asset-Instanz nachgeprüft. Ihre Prüfung der Feature-Bilder (nur Urteil und
  Ersatzvorschlag) läuft; die Nachprüfung am Samstag folgt nach ihrer letzten Meldung (Nachtrag 2, 6.4).

- **Gefunden an pvc-150g:** Bei Variante 1,8 m oder 2,1 m zeigen Höhe-Kachel, Kennzahl und Technik 1,5 m. Die drei
  Varianten haben kein eigenes `heipard.hoehe_m`, nur das Produkt hat 1.5. Das Theme schaltet richtig um, wie
  pec-150g zeigt: Dort haben die Varianten 1.5/1.8/2.1, und 1,8 m zeigt 1,8 m. Es ist ein technisches Feld, also
  Sache der Asset-Instanz nach Leons Freigabe.
- **Gemeldet von der Asset-Instanz, für Leons Entscheidung mit der Feature-Liste:** Blocktexte beschreiben teils das
  falsche generierte Detail, zum Beispiel hp-bsx-002 „Doppelte Kontur“ (echt einfache Kontur) und hp-dgm-048 karierte
  Schleife (echt dunkelrot ohne Weiß). Die Texte schreibe ich nach Leons Entscheidung, DE und EN mit Beleg.

- **Gefunden:** hp-ctl-400-eu-1 hat keine Länge (`beleuchtete_laenge_m`, `gesamtlaenge_m`). Die Serienleiste an
  CTL-210 beschriftet die Karte deshalb mit dem Produkttitel. Es ist ein technisches Feld; die Asset-Instanz wartet
  auf Leons Wort (Auftrag 43, Offen 5).

## N2.7 Nach dem Launch

In `docs/nach-dem-launch.md`: Preise (Pflichtpunkte in `projektstand.md`), Bewertungen (Fremd-App, Echtheit,
Amazon-Bewertungen nur mit Leons Freigabe). Dazu der Stand zu Punkt 2 und 3, der Pfeil im Mega-Menü und der
IT-Tippfehler „PortapBatterie“ (drei BSL-Produkte, steht in Daniels Liste).

## Commits (zweiter Nachtrag)

| Commit | Inhalt | Theme Check |
|---|---|---|
| `70840c1` | doppelte Maskierung nach `t` (live 03:45) | 1 Fehler, 14 Warnungen wie `main` |
| `c679f48` | Mega-Menü (live 04:02) | wie oben |
| `e2b2189` | Stromquelle, „nicht enthalten“ (live 04:08) | wie oben |
| `969071d`, `f488f36`, `33115e7` | Daniels „Genau so übernehmen“, nach-dem-launch, Bilderliste | keine Theme-Datei |
| `ca98a6d` | Seite Hilfe & Kontakt, eine Quelle Kontakt (live 04:13) | 1 Fehler, 14 Warnungen wie `main` |
| `209696e`, `f8feab5`, `27c96c3`, `dbb1eca` | Entwurf Schnelle Hilfe, Liste Titel/SEO, `/help` in der Weiterleitungsliste | keine Theme-Datei |
| `f98bc26` | Daniels Liste: Hilfe-Seite, Servicezeiten, Tippfehler | keine Theme-Datei |

## Offen nach dem zweiten Nachtrag

**Bei Leon:**
1. **Testversand am Handy** auf heipard.myshopify.com/pages/contact (Wort TEST). Die Mail geht an
   **info@heipard.com**. Soll sie an service@heipard.com gehen, ist das eine Einstellung im Admin (Kontakt-Adresse des
   Shops).
2. **Satz für Amazon-Käufer** (nur Vorschlag, nicht live), unter „Rückgabe“:
   - DE: „Bei Amazon gekauft? Rücksendungen laufen über dein Amazon-Konto. Fragen zum Produkt kannst du uns trotzdem
     hier schreiben.“
   - EN: „Bought on Amazon? Returns go through your Amazon account. You can still write to us here with questions
     about the product.“
3. **Vorschau-Theme #200416035149** im Admin löschen.
4. **Maße hp-ctl-400-eu-1 und Variantenhöhen pvc-150g:** Freigabe für die Asset-Instanz (Serienleiste an CTL-210,
   Höhe 1,8/2,1 m an pvc-150g).
5. Optional: sichtbarer Pfeil im Mega-Menü in allen Sprachen (DE ändert sich dann).

**Bei mir:** Samstag die Launch-Prüfung der ganzen Seite (Teil U 4), danach die Nachprüfung der Bildprodukte
(Nachtrag 2, 6.4). Den Test für Daniel, sobald du meldest. Sonntag 16 Uhr die Schlussmessung. Montag Teil U 6 mit
`heipard.com/help` in fünf Sprachen.

Nichts ging an Shenzhen oder Tyler.

---

# Dritter Nachtrag (04.12.2026 mittags)

**Auftrag:** `heipard-theme-nachtrag-3-teil-u.md`. Reihenfolge nach dessen Abschnitt 4. Stand dieses Teils: 15:15 Uhr (Leons Entscheidungen in N3.4).

**Kurz:**
- **„Mit Ring“** (2.1): Die Asset-Instanz hat um 12:34:52 an CTL-210 und CTL-400 `CTL_B2_03` gesetzt. Beide Seiten
  geprüft, DE und EN. Der Alt-Text am Block beschrieb noch das alte Bild, ich habe ihn nachgezogen.
- **Test „Feld leeren“** (2.2): an hp-rit-280 (Standard), `feature_b2`. **Nicht sauber:** Der Block bleibt mit Text
  stehen, daneben eine leere Bildfläche, in allen fünf Sprachen. Die Asset-Instanz hat zurückgesetzt, das Bild ist
  wieder da. Am Theme habe ich nichts geändert. Die Nahaufnahmen bleiben bis zum Neu-Erzeugen.
- **Blocktexte** (2.3): hp-bsx-002 nach dem echten Foto neu (eine Lichtlinie statt doppelter Kontur), hp-dgm-048 ohne
  die karierte Schleife. DE und EN, live seit 12:33 bzw. 12:39, an der Storefront geprüft, in Daniels Liste.
- **Maße** (1.3): Serienleiste an CTL-210 und die Höhen an pvc-150g stimmen, dazu hp-rmp-180.
- **Übersetzung** (3): Daniels Liste sagt oben, was nach dem Lauf Handarbeit bleibt. Die Zwischenmessung ist gebaut,
  der Ausgangsstand von 12:48 hat 0 Befunde. Läufe um 18:00 und Samstag 9:00 sind eingeplant.

## Zeitleiste (Nachtrag 3)

| Uhrzeit | Was |
|---|---|
| 12:30 | `git pull` (main 5adefa4, nichts Neues), Shop-Name HeiPard |
| 12:3x | Prognose aus dem Theme-Code an die Asset-Instanz: Was beim Leeren je Feld und Dramaturgie passiert |
| 12:32 | Liste Blocktexte hp-dgm-048 vorher/nachher (`ef7db5a`) |
| 12:33 | hp-dgm-048 DE und EN geschrieben, 12:34 Storefront geprüft |
| 12:33:59 | Asset-Instanz: Maße an hp-ctl-400-eu-1, Höhen an pvc-150g und hp-rmp-180 |
| 12:34:52 | Asset-Instanz: `CTL_B2_03` an CTL-210 und CTL-400 |
| 12:35 | hp-rit-280 vorher gemessen (5 Sprachen mobil, DE/EN Desktop) |
| 12:35:48 | Asset-Instanz leert `feature_b2` an hp-rit-280 |
| 12:36 | Maße, Serienleiste und „Mit Ring“ geprüft |
| 12:36:59 | hp-rit-280 nachher gemessen: nicht sauber, gemeldet |
| 12:37:38 | Asset-Instanz setzt zurück, 12:38:45 geprüft |
| 12:38 | Liste hp-bsx-002 und Alt-Text ctl-b2 (`4edff96`) |
| 12:39 bis 12:40 | hp-bsx-002 und ctl-b2 DE und EN geschrieben, 12:40 Storefront geprüft |
| 12:4x | Daniels Liste (`2d714b6`) |
| 12:48 | Zwischenmessung Ausgangsstand, 0 Befunde |

## N3.1 Maße (Abschnitt 1, Punkt 3)

Gesetzt von der Asset-Instanz um 12:33:59. Geprüft am Desktop, je Variante über `?variant=`:

| Produkt | Variante | Kennzahl DE | EN |
|---|---|---|---|
| pvc-150g | 1,5 m | 1,5 m Höhe | |
| pvc-150g | 1,8 m | 1,8 m Höhe | 1.8 m height |
| pvc-150g | 2,1 m | 2,1 m Höhe | |
| hp-rmp-180 | 1,8 m | 1,8 m Höhe | |
| hp-rmp-180 | 2,5 m | 2,5 m Höhe | 2.5 m height |

Serienleiste: An CTL-210 heißt die Karte für ctl-400 jetzt „2,5 m · 400 Lichtpunkte“ (vorher der Produkttitel), EN
„2.5 m · 400 light points“. An CTL-400 steht ctl-210 mit „1,5 m · 210 Lichtpunkte“. Die Karte zeigt die beleuchtete
Länge (2,5 m), nicht die Gesamtlänge (5,5 m).

## N3.2 Feature-Bilder und Blocktexte (Abschnitt 2)

**Vorab aus dem Theme-Code (an die Asset-Instanz, damit sie das Testprodukt bewusst wählt).** Was passiert, wenn ein
Produktfeld leer wird und der Block kein eigenes Bild hat:

| Feld | Seite | Ergebnis |
|---|---|---|
| `feature_b2` | Long-Tail (pvc-150g, hp-bsm-002, hp-bsx-002, hp-dgm-048, hp-rsp-180) | Block fällt samt Text weg (Regel der Sektion) |
| `feature_b2` | Standard und Hero (BSL, CL, OLS-G40, RIT, RNM, UCP, BLM/BLT, CTL) | Block bleibt mit Text, daneben leere 16:9-Fläche |
| `feature_r2`, `feature_r3` | alle | Block fällt still weg |
| `feature_r1` | alle | Block bleibt als schmaler Text ohne Bild, keine Lücke |
| `feature_b1` | alle | B1 bleibt mit leerer Fläche |

**Gruppe 1, „Mit Ring“.** `feature_b2` an hp-ctl-210-eu-1 und hp-ctl-400-eu-1 seit 12:34:52 `CTL_B2_03` (vorher
`CTL_B2_02`). Geprüft 12:36, DE und EN mobil: 5 Blöcke wie vorher, Block 2 „Mit Ring / With ring“ zeigt `CTL_B2_03`.
Gefunden: Der Alt-Text steht am Block (`ctl-b2`) und beschrieb das alte Bild („an einer kleinen Tanne vor einer
Holzwand“). Das neue Bild zeigt die Baumspitze mit grünem Ring vor einem Wohnzimmer mit Kamin. Alt-Text DE und EN
neu, 12:39/12:40, siehe Liste.

**Test „Feld leeren“, hp-rit-280** (Standard, `feature_b2`, Datei `RIT_B2_01`):

| Messung | Uhrzeit | Ergebnis |
|---|---|---|
| vorher | 12:35 | 5 Blöcke in DE, EN, ES, FR, IT (mobil 390), DE/EN Desktop 1440. B2 „Für draußen“ mit Bild |
| nach dem Leeren | 12:36:59 | **nicht sauber.** B2 bleibt mit Text an Platz 2, daneben leere Fläche mit Schatten: mobil 360×203 in allen fünf Sprachen, Desktop 630×354. Blockzahl 5 überall, B1 vorn, Reihenfolge gleich |
| nach dem Zurücksetzen | 12:38:45 | `RIT_B2_01` wieder da, 5 Sprachen gleich wie vorher (der erste Abruf 12:38:18 kam noch aus dem Cache) |

Damit gilt Abschnitt 2, Punkt 4: Am Theme ändere ich nichts, die Nahaufnahmen bleiben bis zum Neu-Erzeugen. Die
Asset-Instanz schlägt Leon vor, die B2-Nahaufnahmen an den drei Long-Tail-Produkten (pvc-150g, hp-bsm-002, hp-bsx-002)
zu leeren, weil der Block dort ganz wegfällt. Einen zweiten Test macht sie nur mit Leons Wort.

**Blocktexte.** Liste vorher/nachher: `docs/data/teilu-n3-blocktexte.csv` (Rückweg: Werte aus Spalte „vorher“).

| Produkt | Block | Feld | vorher (DE) | nachher (DE) |
|---|---|---|---|---|
| hp-bsx-002 | bsx-b2 | Titel | Doppelte Kontur | Eine Linie aus Licht |
| hp-bsx-002 | bsx-b2 | Text | … mit seiner doppelten Lichtkontur … | Vor dem dunklen Fenster hängt der Stern an seinem Faden, draußen schimmern die Lichter der Stadt. Dicht an dicht sitzen die warmweißen Mikro-LEDs auf dem dünnen Drahtrahmen und ziehen eine Lichtlinie um die fünf Zacken. |
| hp-bsx-002 | bsx-b2, bsx-r1 | Alt | … mit doppelter Kontur … | ohne die Kontur |
| hp-dgm-048 | dgm-w1-048-b2 | Titel | Mit karierter Schleife | Aus der Nähe |
| hp-dgm-048 | dgm-w1-048-b2 | Text | … rot-weiß karierte Schleife … helle Hülle | Auf der kleineren Geschenkbox sitzt eine Schleife, darunter schimmert das Licht durch die Hülle. |
| hp-dgm-048 | dgm-w1-048-b1 | Alt | … mit rot-weißer Schleife … | … mit Schleife … |
| CTL-210, CTL-400 | ctl-b2 | Alt | … kleine Tanne vor einer Holzwand … | Baumspitze mit grünem Ring, Wohnzimmer mit Kamin |

- Grundlage hp-bsx-002: das echte Foto `71EPMh0I9bL.jpg` nach Beschreibung der Asset-Instanz (flacher Stern, fünf
  Zacken, eine Kontur aus dünnem Draht mit Mikro-LEDs dicht an dicht, innen leer, kleiner Ring oben, hängt am Faden).
  Das Bild am Block (`BSX_B2_02`) zeigt weiter die doppelte Kontur, bis es neu erzeugt ist. Text und Alt-Text nennen
  sie nicht mehr.
- Grundlage hp-dgm-048: Laut Asset-Instanz ist die echte Schleife dunkelrot ohne Weiß. Welche verkauft wird, klärt
  Leon am Karton. Der Text nennt deshalb nur „eine Schleife“, ohne Farbe und Muster, und keine Farbe der Hülle.
- Zusatz zum Auftrag: Dasselbe Detail stand auch in den Alt-Texten von `bsx-r1` und `dgm-w1-048-b1`. Ich habe sie
  mitgenommen, weil sie zum selben Block-Inhalt gehören.
- EN in US-Schreibung, keine Gedankenstriche. ES, FR und IT gab es an diesen Blöcken noch nicht, der Lauf von
  Translate & Adapt übersetzt also gleich den neuen Text.
- Storefront DE und EN mobil nach dem Schreiben: hp-dgm-048 12:34, hp-bsx-002 und CTL 12:40. Blockzahl jeweils
  unverändert (5).
- **Rest in den Galerie-Alt-Texten (Bereich der Asset-Instanz):** HP-BSX-002_GAL_02 („doppelter Kontur“) und ein
  Galeriebild an hp-dgm-048 („rot-weißer Schleife“), jeweils DE und EN. Die Asset-Instanz darf Medien-Alt-Texte und
  hp-dgm-048 nach Auftrag 44 nicht anfassen. Sie gibt meine Formulierungen als Vorschlag an Leon weiter.

## N3.3 Übersetzung über Translate & Adapt (Abschnitt 3)

- **Repo (3.1):** `git pull` vor jedem Commit. Seit 12:30 kam nichts vom Shop ins Repo. ES, FR und IT habe ich nicht
  angefasst.
- **Daniels Liste (3.5), `2d714b6`:** Oben steht jetzt, was nach dem Lauf Handarbeit bleibt:
  - 45 Sprachschlüssel mit englischem Platzhalter (15 Kopf und Fuß, 30 Hilfe-Seite), dazu der veraltete Seitentitel
    der Hilfe-Seite. SEO-Titel und SEO-Beschreibung der Hilfe-Seite fehlen, die füllt der Lauf vermutlich.
  - der Abschnitt „Genau so übernehmen“,
  - die Rechtstexte.
  
  Die 8 Zeilen der neuen Blocktexte haben den neuen deutschen Text und den Hinweis „DE neu 04.12.“.
- **Zwischenmessung (3.2):** zehn Produkte aus zehn Familien, je DE, EN, ES, FR und IT am Desktop: hp-ctl-210-eu-1,
  hp-sblb-100l-ww-new, hp-bsl-100-1p, hp-cl-1-eu, hp-csl-200-c, hp-ol-30, pvc-150g, hp-dfm-400-eu-2, hp-isl-264,
  hp-rit-280.
  - Geprüft wird gegen DE: Blockfolge mit Layout (Vollbild, Bild-Text-Zeile samt Variante, Bausteine), Karten der
    Serienleiste, Zeitband (Knöpfe, Ansichten) und Symbole (Fingerabdruck des SVG je Kachel).
  - Dazu sichtbare Codes in allen Sprachen: Entitäten wie `&#39;`, „translation missing“, Liquid-Fehler, Klammern,
    Platzhalter, Sprachschlüssel, `gid://`, Steuerwerte.
  - Den EN-Text der Seiten vergleiche ich gegen den Ausgangsstand (3.3).
  - Ausgangsstand 12:48 bis 12:49: **0 Befunde.** ES, FR und IT zeigen in allen zehn Produkten dieselbe Blockfolge wie
    DE.
  - Läufe 18:00 und Samstag 9:00 sind in dieser Sitzung eingeplant.
  - **Lauf 18:00** (17:58:53 bis 18:00:42, Shop HeiPard geprüft, 50 Seiten): **0 Befunde.**
    - ES, FR und IT zeigen in allen zehn Produkten dieselbe Blockfolge, Serienleiste, dasselbe Zeitband und dieselben
      Symbole wie DE. Sichtbare Codes, Platzhalter oder `&#39;` gibt es in keiner Sprache.
    - EN gegen 12:48: In neun Produkten ist der Text gleich. An pvc-150g fehlen Titel und Text von B2, weil der Block
      seit 15:05 ausgeblendet ist (N3.4). Fremder EN-Text ist keiner aufgetaucht, deshalb ging nichts an Leon.
    - Den Text von ES, FR und IT habe ich ebenfalls gegen 12:48 verglichen. Außer den zwei B2-Zeilen an pvc-150g ist er
      gleich, der Lauf von Translate & Adapt hat diese zehn Produktseiten also bis 18:00 noch nicht sichtbar verändert.
  - **Lauf Samstag 9:00** (09:00:05 bis 09:01:55, 50 Seiten): **0 Befunde.** Einzelheiten im Abschnitt „Zwischenmessung
    9:00 und Punkt 6“ am Ende.
- **EN (3.3):** Meine EN-Schreibvorgänge seit 05:00 (nur die Blocktexte oben) habe ich der Asset-Instanz genannt. Sie
  zählen bei ihrer Wache nicht als fremde Änderung.

## N3.4 Leons Entscheidungen (04.12. nachmittags)

**1. Long-Tail B2 leeren.** Die Asset-Instanz hat das Produktfeld `heipard.feature_b2` geleert. Die Variantenfelder
waren überall leer. Das Theme prüft auf Long-Tail nur das Produktfeld und blendet dann jeden `media_text`-Block aus,
auch einen mit eigenem Bild. R1 (Typ `text`) und die Szenen bleiben.

| Produkt | geleert | gemessen | Blöcke vorher → nachher | Ergebnis |
|---|---|---|---|---|
| hp-bsx-002 (Test) | 15:03 | 15:03:29 bis 15:03:56 | 8 → 7 | sauber |
| hp-bsm-002 | 15:05 | 15:05:21 bis 15:06:12 | 7 → 6 | sauber |
| pvc-150g | 15:05 | 15:05:21 bis 15:06:12 | 10 → 9 | sauber, Serienleiste weiter 3 Karten |

- Gemessen in DE, EN, ES, FR und IT am Desktop, dazu DE und EN mobil. Vorher-Stand 14:54 bis 14:55.
- B2 fehlt jeweils samt Text („Eine Linie aus Licht“, „Der Hirsch im Fenster“, „Auf dem Holzkreuz“). Es gibt keine
  leere Fläche und B1 bleibt vorn.
- Die Abstände zwischen den Zeilen sind gleichmäßig: Desktop 54 px wie auf einer ungeleerten Seite, mobil 34 px. Es gibt
  keine Lücke.
- Keine sichtbaren Codes.
- Den Rückweg hält die Asset-Instanz in `reports/_work/a44_b2_rueck.json`.
- Daniels Liste sagt, dass er die 9 Zeilen dieser Blöcke nicht prüfen muss.
- Für die Zwischenmessung: pvc-150g hat ab jetzt 9 Blöcke. Im EN-Vergleich gegen 12:48 fehlen dort zwei Zeilen, nämlich
  Titel und Text von B2. Das ist kein Befund.

**2. Alt-Texte.** Leon ist mit den zwei zusätzlich korrigierten Alt-Texten (`bsx-r1`, `dgm-w1-048-b1`) einverstanden.
Die zwei Galerie-Alt-Texte hat die Asset-Instanz um 15:03/15:04 mit meinen Formulierungen gesetzt (DE per
`fileUpdate`, EN per `translationsRegister`):
- `HP-BSX-002_GAL_02`
- `HP-DGM-048_GAL_02`

Geprüft an der Storefront in DE und EN: Beide kommen wörtlich an. „doppelt“, „Kontur“, „rot-weiß“, „kariert“ und die
EN-Entsprechungen stehen auf beiden Seiten nirgends mehr.

**3. 30 Maß-Fälle.** Die Liste der Asset-Instanz liegt in `docs/data/teilu-n3-masse-30-faelle.md`:
- 12 Fälle mit einem Wert an allen Varianten und leerem Produktfeld,
- 12 Fälle mit einem Wert nur am Produkt bei unterschiedlichen Varianten,
- 6 Fälle mit Werten nur an einem Teil der Varianten.

Gesetzt ist nichts. Ich prüfe die Fälle Samstag in der Launch-Prüfung an der Storefront. Nur Fälle mit falschem oder
fehlendem Wert gehen mit Seite, Sprache, Ist und Soll an die Asset-Instanz.

**4.** Der Satz für Amazon-Käufer und der Empfänger des Formulars sind weiter bei Leon.

**Rechtstexte.** Die Asset-Instanz hat in ihrer Messung m1 gesehen, dass an Datenschutz, Widerruf und Versand neue Texte
geschrieben wurden: EN um 13:05/13:06, FR und teils ES/IT um 13:07/13:08. Das war nicht ich, Rechtstexte fasse ich
nicht an. Die Asset-Instanz hat es Leon gemeldet.

## Commits (dritter Nachtrag)

| Commit | Inhalt |
|---|---|
| `ef7db5a` | Liste Blocktexte hp-dgm-048 (vor dem Schreiben) |
| `4edff96` | Liste Blocktexte hp-bsx-002, Alt-Text ctl-b2 (vor dem Schreiben) |
| `2d714b6` | Daniels Liste: Ablauf Translate & Adapt, neue DE-Texte |

Keine Theme-Datei geändert.

## Offen nach dem dritten Nachtrag

**Bei Leon:**
1. Satz für Amazon-Käufer und Empfänger des Formulars (Nachtrag 3, 1.2).
2. hp-dgm-048: welche Schleife am Karton.
3. Vorschau-Theme #200416035149 löschen (Leon oder Asset-Instanz mit Freigabe).
4. Wer die Rechtstexte um 13:05 bis 13:08 neu geschrieben hat (Meldung der Asset-Instanz).

Erledigt seit 15:00: Long-Tail B2 (N3.4, 1), Galerie-Alt-Texte (N3.4, 2).

**Bei mir:**
- Samstag 9:00 Zwischenmessung (18:00 erledigt, 0 Befunde).
- Samstag Launch-Prüfung DE und EN, mit Nachprüfung der Bildprodukte und den 30 Maß-Fällen.
- Nach jeder Fertig-Meldung einer Sprache der Lauf nach Nachtrag 1, 5.2.
- Sonntag 16:00 Schlussmessung.
- Montag Teil U 6 mit `heipard.com/help`.

Nichts ging an Shenzhen oder Tyler.


---

# Leons Entscheidungen vom 05.12.2026 nachts

Neun Punkte, alles vor dem Launch. Stand dieses Teils: 02:30 Uhr.

**Kurz:**
- **Punkte 1 bis 3 sind live seit 02:22:08.** Die Hilfe-Seite hat die Antwortfrist unter „Schreib uns“ und den Satz
  für Amazon-Käufer unter „Rückgabe“. Die neuen Servicezeiten stehen in allen fünf Sprachen, im Fuß, auf der
  Hilfe-Seite und in der Trust-Leiste der Startseite.
- Geprüft in der Vorschau und live, je 20 Ansichten (5 Sprachen, Hilfe-Seite und Startseite, mobil und Desktop):
  0 Befunde.
- **Punkt 4:** Der Empfänger bleibt info@heipard.com, am Theme ändert sich nichts.
- **Punkt 6** (9:00): 459 Texte in ES, FR und IT gegen DE geprüft, 0 echte Funde. **Punkt 5** folgt nach der
  Launch-Prüfung.
- **Punkt 7:** Rechtstexte nicht angefasst. Bei der Suche nach Zeitangaben habe ich darin Fehler gefunden, siehe unten.

## Punkte 1 bis 3: Hilfe-Seite und Servicezeiten

| Schlüssel | DE | EN | ES, FR, IT |
|---|---|---|---|
| `heipard.kontakt.zeiten` | Mo. bis Do. 8 bis 16:30 Uhr, Fr. 8 bis 13:30 Uhr | Mon to Thu 8 am to 4:30 pm, Fri 8 am to 1:30 pm | selbst gesetzt (Punkt 3): ES „Lun. a jue. de 8:00 a 16:30 h, vie. de 8:00 a 13:30 h“, FR „Du lun. au jeu. de 8 h à 16 h 30, ven. de 8 h à 13 h 30“, IT „Lun. a gio. dalle 8 alle 16:30, ven. dalle 8 alle 13:30“ |
| `heipard.hilfe.antwortzeit` (neu) | Wir antworten dir in der Regel innerhalb von 48 Stunden, am Wochenende kann es etwas länger dauern. | We usually reply within 48 hours. On weekends it may take a little longer. | englischer Platzhalter |
| `heipard.hilfe.amazon` (neu) | Bei Amazon gekauft? Rücksendungen laufen über dein Amazon-Konto. Fragen zum Produkt kannst du uns trotzdem hier schreiben. | Bought on Amazon? Returns go through your Amazon account. You can still write to us here with questions about the product. | englischer Platzhalter |

**Weitere Zeitangabe im Theme:** Die Trust-Leiste der Startseite hatte die alten Zeiten als feste Einstellung
(„Mo. bis Fr., 9 bis 16 Uhr“, auf ES, FR und IT alte Übersetzungen mit Gedankenstrich).
- Der Block mit dem Symbol Service liest jetzt denselben Sprachschlüssel wie Fuß und Hilfe-Seite. Ein Hinweis im
  Editor sagt das.
- Die Einstellung in `templates/index.json` habe ich nicht angefasst.
- Sonst gibt es im Theme keine Zeitangabe. Die Lieferzeiten (1 bis 3, 3 bis 10, 5 bis 15 Werktage) sind keine
  Servicezeiten.

**Ablauf:**
- Branch `n4-hilfe-zeiten`, Commit `c79ba88` mit 8 Dateien:
  - 5 Sprachdateien,
  - `sections/heipard-hilfe.liquid` und `assets/heipard-hilfe.css`,
  - `sections/heipard-trust-bar.liquid`.
- In ES, FR und IT kamen nur die zwei neuen Zeilen dazu, und eine Zeile hat sich geändert (`zeiten`). Vorher habe ich
  geprüft, dass live und `git` byte-gleich sind. Es ging also keine Übersetzung verloren.
- Theme Check: 1 Fehler, 14 Warnungen, wie `main`, keine in den geänderten Dateien.
- **Neues Vorschau-Theme #200469381453** „zz-vorschau Teil U N4 Hilfe-Zeiten (kann weg)“ als Kopie von live, die
  Dateien per Raw-URL des Commits.
  - Erst nach dem Kopieren hochladen: Der erste Upload lief, während Shopify das Theme noch kopierte, und wurde
    überschrieben. Nach dem zweiten Upload sind die Prüfsummen gleich `git`.
- `main` per Fast-Forward auf `c79ba88`, Push 02:21:58, live übernommen 02:22:08. Prüfsummen der 8 Dateien live gleich
  `main`.

**Prüfung live, 02:22:30 bis 02:23:05:** 20 Ansichten, 0 Befunde:
- Antwortfrist, Amazon-Satz und Zeiten sind auf der Hilfe-Seite vorhanden.
- Fuß und Trust-Leiste zeigen die neuen Zeiten.
- Kein „translation missing“, keine alten Zeiten, kein waagrechter Überlauf.
- Aufnahmen mobil DE/EN/FR: `n4_vorschau/*.png` im Arbeitsordner.

**Daniels Liste:**
- `heipard.kontakt.zeiten` steht jetzt mit „gesetzt, bitte prüfen“.
- Die Zeile Trust-Leiste s4 ist als „entfällt“ markiert, weil der Block den Schlüssel zeigt.
- Zwei neue Zeilen mit englischem Platzhalter.
- Die CSV hat jetzt 2.944 Zeilen, die Sicherung liegt im Arbeitsordner.

**Auf der Startseite gefunden, Daniels Bereich, Rang 1 seit 03.12.:** ES, FR und IT zeigen in der Trust-Leiste
weiterhin „30 días de derecho de devolución, Sin peros“, „Droit de retour de 30 jours, Sans aucune hésitation“ und
„30 giorni di diritto di reso, Senza se e senza ma“. Das ist eine falsche Zusage, DE zeigt dort „Lichterketten &
Solarleuchten“. Der Lauf von Translate & Adapt hat es bis 02:30 nicht ersetzt.

## Suche nach Zeitangaben im Shop (Punkt 3, Rechtstexte nur gemeldet)

- **Seiten:** Hilfe & Kontakt und Vertrag widerrufen haben keinen eigenen Text, also keine Zeitangabe.
- **Produkte, Metaobjekte, Kollektionen:** In der DE-Spalte von Daniels Liste (alle übersetzbaren Texte) gibt es keine
  Servicezeit außer den zwei Zeilen oben.
- **Kontaktinformationen** (`/policies/contact-information`, Rechtstext): Die Öffnungszeiten passen zu den neuen
  Zeiten (Mo. bis Do. 08:00 - 16:30, Fr. 08:00 - 13:30, Sa. und So. geschlossen). Dabei sind mir zwei Fehler
  aufgefallen:
  - Der Mail-Link zeigt den Text info@heipard.com, führt aber auf **mailto:info@ozeanos.com**.
  - Daneben steht ein leerer Link auf mailto:info@lumo-nova.de.
- **Widerrufsbelehrung** (`/policies/refund-policy`): Der Link zum Online-Widerruf zeigt
  https://www.heipard.com/pages/vertrag-widerrufen, führt aber auf
  **https://www.lumo-nova.de/pages/vertrag-widerrufen**.

## Zwischenmessung 9:00 und Punkt 6 (Samstag, 05.12.)

**Kurz:** Zwischenmessung 0 Befunde. Punkt 6: 459 Texte in ES, FR und IT gegen DE geprüft, 0 echte Funde. Nichts ging
an die Asset-Instanz, nichts an Leon.

**Zwischenmessung** (09:00:05 bis 09:01:55, Shop HeiPard geprüft, 50 Seiten, dieselben zehn Produkte wie 12:48 und
18:00): **0 Befunde.**
- ES, FR und IT zeigen in allen zehn Produkten dieselbe Blockfolge, Serienleiste, dasselbe Zeitband und dieselben
  Symbole wie DE. Keine sichtbaren Codes, Platzhalter oder `&#39;`.
- EN gegen 12:48: gleich bis auf die zwei B2-Zeilen an pvc-150g (seit 15:05 ausgeblendet, N3.4). Kein fremder EN-Text.
- ES, FR und IT gegen 18:00: An vier Produkten hat der Lauf von Translate & Adapt die Beschreibung neu gefasst
  (hp-ctl-210-eu-1, hp-csl-200-c, hp-dfm-400-eu-2, hp-rit-280). Der Strom-Satz heißt jetzt „se conecta a una toma de
  corriente“, „se branche sur une prise“, „si collega a una presa“, vorher „über ein Netzteil“ bzw. „Transformator“.
  Das passt jetzt zu DE („wird an eine Steckdose angeschlossen“), ist also eine Verbesserung.
  - Kleinigkeit in ES hp-csl-200-c: „este cortina de luces“, richtig wäre „esta cortina“. Daniels Bereich.

**Punkt 6, Beschreibungen und SEO-Beschreibungen in ES, FR und IT:**
- Abruf von der Storefront: alle 116 aktiven Produkte in fünf Sprachen, Beschreibung (`products.json`) und
  Meta-Description der Produktseite. Ausgangsstand 02:30 bis 02:38, Messung 09:02 bis 09:11.
- Geprüft gegen DE nach den Regeln aus Nachtrag 1, 5.2 (wie in Daniels Liste): fremde Schriftzeichen, Platzhalter,
  Mailadressen, falsche Zusagen (Rückgabe, Garantie, gratis), Zahlen, deutsche Wörter, Gedankenstriche. Dazu die
  Netzteil-Regel: Nennt der Text ein Netzteil, Adapter oder Trafo, wenn DE keins nennt, oder umgekehrt, und stimmt
  die Verneinung („nicht im Lieferumfang“)?
- Die Neufassung vom Freitag 21:58 (41 ES-Beschreibungen, 2 SEO-Beschreibungen) war um 02:30 schon sichtbar und ist
  in beiden Ständen enthalten. FR und IT sind mitgeprüft.
- **Ergebnis 9:00:** 459 Texte, **0 echte Funde**. Seit 02:30 hat sich kein Text geändert.
  - Ein Treffer bleibt, er ist richtig: FR hp-ol-s11-30 „peut être couplée à deux autres guirlandes“ heißt drei Ketten,
    DE „bis zu 3 Ketten“.
  - Bei 9 Produkten (3 DE, 6 EN) kam die Meta-Description beim ersten Abruf nicht, weil der Shop gedrosselt hat. Einzeln
    nachgeholt: alle 9 unverändert.
- Der erste Durchlauf um 02:38 hatte 7 Treffer, alle Lücken in meinen Regeln. DE „Transformator“ war nicht erfasst,
  FR „aucun adaptateur secteur n'est fourni“ nicht als Verneinung erkannt, FR „alimentation“ allein nicht als Netzteil,
  und Zahlwörter („cinq“, „vier“) nicht als Zahl. Nachgeschärft, danach nur noch der richtige Treffer oben.
- **Nebenbei gefunden:** 38 aktive Produkte haben in DE weder Beschreibung noch SEO-Beschreibung. Ihre Seiten liefern
  deshalb keine Meta-Description. Das kommt in die Launch-Prüfung (Grundlagen für Suchmaschinen).

**Trust-Leiste der Startseite um 09:12:** ES, FR und IT zeigen weiterhin „30 días de derecho de devolución, Sin
peros“ und die entsprechenden Texte (falsche Zusage, bei Leon). Dazu FR beim ersten Punkt „J'arrive tout de suite“
für DE „Schnell bei dir“, das passt nicht. Beides ist Daniels Bereich, Rang 1.

## Launch-Prüfung der ganzen Seite (Teil U 4, Samstag 05.12.)

**Kurz:** 820 Aufrufe ohne technischen Fehler. Kein Preis, kein Kaufknopf, kein Platzhalter, keine alte Servicezeit.
Vor dem Launch bleiben acht Punkte, die Leon entscheidet: Inhalte, Fakten und Rechtstexte. Am Theme habe ich nichts
geändert, weil kein Fund in meinen Bereich fiel (leere Links, sichtbares `[TBD]`).

**Umfang:**
- 205 Pfade: Startseite, 116 aktive Produkte, alle 72 Kollektionen samt Übersicht, die zwei Seiten, sechs Rechtstexte,
  Suche (zwei Begriffe), `/cart`, Blog, eine absichtlich falsche Adresse.
- Jeder Pfad in DE und EN, am Desktop (1440 px) und mobil (390 px): 820 Aufrufe, 09:12 bis 09:36.
- Dazu `robots.txt` und `sitemap.xml`, der Variantenwechsel an allen Produkten mit Varianten (Nachtrag 2, 6.4,
  09:40 bis 09:48) und die 30 Maß-Fälle (Nachtrag 3, 09:16 bis 09:22).
- Gesucht nach den Punkten aus Teil U 4: Platzhalter, leere Links und Knöpfe, 404, fremde Domains, Preise und
  Kaufknöpfe, Deutsch auf EN, Gedankenstriche, Angaben zu Zeiten, Versand und Rückgabe. Außerdem: sichtbare Codes,
  Bilder, die nicht laden, leere Bildflächen, B1 vorn, waagrechter Überlauf, JS-Fehler. Für Suchmaschinen: Titel,
  Meta-Description und `og:image`.
- Einzelheiten und Listen: `docs/data/teilu-launchpruefung-0512.md`.

**In Ordnung:**
- **Status:** 816 Aufrufe mit 200. Die 4 Aufrufe mit 404 sind die absichtlich falsche Adresse, sie zeigt die 404-Seite.
  Kein Link zeigt auf ein Ziel außerhalb der geprüften Liste.
- **Showroom:** Keine Seite zeigt einen Preis, einen Warenkorb- oder Kaufknopf. `/cart` zeigt „Der Shop öffnet bald“
  bzw. „The shop opens soon“.
- **Sichtbare Codes:** In DE und EN gibt es kein `[TBD]`, keinen Platzhalter oder Testtext, kein „translation
  missing“, keinen Liquid-Fehler, Sprachschlüssel, `gid://`, Steuerwert und kein `&#39;`.
- **Leere Links:** keine. Der einzige Treffer war die Zahl 1 in der Seitennavigation; das ist Dawns Markierung der
  aktuellen Seite (`aria-current`, ohne Ziel), kein Fehler.
- **Zeiten, Versand, Rückgabe:**
  - Auf jeder Seite stehen in Fuß und Hilfe die neuen Servicezeiten, nirgends die alten.
  - Versand 1 bis 3 Werktage (Deutschland) und 3 bis 10 Werktage (EU), Widerruf 14 Tage, DE und EN gleich.
  - Die Hilfe-Seite verweist auf die Rechtstexte und nennt keine eigene Frist. Kein Widerspruch in DE und EN.
- **Bilder:**
  - Alle Bildblöcke der Feature-Sektion haben ein Bild, B1 steht auf jeder Produktseite vorn.
  - Kein sichtbares Bild lädt nicht.
  - Variantenwechsel: 34 Produkte, 119 Varianten, am Desktop und mobil, 0 Befunde. Jede Variante zeigt ihr
    Variantenbild an erster Stelle, wo sie eins hat (109). Die 10 übrigen haben keins.
- **robots.txt:** 200, `Allow: /`, keine Sperre. Die Familien-Kollektionen tragen wie gewollt `noindex`.
- **Mobil:** kein waagrechter Überlauf, keine JS-Fehler.

### Vor dem Launch (Entscheidung bei Leon, nichts geändert)

1. **Fünf aktive Produkte haben kein einziges Bild:** hp-ol-15, hp-ol-75, hp-ol-100, hp-solm-12m-ww,
   hp-vit-864l-eu-1.
   - In der Admin-API hat jedes 0 Medien, seit dem 23. bzw. 27.11. unverändert. Die Asset-Instanz wartet seit dem
     16.11. auf ein Bild für Position 1.
   - Die Seiten zeigen eine leere Galerie und haben kein `og:image`.
   - Vorschlag: bis zum Bild auf Entwurf setzen, oder ein Bild für Position 1 freigeben.
2. **hp-dpm-300 zeigt auf EN einen deutschen Absatz.**
   - Es ist der Blocktext von `dpm-b2` unter „Put away without tangles“: „Nach den Feiertagen wickelst du die Kette
     einfach zurück auf die Spule. Es gibt sie mit 300 LEDs auf 30 m oder 600 LEDs auf 60 m.“
   - Seit Teil N hat er bewusst kein EN, weil DE unvollständig ist: Das Produkt gibt es in 30, 40, 60 und 80 m.
   - ES, FR und IT zeigen ebenfalls Deutsch.
   - Vorschlag DE: „… Es gibt sie von 30 m mit 300 LEDs bis 80 m mit 800 LEDs.“ EN: „After the holidays, you simply
     wind the string lights back onto the reel. They come in lengths from 30 m with 300 LEDs to 80 m with 800 LEDs.“
   - Vor dem Schreiben gleiche ich die LED-Zahlen mit `led_anzahl` der Varianten ab. Die SEO-Beschreibung nennt schon
     „300 bis 800 LEDs“.
3. **Startseite ohne Meta-Description und ohne `og:image`.**
   - Beides kommt aus dem Admin: Onlineshop, Einstellungen, Titel und Meta-Beschreibung der Startseite. Das Bild für
     soziale Medien kommt aus den Theme-Einstellungen.
   - Text und Bild entscheidet Leon. Beim Text helfe ich gern mit einem Vorschlag in DE und EN.
4. **Kollektionen ohne Beschreibung und SEO-Text.**
   - Keine der 72 Kollektionen hat eine Beschreibung oder einen SEO-Titel.
   - 9 der 15 sichtbaren Kollektionen (ohne `familie-`) haben auch kein Bild und deshalb kein `og:image`:
     Lichterketten, Solar & Garten, Weihnachten, Weihnachtsbäume, Motif Lights, Smart, Camping, Outdoor und die
     technische `frontpage`.
   - Die Titel der sechs Unterkategorien sind englisch („Curtain | HeiPard“). Das kommt mit Punkt 5 (Menütest) als
     Liste.
5. **Camping ist leer, die Startseite verlinkt zweimal darauf.**
   - Die Kollektion `camping` hat 0 Produkte. Verlinkt ist sie über die Bento-Kachel „Camping & Outdoor“ und eine
     Anlass-Kachel.
   - Vorschlag: Produkte zuordnen, oder beide Kacheln auf eine gefüllte Kollektion stellen bzw. ausblenden. Das ist
     eine Einstellung in `templates/index.json`, in Minuten erledigt, sobald Leon entscheidet.
6. **Rechtstexte**, wie schon gemeldet:
   - In den Kontaktinformationen führt der Mail-Link auf info@ozeanos.com, dazu ein leerer lumo-nova-Link.
   - Die Widerrufsbelehrung DE verlinkt lumo-nova.de.
   - Neu: Gedankenstriche in den AGB (DE) und in der Datenschutzerklärung (DE und EN), 17 Stellen.
   - Nur gemeldet.
7. **ES, FR und IT, Trust-Leiste:** „30 Tage Rückgabe, ohne Wenn und Aber“, wie gemeldet. Daniels Bereich, Rang 1.
8. **Maße:** 6 der 30 Fälle fehlen an einzelnen Varianten (Fälle 25 bis 30, siehe
   `docs/data/teilu-n3-masse-30-faelle.md`). Gemeldet an die Asset-Instanz um 09:35, sie setzt nach Leons Freigabe.

### Nach dem Launch

- **38 Produkte ohne Beschreibung**, deshalb ohne Meta-Description in DE und EN. Die Seiten sind sonst vollständig
  (Feature-Sektion, Technik). Liste in der Datendatei.
- **sitemap.xml** antwortet mit 404, solange das Passwort an ist. Shopify gibt sie erst danach heraus, dann bekommt
  `robots.txt` auch die Sitemap-Zeile. Prüfe ich am Montag mit Teil U 6.
- **Kacheln ohne eigenes Ziel:** „Party & Terrasse“, „Eiszapfen & Vorhang“ und zwei Anlass-Kacheln führen auf „Alle
  Produkte“. Das ist so gebaut (Rückfall statt `#`) und kein leerer Link. Mit eigenen Kollektionen würden sie mehr
  bringen.
- **Kollektionsübersicht `/collections`:** Sie zeigt auch die technische Kollektion „Home page“ (`frontpage`) und die
  leeren Kollektionen Camping und Outdoor. Sie ist nirgends verlinkt.
- **Blog „News“:** ohne Beitrag und nirgends verlinkt.

## Punkt 5: Menütest mit deutschen Namen (Samstag, 05.12.)

**Kurz:** Testmenü und eigenes Vorschau-Theme #200475672909 stehen, je Fassung drei Aufnahmen, dazu die Liste mit
Titel und SEO-Titel der sechs Kollektionen. Nichts ist live. Einzelheiten und Bilder:
`docs/data/teilu-menuetest-punkt5.md` und `docs/data/teilu-menuetest/`.

- Mega-Menü und Menü mobil zeigen die sechs deutschen Namen sauber, nichts bricht um oder läuft über.
- Die Kollektionsseite bleibt in beiden Fassungen „Curtain“, weil der Seitentitel der Kollektionstitel ist. Deutsch
  wird sie erst mit der Titelliste.
- **Passt nur zum Teil:** „Klassische Lichterketten“. In `led-string-lights` liegen auch zwei Smart-RGB-Produkte, eine
  Baum-Kette mit Ring und Halloween. Die smarte RGB-Cluster-Kette liegt dort statt in `cluster`. Vorschlag: umordnen
  oder neutral „LED-Lichterketten“.
- **EN:** Das Testmenü zeigt auf `/en` die deutschen Namen. Beim Live-Gang setze ich die EN-Übersetzungen der sieben
  Menüpunkte und der sechs Kollektionstitel mit. ES, FR und IT: Daniel.
- Wartet auf Leons Wahl.

## Schlussmessung ES, FR, IT (Sonntag, 06.12., 16 Uhr)

**Kurz:** Keine der drei Sprachen ist fertig übersetzt. Ergebnis: `docs/data/launch-daniel-stand-2026-12-06-1600.md`,
Funde: `docs/data/launch-daniel-stand-2026-12-06-1600.csv` (2.881 Zeilen, Spalten wie Daniels Liste plus Vergleich
mit dem 05.12.).

- **Lauf:** Admin API 16:03 bis 16:12 (alle übersetzbaren Felder, gleiche Abfragen wie am 03.12.), Storefront DE, ES,
  FR, IT 16:01 bis 16:18 und EN 16:04 bis 16:14, je 205 Adressen. 1.025 Aufrufe mit 200, nur die absichtlich falsche
  Adresse mit 404. Prüfungen nach Nachtrag 1, 5.2.
- **Fertig in ES, FR und IT:** Theme-Sprachtexte, Produkte, Metafelder, Optionen, Kollektionen, Filter, Menüs. Die 47
  veralteten Produktbeschreibungen und 3 SEO-Beschreibungen hat der Lauf erneuert, die Prüfung findet darin keinen
  Fehler.
- **Nicht übersetzt:** Metaobjekte (Feature-Blöcke, Fragen, Sets, Pflege-Texte) mit 11 von 2.865 Feldern je Sprache,
  wie am 03.12., und die Alt-Texte der Bilder mit 0 von 1.099. Auf ES, FR und IT steht die Feature-Sektion deshalb
  auf Deutsch (rund 2.000 Textstellen je Sprache).
- **Handarbeit wie erwartet offen:** 46 englische Platzhalter-Zeilen (Kopf, Fuß, Hilfe-Seite), Rang 1 komplett
  (Rechtstexte, Trust-Leiste „30 Tage Rückgabe“, „Bas-Rhin“), die falschen Übersetzungen aus Rang 2 und 3, die
  vertauschten Anlass-Kacheln der Startseite, „PortapBatterie“.
- **Neu gegenüber Samstag:** keine neuen Fehler. Drei Rechtstexte haben seit dem 04.12. 13:05 bis 13:09 Uhr eine neue
  Fassung (Datenschutz und Widerruf FR, Versand ES, FR, IT); das gehört zur offenen Frage, wer sie übersetzt hat.
- Mein Testmenü (Punkt 5) ist aus den Funden herausgenommen.
- Nach jeder Fertig-Meldung von Daniel folgt der Lauf je Sprache nach Nachtrag 3, 3.4.

## Offen nach den Entscheidungen vom 05.12.

**Bei Leon:** die zwei falschen Links in den Rechtstexten (oben), die Trust-Leiste auf ES, FR und IT („30 Tage
Rückgabe“, Daniel oder Lauf), wer die Rechtstexte am 04.12. übersetzt hat (Punkt 7).

**Bei mir, Samstag:**
- ~~9:00 Zwischenmessung und Punkt 6~~ erledigt, 0 Befunde (Abschnitt oben).
- ~~Launch-Prüfung DE und EN mit Bildprodukten und den 30 Maß-Fällen~~ erledigt 09:48, acht Punkte für Leon (Abschnitt oben).
- ~~Punkt 5: Menü-Test im eigenen Vorschau-Theme, Aufnahmen und Titelliste an Leon~~ erledigt 10:00, wartet auf
  Leons Wahl (Abschnitt oben).

**Bei mir, Sonntag:** ~~16:00 Schlussmessung~~ erledigt 16:22, keine Sprache fertig (Abschnitt oben). Montag: Teil U 6
nach dem Domainwechsel mit `heipard.com/help`, dazu `sitemap.xml` und `robots.txt`.

Nichts ging an Shenzhen oder Tyler.
