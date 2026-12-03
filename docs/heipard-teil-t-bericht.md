# Bericht Teil T: Pflege-Texte CL und Kunstbäume, Variantenwechsel ohne alte Antworten, CTL-Leiste

**Stand:** 03.12.2026 (deutsche Zeit). Auftrag `heipard-theme-auftrag-teil-t.md` (Stand 28.11.2026), schließt an
`docs/heipard-teil-s-bericht.md` an (bis `e4bb8ca`).

## Kurz

- **3 und 4 Pflege-Texte:** neue Einträge `kat-camping` (CL-1, CL-2) und `kat-kunstbaum` (pec-150g, pvc-150g), DE
  und EN, über neue kat-Tags. Die Tags berühren keine Kollektion, kein Menü, keinen Filter, kat-led bleibt an 46
  aktiven Produkten. Am Lichterkegel passt kat-weihnachtsbaum in keinem Satz ganz: gemeldet mit Vorschlag, nichts
  geändert.
- **5 Variantenwechsel:** Nur die Antwort zur zuletzt gewählten Variante ersetzt die Feature-Sektion. Bei Fehlern
  folgen ein zweiter Versuch und danach Neuladen, beides mit Spur in der Konsole. Live seit 03:41:10 (`5361658`).
  Mit absichtlich vertauschter Antwortreihenfolge zeigte der alte Code 0 von 16 Seiten richtig, der neue 16 von 16
  in der Vorschau und live. Normale Wechsel 16 von 16, Fehlerfälle 12 von 12.
- **2 CTL-Leiste:** Alle sechs Baummäntel stehen in einer Leiste, 210/400 in einer eigenen. „mit Ring“ ist aus der
  Auswahl. 4 × 200 Klicks in fünf Sprachen ohne Fehler, 232 von 232 Seiten live gleich der Vorschau.
- **Für die Asset-Instanz** ES geprüft: kein „Multicolor彩在线“ mehr. Dabei gefunden: `familie` an drei OLG-Produkten
  auf ES maschinell als „Tribunal Superior de Justicia“ übersetzt, gemeldet. Die Asset-Instanz fand dazu vier auf FR
  (RGB, RPM), die Korrektur wartet auf dich (Offen 4).
- **Neues Vorschau-Theme:** #200356659533 „zz-vorschau Teil T Variantenwechsel (kann weg)“.

## Ablauf

| Zeit (03.12.) | Schritt |
|---|---|
| 02:4x | `git pull` (main = `e4bb8ca`, nichts Neues). Connector auf HeiPard (`shop.name`, siehe Hinweis unten) |
| 02:48:44 | Liste `docs/data/teilt-texte.csv` auf main (`732e497`), vor dem Schreiben |
| 02:48:54 | Pflege-Einträge `kat-camping` und `kat-kunstbaum` angelegt, danach EN mit Digest des neuen DE-Werts |
| 02:49:55 | Tags `kat-camping` an hp-cl-1-eu, hp-cl-2-eu; `kat-kunstbaum` an pec-150g, pvc-150g |
| 02:51 | Vorschau-Theme #200356659533 „zz-vorschau Teil T Variantenwechsel (kann weg)“ angelegt (Kopie von live) |
| 02:52:44 | `assets/heipard-variant.js` (neu) ins Vorschau-Theme, Prüfsumme gleich der lokalen Datei |
| 02:48:45 | Asset-Instanz: `ausfuehrung` an hp-ctl-180m/-240m auf „12 Stränge“, alle Übersetzungen (Auftrag 40, 3), gemeldet |
| 02:55 bis 03:40 | Abschnitt 5: Schnellwechsel- und Fehlertests in der Vorschau, Gegenprobe am alten Live-Code |
| 03:41:04 | Push `5361658` (`heipard-variant.js`), live übernommen 03:41:10, Prüfsumme gleich `main` |
| 03:41:37 | Push `04bc4a2` (Liste `docs/data/teilt-ausfuehrung.csv`, vor dem Schreiben) |
| 03:42 | „mit Ring“ aus der Auswahl von `heipard.ausfuehrung` |
| 03:42 bis 03:53 | Abschnitt 5 live: 32 Läufe |
| 03:53 bis 04:46 | Abschnitt 2: Klickprüfung Vorschau und live (bis 04:27), 116 Seiten gegen die Vorschau (bis 04:40), ES-Durchsicht für die Asset-Instanz (bis 04:46) |
| 04:47 | Fund `familie` auf ES (OLG) an die Asset-Instanz gemeldet, Bericht |

