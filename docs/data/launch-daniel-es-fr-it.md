# Liste für Daniel: Spanisch, Französisch und Italienisch vor dem Launch

**Stand:** Donnerstag, 03.12.2026, 13:15 Uhr (deutsche Zeit).

**Für:** Daniel. HeiPard geht am Montag, 07.12., als Showroom live (ohne Preise, ohne Kauf). ES, FR und IT sollen bis
dahin fertig sein.

**Was diese Liste ist:** eine Liste statt der neun Teillisten aus Teil K bis T (`teilk-uebersetzungen-es-fr-it.md`,
`teilm-…` bis `teilt-liste-daniel-es-fr-it.md`). Was dort stand und heute noch offen ist, steht hier. Was erledigt
ist, fehlt hier. Die alten Listen brauchst du nicht mehr.

**Datei:** `docs/data/launch-daniel-es-fr-it.csv` (Semikolon, UTF-8, öffnet in Excel). Eine Zeile je Feld, sortiert
nach Rang und Bereich. Innerhalb eines Bereichs stehen die Zeilen zuerst, die man heute an der Storefront sieht.

## Woher die Liste kommt

- **Shop-Daten:** Am 03.12. von 12:45 bis 13:10 Uhr über die Admin API gelesen, alle übersetzbaren Felder:
  - Theme, Produkte, Metafelder, Metaobjekte, Optionen, Kollektionen,
  - Menüs, Filter, Seiten, Richtlinien, Bilder.

  Je Feld und Sprache heißt es „fehlt“, „veraltet“ (der deutsche Text hat sich seit der Übersetzung geändert) oder
  vorhanden. Vorhandene Übersetzungen habe ich zusätzlich auf diese Fehler geprüft:
  - fremde Schriftzeichen, fehlende Platzhalter, abweichende Zahlen,
  - Zusagen ohne deutsches Gegenstück, falsche Ortsnamen,
  - übersetzte Steuerwerte, deutsche Reste, Gedankenstriche.
- **Echte Storefront:** Am 03.12. von 12:47 bis 13:07 Uhr, Desktop. 204 Adressen je in DE, EN, ES, FR und IT:
  - Startseite, 116 Produkte, 72 Kollektionen,
  - Kontakt, „Vertrag widerrufen“, 6 Rechtstexte,
  - Suche, Warenkorb, Blog, eine 404-Seite.

  Ein Text auf ES, FR oder IT, der wörtlich dem deutschen Text derselben Seite gleicht, zählt als deutscher Rest. Die
  Spalte `storefront_belegt` zeigt, auf wie vielen Seiten du den Rest oder die alte bzw. falsche Übersetzung heute
  siehst.

## Zahlen je Rang

| Rang | Inhalt | Zeilen | davon an der Storefront gesehen | ES fehlt / veraltet / falsch | FR fehlt / veraltet / falsch | IT fehlt / veraltet / falsch |
|---|---|---|---|---|---|---|
| 1 | Rechtstexte, Trust-Leiste, falsche Zusagen, Platzhalter | 11 | 11 | 1 / 6 / 1 | 3 / 4 / 4 | 1 / 6 / 1 |
| 2 | Navigation, Knöpfe, Showroom-Kasten, Filter, Serienleiste | 139 | 22 | 2 / 6 / 128 | 2 / 5 / 43 | 2 / 6 / 42 |
| 3 | Titel und SEO-Titel | 5 | 5 | 0 / 3 / 1 | 0 / 2 / 2 | 0 / 3 / 1 |
| 4 | Beschreibungen, Blöcke, Fragen, Pflege-Texte, Alt-Texte | 2862 | 2768 | 2801 / 60 / 0 | 2801 / 59 / 1 | 2801 / 60 / 0 |
| | **Summe** | **3017** | **2806** | | | |

