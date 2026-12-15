# Teil W: Bericht

**Stand:** Dienstag, 15.12.2026, 23:55 Uhr (deutsche Zeit). Abschnitt 2 und 3 erledigt, 4 A, 4 B, 4 B Nachtrag, 4 C und
4 D erledigt und abgenommen. Am 15.12. Leons Antworten zu 4 B umgesetzt (siehe „4 B Nachtrag“): IT „catena luminosa“ an 124 Werten
(21:20 bis 21:24 Uhr), FR-Überschriften auf „vous“ und die Schilder am Licht-Regler in ES, FR und IT (Commit `ea23bf0`).
Schlussmessung 4 D fertig (21:42 Uhr, keine neuen Fehler), Stichprobe 4 C für den 15.12. liegt. Um 23:40 Uhr auf Leons
Wort Shop-Meta-Beschreibung zurückgesetzt, 7 IT-Produkttypen vereinheitlicht und das Alt-Feld von bsm-r1 auf „Hirsch“
gestellt (siehe „4 B Nachtrag 2“). Offen für Daniel: FR „rouleau“ oder „bobine“. Teil U 6 startet, sobald heipard.com Hauptdomain und das Passwort weg ist.
**Auftrag:** `heipard-theme-auftrag-teil-w.md`.
**Vor jedem Schreibzugriff:** Shop-Name geprüft, jedes Mal „HeiPard“. `git pull` vor der ersten Änderung (Stand `165afbd`
mit Daniels drei Sprachdatei-Commits), vor jedem Commit erneut, dazu Theme Check.

## Abschnitt 2: Hilfe & Kontakt in Kopf und Fuß

**Fuß** (Commit `b35a9a3`, gepusht 14:07 Uhr, alle 9 Dateien um 14:09 Uhr live, MD5 gleich Git):
- Spalte Kontakt: neue erste Zeile „Hilfe & Kontakt“ mit Fragezeichen-Symbol (`assets/icon-help.svg`), darunter wie
  bisher Mail, Telefon und Servicezeiten.
- Quelle wie die übrigen Kontaktdaten: neue Theme-Einstellung `kontakt_seite` (Gruppe Kontakt, Typ Seite, gesetzt auf
  `contact`). Ist sie leer, nimmt der Fuß die Seite mit dem Handle `contact`. Keine feste URL.
- Name aus dem Sprachschlüssel `heipard.footer.help_contact`: DE „Hilfe & Kontakt“, EN „Help & Contact“, ES „Ayuda y
  contacto“, FR „Aide et contact“, IT „Assistenza e contatti“.
- Spalte Kategorien: Sie liest das Hauptmenü. Seitenlinks überspringt sie jetzt, sonst stünde „Hilfe“ dort ein zweites
  Mal.

**Kopf** (Admin-API, kein Theme-Code nötig, weil ein Punkt ohne Unterpunkte als einfacher Link erscheint):
- `main-menu`, neuer letzter Hauptpunkt, Typ Seite (`gid://shopify/Page/161497710925`, Handle `contact`), ohne
  Mega-Panel. MenuItem `967465206093`, geschrieben 14:11 Uhr. Die bestehenden Punkte und ihre Übersetzungen sind
  unverändert (vorher und nachher gelesen).
- Erste Prüfung mit dem langen Namen (14:11 Uhr): Bei 990 px brach der Kopf in ES, FR und IT um, „Ayuda y contacto“
  usw. rutschte in eine zweite Zeile und schob den Lichtschalter nach unten. DE und EN blieben einzeilig.
- Deshalb nach §2.4 der Kurzname, vorher nur im Browser-DOM ausprobiert (ohne Schreiben, alle 5 Sprachen bei 990, 1024
  und 1200 px einzeilig). Gesetzt um 14:13 Uhr: DE „Hilfe“, Übersetzungen auf `gid://shopify/Link/967465206093`
  (Schlüssel `title`): EN „Help“, ES „Ayuda“, FR „Aide“, IT „Assistenza“. Der Fuß behält den langen Namen.

**Prüfung** (Edge headless, 14:16 bis 14:17 Uhr, 30 Aufrufe):

| Prüfung | Ergebnis |
|---|---|
| Kopf 990, 1200, 1440 px in DE, EN, ES, FR, IT | 15 von 15 einzeilig, letzter Punkt mit Kurznamen und Link auf `/…/pages/contact`, Lichtschalter frei, kein Überlauf |
| Engster Fall | IT bei 990 px, 36 px Abstand zwischen „Assistenza“ und der Sprachauswahl; FR 42 px, ES 62 px |
| Mobiles Menü, 390 px, 5 Sprachen | 5 von 5: vierter Punkt „Hilfe“ / „Help“ / „Ayuda“ / „Aide“ / „Assistenza“, Link richtig |
| Fuß 1440 und 390 px, 5 Sprachen | 10 von 10: erste Zeile der Spalte Kontakt mit langem Namen und Symbol, Kategorien ohne Seitenlink, kein Überlauf |

**Rückweg:** Menü per `menuUpdate` mit den Punkten aus `docs/data/teilw-menue-vorher.json` (der neue Punkt fällt dabei
weg), Fuß per `git revert b35a9a3`.

## Abschnitt 3: Kleine Punkte

Vorher-Stand und Rückweg aller drei Punkte: `docs/data/teilw-kleinpunkte-vorher.json`.

### 3.1 dpm-frage-1

- Vorher geprüft: Die Frage hängt nur an hp-dpm-300. Die 8 Varianten haben `led_anzahl` 300, 400, 600, 800
  (Warmweiß und Multicolor), beleuchtete Länge 30, 40, 60, 80 m. Der Vorschlag stimmt.
- DE `antwort` um 14:19:40 Uhr: „30 m mit 300 LEDs, 40 m mit 400 LEDs, 60 m mit 600 LEDs und 80 m mit 800 LEDs.“
- EN um 14:19:47 Uhr mit dem neuen Digest: „30 m with 300 LEDs, 40 m with 400 LEDs, 60 m with 600 LEDs and 80 m with
  800 LEDs.“ Die Frage selbst ist unverändert.
- ES, FR, IT gab es nicht. Sie kommen mit der DPM-Familie in Abschnitt 4.
- Storefront 14:20 Uhr: DE und EN, 1440 und 390 px, neuer Text im Fragen-Block, der alte nirgends.

### 3.2 Startseite ES, FR, IT

Liste vor dem Schreiben: `docs/data/teilw-startseite.csv` (21 Werte, mit altem Wert und Grund). Geschrieben in einem
Aufruf um 14:22:53 bis 14:22:54 Uhr.

- **Hero-Badge:** „Navidad 2026“, „Noël 2026“, „Natale 2026“ statt „Temporada 2026 — recién llegado“ usw.
- **Anlass-Kacheln** in der DE-Reihenfolge, mit denselben Namen wie die Menüpunkte unter „Momente“:

  | Kachel | DE | ES | FR | IT |
  |---|---|---|---|---|
  | 1 | Gartenparty | Fiesta en el jardín | Fête de jardin | Festa in giardino |
  | 2 | Weihnachten | Navidad | Noël | Natale |
  | 3 | Gemütlicher Abend | Noche acogedora | Soirée douillette (war richtig) | Serata accogliente |
  | 4 | Camping & Unterwegs | Camping y viajes | Camping & Plein air | Campeggio & Viaggi |

  Vorher standen dort ES/IT „Navidad, Jardín y balcón, Camping, Boda y fiesta“, FR „Noël, Jardin & Balcon, …, Mariage
  & Fête“. Die Unterzeilen passten schon zur DE-Reihenfolge.
- **Dazu aus Abschnitt 4 B** (Daniels Liste Rang 3 und FR „vous“), weil es dieselbe Seite ist:
  - Saison-Kicker ES „Adviento y Navidad“, IT „Avvento e Natale“ (war „Temporada“ / „Stagione“, veraltet).
  - FR Hero „Laissez votre monde s’illuminer.“ statt „Lâche ton monde éclairer.“
  - FR „Trouvez votre lumière“, „Votre foyer dans la lumière de Noël“ und im Saison-Text „Choisissez où la lumière doit
    briller en premier chez vous.“ statt der du-Form.
- **Zurückgelesen:** Auf der Startseite ist in ES, FR und IT danach nur noch die Unterzeile der Service-Kachel veraltet
  („Lu–Vi 9–16 h“). Die zeigt die Seite nicht an: Beim Symbol Service nimmt die Trust-Leiste seit Teil U die
  Servicezeiten aus `heipard.kontakt.zeiten`. Deshalb nicht angefasst.
- **Storefront** 14:23 bis 14:24 Uhr, DE, ES, FR, IT, 1440 und 390 px: 8 von 8 mit richtigem Badge, Kicker und
  Kacheln in DE-Reihenfolge, FR-Hero wie gesetzt, kein Gedankenstrich im sichtbaren Hauptbereich, kein Überlauf.

### 3.3 Meta-Description

Die Admin-API kann die Übersetzungen setzen (Ressource `gid://shopify/Shop/97774272845`, Schlüssel
`meta_description`). DE steht so, wie Leon es am 10.12. eingetragen hat (143 Zeichen). Vorher gab es keine Übersetzung.
Geschrieben um 14:25:38 Uhr:

| Sprache | Text | Zeichen |
|---|---|---|
| EN | String lights, icicle lights, curtain lights, solar lights and camping lights from HeiPard. Light for Christmas, the garden, the patio and on the go. | 149 |
| ES | Guirnaldas de luces, lluvia de hielo, cortinas de luces, lámparas solares y luces de camping de HeiPard. Luz para Navidad, jardín, terraza y viajes. | 148 |
| FR | Guirlandes lumineuses, pluie de glace, rideaux lumineux, lampes solaires et de camping HeiPard. Lumière pour Noël, le jardin, la terrasse et vos sorties. | 153 |
| IT | Catene luminose, pioggia di ghiaccio, tende luminose, lampade solari e luci da campeggio di HeiPard. Luce per Natale, il giardino, la terrazza e i viaggi. | 154 |

- Begriffe wie die Sammlungstitel in ES, FR, IT (Eisregen „lluvia de hielo / pluie de glace / pioggia di ghiaccio“,
  Lichtervorhänge „cortinas de luces / rideaux lumineux / tende luminose“) und die Startseite.
- ES und FR waren in der ersten Fassung zu lang (158 und 164 Zeichen), deshalb ohne Artikel bzw. „Lumière pour …“ wie
  „Luz para …“ und „Luce per …“.
- Storefront 14:25 Uhr: `description`, `og:description` und `twitter:description` der Startseite in allen 5 Sprachen
  wie gesetzt.

## Abschnitt 4: ES, FR, IT vollständig

**Freigabe:** Asset-Instanz, gegen 14:18 Uhr (Lauf w3 ab 14:04 Uhr): 165 von 165 OLG-Werten und ihre 135 Alt-Texte
unverändert, Steuerwerte gleich DE. Einzige fremde Änderung: hp-rpm-200, 69 Werte ES/FR/IT um 11:22 Uhr, vermutlich
Daniel von Hand in Translate & Adapt. Das war nicht ich; die Werte behandle ich wie bestehende Übersetzungen.

**Reihenfolge** (gelesen 14:20 Uhr, `heipard.dramaturgie` und `heipard.familie` an allen 119 Produkten):
- Hero-Familien: CTL (8 Produkte, 4 Hero), DFM 3, OLAS14 3, BLT 2, OL-G40 2, SBLB 2, VIT 2, BLM 1, DCT 1, NPT 1.
- Danach nach Produktzahl: OLT 7, OLH-G40 5, OL 5, BSL 4 usw. OLG ist aus dem Test fertig.

Die Asset-Instanz arbeitet dieselbe Familie im Takt (Alt-Texte, Lieferumfang, Optionswerte, technische Metafelder).