**Hinweis zum Connector:** `get-shop-info` gibt es nicht mehr (der Connector meldet „deprecated“). Vor jedem
Schreibzugriff habe ich stattdessen `{ shop { name myshopifyDomain } }` abgefragt, Ergebnis jedes Mal „HeiPard“,
heipard.myshopify.com.

## 3 Pflege-Text für CL-1 und CL-2

**Wo kat-Tags gelesen werden** (vor dem neuen Tag geprüft, zweifach: Theme-Code und Shop-Daten):

| Stelle | liest kat-Tags? | berührt `kat-camping` / `kat-kunstbaum`? |
|---|---|---|
| `snippets/heipard-fb-pflege.liquid` (Block Installation & Pflege) | ja, erster kat-Tag mit gepflegtem Eintrag, Rückfall `kat-stringlights` | ja, gewollt |
| übriger Theme-Code (Liquid, JS, JSON) | nein. `current_tags` in `layout/theme.liquid` betrifft nur den Seitentitel bei Tag-URLs | nein |
| Automatische Kollektionen (12 mit Tag-Regel) | ja, alle exakt (`TAGGED_WITH`) auf bestehende Tags: lichterketten (kat-stringlights), led-string-lights (kat-led), christmas-tree-lights, curtain, icicle, cluster, net, solar-garten, smart, motif-lights, weihnachtsbaeume (kat-weihnachtsbaum), weihnachten (ODER über 7 kat-Tags) | nein. Kein Tag wird entfernt, also bleibt jede Mitgliedschaft |
| Familien-Kollektionen (familie-*) | nein, Metafeld `familie` | nein |
| Menüs (main-menu, footer, Kundenkonto) | nein, nur Kollektions- und Seitenlinks, keine Tag-Links | nein |
| Filter (Search & Discovery) an der Storefront | nein. Kollektionen und Suche zeigen nur `filter.p.m.heipard.*` (stromquelle, lichtfarben, einsatzbereich, ip_schutzart, material), keinen Tag-Filter | nein |
| manuelle Kollektion „camping“ | nein (0 Produkte, keine Regel) | nein |

Shopify liefert `product.tags` alphabetisch. `kat-camping` steht vor `kat-led`, `kat-kunstbaum` vor
`kat-weihnachtsbaum`, beide gelten damit als erster kat-Tag mit Eintrag.

**Vorher und nachher:**

| | vorher | nachher |
|---|---|---|
| Tags hp-cl-1-eu, hp-cl-2-eu | kat-led, kat-stringlights, serie-cl | kat-camping, kat-led, kat-stringlights, serie-cl |
| Pflege-Text dort | kat-led (Stecker, Steckdose, Batteriefach, „Batterien herausnehmen“) | kat-camping (neu) |
| kat-led | an 46 aktiven Produkten (+ 2 Entwürfe) | unverändert an 46 aktiven (+ 2 Entwürfe), gilt jetzt an 44 als Pflege-Text |

**Text kat-camping** (DE, EN als Übersetzung). Belege aus Beschreibung, Lieferumfang und Metafeldern beider Produkte:
Lieferumfang „Campinglaterne mit aufrollbarer LED-Lichterkette“ und „USB-Ladekabel“, Beschreibung „rollst du die
Kette aus der Laterne und hängst sie zwischen Zelt und Baum“ und „Den Akku lädst du mit dem mitgelieferten
USB-Ladekabel“, `stromquelle` Akku, `ip_schutzart` IP44. „Geländer“ steht nur bei CL-1, deshalb nicht im gemeinsamen
Text. Keine Ladezeit, keine Kapazität, keine Laufzeit.

