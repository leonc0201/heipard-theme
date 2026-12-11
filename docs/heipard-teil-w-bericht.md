# Teil W: Bericht

**Stand:** Freitag, 11.12.2026, 14:30 Uhr (deutsche Zeit). Abschnitt 2 und 3 erledigt und auf der Storefront geprüft.
Abschnitt 4 hat begonnen: Die Asset-Instanz hat gegen 14:18 Uhr freigegeben (Lauf w3, Translate & Adapt hat nichts
überschrieben). Erste Familie ist CTL.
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

## Befunde, nicht geändert

- **Menü „Momente > Camping & Unterwegs“** führt auf die Sammlung LED-Lichterketten (`led-string-lights`), nicht auf
  Camping. Die Kachel „Camping & Unterwegs“ der Startseite führt richtig auf `camping`. Menü-Ziele sind nicht Teil des
  Auftrags, bitte Leon entscheiden.
- **Startseite DE, Service-Kachel:** Im Template steht als Unterzeile noch „Mo. bis Fr., 9 bis 16 Uhr“. Angezeigt
  werden die richtigen Zeiten aus dem Sprachschlüssel, das Feld ist nur Altlast.
- **Apostrophe auf der Startseite:** FR hat in sechs bestehenden Werten den geraden Apostroph („S'allume“,
  „d'Allemagne“, „l'intérieur“, „qu'une“), IT im Saison-Text den typografischen („l’albero“). Das Glossar verlangt es
  umgekehrt. Nicht angefasst, weil sonst nichts an den Werten falsch ist.
- **FR Fuß:** „Entreprises: info@…“ ohne Leerzeichen vor dem Doppelpunkt. Gehört zu den Sprachdateien (Abschnitt 4 B).
- **IT-Produkttyp der CTL-Produkte** uneinheitlich („Catena di luci per albero“, „Catena di luci ad albero“,
  „Luccicante per alberi“), gemeldet von der Asset-Instanz. Kommt mit der CTL-Runde.