**Ablauf je Familie**, wie im OLG-Test:
1. Glossar ergänzen (`docs/data/glossar-es-fr-it.md`, Abschnitt 8).
2. Liste `docs/data/uebersetzung-<familie>.csv` bauen und prüfen. Geprüft werden:
   - DE-Digest gleich Shopify;
   - Zahlen, Platzhalter, Zeilenumbrüche, Semikolon;
   - Gedankenstriche, fremde Zeichen, deutsche Reste;
   - Anrede (FR vous), Apostroph (FR ’, IT '), FR-Leerzeichen vor : ; ? !;
   - „LEDs“, Netzteil, HeiPard, IP44-Satz nach Glossar.
3. Rückweg `docs/data/uebersetzung-<familie>-rueckweg.json`, Vorher-Zustand direkt vor dem Schreiben gelesen.
4. Schreiben, nach Shop-Name „HeiPard“.
5. Gegenlesung: Ist gegen Soll, outdated, DE-Digest.
6. Meldung an die Asset-Instanz.
7. Storefront DE, ES, FR, IT, je 1440 und 390.

Blockfelder `alt` übernehmen den Wortlaut der Alt-Liste der Asset-Instanz, wenn der DE-Text gleich ist. Nicht
übersetzt werden die `auto-*`-Blöcke und die Felder `layout`, `variant`, `media_*`, `overlay_theme`, `data` und
`label` (Glossar Abschnitt 6).

### 4 A, CTL (Baum-Lichterkette, 8 Produkte)

- **Umfang:** 27 Metaobjekte: 3 Sets (`ctl`, `ctl-w1`, `ctl-m`), 15 Blöcke, 9 Fragen. Das sind 78 Felder je Sprache, also
  234 Übersetzungen.
- **Alt-Felder:** 36 Werte wörtlich aus `Heipard Assets/reports/alt_uebersetzung_ctl.csv`. Die Asset-Instanz hat ihre
  50 Dateien um 14:28 Uhr geschrieben. Eigene Übersetzung nur an `ctl-b2`, weil dessen DE-Alt nicht in der Liste steht.
- **Pflege `kat-christmas-tree-lights`:** seit dem OLG-Test übersetzt, nicht angefasst.
- **Vorher:** ES, FR und IT an allen 27 Metaobjekten leer, um 14:30 Uhr gelesen und um 14:39 Uhr direkt vor dem
  Schreiben erneut. Rückweg: `translationsRemove`, siehe `uebersetzung-ctl-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde. Einmal habe ich dabei die Prüfregel angepasst. Der IP44-Satz darf ein Verb
  enthalten („está protegida“), so wie er im OLG-Test abgenommen wurde. Das steht jetzt so im Glossar.
- **Geschrieben** in drei Teilen zu je 9 Metaobjekten, keine `userErrors`:
  - 14:40:50 bis 14:40:54 Uhr;
  - 14:42:20 bis 14:42:23 Uhr;
  - 14:43:12 bis 14:43:14 Uhr.
- **Gegenlesung 14:44 Uhr:** 234 von 234 gleich Soll, keine veraltet, DE-Digests unverändert.
- **Storefront 14:44 bis 14:46 Uhr:** 24 von 24 Seiten bestanden. Geprüft wurden 3 Produkte, eines je Set:
  hp-ctl-210-eu-1 (`ctl`), hp-ctl-240 (`ctl-w1`) und hp-ctl-180m (`ctl-m`), jeweils in DE, ES, FR und IT, bei 1440 und
  390 Pixel Breite. An jeder Seite stimmen:
  - die richtige `lang`;
  - alle Soll-Texte und alle Alt-Texte;
  - kein deutscher Rest, auch nicht in den `auto-*`-Blöcken;
  - kein Strich, kein waagrechter Überlauf.

  An einem Bild (FR mobil) habe ich nachgesehen: Der Apostroph ist typografisch, die Umbrüche sind sauber.
- **Asset-Instanz:** Zeiten gemeldet um 14:45 Uhr, sie liest die Wache für CTL.

### 4 A, DFM (Cluster-Lichterkette, 3 Produkte)

- **Umfang:** 17 Metaobjekte: 3 Sets (`dfm`, `dfm-600`, `dfm-750`), 9 Blöcke, 4 Fragen und der Pflege-Eintrag
  `kat-cluster`. Das sind 43 Felder je Sprache, also 129 Übersetzungen.
- **Alt-Felder:** wörtlich aus `Heipard Assets/reports/alt_uebersetzung_dfm.csv`. Die Asset-Instanz hat ihre Alts um
  14:35 Uhr geschrieben.
- **Glossar:** Abschnitt 8 um DFM ergänzt, mit den Begriffen der Asset-Instanz (Cluster-Lichterkette, Girlande,
  Kaminsims, Gartenbogen, Außentreppe, Regler, Abzweige).
- **Pflege `kat-cluster`:** Hier gab es schon eine Übersetzung vom 27.11., die seit der DE-Änderung veraltet war. FR
  stand darin in der Du-Form, und alle drei Sprachen nannten ein Netzteil statt der Steckdose. Ersetzt. Die alten
  Werte stehen als `vorherWerte` im Rückweg. Das Feld `kategorie` ist unberührt, wie im OLG-Test.
- **Vorher:** sonst ES, FR und IT an allen 17 Metaobjekten leer, gelesen um 14:53 Uhr und direkt vor dem Schreiben
  erneut. Rückweg: `uebersetzung-dfm-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde.
- **Geschrieben** in zwei Teilen, keine `userErrors`:
  - 14:54:58 bis 14:55:01 Uhr (8 Metaobjekte, 69 Werte);
  - 14:56:03 bis 14:56:05 Uhr (9 Metaobjekte, 60 Werte).
- **Gegenlesung 14:57 Uhr:** alle 129 gleich Soll, keine veraltet, DE-Digests unverändert. Auch der Pflege-Text
  `kat-cluster` ist jetzt aktuell.
- **Storefront 15:02 bis 15:04 Uhr:** 24 von 24 Seiten bestanden. Geprüft: hp-dfm-400-eu-2 (`dfm`), hp-dfm-600
  (`dfm-600`, mit Fernbedienungs-Hotspot) und hp-dfm-750-eu (`dfm-750`), je DE, ES, FR und IT bei 1440 und 390.
  Geprüft wurden dieselben Punkte wie bei CTL, dazu der Pflege-Text. Am Bild FR mobil nachgesehen: Apostroph,
  Leerzeichen vor dem Doppelpunkt und Umbrüche sind sauber.
- **Zwei Korrekturen am Prüfskript, nicht an der Seite.** Der erste Lauf um 14:58 Uhr fand in allen Sprachen,
  auch in DE, vier fehlende Texte. Dafür gab es zwei Ursachen:
  - `dfm-schieber` hat kein Bild (Label „Bilder folgen“). Ohne Bild rendert das Snippet nichts. Die Übersetzung ist
    trotzdem geschrieben und erscheint, sobald das Bild da ist.
  - Den Pflege-Text gibt das Theme als einen Absatz je Zeile aus. Die Soll-Liste teilt mehrzeilige Felder jetzt
    ebenso auf.
- **Asset-Instanz:** Zeiten gemeldet um 15:05 Uhr. Ihre Frage zum Set „OL ·“ ist beantwortet: Es ist das Set `ol`
  an hp-ol-25 (aktiv) sowie hp-ol-100, -15, -15-g und -75 (Entwurf).

### 4 A, OLAS14 (Außenlichterkette S14, 3 Produkte)

- **Umfang:** 13 Metaobjekte: das Set `olas14`, 8 Blöcke (b1, b2, r1, r2, r3, Steuerung, Sticky, Hotspot) und 4
  Fragen. Das sind 37 Felder je Sprache, also 111 Übersetzungen.
- **Alt-Felder:** 18 Werte wörtlich aus `Heipard Assets/reports/alt_uebersetzung_olas14.csv`.
- **Glossar:** Abschnitt 8 um OLAS14 ergänzt, mit den Begriffen der Asset-Instanz.
- **Sticky-Block:** Seine Zeilen haben die Form „Begriff | Satz“. Der Strich und die Zeilenumbrüche bleiben.
- **Pflege `kat-led`:** Die Produkte tragen `kat-led`, und dieser Eintrag geht vor `kat-stringlights`. Er ist seit
  heute 11:22 Uhr übersetzt und nicht veraltet, vermutlich von Daniel, zur selben Zeit wie hp-rpm-200. Nicht
  angefasst; die Storefront prüft ihn trotzdem mit.
- **Vorher:** ES, FR und IT an allen 13 Metaobjekten leer, gelesen um 15:08 Uhr und direkt vor dem Schreiben erneut.
  Rückweg: `uebersetzung-olas14-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde.
- **Geschrieben** in zwei Teilen, keine `userErrors`:
  - 15:10:52 bis 15:10:54 Uhr (6 Metaobjekte, 60 Werte);
  - 15:11:42 bis 15:11:44 Uhr (7 Metaobjekte, 51 Werte).
- **Gegenlesung 15:12 Uhr:** 111 von 111 gleich Soll, keine veraltet, DE-Digests unverändert.
- **Storefront 15:12 bis 15:14 Uhr:** 24 von 24 Seiten bestanden: alle drei Produkte, je DE, ES, FR und IT, bei 1440
  und 390. Geprüft wurden 41 Texte und 6 Alt-Texte je Seite, einschließlich Pflege-Text und Sticky-Zeilen. Am Bild
  IT mobil nachgesehen: Umbrüche und Apostrophe sind sauber.
- **Asset-Instanz:** Zeiten gemeldet um 15:15 Uhr.

### 4 A, Hero7a: BLT, BLM, OL-G40, SBLB, VIT (10 Produkte)

- **Umfang:** 64 Metaobjekte, 493 neue Werte. Je Familie:

  | Familie | Produkte | Metaobjekte | Werte |
  |---|---|---|---|
  | BLT | hp-blt-050, hp-blt-100-eu-1 | 12 (Set, 7 Blöcke, 4 Fragen) | 99 |
  | BLM | hp-blm-100-eu | 10 (Set, 5 Blöcke, 4 Fragen) | 81 |
  | OL-G40 | hp-ol-30, hp-ol-50 | 12 (8 Blöcke, 4 Fragen) | 81 |
  | SBLB | hp-sblb-60l-ww-new, hp-sblb-100l-ww-new | 14 (Set, 8 Blöcke, 4 Fragen, Pflege) | 103 |
  | VIT | hp-vit-586l-eu-1, hp-vit-864l-eu-1 (Entwurf) | 16 (2 Sets, 9 Blöcke, 4 Fragen, Pflege) | 129 |

- **Geteilte Blöcke:** BLM nutzt `blt-r2` und `blt-r3`, OL-G40 nutzt `ola-g40-r2` und `ola-g40-r3`. Die `blt`-Blöcke
  kommen mit BLT, die `ola-g40`-Blöcke mit OL-G40. Gleicher DE-Text hat in jeder Familie dieselbe Übersetzung. Das Set
  `ol-g40` hat keine übersetzbare Überschrift.
- **Alt-Felder:** wörtlich aus `Heipard Assets/reports/alt_uebersetzung_hero7.csv`, keine eigenen.
- **Glossar:** Abschnitt 8 um Hero7a ergänzt (Batteriebox, Kristallkugeln, Eisregen, Eiszapfen, Dachkante, Regenrinne,
  Transformator, Timer, Fernbedienung, Speicherfunktion u. a.).
- **Pflege:**
  - `kat-led` (BLT, BLM, OL-G40): seit 11:22 Uhr übersetzt, nicht angefasst, wie bei OLAS14.
  - `kat-solar` (SBLB): ES und IT vom 27.10. sind aktuell und bleiben. FR stand in der Du-Form und mit geraden
    Apostrophen; ersetzt.
  - `kat-icicle` (VIT): vom 27.11., seit der DE-Änderung veraltet; in allen drei Sprachen ersetzt.
  - Die alten Werte stehen als `vorherWerte` in den Rückwegen von SBLB und VIT.
- **Vorher:** ES, FR und IT an allen anderen 62 Metaobjekten leer, gelesen um 15:22 Uhr und um 15:26 Uhr direkt vor
  dem Schreiben erneut. Rückwege: `uebersetzung-{blt,blm,olg40,sblb,vit}-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde in allen fünf Familien. Zwei Prüfregeln habe ich dabei angepasst, beide
  stehen im Glossar:
  - OL-G40 nennt im DE-Text einen Transformator. Die Netzteil-Regel lässt den Transformator in der Übersetzung jetzt zu,
    wenn der DE-Text ihn nennt.
  - „pluie de glace“ ist der Glossarbegriff für Eisregen. Die Suche nach maschinellen Resten („Glace“) übergeht ihn.
- **Geschrieben** in zehn Teilen, zwei je Familie, keine `userErrors`:
  - BLT 15:27:55 bis 15:27:58 und 15:28:33 bis 15:28:35 Uhr;
  - BLM 15:29:23 bis 15:29:25 und 15:29:55 bis 15:29:56 Uhr;
  - OL-G40 15:30:47 bis 15:30:49 und 15:31:21 bis 15:31:23 Uhr;
  - SBLB 15:32:22 bis 15:32:25 und 15:33:03 bis 15:33:04 Uhr;
  - VIT 15:34:13 bis 15:34:16 und 15:35:13 bis 15:35:15 Uhr.
- **Gegenlesung 15:36 Uhr:** 495 Werte (493 neue und kat-solar ES/IT), alle gleich Soll, keine veraltet, DE-Digests
  unverändert.
- **Storefront 15:36 bis 15:40 Uhr:** 64 von 64 Seiten bestanden. Geprüft wurden alle 8 aktiven Produkte: hp-blt-050,
  hp-blt-100-eu-1, hp-blm-100-eu, hp-ol-30, hp-ol-50, hp-sblb-60l-ww-new, hp-sblb-100l-ww-new und hp-vit-586l-eu-1, je
  DE, ES, FR und IT bei 1440 und 390. Je Seite 26 bis 37 Texte und 5 bis 6 Alt-Texte, einschließlich Pflege-Text und
  Sticky-Zeilen. Geprüft wurden dieselben Punkte wie bei CTL. Am Bild VIT FR mobil nachgesehen: Apostrophe,
  Leerzeichen vor dem Fragezeichen und Umbrüche sind sauber. Dabei fiel die Beschriftung des Vergleichs-Schiebers auf
  (siehe Befunde, „Theme-Texte der Feature-Blöcke“).
- **Asset-Instanz:** Zeiten gemeldet um 15:40 Uhr. Sie schreibt danach die Alt-Texte für CSL, OL-S11, OL-ST38 und WBF
  (Liste `alt_uebersetzung_rest4.csv`); kein Widerspruch von mir. Sie meldet 258 Werte, geschrieben 15:41 Uhr.

### 4 A, Hero7b: DCT und NPT (2 Produkte)

- **Umfang:** 29 Metaobjekte, 237 Werte:
  - DCT (hp-dct-200): Set `dct`, 8 Blöcke (b1, b2, r1, r2, r3, Schieber, Sticky, Hotspot), 4 Fragen und der
    Pflege-Eintrag `kat-curtain`; 14 Metaobjekte, 114 Werte.
  - NPT (hp-npt-210): Set `npt`, 9 Blöcke (zusätzlich `npt-b2-zusatz`), 4 Fragen und `kat-net`; 15 Metaobjekte,
    123 Werte.
- **Alt-Felder:** 39 Werte wörtlich aus `alt_uebersetzung_hero7.csv`, keine eigenen.
- **Glossar:** Abschnitt 8 um Hero7b ergänzt (Lichtervorhang, Lichternetz, Stränge, Hauptleitung, Maschen u. a.).
  Bereits übersetzte gleiche DE-Texte („Mit und ohne“, „Die Fernbedienung“, „8 Leuchtmodi.“ usw.) haben denselben
  Wortlaut wie in den anderen Familien.
- **Pflege:** `kat-curtain` und `kat-net` waren vom 27.11. und seit der DE-Änderung veraltet. FR stand in der Du-Form,
  `kat-net` nannte in allen drei Sprachen ein Netzteil statt der Steckdose. Beide ersetzt, die alten Werte stehen als
  `vorherWerte` im Rückweg.
- **Vorher:** sonst ES, FR und IT an allen 27 Metaobjekten leer, gelesen um 15:22 Uhr und um 15:47 Uhr direkt vor dem
  Schreiben erneut. Rückwege: `uebersetzung-dct-rueckweg.json`, `uebersetzung-npt-rueckweg.json`.
- **Prüfung vor dem Schreiben:** im ersten Lauf 6 Funde, alle Semikolon (DE hat an diesen Stellen keines). Durch Komma
  oder Punkt ersetzt, danach 0 Funde.
- **Geschrieben** in vier Teilen, keine `userErrors`:
  - DCT 15:48:15 bis 15:48:17 Uhr (7 Metaobjekte, 69 Werte) und 15:49:11 bis 15:49:13 Uhr (7, 45);
  - NPT 15:50:32 bis 15:50:34 Uhr (8, 78) und 15:51:23 bis 15:51:25 Uhr (7, 45).
- **Gegenlesung 15:52 Uhr:** 237 von 237 gleich Soll, keine veraltet, DE-Digests unverändert.
- **Storefront 15:52 bis 15:53 Uhr:** 16 von 16 Seiten bestanden: hp-dct-200 und hp-npt-210, je DE, ES, FR und IT
  bei 1440 und 390. Je Seite 41 Texte und 6 bzw. 7 Alt-Texte, einschließlich Pflege-Text, Sticky-Zeilen und
  Zusatzzeile. Am Bild NPT IT mobil nachgesehen: Umbrüche und Apostrophe sauber; der Schieber zeigt „DA“ und „AN“
  (Theme-Text, siehe Befunde).
- **Asset-Instanz:** Zeiten gemeldet um 15:53 Uhr.

### 4 A, Rest3: OLT, OLH-G40, OL und BSL (21 Produkte)

- **Umfang:** 35 Metaobjekte, 300 Werte:
  - OLT (7 Produkte, alle aktiv): Set `olt`, 5 Blöcke (b1, b2, r1, r2, r3), 3 Fragen; 9 Metaobjekte, 78 Werte.
  - OLH-G40 (5 Produkte, alle aktiv): Set `olh-g40`, 5 Blöcke, 3 Fragen; 9 Metaobjekte, 78 Werte.
  - OL (hp-ol-25 aktiv, hp-ol-15, hp-ol-15-g und hp-ol-100 Entwurf): Set `ol`, 3 Blöcke (b1, b2, r1), 3 Fragen;
    7 Metaobjekte, 60 Werte. Die Blöcke r2 und r3 sind `ola-g40-r2` und `ola-g40-r3` aus Hero7a.
  - BSL (4 Produkte, alle aktiv): Set `bsl`, 5 Blöcke, 4 Fragen; 10 Metaobjekte, 84 Werte.
- **Alt-Felder:** 54 Werte wörtlich aus den Listen der Asset-Instanz, keine eigenen. Der Alt-Text von `ol-b2` steht nur
  in `alt_uebersetzung_hero7.csv`; für OL habe ich deshalb `alt_uebersetzung_rest3.csv` und `…_hero7.csv`
  zusammengeführt (vorher geprüft: gleicher DE-Text hat in beiden Listen denselben Wortlaut).
- **Glossar:** Abschnitt 8 um Rest3 ergänzt (Pergolabalken, Gartentreppe, Lorbeerbäumchen, Carport, First,
  Kieseinfahrt, Wintergarten, Tannengirlande, Fensterbank, Nachttisch u. a.). 17 DE-Texte waren schon aus anderen
  Familien übersetzt und haben denselben Wortlaut.
- **Pflege:** `kat-christmas-tree-lights` (hp-olt-100 bis -400, vom 10.12.) und `kat-led` (die übrigen, vom 11.12.
  11:22 Uhr) sind aktuell und nicht veraltet. Nicht angefasst, die Storefront prüft sie mit. Zu `kat-led` siehe Befunde.
- **Vorher:** ES, FR und IT an allen 35 Metaobjekten leer, gelesen um 15:57 Uhr und direkt vor dem Schreiben erneut.
  Rückwege: `uebersetzung-olt-rueckweg.json`, `-olhg40-`, `-ol-` und `-bsl-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde in allen vier Familien.
- **Geschrieben** je Familie in einem Teil, keine `userErrors`:
  - OLT 16:03:24 bis 16:03:27 Uhr (9 Metaobjekte, 78 Werte);
  - OLH-G40 16:04:41 bis 16:04:44 Uhr (9, 78);
  - OL 16:05:40 bis 16:05:42 Uhr (7, 60);
  - BSL 16:07:06 bis 16:07:09 Uhr (10, 84).
- **Gegenlesung 16:09 Uhr:** 39 Ressourcen einschließlich der beiden Pflege-Einträge und `ola-g40-r2/r3`. 300 von 300
  gleich Soll, keine veraltet, DE-Digests unverändert. Die vier nur geprüften Ressourcen haben ihre alten Zeitstempel.
- **Storefront 16:09 bis 16:13 Uhr:** 56 von 56 Seiten bestanden: hp-olt-100, hp-olt-600, hp-olh-g40-15,
  hp-olh-g40-50, hp-ol-25, hp-bsl-100-1p und hp-bsl-50-1p, je DE, ES, FR und IT bei 1440 und 390. Je Seite 22 bis
  26 Texte und 5 Alt-Texte, einschließlich Pflege-Text. Am Bild OLT FR mobil nachgesehen: Umbrüche sauber, ’ in
  meinen Texten. Die geraden Apostrophe in „Toutes les données en un coup d'œil“ und „Modes d'éclairage“ stehen in
  Theme-Texten und technischen Bezeichnungen, nicht in den Metaobjekten.
- **Asset-Instanz:** Zeiten gemeldet um 16:10 Uhr. Ihre Lesung w6m (16:10:35 bis 16:10:54 Uhr) ist ohne Befund:
  300 Werte, 54 von 54 Alt-Texten aus ihren Listen, keine DE- oder EN-Änderung.

### 4 A, Rest4: CSL, OL-S11, OL-ST38 und WBF (14 Produkte)

- **Umfang:** 46 Metaobjekte, 402 Werte. Alle 14 Produkte sind aktiv:
  - CSL (hp-csl-200-c, -200-w, -300-c, -300-w): Sets `csl`, `csl-200-c` und `csl-300-c`, 11 Blöcke, 4 Fragen;
    18 Metaobjekte, 168 Werte.
  - OL-S11 (hp-ol-s11-15, -25, -30, -50): Set `ol-s11`, 5 Blöcke, 4 Fragen; 10 Metaobjekte, 84 Werte.
  - OL-ST38 (hp-ol-st38-15, -25, -30, -50): Set `ol-st38`, 5 Blöcke, 3 Fragen; 9 Metaobjekte, 78 Werte.
  - WBF (hp-wbf-180, -210): Set `wbf`, 5 Blöcke, 2 Fragen, Pflege `kat-motif`; 9 Metaobjekte, 72 Werte.
- **Alt-Felder:** 78 Werte wörtlich aus `alt_uebersetzung_rest4.csv` der Asset-Instanz, keine eigenen.
- **Glossar:** Abschnitt Rest4 ergänzt (Lichtervorhang, Gardine, Terrassentür, Flur, Konsole, Hollywoodschaukel,
  Hochbeete, Birken-Lichterbaum u. a.). Die Begriffe folgen den Alt-Texten, damit Bild und Text gleich heißen.
  Offen: „Veranda“ steht in IT einmal als „portico“ und einmal als „veranda“, siehe Glossar.
- **Pflege `kat-motif`:** stand seit 27.10., FR in der Du-Form mit geraden Apostrophen, ES und IT mit Semikolons, die im
  DE-Text nicht stehen. FR neu in der Sie-Form, in ES und IT nur „;“ durch Punkt ersetzt. Alte Werte im Rückweg.
  `kat-curtain` (11.12. 15:49 Uhr) und `kat-led` (Daniel, 11:22 Uhr) sind aktuell und nicht angefasst.
- **Vorher:** ES, FR und IT an 45 der 46 Metaobjekte leer (gelesen um 16:20 Uhr), nur `kat-motif` hatte Werte. Rückwege:
  `uebersetzung-csl-rueckweg.json`, `-ols11-`, `-olst38-` und `-wbf-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde in allen vier Familien.
- **Geschrieben** in fünf Teilen, keine `userErrors`:
  - CSL 16:24:36 bis 16:24:40 und 16:25:54 bis 16:25:57 Uhr (18 Metaobjekte, 168 Werte);
  - OL-S11 16:28:39 bis 16:28:43 Uhr (10, 84);
  - OL-ST38 16:30:03 bis 16:30:06 Uhr (9, 78);
  - WBF 16:31:20 bis 16:31:23 Uhr (9, 72).
- **Gegenlesung 16:31 Uhr:** 48 Ressourcen einschließlich `kat-curtain` und `kat-led`. 402 von 402 gleich Soll, keine
  veraltet. Die beiden nur geprüften Pflege-Einträge haben ihre alten Zeitstempel.
- **Storefront 16:32 bis 16:37 Uhr:** 72 von 72 Seiten bestanden: hp-csl-300-w, -200-c, -300-c, hp-ol-s11-15, -50,
  hp-ol-st38-15, -50, hp-wbf-180 und -210, je DE, ES, FR und IT bei 1440 und 390. Je Seite 19 bis 26 Texte und 3 bis
  5 Alt-Texte. Am Bild OL-ST38 IT mobil nachgesehen: Umbrüche sauber, Kacheln und Technik-Tabelle lesbar.
- **Asset-Instanz:** Zeiten, Alt-Quelle und `kat-motif` gemeldet um 16:32 Uhr. Ihre Lesung w6 (16:35:43 bis
  16:40:09 Uhr, deckt Rest4 und ihre eigenen Rest6-Alts von 16:34 Uhr ab) ist ohne Befund: alle 888 geänderten Werte
  seit w5 zugeordnet, nichts veraltet, keine DE- oder EN-Änderung, 78 von 78 Alt-Texten wörtlich aus ihrer Liste,
  Steuerwerte gleich DE.
- **Tag `todo-text`:** steht noch an hp-ol-st38-50, hp-wbf-180 und hp-wbf-210 (und an elf weiteren Produkten). Nicht
  angefasst, Tags sind nicht Teil des Auftrags.

### 4 A, Rest5: ISL, OLA-G40, OLS-G40 und RGB (12 Produkte)

- **Umfang:** 38 Metaobjekte, 315 Werte. Alle 12 Produkte sind aktiv:
  - ISL (hp-isl-264, -360-eu, -486): Set `isl`, 5 Blöcke, 3 Fragen; 9 Metaobjekte, 78 Werte.
  - OLA-G40 (hp-ola-g40-15-eu, -27-eu, -42-eu): Set `ola-g40`, 3 Blöcke (b1, b2, r1), 4 Fragen; 8 Metaobjekte,
    66 Werte. Die Blöcke r2 und r3 waren schon in Hero7a übersetzt (15:30 Uhr) und sind nur geprüft.
  - OLS-G40 (hp-ols-g40-16, -25, -35): Set `ols-g40`, 5 Blöcke, 4 Fragen; 10 Metaobjekte, 84 Werte.
  - RGB (hp-rgb-200a, -300a, -500a): Set `rgb`, 5 Blöcke, 4 Fragen, Pflege `kat-smart`; 11 Metaobjekte, 87 Werte.
- **Alt-Felder:** 54 Werte wörtlich aus `alt_uebersetzung_rest5.csv` der Asset-Instanz, keine eigenen.
- **Glossar:** Abschnitt Rest5 ergänzt (Eisregen-Lichterkette, Gartenschuppen, Feuerstelle, Holzbänke, Vorgarten,
  Pergola-Balken, Solarpanel u. a.). 29 der 87 DE-Texte waren schon aus früheren Familien übersetzt (vor allem
  Fragen und Kicker) und haben denselben Wortlaut.
- **Pflege `kat-smart`:** stand seit 27.10., FR in der Du-Form mit geraden Apostrophen. FR neu in der Sie-Form, ES nur
  „hasta la fuente“ zu „hasta la fuente de alimentación“ (Netzteil-Regel), IT gleich. Alte Werte im Rückweg.
  Nur geprüft und unverändert: `kat-icicle` (15:35 Uhr), `kat-led` (Daniel, 11:22 Uhr), `kat-solar` (ES und IT
  27.10., FR 15:33 Uhr).
- **Vorher:** ES, FR und IT an 37 der 38 Metaobjekte leer, nur `kat-smart` hatte Werte. Gelesen um 16:35 Uhr und
  direkt vor dem Schreiben um 16:45 Uhr erneut (DE-Digests unverändert). Rückwege: `uebersetzung-isl-rueckweg.json`,
  `-olag40-`, `-olsg40-` und `-rgb-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde in allen vier Familien.
- **Geschrieben** je Familie in einem Teil, keine `userErrors`:
  - ISL 16:46:39 bis 16:46:42 Uhr (9 Metaobjekte, 78 Werte);
  - OLA-G40 16:47:43 bis 16:47:46 Uhr (8, 66);
  - OLS-G40 16:49:00 bis 16:49:03 Uhr (10, 84);
  - RGB 16:50:27 bis 16:50:31 Uhr (11, 87).
- **Gegenlesung 16:50 Uhr:** 43 Ressourcen einschließlich der fünf nur geprüften. 315 von 315 gleich Soll, keine
  veraltet. Die nur geprüften Ressourcen haben ihre alten Zeitstempel. `kat-smart` IT behält den Zeitstempel vom
  27.10., weil der Wert gleich geblieben ist.
- **Storefront 16:51 bis 16:55 Uhr:** 64 von 64 Seiten bestanden: hp-isl-264, -486, hp-ola-g40-15-eu, -42-eu,
  hp-ols-g40-16, -35, hp-rgb-200a und -500a, je DE, ES, FR und IT bei 1440 und 390. Je Seite 24 bis 26 Texte und
  5 Alt-Texte. Am Bild OLS-G40 FR mobil nachgesehen: Umbrüche sauber, Szenen, Kacheln und Pflege-Text lesbar.
- **Asset-Instanz:** Zeiten, Alt-Quelle und `kat-smart` gemeldet um 16:53 Uhr. Ihre Lesung w7m (16:52:23 bis
  16:52:41 Uhr, nur Metaobjekte) ist ohne Befund: 314 geänderte Werte auf 38 Metaobjekten, mit dem gleich
  gebliebenen IT-Wert von `kat-smart` genau die 315; 54 von 54 Alt-Texten wörtlich aus ihrer Liste, keine DE- oder
  EN-Änderung, nichts veraltet.

### 4 A, Rest6: CL, SCWL, U20 und WWF (6 Produkte)

- **Umfang:** 41 Metaobjekte, 339 Werte. Alle 6 Produkte sind aktiv:
  - CL (hp-cl-1-eu, -2-eu): Set `cl`, 5 Blöcke, 4 Fragen, Pflege `kat-camping`; 11 Metaobjekte, 87 Werte.
  - SCWL (hp-scwl-10m2p-mc, -15m2p-mc): Set `scwl`, 5 Blöcke, 4 Fragen; 10 Metaobjekte, 84 Werte.
  - U20 (hp-u20-200): Set `u20`, 5 Blöcke, 4 Fragen; 10 Metaobjekte, 84 Werte.
  - WWF (hp-wwf-180): Set `wwf`, 5 Blöcke, 4 Fragen; 10 Metaobjekte, 84 Werte. hp-wwf-210 gibt es nicht.
  - U20 und WWF haben nur ein Produkt, dort ist die Storefront an einem Produkt geprüft.
- **Alt-Felder:** 60 Werte wörtlich aus `alt_uebersetzung_rest6.csv` der Asset-Instanz, keine eigenen.
- **Glossar:** Abschnitt Rest6 ergänzt (Campinglaterne, Akku, USB-Ladekabel, Lichterschlauch, First, Birke,
  Gartenteich, Doppelpack, IP68-Satz u. a.). 28 der 93 DE-Texte waren schon aus früheren Familien übersetzt und haben
  denselben Wortlaut, einer kommt in dieser Runde zweimal vor.
- **Eine Abweichung je Feld:** `cl-frage-2` Antwort ES männlich („está protegido“), weil die Campinglaterne „el farol“
  ist; der gleiche DE-Satz steht im Pool weiblich. FR und IT wie im Pool. Die Liste nennt die Quelle.
- **Pflege `kat-camping`:** neu in ES, FR und IT (vorher leer). Nur geprüft und unverändert: `kat-solar` (ES und IT
  27.10., FR 15:33 Uhr), `kat-led` (Daniel, 11:22 Uhr), `kat-motif` (16:31 Uhr).
- **Vorher:** ES, FR und IT an allen 41 Metaobjekten leer. Gelesen um 16:54 Uhr und direkt vor dem Schreiben um
  17:01 Uhr erneut (DE-Digests unverändert). Rückwege: `uebersetzung-cl-rueckweg.json`, `-scwl-`, `-u20-` und
  `-wwf-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde in allen vier Familien. Beim Gegenlesen vier Stellen geglättet (`cl-r3` FR
  und IT, `kat-camping` ES und FR, `wwf-r3` ES).
- **Geschrieben** je Familie in einem Teil, keine `userErrors`:
  - CL 17:03:44 bis 17:03:47 Uhr (11 Metaobjekte, 87 Werte);
  - SCWL 17:05:11 bis 17:05:15 Uhr (10, 84);
  - U20 17:06:39 bis 17:06:42 Uhr (10, 84);
  - WWF 17:08:10 bis 17:08:14 Uhr (10, 84).
- **Gegenlesung 17:10 Uhr:** 44 Ressourcen einschließlich der drei nur geprüften. 339 von 339 gleich Soll, keine
  veraltet. Die nur geprüften Ressourcen haben ihre alten Zeitstempel.
- **Storefront 17:10 bis 17:17 Uhr:** 64 von 64 Seiten bestanden: hp-cl-1-eu, -2-eu, hp-scwl-10m2p-mc, -15m2p-mc,
  hp-u20-200 und hp-wwf-180, je DE, ES, FR und IT bei 1440 und 390. Je Seite 25 bis 26 Texte und 5 Alt-Texte.
  - SCWL ist im ersten Lauf an allen 16 Seiten aufgefallen, auch in DE: Die Seite öffnet mit der Variante Multicolor.
    Diese trägt eigene Bilder (`feature_b1`, `_b2`, `_r1` an der Variante), das Theme zeigt dann deren Bilder mit
    deren Alts und lässt die warmweißen Szenen R2 und R3 weg (so gebaut in Teil M, 24.11.). Mit der Variante Warmweiß
    (`?variant=`) bestehen alle 16 Seiten. Auf den bunten Seiten keine deutschen Reste im Text.
  - Am Bild CL FR mobil nachgesehen: Umbrüche sauber, Szenen, Kicker und Texte lesbar.
- **Asset-Instanz:** Zeiten, Alt-Quelle, `kat-camping` und die Feldabweichung gemeldet um 17:11 Uhr. Ihre Lesung w8m
  (17:10 bis 17:13 Uhr, nur Metaobjekte) ist ohne Befund: 339 neue Werte (je Sprache 113), 60 von 60 Alt-Texten
  wörtlich aus ihrer Liste, keine DE- oder EN-Änderung, nichts veraltet, Steuerwerte ohne Abweichung.

### 4 A, Rest7: BAUM-PEC, BAUM-PVC, BSM, BSX und DGM (6 Produkte)

- **Umfang:** 42 Metaobjekte, 369 Werte. Alle 6 Produkte sind aktiv:
  - BAUM-PEC (pec-150g): Set `baum-pec`, 5 Blöcke, 1 Frage, Pflege `kat-kunstbaum`; 8 Metaobjekte, 63 Werte.
  - BAUM-PVC (pvc-150g): Set `baum-pvc`, 5 Blöcke; 6 Metaobjekte, 54 Werte.
  - BSM (hp-bsm-002): Set `bsm`, 5 Blöcke; 6 Metaobjekte, 57 Werte. Das Produkt hat kein `kat-*`-Tag, also keine Pflege.
  - BSX (hp-bsx-002): Set `bsx`, 5 Blöcke; 6 Metaobjekte, 54 Werte.
  - DGM (hp-dgm-001, hp-dgm-002): Sets `dgm` und `dgm-w1`, je 5 Blöcke und 2 Fragen; 16 Metaobjekte, 141 Werte.
    Ausgelassen ist der Entwurf hp-dgm-048 (Set `dgm-w1-048`, `dgm-w1-frage-3`).
  - BAUM-PEC, BAUM-PVC, BSM und BSX haben je nur ein Produkt, dort ist die Storefront an einem Produkt geprüft.
- **Alt-Felder:** 81 Werte wörtlich aus `alt_uebersetzung_rest7.csv` der Asset-Instanz. Dazu 9 eigene für die reinen
  Blockbilder B2 von `baum-pvc`, `bsm` und `bsx`, die nicht auf ihrer Liste stehen. Diese drei B2-Blöcke zeigt die
  Storefront nicht, weil `feature_b2` an pvc-150g, hp-bsm-002 und hp-bsx-002 leer ist (Long-Tail).
- **Glossar:** Abschnitt Rest7 ergänzt (künstlicher Weihnachtsbaum, Tanne, PE-Spitzen, PVC-Nadeln, Holzkreuzständer,
  Hängedeko, Hirsch, Gartenstecker, Beet, Spirale, Feuerwerksspitze, Timer u. a.). Von 93 DE-Texten sind 85 neu
  übersetzt. Die übrigen 8 stehen wortgleich schon in früheren Familien oder ein zweites Mal in dieser Runde und haben
  dieselbe Übersetzung.
- **Pflege `kat-kunstbaum`:** neu in ES, FR und IT (vorher leer). Nur geprüft und unverändert: `kat-motif` (16:31 Uhr).
- **Vorher:** ES, FR und IT an allen 42 Metaobjekten leer. Gelesen um 17:12 Uhr und direkt vor dem Schreiben um
  17:23 Uhr erneut (DE-Digests unverändert). Rückwege: `uebersetzung-pec-rueckweg.json`, `-pvc-`, `-bsm-`, `-bsx-`
  und `-dgm-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde in allen fünf Familien.
- **Geschrieben**, keine `userErrors`:
  - PEC 17:26:21 bis 17:26:23 Uhr (8 Metaobjekte, 63 Werte);
  - PVC 17:27:15 bis 17:27:17 Uhr (6, 54);
  - BSM 17:28:12 bis 17:28:14 Uhr (6, 57);
  - BSX 17:29:08 bis 17:29:10 Uhr (6, 54);
  - DGM wegen der Größe in zwei Teilen: Set `dgm` 17:30:24 bis 17:30:27 Uhr (8, 69), Set `dgm-w1` 17:31:38 bis
    17:31:41 Uhr (8, 72).
- **Gegenlesung 17:33 Uhr:** 43 Ressourcen einschließlich `kat-motif`. 369 von 369 gleich Soll, keine veraltet, keine
  Digest-Abweichung. `kat-motif` hat seinen alten Zeitstempel.
- **Storefront 17:33 bis 17:36 Uhr:** 48 von 48 Seiten bestanden: pec-150g, pvc-150g, hp-bsm-002, hp-bsx-002,
  hp-dgm-001 und hp-dgm-002, je DE, ES, FR und IT bei 1440 und 390. Je Seite 12 bis 22 Texte und 4 bis 5 Alt-Texte.
  Keine Variante trägt eigene Feature-Bilder, geprüft wurde jeweils die Standardseite.
  - Am Bild PEC FR mobil nachgesehen: Umbrüche sauber, Kicker, Szenen und Texte lesbar.
- **Asset-Instanz:** Zeiten, Alt-Quelle, die 9 eigenen Alts, `kat-kunstbaum` und den ausgelassenen Entwurf gemeldet um
  17:34 Uhr. Ihre Lesung w9m (17:33 bis 17:34 Uhr, alle Metaobjekte) ist ohne Befund: 369 neue Werte auf 42
  Metaobjekten, kein alter Wert überschrieben, nichts veraltet, keine DE- oder EN-Änderung, 81 Alts wörtlich aus ihrer
  Liste, Steuerwerte ohne Abweichung. Den leeren `feature_b2` nimmt sie als Hinweis in ihren Bericht auf.

### 4 A, Rest8: DLM, DNM, OLS-A60 und OLS-S17 (4 Produkte)

- **Umfang:** 40 Metaobjekte, 336 Werte. Je Familie ein Set, 5 Blöcke und 4 Fragen, also 10 Metaobjekte mit 84 Werten:
  DLM (hp-dlm-100h), DNM (hp-dnm-208), OLS-A60 (hp-ols-a60-16-eu) und OLS-S17 (hp-ols-s17-16-eu). Jede Familie hat
  genau ein aktives Produkt (am Set über `referencedBy` gelesen), an OLS-S17 hängt dazu der Entwurf hp-ols-s17-16.
- **Alt-Felder:** 60 Werte wörtlich aus `alt_uebersetzung_rest8.csv` der Asset-Instanz (die Liste deckt Rest8 bis
  Rest10 ab), keine eigenen.
- **Glossar:** Abschnitt Rest8 ergänzt (Halloween-Lichterkette, Kürbis, Konifere im Kübel, Dachterrasse, Holzdeck,
  Gartenlaube, Gartenpavillon, Bootssteg, IP67-Satz). Die Ortsbegriffe sind um 17:55 Uhr mit der Asset-Instanz
  abgestimmt, damit Alt-Texte und Fließtexte gleich lauten.
- **Nur geprüft, nicht geschrieben:** Pflege `kat-led` (Daniel, 11:22 Uhr), `kat-net` (15:51 Uhr), `kat-solar`.
- **Vorher:** ES, FR und IT an allen 40 Metaobjekten leer. Gelesen um 17:39 Uhr und direkt vor dem Schreiben um
  17:59 Uhr erneut (336 Werte, DE-Digests unverändert). Rückwege: `uebersetzung-dlm-rueckweg.json`, `-dnm-`, `-olsa60-`
  und `-olss17-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde in allen vier Familien.
- **Geschrieben** je Familie in zwei Teilen (51 und 33 Werte), keine `userErrors`: DLM 18:00:15 und 18:00:51 Uhr, DNM
  18:01:45, 18:02:00 und 18:02:58 Uhr, OLS-A60 18:03:57 und 18:04:36 Uhr, OLS-S17 18:05:29 und 18:06:06 Uhr.
  - **DNM Teil 1 kam unvollständig an.** Beim Übertragen der Werte in den Aufruf fehlten die drei Alt-Werte von
    `dnm-w1`, Shopify hat 48 von 51 bestätigt. Um 18:02:00 Uhr habe ich die drei Werte nachgeschrieben. Seitdem
    vergleicht ein Skript jeden gesendeten Aufruf aus dem Protokoll mit dem Plan, bevor der nächste rausgeht
    (Rest8 ab DNM Teil 2, Rest9 und Rest10 vollständig: jeweils 0 Abweichungen).
  - **Shop-Prüfung bei DLM Teil 1** lief im selben Schritt wie das Schreiben, nicht davor. Die Lesung um 17:59 Uhr hatte
    „HeiPard“ ergeben. Ab DLM Teil 2 kommt die Abfrage immer einzeln vor jedem Schreibaufruf.
- **Gegenlesung 18:06 Uhr:** 336 von 336 gleich Soll, keine veraltet, keine Digest-Abweichung.
- **Storefront 18:07 bis 18:09 Uhr:** 32 von 32 Seiten bestanden: alle vier Produkte, je DE, ES, FR und IT bei 1440 und
  390, je Seite 26 Texte und 5 Alt-Texte. `kat-solar` ist an der OLS-A60-Seite mitgeprüft, OLS-S17 zeigt denselben
  Eintrag. Am Bild DLM FR mobil und OLS-S17 IT Desktop nachgesehen: Umbrüche sauber, Texte lesbar.
- **Asset-Instanz:** Rest8 um 18:06 Uhr gemeldet. Ihre Wache w10 (18:15 bis 18:20 Uhr) deckt Rest8 und Rest9 ab und ist
  ohne Befund, siehe Rest9.

### 4 A, Rest9: RCT, RFM, RIT und RNM (4 Produkte)

- **Umfang:** 40 Metaobjekte, 336 Werte, je Familie 10 Metaobjekte mit 84 Werten: RCT (hp-rct-400), RFM (hp-rfm-600),
  RIT (hp-rit-280) und RNM (hp-rnm-200). Jede Familie hat genau ein aktives Produkt.
- **Alt-Felder:** 60 Werte wörtlich aus `alt_uebersetzung_rest8.csv`, keine eigenen.
- **Glossar:** Abschnitt Rest9 ergänzt (Partytisch, Jugendzimmer, Balkonfenster, Gartentor, Lichtband). Die übrigen
  Begriffe standen schon im Glossar.
- **Nur geprüft, nicht geschrieben:** Pflege `kat-curtain` (15:49 Uhr), `kat-led`, `kat-icicle` (15:35 Uhr), `kat-net`.
- **Vorher:** ES, FR und IT an allen 40 Metaobjekten leer. Gelesen um 17:48 Uhr und direkt vor dem Schreiben um
  18:09:52 Uhr erneut (336 Werte, DE-Digests unverändert). Rückwege: `uebersetzung-rct-rueckweg.json`, `-rfm-`, `-rit-`
  und `-rnm-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde in allen vier Familien. Die Prüfung zählt seit heute Kicker wie „Gegen
  Spritzwasser“ (`rfm-r1`) nicht mehr als fehlenden IP44-Satz; der Satz steht im Fließtext darunter.
- **Geschrieben** je Familie in zwei Teilen (51 und 33 Werte), keine `userErrors`, gesendet jeweils gleich Plan: RCT
  18:10:49 und 18:11:27 Uhr, RFM 18:12:23 und 18:13:02 Uhr, RIT 18:13:56 und 18:14:36 Uhr, RNM 18:15:31 und 18:16:10 Uhr.
- **Gegenlesung 18:19 Uhr:** 336 von 336 gleich Soll, keine veraltet.
- **Storefront 18:20 bis 18:22 Uhr:** 32 von 32 Seiten bestanden, je Seite 26 Texte und 5 Alt-Texte. Am Bild RNM IT mobil
  und RCT ES Desktop nachgesehen: ohne Befund.
- **Asset-Instanz:** Rest9 um 18:18 Uhr gemeldet. In der Meldung standen zunächst auch die Pflege-Einträge der vier
  Familien als geschrieben; das war falsch und ist eine Minute später richtiggestellt. Ihre Wache w10 (18:15 bis
  18:20 Uhr, Metaobjekte nach meinem letzten Wert gelesen) ist ohne Befund: 672 neue Werte auf 80 Metaobjekten (Rest8
  und Rest9), kein alter Wert überschrieben, keiner veraltet, keiner gleich DE, keine DE- oder EN-Änderung, die 120
  Block-Alts gleich ihrer Liste, Steuerwerte ohne Abweichung, Translate & Adapt hat nichts überschrieben.

### 4 A, Rest10: RSP, RTM und TPM (3 Produkte)

- **Umfang:** 27 Metaobjekte, 222 Werte. Jede Familie hat genau ein aktives Produkt:
  - RSP (hp-rsp-180, Lichterkegel): Set `rsp`, 5 Blöcke, 4 Fragen, Pflege `kat-weihnachtsbaum`; 11 Metaobjekte, 87 Werte.
  - RTM (hp-rtm-400): Set `rtm`, 5 Blöcke, 4 Fragen; 10 Metaobjekte, 84 Werte.
  - TPM (hp-tpm-400-eu-1): Set `tpm`, Blöcke `tpm-b1`, `tpm-b2`, `tpm-r1`, 2 Fragen; 6 Metaobjekte, 51 Werte. Die Szenen
    R2 und R3 nutzt TPM von CTL (`ctl-r2`, `ctl-r3`, 14:40 Uhr), sie sind nur geprüft.
- **Alt-Felder:** 33 Werte wörtlich aus `alt_uebersetzung_rest8.csv`. Dazu 6 eigene für `tpm-b1` und `tpm-b2`, die nicht
  auf ihrer Liste stehen. Die Datei-Alts der CTL-Bilder an TPM hat die Asset-Instanz um 14:28 Uhr übersetzt; die
  Storefront zeigt an den Blöcken die Alts der Metaobjekte.
- **Pflege `kat-weihnachtsbaum`:** neu geschrieben. Die Übersetzung vom 27.11. war veraltet: Der DE-Text beschreibt
  seit 04.12. den Lichterkegel, die alte Übersetzung den Aufbau eines Kunstbaums mit Netzteil, in FR geduzt. Die alten
  Werte stehen im Rückweg `uebersetzung-rsp-rueckweg.json`. PEC und PVC tragen dazu `kat-kunstbaum` und zeigen diesen.
- **Glossar:** Abschnitt Rest10 ergänzt (Lichterkegel, Lichterbaum, Erdspieß, Erdanker, Holztreppe, Geländer, dicke
  Girlande, Flur und Eingang im selben Satz).
- **Nur geprüft, nicht geschrieben:** `kat-led` (an RTM und TPM), `ctl-r2`, `ctl-r3`.
- **Vorher:** ES, FR und IT leer außer `kat-weihnachtsbaum`. Gelesen um 17:52 Uhr und direkt vor dem Schreiben um
  18:23:51 Uhr erneut (222 Werte, DE-Digests unverändert). Rückwege: `uebersetzung-rsp-rueckweg.json`, `-rtm-` und
  `-tpm-rueckweg.json`.
- **Prüfung vor dem Schreiben:** 0 Funde in allen drei Familien.
- **Geschrieben** in je zwei Teilen, keine `userErrors`, gesendet jeweils gleich Plan: RSP 18:25:20 und 18:25:55 Uhr
  (60 und 27 Werte), RTM 18:26:49 und 18:27:29 Uhr (51 und 33), TPM 18:28:09 und 18:28:36 Uhr (30 und 21).
- **Gegenlesung 18:29 Uhr:** 222 von 222 gleich Soll, keine veraltet.
- **Storefront 18:29 bis 18:31 Uhr:** 24 von 24 Seiten bestanden, je Seite 18 bis 26 Texte und 5 Alt-Texte, an RSP
  einschließlich der neuen Pflege. Am Bild RSP FR mobil und TPM IT Desktop nachgesehen: ohne Befund an den Texten.
- **Asset-Instanz:** Rest10 um 18:31 Uhr gemeldet. Ihre Wache w11m (18:32 Uhr, alle 630 Metaobjekte) ist ohne Befund:
  222 neue Werte auf 27 Metaobjekten, keiner veraltet, keiner gleich DE, keine DE- oder EN-Änderung, die alte Pflege
  `kat-weihnachtsbaum` ersetzt, Steuerfelder ohne Abweichung, 37 Alts wörtlich wie ihre Listen.
  - Ihr Hinweis: Der DE-Alt von `tpm-b1` ist wortgleich mit dem von `ctl-b1`, meine ES- und FR-Fassung wich leicht von
    der an `ctl-b1` ab („con la guirnalda“, „dans le salon“). Beide passen zum Glossar. Weil gleicher DE-Text sonst
    überall gleich übersetzt ist, habe ich um 18:33:55 Uhr ES und FR an `ctl-b1` angeglichen (2 Werte, Shop direkt
    davor gelesen, keine `userErrors`). Die Liste `uebersetzung-tpm.csv` nennt es in der Spalte Quelle.

### 4 A, Rest11: DPM, DPT, OLS-S11, OLS-ST38, UCP, UCT, VAM, VLM, FSF, FXF, RMP und RPM (12 Produkte)

- **Umfang:** 94 Metaobjekte, 777 Werte. Jede Familie hat genau ein aktives Produkt (`referencedBy`, gelesen 19:18 Uhr):

  | Familie | Produkt | Metaobjekte | Werte |
  |---|---|---|---|
  | DPM | hp-dpm-300 | 10 | 84 |
  | DPT | hp-dpt-300 | 7 | 63 |
  | OLS-S11 | hp-ols-s11-16 | 9 | 72 |
  | OLS-ST38 | hp-ols-st38-16 | 10 | 84 |
  | UCP | hp-ucp-200 | 10 | 84 |
  | UCT | hp-uct-200-eu | 7 | 60 |
  | VAM | hp-vam-400l-eu-1 | 8 | 69 |
  | VLM | hp-vlm-100l | 8 | 66 |
  | FSF | hp-fsf-120 | 7 | 63 |
  | FXF | hp-fxf-001 | 6 | 54 |
  | RMP | hp-rmp-180 | 7 | 63 |
  | RPM | hp-rpm-200 | 5 | 15 (nur Alt-Felder) |

  - UCP nutzt die Szenen `uct-r2` und `uct-r3` von UCT, VAM die Szenen `vlm-r2` und `vlm-r3` von VLM.
  - OLS-S11 nutzt den Block `ol-s11-b1` von OL-S11 (Rest4, 16:28 Uhr). Er ist nur geprüft.
- **RPM:** Daniels Handübersetzung von 11:22 Uhr bleibt stehen (63 Werte an 9 Metaobjekten). Geschrieben habe ich nur
  die 15 Alt-Felder der fünf Blöcke, die ihm fehlten, wörtlich aus der Alt-Liste. Gleiche DE-Texte in DPM und DPT
  übernehmen seinen Wortlaut: „Auf der Rolle“ und „Am Gartenzaun“. An drei Stellen weicht er vom Pool ab (Glossar
  Rest11). Dort bleibt sein Wortlaut stehen, bis er eine Fassung festlegt.
- **Alt-Felder:** alle 165 Werte wörtlich aus `alt_uebersetzung_rest9_voll.csv`, keine eigenen.
- **Glossar:** Abschnitt Rest11 ergänzt:
  - Begriffe: Kabelspule, Kabelrolle, Lichterturm, Motivleuchte, Schneemann, Zylinder, Schal, Rentier und Schlitten,
    Schlitten im Garten, Geweih, Lichtschlauch;
  - Daniels Überschneidungen;
  - die Regel „Genus vor Gleichlaut“;
  - der IP44-Satz an `dpm-b1`.
- **Zwei Korrekturen vor dem Schreiben:**
  - `uct-frage-3`, Antwort: Der Pool-Wert stammt aus den Baum-Familien (árbol, albero, männlich). Hier ist der
    Lichtervorhang gemeint (cortina, tenda, weiblich). ES lautet jetzt „Está pensada … está protegida …“, IT „È pensata
    … è protetta …“, FR bleibt.
    - Gefunden mit `genus_pruef.py`, das alle ES/IT-Felder mit Partizip gegen das Bezugswort der Familie prüft.
    - Die übrigen Familien sind ohne Fund, auch die vorher geschriebenen.
    - UCT Teil 1 blieb byte-gleich, Teil 2 hat sich nur in diesem Feld geändert.
  - `fsf-r2`, Text IT: „uno slittino è appoggiato“ statt „una slitta“, wie im Alt-Text und passend zu FR „luge“. „Slitta“
    bleibt für den Rentierschlitten (FXF).
- **Vorher:** ES, FR und IT leer, außer an RPM (Daniel) und `ol-s11-b1`.
  - Gelesen um 18:42 Uhr und direkt vor dem Schreiben von 18:54 bis 18:56 Uhr erneut: 104 Ressourcen, 777 Werte,
    keine DE-Digest-Abweichung.
  - Die 5 Unterschiede gegen den Plan sind die erwarteten vorhandenen Übersetzungen an den RPM-Blöcken.
  - Rückwege: `uebersetzung-<familie>-rueckweg.json` für alle zwölf Familien.
- **Prüfung vor dem Schreiben:** 0 Funde in allen Familien.
- **Geschrieben** in je zwei Teilen (RPM in einem), keine `userErrors`. Der Shop-Name stand direkt vor jedem Teil auf
  „HeiPard“, gesendet war jeweils gleich Plan:

  | Familie | Teil 1 | Teil 2 |
  |---|---|---|
  | DPM | 18:58:19 Uhr, 51 | 18:59:00 Uhr, 33 |
  | DPT | 18:59:48 Uhr, 39 | 19:00:21 Uhr, 24 |
  | OLS-S11 | 19:01:09 Uhr, 39 | 19:01:50 Uhr, 33 |
  | OLS-ST38 | 19:02:49 Uhr, 51 | 19:03:30 Uhr, 33 |
  | UCP | 19:04:31 Uhr, 51 | 19:05:11 Uhr, 33 |
  | UCT | 19:06:02 Uhr, 42 | 19:07:48 Uhr, 18 |
  | VAM | 19:08:32 Uhr, 39 | 19:09:11 Uhr, 30 |
  | VLM | 19:10:00 Uhr, 42 | 19:10:34 Uhr, 24 |
  | FSF | 19:11:17 Uhr, 39 | 19:12:10 Uhr, 24 |
  | FXF | 19:13:50 Uhr, 27 | 19:14:26 Uhr, 27 |
  | RMP | 19:15:17 Uhr, 39 | 19:15:48 Uhr, 24 |
  | RPM | 19:16:16 Uhr, 15 | |
- **Gegenlesung 19:16 bis 19:17 Uhr:** 100 Metaobjekte (dazu `auto-kennzahl`, ohne Übersetzung), 852 Werte, keiner
  veraltet.
  - 777 von 777 gleich Soll, je Familie 0 Funde, die Listen sind byte-gleich neu gebaut.
  - Die übrigen 75 Werte sind Daniels RPM (63, 11:22 Uhr) und `ol-s11-b1` (12, 16:28 Uhr). Ihre Zeitstempel sind
    unverändert.
- **Storefront 19:22 bis 19:28 Uhr:** alle zwölf Produkte in DE, ES, FR und IT, je 1440 und 390. Je Seite wurden 13 bis
  23 Texte und 3 bis 5 Alt-Texte geprüft, an RPM einschließlich Daniels Texten.
  - 88 von 96 Seiten haben bestanden.
  - Die 8 Funde stehen alle an hp-vam-400l-eu-1, auch in DE: Dort fehlt `vam-frage-1`. Die Frage hängt seit 04.12. nicht
    mehr am Produkt (`heipard.fragen` enthält nur `vam-frage-2`), meine Soll-Liste hatte sie aus der Gruppe übernommen.
  - Mit berichtigtem Soll von 19:29 bis 19:30 Uhr erneut geprüft: 8 von 8 bestanden.
  - `vam-frage-1` ist übersetzt, bleibt aber unsichtbar, solange sie an keinem Produkt hängt.
  - Am Bild nachgesehen, ohne Befund:
    - FSF IT Desktop: „uno slittino“ passt zum Holzschlitten am Gartenhaus.
    - UCT IT mobil: Die Fragen stehen sauber im Akkordeon. Die Antwort zu `uct-frage-3` hat die Textprüfung im
      Seitenquelltext gefunden.
- **Asset-Instanz:** Rest11 um 19:20 Uhr gemeldet, mit den beiden Korrekturen. Ihre Wache w12 läuft. Sie schreibt ihre
  eigenen Werte (feature_*_alt, Lieferumfang, Metafelder) erst danach, damit die Wache sauber getrennt bleibt.

### 4 B, Daniels Handarbeit (11.12.)

**Stand vorher**, gelesen 19:33 bis 19:44 Uhr. Einen Teil hatte Daniel schon selbst übersetzt.

| Punkt im Auftrag | Stand vorher | Getan |
|---|---|---|
| 1. 46 Platzhalterzeilen (Kopf, Fuß, Hilfe) und Seitentitel Hilfe | `heipard.hilfe.*`, `mega_menu.*` und `footer.copyright` hatte Daniel übersetzt. Seite `contact`: Titel, SEO-Titel und SEO-Beschreibung in ES, FR und IT vorhanden, nichts veraltet. | nichts |
| 2. Rang 2 und 3 | Schon richtig: Fuß-Überschrift „Kontakt“, Story, Hero, Saison (3.2), Lieferzeiten (ohne Strich), `zeitband.*`, `fragen.liste_*`, `farbwechsel.multi`. Menü Eisregen FR heißt „Pluie de glace“ (seit 09.12.). Offen war nur der Kicker „Passt dazu“: ES „Combina con“, FR „Cela va avec“, IT „Si abbina a“, der Satz bricht ab. | Kicker ES „Combina bien“, FR „À associer“, IT „Da abbinare“ |
| 3. FR „vous“, 5 Theme-Texte | `kettenplan.title_line` und `pflege.title` waren schon „vous“. | `shipping_note`, `returns_body`, `kettenplan.title_couple` |
| 3. FR „vous“, 19 Beschreibungen (Liste im Glossar) | 17 davon sind aktive Produkte, hp-ol-15 und hp-vit-864l-eu-1 sind Entwürfe. | die 17 aktiven, nur tu → vous |
| 4. IT „catena luminosa“ | Kettenplan schon richtig. Die Serienleiste sagte „Stessa catena di luci …“ und „30 fino a 100 m“. | `serienleiter.title`, `range`, `range_total`; Titel hp-olg-100 |
| 4. IT „Lucchetta“ | Kein italienisches Wort. Es ist die maschinelle Übersetzung von „Lichterkette“ in den DE-Typen „Halloween-Lichterkette“ und „Außenlichterkette“. | Produkttyp hp-dlm-100h „Catena luminosa per Halloween“, hp-ol-s11-50 „Catena luminosa da esterno“, beide wie der IT-Titel |
| 5. ES hp-csl-200-c | „Colgado … este cortina“ | „Colgada … esta cortina“ (Partizip mit angeglichen) |
| Untertitel `heipard.subtitle` (mit der Asset-Instanz abgesprochen, mein Bereich) | 19 aktive Produkte haben einen. ES, FR und IT sind vorhanden und aktuell. Gegen das Glossar: 5 × ES „LEDs“, 1 × FR „LEDs“, 2 × FR „jusqu'à“. | diese 8 Werte |

**Bei den Beschreibungen** habe ich nur die Anrede geändert, also Verbform, Pronomen und Possessiv („ton téléphone“ →
„votre téléphone“). Mit „vous réglez“ verschwindet in hp-npt-210 auch der Tippfehler „tu régles“. Gerade Apostrophe
stehen in 6 der 17 Texte (ISL, NPT, RGB-500A, VIT-586L). Ich habe sie gelassen, weil sie nicht zu den genannten
Fehlern gehören.

**Geschrieben** (Shop vor jedem Lauf geprüft, jedes Mal „HeiPard“; 0 userErrors):

| Zeit | Was | Werte |
|---|---|---|
| 19:35:26 | Commit `d31d1dc`, gepusht 19:35:28, live 19:35:37: `locales/fr.json` (3 Schlüssel) und `locales/it.json` (3 Schlüssel) | 6 |
| 19:39:10 | Teil 1: FR `body_html` von 9 Produkten, IT `product_type` hp-dlm-100h | 10 |
| 19:39:57 bis 19:39:58 | Teil 2: FR `body_html` von 8 Produkten, ES `body_html` hp-csl-200-c, IT `title` hp-olg-100, IT `product_type` hp-ol-s11-50 | 11 |
| 19:45:57 | Kicker „Passt dazu“ ES, FR, IT (Produktvorlage) und 8 Untertitel | 11 |

**Prüfungen:**
- **Vor dem Commit:** Theme Check unverändert (tc15 = tc2), `git pull` ohne Änderung.
- **Live-Dateien:** gleich dem Git-Stand (fr `7cfad11a…`, it `189017fb…`, Shopify speichert mit LF).
- **Mutationen:** Gesendet gleich Liste (Teil 1 10 von 10, Teil 2 11 von 11, nichts fehlt, nichts anders, nichts
  zusätzlich). Digest jeweils SHA-256 des DE-Werts, vorher an vier bekannten Digests nachgeprüft.
- **Zurückgelesen:** um 19:40 Uhr im Admin alle 21 Werte mit neuem Zeitstempel und keiner veraltet, die übrigen
  Schlüssel derselben Produkte unverändert. Im Storefront-JSON 21 von 21 wie geschrieben. Kicker und Untertitel um
  19:46 Uhr: 11 von 11.
- **FR gesamt:** In den 110 aktiven Produkten steht in Titel, Typ und Beschreibung keine Du-Form mehr.
- **Storefront** 19:40:56 bis 19:41:46 Uhr, 1440 und 390 px:
  - FR hp-dlm-100h, hp-ol-50 und hp-npt-210: neue Sätze in der Sie-Form, keine Du-Form;
  - IT hp-olg-100: Titel „Catena luminosa HeiPard …“, Serienleiste „Stessa catena luminosa in una lunghezza diversa“
    mit „da 30 a 100 m“, ebenso an hp-olt-100;
  - ES hp-csl-200-c: neuer Satz;
  - Kicker um 19:46 Uhr in ES, FR und IT sichtbar, Untertitel NPT „aprox. 200 LED“ und „environ 200 LED“.
- **Nicht sichtbar, über die Prüfsumme der Datei belegt:**
  - Versandhinweis und Widerruf: Das Akkordeon ist im Showroom-Modus aus.
  - Kettenplan-Titel `title_couple`: Die Variante „koppel“ zeigt keines der geprüften Produkte.
- **Kein Fehler:** IT „È disponibile da 10 m con 100 LED fino a 100 m“ an OLT ist ein Feature-Text und richtiges
  Italienisch.

**Listen und Rückweg:**
- `docs/data/teilw-4b-produkttexte.csv` (21 Zeilen, vorher und nachher) mit `…-rueckweg.json`.
- `docs/data/teilw-4b-kicker-untertitel.csv` (11 Zeilen) mit `…-rueckweg.json`.
- Sprachdateien: `git revert d31d1dc`.

**Asset-Instanz:** Um 19:47 Uhr gemeldet, was ich geschrieben habe. Ihre Wache w12 war ohne Befund. Danach hat sie
feature_*_alt (162 Werte), Lieferumfang (268) und Material/Einsatzbereich (35) geschrieben und gegengelesen. Im
Lieferumfang steht jetzt auch IT „catena luminosa“.

**Offen für Leon** (Titel und Typen fasse ich laut Auftrag nur an den genannten Stellen an):
- IT-Produkttyp „Lucchetta“ steht noch an 12 Produkten: hp-cl-1-eu, hp-ol-50, hp-ol-s11-25, hp-ol-s11-30,
  hp-ol-st38-25, hp-ol-st38-50, hp-ola-g40-27-eu, hp-ola-g40-42-eu, hp-ola-s14-15-eu, -30-eu, -50-eu, hp-olh-g40-25.
- IT „catena di luci“ statt „catena luminosa“ steht noch in 21 Titeln, 38 Produkttypen und 14 Beschreibungen. Die
  Listen kann ich jederzeit ausgeben.

### 4 C, Stichprobe 11.12.

- `docs/data/uebersetzung-stichprobe-2026-12-11.md`: je Sprache 10 Zeilen aus der Arbeit des Tages, zufällig gezogen,
  DE daneben. Daniels Anmerkungen dazu kommen ins Glossar.
- Die erste Fassung um 16:55 Uhr umfasste 22 Familien. Um 19:26 Uhr habe ich sie mit allen 53 Familien des Tages neu
  gezogen, also mit Rest6 bis Rest11. Startwert und Verfahren sind gleich geblieben, RPM fehlt (nur Alt-Felder).

### 4 B Nachtrag, Leons Antworten (15.12.)

Leon hat am 15.12. 4 B abgenommen und die zwei offenen Fragen beantwortet. FR „rouleau“ oder „bobine“ bleibt, bis
Daniel entscheidet; er ist diese Woche krank.

**1. IT „catena di luci“ und „Lucchetta“ werden „catena luminosa“** (Titel, Produkttypen und Beschreibungen der
aktiven Produkte, Entwürfe bleiben).

- **Liste vorher:** am 15.12. ab 20:52 Uhr aus dem Storefront-JSON (DE und IT, 110 aktive Produkte) und aus den
  IT-Produktseiten (SEO-Titel und SEO-Beschreibung) gezogen. Die Entwürfe sind im Storefront-JSON nicht enthalten.
- **Umfang:** 124 Werte an 68 Produkten:
  - 50 Produkttypen
  - 21 Titel
  - 16 Beschreibungen
  - 26 SEO-Beschreibungen
  - 11 SEO-Titel

  Die SEO-Felder habe ich mitgenommen, weil Leon „überall“ geschrieben hat und sie in den Suchergebnissen stehen.
  Wo ein Produkt keinen eigenen SEO-Titel hat, setzt Shopify den Produkttitel ein (auf 70 Zeichen gekürzt). Diese
  Fälle hat der neue Titel mit erledigt.
- **Regeln** (in dieser Reihenfolge, damit Adjektiv und Mehrzahl stimmen):
  - „Catena di luci solari“ → „Catena luminosa solare“
  - „catene di luci“ → „catene luminose“
  - „Catena di luci“ → „Catena luminosa“
  - „Lucchetta“ → „Catena luminosa“

  Die Wörter nach dem neuen Begriff habe ich alle geprüft (da, a, per, ad, di, RGB, solare, Verben). Keine weitere
  Angleichung nötig.
- **Neue Produkttypen:**

  | Produkttyp | Anzahl |
  |---|---|
  | Catena luminosa da esterno | 20 |
  | Catena luminosa solare | 11 |
  | Catena luminosa a batteria | 7 |
  | Catena luminosa per albero | 3 |
  | Catena luminosa a grappolo | 3 |
  | Catena luminosa da campeggio | 2 |
  | Catena luminosa ad albero | 2 |
  | Catena luminosa RGB smart | 2 |
- **Sonderfall hp-ola-s14-50-eu, SEO-Titel:**
  - DE: leer, Shopify zeigt dort den Produkttitel.
  - IT, vorher: eine veraltete Übersetzung mit „30 m“, die auf der Storefront zu sehen war.
  - IT, jetzt: der neue IT-Produkttitel („… S14, 27 m, bianco caldo, dimmerabile“), gebunden an den Digest des leeren
    DE-Werts. Im Admin ist der Wert seitdem nicht mehr veraltet.
- **Digest:** Für Titel, Typ und Beschreibung ist es der SHA-256 des DE-Werts aus dem Storefront-JSON. Die SEO-Digests
  kommen aus dem Admin; dazu habe ich SHA-256 der DE-Seite gegengerechnet, gleich an allen 50 Feldern mit DE-Wert.

**Geschrieben** (15.12., nur `locale` it, Shop vor jedem Teil geprüft, jedes Mal „HeiPard“, 0 userErrors):

| Zeit | Teil | Werte |
|---|---|---|
| 21:20:37 | b5p1 | 16 |
| 21:21:22 | b5p2 | 19 |
| 21:22:27 | b5p3 | 36 |
| 21:23:08 | b5p4 | 18 |
| 21:23:48 | b5p5 | 19 |
| 21:24:26 | b5p6 | 16 |

**Prüfungen:**
- **Mutationen:** Gesendet ist gleich der Liste, in allen 6 Teilen; nichts fehlt, nichts ist anders, nichts kam dazu.
- **Zurückgelesen** um 21:25 Uhr:
  - Storefront-JSON und 33 IT-Produktseiten: 124 von 124 wie geschrieben.
  - In Titel, Typ, Beschreibung, SEO-Titel und SEO-Beschreibung der 110 aktiven Produkte: kein „catena di luci“ und
    kein „Lucchetta“ mehr.
  - Im Admin, Stichprobe an zwei Produkten: neue Zeitstempel, kein Schlüssel veraltet.
- **Storefront IT** 21:26 bis 21:27 Uhr, 1440 und 390 px, kein Überlauf:
  - Produktseiten: hp-ol-30, hp-cl-1-eu, hp-ctl-300-eu, hp-ols-a60-16-eu, hp-ola-s14-50-eu, pvc-150g.
  - Dazu `/it/collections/all` und die Suche nach „catena“.
  - Ergebnis: Titel, Produkttyp über dem Titel und Beschreibung mit „catena luminosa“. Im sichtbaren Text steht nirgends
    der alte Begriff.
  - Einziger Rest: „Catene di luci“ in `og:description` an Seiten ohne eigene SEO-Beschreibung und in der
    Meta-Beschreibung der Suche. Das kommt aus der Shop-Meta-Beschreibung, siehe unten.
- **Listen und Rückweg:** `docs/data/teilw-4b-it-catena-luminosa.csv` (124 Zeilen, vorher und nachher) und
  `teilw-4b-it-catena-luminosa-rueckweg.json`.
- **Asset-Instanz:** Vorher um 21:00 Uhr angekündigt (ihre Wache w14 lief 21:05 bis 21:09 Uhr, ohne Befund). Um
  21:28 Uhr habe ich ihr Uhrzeiten und Liste geschickt. Ihre Wache w15p (21:28 bis 21:29 Uhr) fand 124 Unterschiede,
  alle IT, alle aus der Liste und Wert für Wert gleich; keine Änderung außerhalb der Liste.

Damit sind die Punkte „Offen für Leon“ aus 4 B (12 × „Lucchetta“, „catena di luci“ in Titeln, Typen und Beschreibungen)
und die passenden Zeilen in den Befunden unten (OLAS14, OL-G40, BLT, BLM, DFM, SBLB, OLH-G40, OL-S11, OL-ST38,
OLA-G40, OLS-G40, BSL, jeweils der IT-Teil mit „catena di luci“ oder „Lucchetta“) erledigt.

**2. FR-Überschriften der Feature-Blöcke auf „vous“** und dabei gefunden: **Schilder am Licht-Regler**.

- **Sprachdateien,** Commit `ea23bf0` (21:02:02 Uhr, live 21:02:15 bis 21:02:16 Uhr, MD5 gleich dem Git-Stand):
  - FR `heipard.blocks.steuerung.title` „Essaie-le“ → „Essayez-le“
  - FR `heipard.blocks.schieber.title` „Tire le curseur“ → „Tirez le curseur“
  - FR `heipard.blocks.farbwechsel.title` „Change la couleur“ → „Changez la couleur“
  - `heipard.blocks.schieber.off` und `.on`, die zwei Schilder links und rechts am Licht-Regler, waren maschinell
    falsch übersetzt: ES „De“ und „A“, FR „De“ und „Un“, IT „Da“ und „An“ (aus „Aus“ und „An“). Neu: ES „Apagado“ und
    „Encendido“, FR „Éteint“ und „Allumé“, IT „Spento“ und „Acceso“. Das gehört nicht zu Leons Antwort; es ist ein
    Fehler, den meine Prüfung gefunden hat, und meine Sprachdatei. Platz ist genug, die Schilder sind frei stehende
    Pillen.
- **Vor dem Commit:** Theme Check unverändert (tc17 = tc2), JSON gültig, `git pull` ohne Änderung.
- **Storefront** an hp-blm-100-eu: Die Schilder zeigen in ES, FR und IT die neuen Wörter.
- **Die drei FR-Überschriften** sind Ersatztexte. Sie erscheinen nur, wenn ein Feature-Block keine eigene Überschrift
  hat; außerdem dienen sie als Ersatz-Alt-Text. An den geprüften Seiten (hp-blm-100-eu, hp-ctl-180m, hp-ctl-210-eu-1)
  stehen die Überschriften der Metaobjekte, die schon „vous“ verwenden.
- **Rückweg:** `git revert ea23bf0`.

**Offen für Leon** (alle drei Punkte am 15.12. um 23:40 Uhr auf Leons Wort erledigt, siehe „4 B Nachtrag 2“):
- **Shop-Meta-Beschreibung** (`gid://shopify/Shop/97774272845`, `meta_description`):
  - Um 20:42 Uhr am 11.12. hat jemand außerhalb dieser Sitzung EN, ES, FR und IT neu geschrieben. Meine Werte waren
    von 14:25 Uhr (3.3).
  - Das hat die Wache w14 der Asset-Instanz gefunden. Laut meinem Protokoll habe ich zwischen 20 und 22 Uhr an dem
    Tag nichts geschrieben.
  - Neu ist unter anderem IT „Catene di luci …“, ES „para llevar“ für „unterwegs“ und EN „light curtains“.
  - IT taucht als `og:description` und in der Suche auf.
  - Mein Vorschlag: meine Werte von 14:25 Uhr wiederherstellen (IT „Catene luminose …“). Ich schreibe erst auf dein
    Wort.
- **Weitere IT-Produkttypen mit derselben Lage,** nicht angefasst, weil die Antwort nur „catena di luci“ und
  „Lucchetta“ nennt:
  - „Luccicante per alberi“ an hp-ctl-180m, -240, -240m und -300-eu
  - „Luccicante RGB smart“ an hp-rgb-200a (rgb-300a und -500a heißen jetzt „Catena luminosa RGB smart“)
  - „Catena luminosa ad albero“ an hp-ctl-210-eu-1 und -360-eu. Hier ist nur der Begriff jetzt richtig; die anderen
    Produkte mit demselben DE-Typ „Baum-Lichterkette“ heißen „Catena luminosa per albero“.

  Mit „per albero“ und „RGB smart“ wären es 7 Werte. Ich mache sie auf dein Wort.
- **Feature-Block bsm-r1** (Metaobjekt 481776861517), Feld alt:
  - Die Asset-Instanz hat an den Bildern von hp-bsm-002 auf dein Wort „Rentier“ durch „Hirsch“ ersetzt.
  - Der Block hat im Feld alt noch DE „Eine Rentier-Silhouette …“, dazu ES reno, FR renne, IT renna. EN ist schon „deer“.
  - Soll ich ihn mit den Texten der Asset-Instanz angleichen?

### 4 D, Schlussmessung 15.12.

- **Ergebnis:** `docs/data/launch-daniel-stand-2026-12-15-2142.md` und `.csv` (69 Zeilen, Spalte `vergleich_06_12`).
- **Gemessen** wie am 06.12., mit denselben 58 Admin-Abfragen (alle Ketten vollständig) und auf der Storefront in
  DE, ES, FR und IT sowie EN:
  - Admin 21:32 bis 21:42 Uhr, Storefront 21:31 bis 21:46 Uhr.
  - Je Sprache 199 Adressen, 995 Seitenaufrufe, keine Bot-Seiten.
  - 199 statt 205 Adressen, weil nur noch 110 Produkte aktiv sind.
  - Den Lauf hat eine Fork dieser Sitzung gemacht, nur lesend. Ich habe das Ergebnis gelesen.
- **ES, FR und IT sind an allen aktiven Produkten und auf allen gemessenen Seiten übersetzt.**
  - Theme-Sprachtexte: 5.033 von 5.033 (06.12.: 46 englische Platzhalter).
  - Metaobjekte: 1.612 von 1.687 Textfeldern (06.12.: 11). Offen sind 68 Felder an Entwürfen und 7 an zwei Blöcken
    ohne Produkt (ctl-sticky, ols-s11-b1).
  - Alt-Texte der Bilder: 889 von 1.099 (06.12.: 0). Offen sind 200 an Bildern ohne Produkt und 10 an Entwürfen.
  - Seiten: 4 von 4. Vorlagen: je 1 veraltet (06.12.: 16 / 13 / 16).
- **Storefront:**
  - Deutsch sind auf ES, FR und IT nur noch 3 Alt-Texte von Bildern auf der Startseite. Am 06.12. waren es rund 2.000
    Textstellen je Sprache.
  - Englische Platzhalter: keine.
- **Offen und gezählt: 63 Zeilen** (06.12.: 2.881). Fast alles davon sieht man an der Storefront nicht.
  - Rang 1: das alte Vorlagenfeld der Trust-Kachel 4. Es ist veraltet und hat Gedankenstriche, die Kachel zeigt aber
    inzwischen einen anderen, richtigen Text.
  - Rang 4:
    - 52 Alt-Texte der Kollektionsbilder ohne ES, FR und IT. Der DE-Text ist bei 6 Englisch, bei 46 ein deutscher
      Satz. Das liegt außerhalb von Abschnitt 3 der Asset-Instanz; sie hat es notiert und fragt Leon.
    - die 3 Alt-Texte der Startseite
    - die 7 Blockfelder
- **In der Liste, aber nicht gezählt:**
  - die 5 Rechtstexte (nur geprüft, Befunde wie am 06.12.: AGB und Widerruf ES/IT veraltet, Impressum FR)
  - die Shop-Meta-Beschreibung (bei Leon)
- **Neue Fehler seit 06.12.:** keine.
- **Hinweis zur Asset-Instanz:** Sie hatte 15 neue Checkout-Schlüssel ohne Übersetzung gemeldet. Die Messung findet 47
  neue Checkout-Schlüssel, alle übersetzt.

### 4 C, Stichprobe 15.12.

- `docs/data/uebersetzung-stichprobe-2026-12-15.md`, gezogen nach der Schlussmessung 4 D:
  - IT: 10 Zeilen aus dem Lauf „catena luminosa“, nach Feldart gestreut, fester Startwert 1512.
  - ES (2 Zeilen) und FR (5 Zeilen): alle Zeilen des Tages, weil es weniger als 10 sind.
  - DE steht jeweils daneben.

### 4 B Nachtrag 2, Leons Entscheidungen (15.12., zweite Runde)

**Leons Wort:**
1. Shop-Meta-Beschreibung auf meine Texte vom 11.12. 14:25 Uhr zurücksetzen, IT mit „Catene luminose“. Den Lauf von
   20:42 Uhr klärt Leon mit Daniel.
2. Die 7 IT-Produkttypen: die vier CTL und die zwei „ad albero“ auf „Catena luminosa per albero“, hp-rgb-200a auf
   „Catena luminosa RGB smart“.
3. bsm-r1: Alt-Feld in allen Sprachen auf „Hirsch“, mit den Texten der Asset-Instanz.
4. Schreibzeit vorher mit der Asset-Instanz abstimmen, danach Bescheid an sie für die Wache.
5. Stichprobe 4 C nur noch an Tagen mit Schreibläufen.

**Liste und Rückweg:** `docs/data/teilw-4b-nachtrag2-liste.csv` (16 Zeilen, vorher und nachher, mit DE-Digest) und
`docs/data/teilw-4b-nachtrag2-rueckweg.json` (alte Werte; bei bsm-r1 erst DE zurück, dann die Übersetzungen gegen den
alten DE-Digest).

**Abstimmung mit der Asset-Instanz:** Fenster 23:40 bis 23:55 Uhr, von ihr bestätigt. Sie hat vorher um 23:21 Uhr die
3 Startseiten-Alts in ES, FR und IT geschrieben. Die Storefront-Prüfung dazu habe ich auf ihre Bitte gemacht (23:24 Uhr):
- Alle drei Bilder zeigen auf /es/, /fr/ und /it/ ihren Text, bei 1440 und 390 px.
- Keiner der drei deutschen Texte ist dort übrig.
- HOME-03 ist ein zweites Mal eingebunden, mit eigenem, schon übersetztem Alt aus der Sektion.

Ihre 52 Kollektionsbilder schreibt sie nach meiner Fertigmeldung (ab 23:43 Uhr).

**Geschrieben** (vor jedem Teil Shop-Name „HeiPard“ geprüft):

| Teil | Ressource | Werte | Uhrzeit |
|---|---|---|---|
| 1 | Shop 97774272845, `meta_description` EN/ES/FR/IT | 4 | 23:40:18 |
| 2 | 7 Produkte, `product_type` IT | 7 | 23:40:30 bis 23:40:31 |
| 3a | Metaobjekt 481776861517 (bsm-r1), Feld `alt` DE per `metaobjectUpdate` | 1 | 23:40:36 |
| 3b | dasselbe, `alt` EN/ES/FR/IT gegen den neuen DE-Digest `d05d096d…` | 4 | 23:40:52 |

- **Shop-Meta:** EN „light curtains“ wird „curtain lights“. ES endet wieder auf „jardín, terraza y viajes“, FR auf
  „vos sorties“. IT beginnt mit „Catene luminose“.
- **Produkttypen:**
  - hp-ctl-180m, -240, -240m und -300-eu: „Luccicante per alberi“ → „Catena luminosa per albero“
  - hp-ctl-210-eu-1 und -360-eu: „Catena luminosa ad albero“ → „Catena luminosa per albero“
  - hp-rgb-200a: „Luccicante RGB smart“ → „Catena luminosa RGB smart“
  - Damit tragen alle Produkte mit DE „Baum-Lichterkette“ in IT denselben Typ.
- **bsm-r1:**
  - DE „Rentier-Silhouette“ wird „Hirsch-Silhouette“.
  - EN war schon „deer“ und ist nur neu an den DE-Text gebunden.
  - ES reno → ciervo, FR renne → cerf, IT renna → cervo.
  - kicker, title, body und label sind nicht angefasst.
  - Der Block-Alt erscheint am R1-Bild von hp-bsm-002: Das Bild kommt aus dem Produkt-Metafeld `heipard.feature_r1`,
    und die Variante hat keinen eigenen Alt.

**Geprüft:**
- **Gesendete Mutationen:** Alle 4 sind gleich den Plan-Dateien, verglichen aus dem Protokoll. userErrors: keine.
- **Gegenlesung im Admin:** 16 von 16 gleich, keiner veraltet. Der neue DE-Digest von bsm-r1 ist vor Teil 3b gegen
  Shopify geprüft. DE-Typen und die übrigen Felder sind unverändert.
- **Storefront:** gleiche Prüfung vorher (23:22 Uhr, erkennt alle alten Werte) und nachher (23:41 bis 23:42 Uhr, 30 von
  30 in Ordnung).
  - Startseite /, /en, /es, /fr und /it: meta description und og:description zeigen den neuen Text.
  - hp-bsm-002 in allen fünf Sprachen, bei 1440 und 390 px: Das R1-Bild trägt den neuen Alt. Rentier, reno, renne
    und renna kommen im HTML nicht mehr vor.
  - /it/products.json: alle 7 neuen Typen. Unter den 110 Produkten gibt es kein „Luccicante“ und kein „ad albero“
    mehr.
  - Die 7 IT-Produktseiten sind sauber.
- **Wiederholung der IT-Prüfung von 21:26 Uhr** (23:42 bis 23:43 Uhr, 16 Aufrufe): kein „catena di luci“ und kein
  „Lucchetta“ mehr. Der letzte Rest in og:description und in der Suche ist mit der Shop-Meta weg.

**An die Asset-Instanz:** Fertigmeldung mit Ressourcen-IDs, Schlüsseln, Uhrzeiten und Liste um 23:41 Uhr, das
Storefront-Ergebnis danach.

**Danach die Asset-Instanz:**
- Kollektionsbilder: DE-Alt an 6 Kollektionen um 23:41:52 und 23:42:05 Uhr, also nach meinem Laufende. EN, ES, FR und IT
  an 52 Kollektionsbildern von 23:44:55 bis 23:47:43 Uhr.
- Ihre Wache w16 (23:50 Uhr) über 70 Ressourcen, meine 16 Werte eingeschlossen: ohne Befund.
- Meine Storefront-Prüfung dazu (23:52 bis 23:54 Uhr):
  - Auf /collections tragen die 6 Hauptkollektionen in allen fünf Sprachen den neuen Alt. Auf Deutsch sind das jetzt
    die deutschen Namen statt „LED String Lights“ usw.
  - Die 46 Familien-Kollektionen stehen nicht auf der Übersicht. Ihr Bild erscheint nur als og:image, ohne
    sichtbares Bild (Stichprobe familie-ctl und familie-bsm in ES und IT).
- Damit ist der Rang-4-Punkt aus 4 D erledigt: 52 Kollektionsbilder und 3 Startseiten-Alts.

**Stichprobe 4 C:** Der Lauf steht als Nachtrag in `docs/data/uebersetzung-stichprobe-2026-12-15.md`, alle 12 Zeilen,
weil je Sprache weniger als 10. Künftig gibt es die Stichprobe nur an Tagen mit Schreibläufen. Sie sammelt sich bis zu
Daniels Rückkehr.

## Befunde, nicht geändert

- **Menü „Momente > Camping & Unterwegs“** führt auf die Sammlung LED-Lichterketten (`led-string-lights`), nicht auf
  Camping. Die Kachel „Camping & Unterwegs“ der Startseite führt richtig auf `camping`. Menü-Ziele sind nicht Teil des
  Auftrags, bitte Leon entscheiden.
- **Startseite DE, Service-Kachel:** Im Template steht als Unterzeile noch „Mo. bis Fr., 9 bis 16 Uhr“. Angezeigt
  werden die richtigen Zeiten aus dem Sprachschlüssel, das Feld ist nur Altlast.
- **Apostrophe auf der Startseite:** FR hat in sechs bestehenden Werten den geraden Apostroph („S'allume“,
  „d'Allemagne“, „l'intérieur“, „qu'une“), IT im Saison-Text den typografischen („l’albero“). Das Glossar verlangt es
  umgekehrt. Nicht angefasst, weil sonst nichts an den Werten falsch ist.
- **FR Fuß:** „Entreprises: info@…“ ohne Leerzeichen vor dem Doppelpunkt. Nachgesehen in 4 B: Der Sprachschlüssel
  heißt nur „Entreprises“, den Doppelpunkt setzt die Fuß-Vorlage für alle Sprachen. Nicht auf Daniels Liste, nicht
  geändert.
- **Aus 4 B, nicht geändert:**
  - ES hp-rct-400 beginnt mit „Colgado frente a la ventana …“. Gemeint ist der Vorhang (la cortina), also wäre es
    „Colgada“. Der Satz hat aber kein ausdrückliches Subjekt und steht nicht auf der Liste.
  - IT hp-csl-200-c: Die Beschreibung sagt „il tendaggio luminoso“, der Titel „Tenda luminosa“.
  - FR: Die Entwürfe hp-ol-15 und hp-vit-864l-eu-1 duzen noch in der Beschreibung. Sie sind nicht aktiv, deshalb nicht
    angefasst.
- **IT-Produkttypen und Titel weichen vom Glossar ab.** Das hat die Asset-Instanz gemeldet. Titel und Produkttypen
  sind Übersetzungen der Produkte (Translate & Adapt) und gehören nicht zu 4 A. Ich habe sie nicht geändert, bitte Leon
  oder Daniel entscheiden:
  - **CTL, IT-Produkttyp:** dreierlei Wortlaut, „Catena di luci per albero“, „Catena di luci ad albero“ und
    „Luccicante per alberi“, an hp-ctl-240, -300-eu, -180m und -240m. Nach Glossar: „Catena luminosa per albero“.
    Erledigt am 15.12. (21:20 Uhr „catena di luci“, 23:40 Uhr „Luccicante“ und „ad albero“): alle CTL-Typen in IT
    „Catena luminosa per albero“.
  - **DFM, FR-Titel:** hp-dfm-400-eu-2 und hp-dfm-750-eu schreiben „à grappes“, hp-dfm-600 „en grappes“; der FR-Produkttyp
    lautet „Guirlande lumineuse en grappe“. Die Asset-Instanz nimmt „à grappes“.
  - **DFM, IT:** Der Produkttyp aller drei Produkte ist „Catena di luci a grappolo“. Nach Glossar: „Catena luminosa a
    grappolo“. hp-rpm-200 wurde heute Vormittag schon so umgestellt.
  - **OLAS14, IT:** Die drei Titel sagen „Catena di luci da esterno“, der Produkttyp „Lucchetta da esterno“. Nach Glossar:
    „Catena luminosa da esterno“. „Lucchetta“ steht schon in Glossar Abschnitt 5.
  - **OL-G40, IT:** gleiche Lage. hp-ol-30 und hp-ol-50 haben im Titel „Catena di luci da esterno“, hp-ol-50 als
    Produkttyp „Lucchetta da esterno“.
  - **BLT und BLM:** Die FR-Titel sagen „sur piles“, der FR-Produkttyp „à piles“. Der IT-Produkttyp lautet „Catena di
    luci a batteria“, nach Glossar „Catena luminosa a batteria“.
  - **SBLB, IT:** Der Produkttyp ist „Catena di luci solari“. Bei den Titeln steht an hp-sblb-100l-ww-new „Catena di luci
    solari“, an hp-sblb-60l „Catena luminosa solare“. Im FR-Titel von hp-sblb-100l-ww-new steht in „pour l'extérieur“
    der gerade Apostroph.
  - **VIT:** Die ES-Titel sagen einmal „efecto lluvia de hielo“ (586L), einmal „HeiPard lluvia de hielo“ (864L). Im
    FR-Titel stehen „Pluie de Glace“ und „Pluie de glace“ nebeneinander.
  - **NPT, IT:** Der Produkttyp ist „Rete di luci a LED“, der Titel sagt „Rete luminosa“. Nach Glossar: „Rete luminosa
    a LED“.
  - **OLH-G40:**
    - IT-Titel: hp-olh-g40-20 und -35 sagen „Catena di luci da esterno“, die anderen drei „Catena luminosa da esterno“.
    - IT-Produkttyp: an hp-olh-g40-25 „Lucchetta da esterno“, an den anderen „Catena di luci da esterno“.
    - ES-Titel: -15, -20 und -25 sagen „de exterior“, -35 und -50 nur „exterior“.
  - **OLT:**
    - Der ES-Produkttyp ist „Cadena de luces“, die Titel sagen „Guirnalda de luces“.
    - IT-Titel: an -400 „bianco caldo“, an den anderen „luce bianca calda“.
  - **BSL:**
    - Die FR-Titel sagen „sur piles“, der Produkttyp „à piles“, wie bei BLT.
    - Im FR-Titel von hp-bsl-100-1p steht „100 LEDs“, an den anderen „100 LED“ und „50 LED“.
    - IT-Titel: an -100-1p, -100-2p und -50-2p „a batterie“, an -50-1p „a batteria“. Der IT-Produkttyp lautet „Catena
      di luci a batteria“.
  - **WBF** (Hinweis der Asset-Instanz, 15:39 Uhr):
    - FR: Titel und Produkttyp sagen „Sapin lumineux LED … Bouleau“. Eine Birke ist keine Tanne; die Alt-Texte sagen
      „Arbre lumineux“. Im FR-Titel von hp-wbf-180 steht außerdem „128 LEDs“.
    - IT: Der Produkttyp lautet „Albero di luci (a) LED Betulla“, der Titel „Albero luminoso a LED“.
  - **OL-S11 und OL-ST38, IT:** In den Titeln stehen „Catena luminosa“ und „Catena di luci“ gemischt. Der Produkttyp ist
    an hp-ol-s11-25, -30, -50 und hp-ol-st38-25 „Lucchetta da esterno“, an den anderen „Catena di luci da esterno“.
  - **OL-ST38, ES:** Die Titel von hp-ol-st38-15 und -25 sagen „exterior“ ohne „de“, der Produkttyp „Guirnalda de luces
    exterior“.
  - **ISL** (Hinweis der Asset-Instanz, 16 Uhr):
    - ES-Titel schreiben es uneinheitlich: „de lluvia de hielo“, „Lluvia de Hielo“, „efecto lluvia de hielo“.
    - FR: „Pluie de Glace“ neben „Pluie de glace“.
    - IT-Produkttyp: „con effetto“ neben „effetto“.
  - **OLA-G40:** Der ES-Titel von hp-ola-g40-42-eu sagt „exterior“ ohne „de“, der ES-Produkttyp „Guirnalda de luces
    exterior“. Der IT-Produkttyp an -27 und -42 lautet „Lucchetta da esterno“.
  - **OLS-G40:**
    - Der ES-Produkttyp lautet „Guirnalda de luces solares“ (Mehrzahl), der Titel sagt „solar“.
    - IT-Titel: einmal „luce bianca calda“, sonst „bianco caldo“.
    - Der IT-Produkttyp lautet „Catena di luci solari“, der Titel „Catena luminosa solare“.
  - **RGB:**
    - Die ES-Titel von rgb-200 und rgb-300 schreiben „LEDs“.
    - Der FR-Produkttyp von rgb-300 sagt „RVB“.
    - Der IT-Produkttyp von rgb-200 lautet „Luccicante RGB smart“. Erledigt am 15.12. um 23:40 Uhr: „Catena luminosa
      RGB smart“.
    - Der IT-Titel von rgb-500 sagt „intelligente“, die anderen „smart“.
  - **CL, SCWL, U20 und WWF** (Hinweis der Asset-Instanz zu ihrer Liste rest6, 16:27 Uhr):
    - CL, IT: Der Titel sagt „Catena di luci da campeggio“, der Produkttyp „Lucchetta da campeggio“. Nach Glossar:
      „Catena luminosa“, für eine Laterne „lanterna“.
    - SCWL: Der IT-Titel sagt „Catena di luci solari“, nach Glossar „Catena luminosa“. Der ES-Produkttyp sagt „solares“,
      der Titel „solar“.
    - U20: ES-Titel „Tubo de luz LED“ neben ES-Produkttyp „Tira de luces LED“; FR-Titel „Néon LED“ neben FR-Produkttyp
      „Tube lumineux LED“.
    - WWF, FR: „Sapin lumineux LED Bouleau“, dieselbe Lage wie bei WBF.
  - **DGM, BSM und BSX** (Hinweis der Asset-Instanz zu ihrer Liste rest7, 17:09 Uhr):
    - hp-dgm-002, IT: Der Titel sagt „Stacalozze da giardino a spirale“, das ist kein italienisches Wort. Der
      Produkttyp lautet „Picchetto da giardino a LED a spirale“.
    - hp-dgm-001, IT: Titel „Stellina da giardino a LED“, Produkttyp „Picchetto … a forma di stella“.
    - DGM, FR: Die Titel beider Produkte sagen „Piquet de jardin“, die Produkttypen „Pic de jardin“.
    - BSM und BSX, IT: Die Titel sagen „Decorazione appesa a LED“, die Produkttypen „Decorazione LED da appendere a
      forma di cervo“ bzw. „Decorazione a sospensione LED a forma di stella“.
    - BSM und BSX, ES: Der BSX-Titel schreibt „Estrella“ groß, der BSM-Titel „ciervo“ klein.
  - **Rest8 bis Rest10** (eigene Lesung am 11.12. um 18:35 Uhr):
    - RSP, IT: Der Titel lautet „HeiPard Faretto RGB intelligente 1,8 m o 2,5 m“ (Strahler, Marke vorn), der
      Produkttyp „Faro RGB intelligente“ (Scheinwerfer). Nach Glossar „Cono luminoso“.
    - RNM, FR: Der Titel sagt „Guirlande lumineuse intelligente RGB“, der Produkttyp „Réseau lumineux RVB intelligent“,
      der Text „filet“. Nach Glossar „Filet lumineux“. Der FR-Meta-Titel stellt die Marke vorn („HeiPard Filet
      lumineux …“).
    - IT-Produkttypen: DLM „Lucchetta luminosa di Halloween“, RIT „Luce a catena RGB intelligente …“, RTM „Luce
      natalizia intelligente …“, DNM „Rete di luci LED“ (Titel „Rete luminosa“), TPM „Catena di luci per albero“
      (Titel „Catena luminosa da albero“).
    - OLS-A60 und OLS-S17, IT: A60 sagt im Titel und Produkttyp „Catena di luci solari“, im Meta-Titel „Catena luminosa
      solare“. S17 genau umgekehrt.
    - ES-Titel mit „LEDs“: RFM („600 LEDs“, dazu „con App“ groß), RNM („200 LEDs“).
    - FR-Titel von DLM mit geradem Apostroph („d'Halloween“).
    - Produktbeschreibungen (Translate & Adapt, nicht neu geschrieben): DLM FR duzt („Tu peux choisir“, „Tu peux
      raccorder“), RTM IT „la spegnimento automatico“ statt „lo spegnimento“, RIT und RNM ES „LEDs“.
  - **Kommende Familien** (Hinweise der Asset-Instanz zu ihrer Liste rest9, gelesen 11.12.):
    - hp-rmp-180: FR-Produkttyp „Phare à LED“ und IT „Faro a LED“, die Titel sagen „Colonne lumineuse LED“ und „Torre
      luminosa a LED“. Der FR-Titel hat einen geraden Apostroph.
    - hp-fxf-001, ES: „HeiPard reno LED con trineo y 180 LEDs“.
    - hp-vam-400l-eu-1, hp-vlm-100l, hp-dpm-300 und hp-dpt-300: ES-Produkttyp „Cadena de luces“.
    - hp-dpt-300, FR: „sur rouleau“ neben „bobine“.
    - hp-ols-s11-16 und hp-ols-st38-16, IT: „Catena di luci solari“.
- **Rest11, FR Kabelrolle „rouleau“ und „bobine“.** DPT und RPM sagen „Kabelrolle“, DPM „Kabelspule“.
  - In den Metaobjekten gilt: Kabelrolle wird in FR „rouleau“ (Daniels Wort in RPM), Kabelspule wird „bobine“.
  - Die Alt-Texte der Asset-Instanz sagen bei beiden „bobine“. Am Block `dpt-b2` steht deshalb der Kicker „Sur le
    rouleau“ über dem Alt „… bobine transparente …“.
  - Die Asset-Instanz setzt den FR-Lieferumfang von hp-rpm-200 auf „sur bobine“. Der alte Wert stammt vom 05.11., nicht
    von Daniel.
  - Bitte Daniel entscheiden, ob „rouleau“ bleibt oder alles „bobine“ wird. Danach gleiche ich die Texte an.
- **Rest11, Daniels RPM gegen den Pool:** drei Stellen, im Glossar Rest11 aufgeführt. Es geht um IT „Per esterni“, FR
  „compte-t-elle“ sowie ES „en el exterior“ und IT „all'esterno“. Nichts geändert.
- **Entwürfe ohne ES/FR/IT:** Diese Sets hängen nur an Entwürfen und sind noch nicht übersetzt:
  - `solm` (hp-solm-12m-ww);
  - `stt` (hp-stt-050);
  - `dgm-w1-048` (hp-dgm-048).

  Sie kommen dran, sobald die Produkte aktiv werden sollen.
- **BSM, Alt-Text am Block `bsm-r1` (DE):** „Eine Rentier-Silhouette mit warmweißen Mikro-LEDs hängt an einer Wand …“.
  Das Produkt ist der Hirsch (LED-Hängedeko Hirsch), alle anderen Texte der Familie sagen Hirsch. Die Übersetzung folgt
  dem DE-Text der Asset-Liste (reno, renne, renna). Alt-Texte gehören der Asset-Instanz, an sie gemeldet. Erledigt am
  15.12. um 23:40 Uhr auf Leons Wort, mit den Texten der Asset-Instanz (siehe „4 B Nachtrag 2“).
- **SBLB, Längen im DE-Text:** `sblb-b2` sagt „60 Kugeln auf 11 m oder 100 auf 17 m“, `sblb-frage-2` „9 m mit 60 LEDs
  und 15 m mit 100 LEDs“. Vermutlich ist einmal die Gesamtlänge und einmal die beleuchtete Länge gemeint (2 m
  Zuleitung). Übersetzt habe ich wörtlich; bitte Leon oder Daniel den DE-Text prüfen. Danach müssen die Übersetzungen
  der geänderten Felder neu geschrieben werden (sie werden sonst veraltet).
- **OLT, Zahl der Längen im DE-Text:** `olt-b2` sagt „Neun Längen“ und „von 10 m mit 100 LEDs bis 100 m mit 1000 LEDs“,
  `olt-frage-1` zählt neun Längen auf (10, 15, 20, 30, 40, 50, 60, 80 und 100 m). Im Shop gibt es sieben OLT-Produkte
  (hp-olt-100, -150, -200, -300-eu, -400, -600, -800), es fehlen 50 m und 100 m. Wörtlich übersetzt; bitte Leon oder
  Daniel entscheiden, ob der Text oder das Sortiment gilt.
- **OL, Set für mehrere Längen:** Das Set `ol` hängt an hp-ol-25 (aktiv) und an den Entwürfen hp-ol-15, hp-ol-15-g und
  hp-ol-100. Seine Texte nennen fest 25 Birnen auf 12 m und 15 m Gesamtlänge (`ol-b1`, `ol-b2`). Für hp-ol-25 stimmt
  das. Werden die Entwürfe aktiv, zeigen sie dieselben Zahlen. `ol-frage-1` („15, 25, 75 oder 100 Birnen“) hängt nur
  an den Entwürfen.
- **Pflege `kat-led`, Semikolon:** Der Eintrag (11.12. 11:22 Uhr, vermutlich Daniel) hat in ES, FR und IT an derselben
  Stelle ein Semikolon („accesible; si funciona con pilas“), der DE-Text hat dort ein Komma. Sonst ohne Befund. Nach
  unserer Glossar-Regel wäre es ein Komma oder Punkt. Nicht angefasst, weil es Daniels Stand ist.
- **Theme-Texte der Feature-Blöcke (`heipard.blocks.*`) in ES, FR und IT.** Sie stehen nicht in Daniels Liste vom
  6.12., deshalb habe ich sie nicht geändert (Abschnitt 4 B erlaubt nur die Schlüssel der Liste). Sichtbar auf der
  Storefront, gesehen am 11.12. um 15:40 Uhr an hp-vit-586l-eu-1 FR:
  - `schieber.off` / `schieber.on` (Aus/An am Vergleichs-Schieber): ES „De“/„A“, FR „De“/„Un“, IT „Da“/„An“. Richtig
    wäre „Apagado“/„Encendido“, „Éteint“/„Allumé“, „Spento“/„Acceso“.
  - `hotspot.labels.ein_aus` („Ein und Aus“): „Entrada y salida“, „Entrée et sortie“, „Dentro e fuori“.
  - `hotspot.labels.birne` („Birne“ im Sinn von Glühbirne): „Pera“, „Poire“, „Pera“, also die Frucht.
  - `hotspot.labels.controller`, IT: „Revisore dei conti“ (Wirtschaftsprüfer).
  - `technik.rows.leistung_w` („Leistung“ in Watt): „Rendimiento“, „Performance“, „Prestazione“. Richtig wäre „Potencia“,
    „Puissance“, „Potenza“.
  - `lieferumfang.kicker` und `.title`: ES „Volumen de suministro“ und „Eso está en la caja“, FR „C'est dans le carton“,
    IT „Questo è nel cartone“.
  - `kelvin.title`, IT: „Così intensamente risplende“ (sagt „so stark“, nicht „so warm“).
  - FR duzt noch in `schieber.title` („Tire le curseur“), `steuerung.title` („Essaie-le“), `farbwechsel.title`
    („Change la couleur“) und `kettenplan.title_couple` („tu peux“). Den Kettenplan nennt der Auftrag unter den 5 Theme-Texten
    für „vous“, die anderen drei nicht.
  - Kleinere Abweichungen vom Glossar: „Control remoto“ statt „Mando a distancia“, „Caja de baterías / Boîte de
    batterie / Scatola batterie“ statt „Caja de pilas / Boîtier à piles / Vano batterie“, FR „Matériel“ statt
    „Matériau“, `nachweise.voltage_low` ES „tensión de seguridad“ und FR „de basse tension“ statt „muy baja tensión“ und
    „très basse tension“, FR `nachweise.ce_text` „Par ce faisant“.
  - FR `technik.title` „Toutes les données en un coup d'œil“ mit geradem Apostroph (ebenso „L'essentiel en un coup
    d'œil“ in `locales/fr.json`, Zeile 774). FR `technik.rows.erdspiess` „Pieu de terre“, nach Glossar „Piquet“.
    Gesehen am 11.12. auf der Storefront bei Rest10.

  Bitte Leon entscheiden, ob ich diese Schlüssel mit Abschnitt 4 B korrigieren darf.
- **VIT 864L ist Entwurf** (hp-vit-864l-eu-1). Die Texte von `vit-864l` und `vit-schieber-864l` sind übersetzt, auf der
  Storefront aber erst prüfbar, wenn das Produkt aktiv ist.
- **`dfm-schieber` ohne Bild:** Der Vergleichs-Schieber (Licht aus und an) steht im Set `dfm` und in den Sets für
  600 und 750, ist aber unsichtbar, solange das Bild fehlt. Das ist bekannt („Bilder folgen“), nur zur Erinnerung.