> Lade den Akku vor dem ersten Einsatz mit dem mitgelieferten USB-Ladekabel. Dann rollst du die Kette aus der Laterne
> ab und befestigst sie mit Clips oder Haken, zum Beispiel zwischen Zelt und Baum, ohne das Kabel zu knicken oder
> unter Zug zu setzen.
>
> Nach dem Einsatz rollst du die Kette langsam und ohne Knoten wieder in die Laterne ein, so ist sie beim nächsten Mal
> schnell ausgerollt. Zum Reinigen genügt ein trockenes Tuch, vorher ausschalten. Lagere die Laterne trocken und lade
> den Akku vor dem nächsten Einsatz wieder über das USB-Ladekabel.
>
> Ob die Laterne draußen eingesetzt werden darf, steht in den Technischen Details unter Schutzart.

EN siehe `docs/data/teilt-texte.csv`. Feld „kategorie“ (nur Admin): „Camping-Lichterketten mit Akku (kat-camping)“.

## 4 Pflege-Text für die Kunstbäume pec-150g und pvc-150g

**kat-Tag:** Prüfung wie in Abschnitt 3, Ergebnis gleich: `kat-kunstbaum` berührt keine Kollektion, kein Menü,
keinen Filter. `kat-weihnachtsbaum` bleibt an beiden, damit die Kollektionen weihnachtsbaeume (3 Produkte) und
weihnachten unverändert bleiben.

| | vorher | nachher |
|---|---|---|
| Tags pec-150g | kat-weihnachtsbaum, serie-pec | kat-kunstbaum, kat-weihnachtsbaum, serie-pec |
| Tags pvc-150g | kat-weihnachtsbaum, serie-pvc | kat-kunstbaum, kat-weihnachtsbaum, serie-pvc |
| Pflege-Text dort | kat-weihnachtsbaum | kat-kunstbaum (neu) |
| kat-weihnachtsbaum | an 3 Produkten Pflege-Text | nur noch an hp-rsp-180 Pflege-Text, Eintrag unverändert |

**Text kat-kunstbaum:** der Text von kat-weihnachtsbaum ohne die drei Satzteile zu den Lichtern (1 „Die Lichter
verbindest du an den Steckverbindungen zwischen den Segmenten.“, 2 „einmal einschalten und“, 3 „, die Lichter
bleiben am Baum“). EN entsprechend aus der bestehenden EN-Fassung.

> Stecke die Teile des Baums von unten nach oben zusammen, die Verbindungen rasten ein, Gewalt ist nicht nötig. Vor
> dem Schmücken alle Zweige ausbreiten.
>
> Zum Abbau in umgekehrter Reihenfolge, die Segmente einzeln trennen und die Zweige anlegen. Lagerung trocken in der
> Originalverpackung oder einer Baumtasche.

**Hinweis (nicht geändert, der Wortlaut ist von dir vorgegeben):** Dass der Baum aus Teilen besteht, die einrasten,
steht weder in der Beschreibung noch im Lieferumfang von pec-150g und pvc-150g. Belegt sind nur „Holzständer (mit
Schrauben)“ und „Montageanleitung“, bei pec-150g „holst du den Baum einfach aus dem Karton“. Der Satz stand vorher
schon auf beiden Seiten. Falls Tyler die Bauweise nennt, passe ich ihn an.

**Prüfung kat-weihnachtsbaum an hp-rsp-180** (Smarter RGB-Lichterkegel). Daten: Lieferumfang Lichterkegel,
Fernbedienung, Erdspieß, 4 Erdanker, Bedienungsanleitung; Material Kupferdraht; Stromquelle Netz; Zuleitung 5 m;
Beschreibung „Lichtstränge aus Kupferdraht“, Steuerung per App und Fernbedienung. Kein Metafeld `ip_schutzart`.

| Satz | passt? | Grund |
|---|---|---|
| „Stecke die Teile des Baums von unten nach oben zusammen, die Verbindungen rasten ein, Gewalt ist nicht nötig.“ | nein | Kein Baum, keine Teile oder Segmente belegt. Der Kegel besteht laut Beschreibung aus Lichtsträngen |
| „Die Lichter verbindest du an den Steckverbindungen zwischen den Segmenten.“ | nein | keine Segmente, keine Steckverbindungen belegt |
| „Vor dem Schmücken einmal einschalten und alle Zweige ausbreiten.“ | nein | keine Zweige, der Kegel wird nicht geschmückt |
| „Zum Abbau in umgekehrter Reihenfolge, die Segmente einzeln trennen und die Zweige anlegen.“ | nein | keine Segmente, keine Zweige |
| „Lagerung trocken in der Originalverpackung oder einer Baumtasche, die Lichter bleiben am Baum.“ | teilweise | „trocken in der Originalverpackung“ passt; „Baumtasche“ und „am Baum“ nicht |