„fehlt“: Es gibt keine Übersetzung. Die Seite zeigt dann den deutschen Text. „veraltet“: Die Seite zeigt eine alte
Übersetzung, deren deutscher Text sich inzwischen geändert hat. „falsch“: Die Übersetzung ist da, hat aber einen der
oben genannten Fehler.

Je Bereich:

| Rang | Bereich | Zeilen | an der Storefront gesehen |
|---|---|---|---|
| 1 | Rechtstext | 5 | 5 |
| 1 | Trust-Leiste | 4 | 4 |
| 1 | Kopf und Fuß | 1 | 1 |
| 1 | Texte Startseite und Vorlagen | 1 | 1 |
| 2 | Navigation | 1 | 1 |
| 2 | Kopf und Fuß | 2 | 2 |
| 2 | Knöpfe | 1 | 1 |
| 2 | Knöpfe und Bedienung | 7 | 0 |
| 2 | Filter | 1 | 1 |
| 2 | Steuerwerte | 107 | 0 |
| 2 | Produktseite Versand | 3 | 0 |
| 2 | Nur an der Storefront (im Theme-Code) | 17 | 17 |
| 3 | Titel Startseite und Vorlagen | 5 | 5 |
| 4 | Produktbeschreibung | 47 | 47 |
| 4 | Texte Startseite und Vorlagen | 4 | 4 |
| 4 | SEO-Beschreibung | 3 | 3 |
| 4 | Feature-Blöcke | 988 | 935 |
| 4 | Fragen | 382 | 351 |
| 4 | Pflege-Texte | 9 | 7 |
| 4 | Alt-Texte | 1429 | 1421 |

## Was du zuerst angehen solltest

**Rang 1 (11 Zeilen):**
- **Rechtstexte:**
  - **AGB:** ES und IT mit den deutschen Platzhaltern „[URL des Online-Shops]“ und „[Telefonnummer]“ und veraltet. FR
    ist ein anderer, allgemeiner Text mit „[nom de l’agent]“, keine Übersetzung der deutschen AGB.
  - **Impressum FR:** „[Telephone]“ und „Kamer van Koophandel (KVK)“ statt Telefonnummer und Amtsgericht Krefeld.
  - **Widerrufsbelehrung:** ES und IT veraltet, FR fehlt.
  - **Datenschutzerklärung:** FR fehlt.
  - **Versand:** fehlt in allen drei Sprachen.

  Wo eine Richtlinie fehlt, zeigt die Seite den deutschen Text.
- **Trust-Leiste der Startseite, Kachel 3:** verspricht auf ES, FR und IT „30 Tage Rückgaberecht“ („ohne Wenn und
  Aber“). Auf Deutsch steht dort „Lichterketten & Solarleuchten / Für drinnen und draußen“. Kachel 4 hat
  Gedankenstriche („Lu–Vi 9–16 h“).
- **Story der Startseite:** Der Text verspricht, jede Kette werde vor dem Versand geprüft und (ES, IT) der Service
  spreche deine Sprache. FR nennt den „Bas-Rhin“ (Elsass) statt des Niederrheins.
- **Fuß:** Die Markenzeile nennt auf FR ebenfalls den „Bas-Rhin“.
- **Trust-Leiste, Kachel 1, FR:** „J'arrive tout de suite“ heißt „Ich komme sofort“ (deutsch „Schnell bei dir“).

**Rang 2 (139 Zeilen):**
- **Steuerwerte (`heipard.dramaturgie`, 107 Zeilen):** Bitte **nicht übersetzen**. Auf ES steht an 86 Produkten
  „estándar“ und an 21 „héroe“, auf FR „héros“, auf IT „eroe“. Das Theme vergleicht den Wert, deshalb zeigen ES, FR und
  IT an den 21 Hero-Produkten weniger Feature-Blöcke als DE. Gemessen am 03.12.: hp-ctl-210-eu-1 hat dort 6 statt 7,
  hp-dfm-600 7 statt 9. Zurücksetzen musst du sie nicht: Das macht nach Leons Entscheidung die Asset-Instanz, wie am
  03.12. bei `heipard.familie`.