Kein Satz trägt die Belege des Kegels (Erdspieß, Erdanker, Zuleitung, Fernbedienung). Der Eintrag war für einen
beleuchteten Kunstbaum geschrieben, den es im Sortiment nicht gibt. **Vorschlag** (eigener Eintrag, z. B. `kat-kegel`,
oder neuer Text für kat-weihnachtsbaum, der dann nur noch am Kegel hängt), nur aus den Daten:

> Stelle den Kegel auf ebenen Boden. Draußen steckst du ihn mit dem Erdspieß in die Erde und sicherst ihn mit den vier
> Erdankern. Die Zuleitung ist 5 m lang, plane den Weg zur Steckdose beim Aufstellen mit ein.
>
> Zum Reinigen ein trockenes Tuch, vorher ausstecken. Lagere den Kegel trocken in der Originalverpackung und lege die
> Lichtstränge dabei locker zusammen, damit sich der Kupferdraht nicht verbiegt.

Ohne `ip_schutzart` zeigt die Technik-Tabelle keine Schutzart, deshalb fehlt der übliche Satz dazu. Die
SEO-Beschreibung des Kegels nennt IP67, ein Metafeld gibt es dafür nicht (Sache der Asset-Instanz). Nichts davon ist
geändert.

**Storefront (Abschnitt 3 und 4), live, mobil, DE und EN:** Kontaktbogen `docs/data/teilt-pflege-mobil.jpg` (je
Produkt DE vorher, DE nachher, EN vorher, EN nachher; hp-rsp-180 zur Kontrolle). Die acht Aufnahmen von CL-1, CL-2,
pec und pvc haben sich geändert und zeigen den neuen Text, die zwei von hp-rsp-180 sind pixelgleich geblieben.

**ES, FR, IT:** Die neuen Einträge haben dort keine Übersetzung (Translate & Adapt hat bis jetzt nichts nachgefüllt).
Die Seiten zeigen dort den DE-Text (an hp-cl-1-eu und pvc-150g in ES, FR und IT geprüft), das steht in Daniels Liste.

**Rückweg (3 und 4):** `tagsRemove` kat-camping an hp-cl-1-eu/-2-eu und kat-kunstbaum an pec-150g/pvc-150g, dann
`metaobjectDelete` für gid://shopify/Metaobject/526655422797 (kat-camping) und 526655455565 (kat-kunstbaum). Ohne
die Tags greifen wieder kat-led und kat-weihnachtsbaum.

## 5 Variantenwechsel ohne alte Antworten

**Vorher** (`assets/heipard-variant.js` bis `e4bb8ca`): Jeder Wechsel holte die Feature-Sektion neu, ältere Anfragen
liefen weiter, die zuletzt eintreffende Antwort ersetzte die Sektion. `.catch(function () {})` verschluckte jeden
Fehler, und fehlte die Sektion in der Antwort, wurde der ganze `body` der Antwort eingesetzt.

**Nachher** (`5361658`):
- Je Sektion zählt nur die Anfrage zur zuletzt gewählten Variante. Eine neue Wahl bricht die laufende Anfrage ab
  (`AbortController`); kommt eine alte Antwort trotzdem an, wird sie verworfen (Folgenummer je Anfrage).
- Fehler (HTTP-Status nicht ok, Netzfehler, Sektion fehlt in der Antwort): ein zweiter Versuch mit
  `console.warn`. Scheitert auch er: `console.error` und Neuladen mit `?variant=<gewählte Variante>`, die Seite
  rendert dann serverseitig richtig. Ein Abbruch durch eine neuere Wahl ist kein Fehler und bleibt still.
- Während des Ladens trägt die Sektion `aria-busy="true"`.
- Der Tausch der Spec-Kacheln (`data-heipard-vswap`) bleibt wie er war: Dawn bricht die eigene Anfrage für die
  Hauptsektion schon selbst ab (`assets/product-info.js`), und die Kacheln kommen aus deren Antwort.
- Laufende Clips werden wie bisher übernommen (unverändert, nur in `applyFeature` ausgelagert).

**Prüfung** an der echten Storefront, je Lauf fünf Wechsel in rund 1,6 Sekunden, danach Feature-Sektion,
Technik-Tabelle und Spec-Kacheln gegen einen frischen Aufruf mit `?variant=<zuletzt gewählt>`:
- Produkte: hp-isl-360-eu, hp-dpt-300, hp-uct-200-eu, hp-dfm-400-eu-2.
- Jeder Klick ergibt eine bestehende Variante (UCT-200 hat 6 von 8 Kombinationen).
- Modus „gestaffelt“: Der Test verzögert die Feature-Antworten so, dass die älteste zuletzt ankommt (Anfrage 1
  2,8 s, Anfrage 5 0 s). Das ist der Fall aus dem Befund.

| Lauf | Theme | normal | gestaffelt |
|---|---|---|---|
| vorher (alter Code) | live | nicht gelaufen | **0 von 16 richtig** (Technik und Feature-Sektion zeigten eine ältere Variante) |
| Vorschau | #200356659533 | 16 von 16 | 16 von 16 |
| nachher | live ab 03:41:10 | 16 von 16 | 16 von 16 |

Je Zeile 16 = 4 Produkte × DE/EN × Desktop/mobil. Ein Live-Lauf brauchte für die fünf Klicks 2,4 s, alle anderen 1,5
bis 1,6 s.

**Fehlerfälle** (nur Vorschau, der Test lässt Feature-Anfragen mit HTTP 500 antworten):

| Fall | Läufe | Ergebnis | Spur in der Konsole |
|---|---|---|---|
| erste Anfrage 500, danach normal | 4 (ISL, DPT × DE/EN, Desktop) | 4 richtig | `warn: [HeiPard] Feature-Sektion für Variante … nicht geladen, zweiter Versuch: Error: HTTP 500` |
| jede Anfrage 500 | 8 (ISL, UCT × DE/EN × Desktop/mobil), je ein Klick | 8 richtig: Neuladen mit `?variant=` der gewählten Variante, danach Werte dieser Variante | dazu `error: [HeiPard] … auch im zweiten Versuch nicht geladen, Seite lädt neu: Error: HTTP 500` |

Beobachtung: Scheitert jede Anfrage, lädt die Seite schon nach dem ersten Wechsel neu. Weitere schnelle Klicks
gehen damit verloren, die Seite steht danach auf der zuerst gewählten Variante. Das folgt aus „ein Wiederholversuch,
danach Neuladen“.

**Prüfsummen:** `assets/heipard-variant.js` in Vorschau und live `aaa90d395211175c9ab49eda7c5f4e74`, gleich
`git show 5361658:assets/heipard-variant.js | md5sum`. Live übernommen um 03:41:10, 6 s nach dem Push.

**Push-Abstand:** Der Commit danach (`04bc4a2`, nur `docs/data/teilt-ausfuehrung.csv`) ging schon 33 s später raus,
nicht erst nach einigen Minuten. Den Abstand hatte ich falsch eingeschätzt. Der Sync hatte den Code-Commit da schon
übernommen, die Prüfsumme danach erneut geprüft: unverändert richtig.

**Theme Check:** vor jedem Commit 1 Fehler, 14 Warnungen (Ausgangsstand), in geänderten Dateien keine.

**Rückweg:** `git revert 5361658`, danach Prüfsumme gegen `main`.

**Nebenbefund (nicht geändert):** Wählt man eine Kombination, die es nicht als Variante gibt (z. B. UCT-200
Warmweiß, Lichterkette, 3 x 3 m), meldet Dawn keine Variante. Die Feature-Sektion bleibt dann auf der letzten gültigen
Variante stehen. So war es auch vorher.

## 2 CTL-Leiste nach Auftrag 40

**Daten** (Asset-Instanz, 02:48:45, von mir per Admin-API gegengelesen): `ausfuehrung` an hp-ctl-180m und -240m
„mit Ring“ → „12 Stränge“, EN/ES/FR/IT im selben Zug gleich dem DE-Wert, alle `outdated: false`.

**Leiste vorher und nachher:**