- **Feste Texte im Kopf und Fuß (17 Zeilen):** die Unterzeilen im Mega-Menü („Der Allrounder für drinnen &
  draußen“, „Lange Tafeln, warmes Licht“ …), die Angabe „46 Produkte“, „Bestseller entdecken“ und die Copyright-Zeile.
  Sie stehen fest im Theme-Code und erscheinen nicht in Translate & Adapt. Erst wenn Leon eine Theme-Änderung freigibt,
  bekommst du dafür Sprachschlüssel.
- **Zeitband (Timer-Block):** Die Sprachtexte `heipard.blocks.zeitband.on.one`, `on.other`, `off.one` und `off.other`
  sind falsch, auf ES, FR und IT:
  - Teils bricht der Satz ab: ES „{{ count }} horas en“, FR „{{ count }} heures à“, IT „{{ count }} ore a“.
  - Teils sagt er etwas anderes: ES „horas restantes“ heißt „verbleibende Stunden“, FR „heures d’utilisation“
    heißt „Betriebsstunden“, IT „ore dalla fine“ heißt „Stunden vor dem Ende“.
- **Fehlende Sprachtexte:** `heipard.blocks.fragen.liste_zwei_html` und `liste_mehr_html` („{{ anfang }} und
  {{ ende }}“) fehlen. Die Seite setzt dort das englische „and“ ein.
- **FR:** Der Menüpunkt „Icicle“ heißt „Glace“ (Eis), der Filter „Material“ heißt „Matériel“ (Ausrüstung, Werkstoff
  wäre „Matériau“).
- **Weitere Stellen:**
  - Fuß: Überschrift „Kontakt“ und die Servicezeiten.
  - Lieferzeiten auf der Produktseite.
  - Link der Story auf der Startseite.
  - Der Sprachtext `heipard.blocks.farbwechsel.multi` heißt auf ES noch „Multicolor彩在线“.

**Rang 3 (5 Zeilen):**
- **Startseite:**
  - Badge im Hero (ES „Temporada 2026 — recién llegado“, deutsch „Weihnachten 2026“).
  - Kicker der Saison-Sektion.
  - Überschrift der Story.
  - Hero-Überschrift FR „Lâche ton monde / éclairer.“, der Satz ergibt keinen Sinn.
- **Produktseite:** Der Kicker „Passt dazu“ ist in allen drei Sprachen unvollständig („Combina con“, „Cela va avec“,
  „Si abbina a“).

Produkttitel und SEO-Titel sind in allen drei Sprachen aktuell.

**Rang 4 (2862 Zeilen):** Hier liegt die meiste Arbeit. Drei Bereiche gab es auf ES, FR und IT noch nie:
- Feature-Blöcke und Set-Überschriften: 988 Felder, davon 134 Überschriften der Sets.
- Fragen und Antworten: 382 Felder (191 Fragen, je Frage und Antwort).
- Alt-Texte der Bilder: 1429 Felder.

Dazu kommen:
- 47 Produktbeschreibungen, davon 46 veraltet (meist nur ein geänderter Satz, siehe Hinweise in Teil Q bis S).
- Pflege-Texte: 9 (7 veraltet, kat-camping und kat-kunstbaum fehlen).
- Texte der Startseite und SEO-Beschreibungen.

Alt-Texte sieht man nicht. Sie zählen für Screenreader und die Bildsuche, deshalb kannst du sie als Letztes übersetzen.
- **Produktbilder:** Die Zeile nennt Produkt und Position in der Galerie („Produkt hp-dnm-208, Bild 3 von 9“). So
  findest du sie in Translate & Adapt beim Produkt unter den Medien.
- **Dateien ohne Produkt:** Sie erscheinen trotzdem auf Seiten, meist als Bild eines Feature-Blocks, und stehen in
  Files.
- **Weggelassen:** 26 Bilder, die an keinem Produkt hängen und an der Storefront nirgends zu sehen sind.