| Gruppe | vorher (Teil S) | nachher |
|---|---|---|
| 12 Stränge: 180, 240, 300, 360 | 1,5 m, 2 m, 2,5 m, 3 m | 1,5 m, 2 m, 2,5 m, 3 m (Karten und Ziele gleich) |
| 180m, 240m | eigene Gruppe „mit Ring“: 1,5 m, 2 m | in der Gruppe 12 Stränge: 1,5 m, 2 m, 2,5 m, 3 m |
| 14 bis 16 Stränge: 210, 400 | 1,5 m, 2,5 m | unverändert |

Alle sechs Baummäntel stehen damit in einer Leiste, CTL-210 und -400 in einer eigenen. 180 und 180m (warmweiß und
bunt, je 180 LEDs) sind eine Karte „1,5 m“, ebenso 240 und 240m „2 m“ (Regel aus Teil Q 5: gleiches Maß, Lichtfarben
ohne Überschneidung, gleiche LED-Zahl). Der Klick führt zur Fassung in der eigenen Lichtfarbe:
- Von einer warmweißen Seite führen 1,5 m und 2 m zu 180 und 240.
- Von 180m und 240m führen sie zu 180m und 240m.
- 2,5 m und 3 m gibt es nur warmweiß, sie führen von überall zu 300 und 360.

**Auswahl:** „mit Ring“ nutzt kein Produkt mehr (12 Werte: BSL 1er-/2er-Set, sechs Baummäntel 12 Stränge, 210/400
14 bis 16 Stränge; keine Definition auf Variantenebene). Seit 03:42 ist die Auswahl 1er-Set, 2er-Set, 12 Stränge,
14 bis 16 Stränge. Liste `docs/data/teilt-ausfuehrung.csv` (`04bc4a2`, vor dem Schreiben). Im Theme steht „mit Ring“
nur noch in Kommentaren (Verlauf).

**Prüfung:**
- Klickprüfung an 8 CTL und 4 BSL in DE, EN, ES, FR und IT, jeder Startzustand (Produkt bzw. jede Variante), jede
  Karte angeklickt, Ziel gegen die Simulation und Landung geprüft (Karte „Dieses Modell“):

  | Lauf | Startzustände | Klicks | davon CTL | falsch |
  |---|---|---|---|---|
  | Vorschau #200356659533, Desktop | 70 | 200 | 50 Startzustände, 160 Klicks | 0 |
  | Vorschau, mobil | 70 | 200 | 50 / 160 | 0 |
  | live, Desktop | 70 | 200 | 50 / 160 | 0 |
  | live, mobil | 70 | 200 | 50 / 160 | 0 |

  Kein Liquid-Fehler. Die Simulation ist die aus Teil S, für die sechs Baummäntel nach der Regel oben fortgeschrieben.
- **Alle 116 Seiten gegen die Vorschau** (DE und EN, live gegen #200356659533): 232 von 232 gleich (Überschrift,
  Maß, Werte, Karten mit Ziel, aktuelle Karte), kein Liquid-Fehler. Je Sprache 92 Seiten mit Leiste, 24 ohne, wie
  nach Teil S.
- **Gegen den Stand von Teil S** (live, 232 Seiten): geändert sind genau die sechs Baummäntel in DE und EN. Bei 180,
  240, 300 und 360 ist nur das Prüfattribut `data-heipard-werte` anders (180m und 240m zählen jetzt mit), Karten und
  Ziele sind gleich.
- **Kontaktbögen:** `docs/data/teilt-serienleiste-desktop.jpg` (je CTL DE und EN, vorher Stand Teil S gegen nachher)
  und `teilt-serienleiste-mobil.jpg` (DE vorher, nachher DE, EN, ES, FR, IT).

**ES-Durchsicht für die Asset-Instanz** (Auftrag 40, 5: „Multicolor彩在线“ korrigiert), alle 116 aktiven Produkte live:
- kein CJK-Zeichen, weder sichtbar noch in Meta-Tags oder JSON-LD
- „Multicolor“ in der Variantenauswahl an 16 Produkten, in Kachel und Technikzeile „Color de la luz“ an 20
- keine deutschen Optionswerte
- Die Leisten auf ES gleichen denen auf DE, nur die Beschriftung ist übersetzt („en total“, „a“), mit einer Ausnahme:
  - **Fund (gemeldet, nicht geändert):** `heipard.familie` hat auf ES an hp-olg-200m, hp-olg-200w und hp-olg-800 die
    maschinelle Übersetzung „Tribunal Superior de Justicia“ (OLG als Oberlandesgericht) statt „OLG“. FR und IT sind
    richtig.
  - Weil die Leiste die Familie in der Sprache der Seite vergleicht, haben diese drei Seiten auf ES keine Leiste, und
    den übrigen OLG-Seiten fehlt dort die Karte „80 m“.
  - Das Feld gehört der Asset-Instanz. Ich habe ihr den Fund um 04:47 gemeldet, mit der Bitte, `familie` an allen
    Produkten in allen Sprachen zu prüfen.

**Theme Check:** unverändert (1 Fehler, 14 Warnungen), Abschnitt 2 ändert kein Theme-File.

**Rückweg:** Werte setzt die Asset-Instanz zurück (ihr Bericht). Auswahl per `metafieldDefinitionUpdate` mit der
alten Liste aus `teilt-ausfuehrung.csv`, „mit Ring“ müsste dabei vor den Werten zurück.

## 6 Liste für Daniel

`docs/data/teilt-liste-daniel-es-fr-it.md`: die zwei neuen Pflege-Texte (kat-camping, kat-kunstbaum), DE und EN
gesetzt, ES/FR/IT leer, mit Hinweis, wie kat-kunstbaum aus der vorhandenen Übersetzung von kat-weihnachtsbaum
entsteht. Weitere neue oder geänderte DE-Texte gab es in Teil T nicht (Abschnitt 5 ändert nur Code, Abschnitt 2 nur
Daten der Asset-Instanz und die Auswahl).

## Vorschau-Theme

Neu: **#200356659533 „zz-vorschau Teil T Variantenwechsel (kann weg)“**, angelegt 02:51 als Kopie von live, darin
nur `assets/heipard-variant.js` neu. Kann gelöscht werden (löschen geht nur im Admin). Die Vorschau-Themes von Teil Q,
R und S stehen weiter, darüber entscheidest du.

## Commits

| Commit | Inhalt |
|---|---|
| `732e497` | Liste Pflege-Texte (vor dem Schreiben) |
| `5361658` | `assets/heipard-variant.js` (Abschnitt 5, live) |
| `04bc4a2` | Liste Auswahl Ausführung (vor dem Schreiben) |
| (dieser) | Bericht, Daniels Liste, Kontaktbögen |

## Offen bei dir

1. **Lichterkegel hp-rsp-180:** Der Pflege-Text kat-weihnachtsbaum passt dort in keinem Satz ganz (Abschnitt 4). Soll
   der Vorschlag rein, als eigener Eintrag oder als neuer Text für kat-weihnachtsbaum?
2. **Bauweise pec-150g/pvc-150g:** „Teile, die einrasten“ ist nicht belegt (Abschnitt 4). So lassen oder bei Tyler
   nachfragen?
3. **Vorschau-Theme #200356659533** löschen.
4. **`heipard.familie` in den Übersetzungen** (Nachtrag 04:55): Die Asset-Instanz hat danach alle 119 Felder in
   EN/ES/FR/IT gegen DE geprüft, nur lesend. 7 weichen ab: ES „Tribunal Superior de Justicia“ an hp-olg-200m, -200w,
   -800; FR „RVB“ an hp-rgb-200a, -300a, -500a; FR „Tr/min“ an hp-rpm-200.
   - An der Storefront fehlen dadurch auf ES die Leisten der drei OLG und an den übrigen OLG die Karte „80 m“.
   - Auf FR fehlt die Leiste an allen drei RGB, DE zeigt dort 20 m, 33 m gesamt, 50 m.
   - hp-rpm-200 ist nicht betroffen, seine Leiste kommt aus den Varianten.
   - familie liegt außerhalb von Auftrag 40, deshalb wartet die Asset-Instanz auf dein Wort: Sollen alle sieben auf den
     DE-Code gesetzt werden? Danach prüfe ich ES und FR nach.

## Hinweise

- Die Asset-Instanz meldet: An hp-ol-s11-50 sind die Beschreibungen ES/FR/IT veraltet (`outdated: true`). Das ist
  Text, also Sache für Daniel. Die Seite zeigt dort bis zur Erneuerung die alte Übersetzung (D4).