**Seit Teil K erledigt** und deshalb nicht mehr in der Liste:
- Produkttitel und SEO-Titel, Optionen und Optionswerte (auch „Multicolor彩在线“ in der Variantenauswahl).
- Lieferumfang, Lichtfarbe und Stromquelle.
- Kollektionen, Menüs bis auf „Glace“, Filterwerte.
- Die übrigen Sprachtexte des Themes, darunter Serienleiste und Showroom-Kasten.

## So liest du die CSV

| Spalte | Inhalt |
|---|---|
| `rang` | 1 bis 4 wie oben |
| `bereich` | Gruppe innerhalb des Rangs |
| `seite_oder_ressource` | Wo du die Stelle in Translate & Adapt findest: Theme (Vorlage, Abschnitt, Block), Produkt (Handle), Metaobjekt (Typ und Handle), Richtlinie, Produktbild (Produkt und Position), Datei (ID) |
| `schluessel` | Feld oder Sprachschlüssel |
| `de` | Deutscher Text. Lange Texte sind nach 400 Zeichen gekürzt, der volle Text steht in Translate & Adapt |
| `es_heute`, `fr_heute`, `it_heute` | Was heute gespeichert ist: `[fehlt]`, `[veraltet]` plus alter Text, oder der Text, wenn er nur fehlerhaft ist |
| `art_des_fehlers` | Je Sprache, zum Beispiel „veraltet (es, fr, it); falsche Zusage (es)“ |
| `storefront_belegt` | Auf wie vielen Seiten der Fehler heute zu sehen ist (deutscher Rest oder alte bzw. falsche Übersetzung), mit Beispielen. Leer heißt: im Lauf nicht gesehen, etwa weil die Stelle nur in einem Block erscheint, den nicht jedes Produkt hat |
| `hinweis` | Wer zuständig ist oder warum du warten sollst |
| `ressource_id` | Shopify-ID, falls du sie brauchst |

## Bitte beachten

1. **Nicht übersetzen:** `heipard.dramaturgie`, `heipard.familie`, `heipard.ausfuehrung`. Das sind Steuerwerte, sie
   müssen in jeder Sprache gleich dem deutschen Wert sein. `familie` ist seit 03.12. 12:42 Uhr in allen Sprachen
   richtig.
2. **Noch warten:**
   - **kat-weihnachtsbaum und kat-kunstbaum:** Ihr deutscher Text ändert sich bis Samstag, 05.12. (Teil U, Abschnitt 3).
   - **vam-frage-1 (Frage und Antwort):** Der deutsche Text ist noch nicht belegt (Hinweis „Erst übersetzen, wenn DE
     geklärt ist“).

   Leon gibt dir Bescheid, sobald sich daran etwas ändert.
3. **Translate & Adapt füllt selbst nach:** Fehlende Übersetzungen werden von Zeit zu Zeit maschinell ergänzt. Das hat
   auch die Fehler „Multicolor彩在线“ und „Tribunal Superior de Justicia“ gebracht. Sieh vor dem Übersetzen nach, ob
   schon etwas eingetragen ist, und prüf maschinelle Texte.
4. **Inhalt gehört der Asset-Instanz:** bei den Alt-Texten der Produktbilder, beim Lieferumfang und bei technischen
   Feldern (Hinweis in der Zeile). Übersetzen bitte trotzdem. Ist dir der deutsche Text unklar, gib Leon Bescheid.
5. **Nicht aktive Produkte:** hp-ol-15-g, hp-ols-s17-16 und hp-stt-050 erscheinen nicht im Shop. Ihre Zeilen tragen
   einen Hinweis und können warten.
6. **Dezimalzeichen:** DE mit Komma (7,5 m), EN mit Punkt (7.5 m). Für ES, FR und IT gilt das Komma.
7. **Keine Gedankenstriche** (– oder —) in sichtbaren Texten. Bindestriche in Wörtern bleiben.
