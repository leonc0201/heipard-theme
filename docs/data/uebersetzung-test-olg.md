# Übersetzungstest OLG: ES, FR, IT

**Für:** Leon und Daniel. Teil V, Abschnitt 5.
**Stand:** 10.12.2026, 13:02 Uhr.

## Ergebnis in Kürze

- **Geschrieben:** 8 OLG-Produkte, 18 Metaobjekte, 55 Textfelder je Sprache, zusammen 165 Werte in ES, FR und IT.
  Geschrieben 12:41 bis 12:44 Uhr ohne Fehler, danach über die API gegengelesen: 165 von 165 gleich der Liste, keiner
  veraltet. Die Asset-Instanz hat das mit ihrer Lesung von 12:46 bis 12:49 Uhr unabhängig bestätigt. Sie fand genau diese 165
  Änderungen, sonst keine, und die Steuerwerte unverändert.
- **Storefront:** Alle 64 Seiten (8 Produkte, DE/ES/FR/IT, Desktop 1440 und mobil 390) haben dieselbe Blockfolge und
  Bildseite wie DE. Alle Soll-Texte stehen da, in der Feature-Sektion gibt es keinen deutschen Rest. Fragen,
  Pflege-Text, Kettenplan, Symbolleiste und Serienleiste sind vollständig. Galeriebilder der Asset-Liste: 34 von 34
  mit dem richtigen alt in jeder Sprache und Ansicht.
- **Dauer des Tests:** 7,5 Minuten vom Lesen bis zur Gegenlesung, 4,3 Minuten Storefront, dazu Auswertung und dieser
  Bericht.
- **Schätzung für alle 2.865 Felder:** rund 7,5 Stunden für ES, FR und IT zusammen, also etwa 2,5 Stunden je Sprache.
  Eine Sprache allein braucht knapp 6 Stunden. Einzelheiten unten.
- **Liste:** `docs/data/uebersetzung-test-olg.csv` (vor dem Schreiben committet, 5e090b5).
  **Rückweg:** `docs/data/uebersetzung-test-olg-rueckweg.json`.
  **Belege:** `docs/data/uebersetzung-test-olg-belege/`.

## Umfang

Produkte: hp-olg-100, hp-olg-200, hp-olg-300-eu, hp-olg-400, hp-olg-600 und hp-olg-800 (gemeinsames Set `olg`),
dazu hp-olg-200m und hp-olg-200w (je ein eigenes Set).

| Art | Metaobjekte | Felder je Sprache |
|---|---|---|
| Feature-Set (heading_kicker, heading) | 3 | 6 |
| Feature-Blöcke (kicker, title, body, alt) | 11 | 44 (kicker 9, title 11, body 11, alt 11) |
| Fragen aus `heipard.fragen` (frage, antwort) | 3 | 6 |
| Pflege-Text des ersten kat-Tags, `kat-christmas-tree-lights` (text) | 1 | 1 |
| **Summe** | **18** | **55** |

Die 6 automatischen Blöcke der Sets haben keine Textfelder und blieben unberührt.

## Regeln und Entscheidungen

- Aus dem DE übersetzt, nicht aus dem EN. Begriffe laut `docs/data/glossar-es-fr-it.md`.
  Beispiel: „Lichterkette“ steht in 18 DE-Feldern und heißt in allen 18 „guirnalda de luces“, „guirlande lumineuse“
  und „catena luminosa“.
- Anrede: ES tú, FR vous, IT tu (Glossar Abschnitt 1). Im Pflege-Text also „Accrochez“, nicht „Accroche“.
- Netzteil-Regel: OLG wird laut DE an eine Steckdose angeschlossen, also nur „toma de corriente“, „prise“ und
  „presa di corrente“. Die alte ES/FR/IT-Fassung des Pflege-Textes nannte ein Netzteil am Fuß des Baums, das DE nicht.
  Sie ist ersetzt.
- Die 11 alt-Felder der Blöcke tragen den Wortlaut der Asset-Liste (`reports/uebersetzung_test_olg_alt.csv` im
  Asset-Repo). So heißt dasselbe Bild in der Galerie und im Feature-Block gleich. Die begründeten Ausnahmen stehen im
  Glossar, Abschnitt 7.
- Jeder Wert ist mit dem DE-Digest registriert (translationsRegister), also nicht als veraltet markiert.
- In der CSV sind Zeilenumbrüche als Zeichenfolge `\n` geschrieben, im Shop steht ein echter Umbruch
  (Pflege-Text, Zeilen 163 bis 165).

## Prüfungen (Nachtrag 1, 5.2)

Vor dem Schreiben an allen 165 Werten, nach dem Schreiben an der API-Lesung:

| Prüfung | Ergebnis |
|---|---|
| Steuerwerte unverändert | ja. Laut Asset-Instanz: dramaturgie und familie je 476, ausfuehrung 48, alle gleich DE; Stromquelle 460 von 460 |
| gleiche Zahlen und Einheiten, Komma als Dezimalzeichen | 0 Funde |
| Platzhalter und HTML vollständig, Zeilenumbrüche gleich | 0 Funde |
| keine fremden Schriftzeichen, keine Gedankenstriche, kein deutscher Rest | 0 Funde |
| bekannte Maschinenfehler (OLG, RGB, RPM übersetzt, „Glace“, „Matériel“, „Bas-Rhin“) | 0 Funde |
| gleicher DE-Begriff, gleiche Übersetzung | ja, gleiche DE-Texte haben genau eine Übersetzung je Sprache |
| keine Zusage, die im DE nicht steht (Rückgabefrist, Garantie, Prüfung vor dem Versand) | 0 Funde |
| Anrede und Apostroph (FR vous und ’ mit Leerzeichen vor : ; ? !, IT gerades ') | 0 Funde |
| nach dem Schreiben: Ist gleich Soll, nicht veraltet, DE-Digest gleich | 165 von 165 |

Ob Translate & Adapt die Werte später überschreibt, prüft die Asset-Instanz mit ihrem Tageslauf am Freitag (der
nächste Lauf von Translate & Adapt ist gegen 21:20 Uhr).

## Beispiele: je 15 Zeilen pro Sprache

Ausgewählt über alle Feldarten: Set-Kopf, Kicker, Titel, Text, alt, Frage, Antwort und Pflege-Text.
¹ = Wortlaut der Asset-Liste.

### Spanisch (ES)

| Nr. | Metaobjekt, Feld | DE | ES |
|---|---|---|---|
| 1 | `olg` heading_kicker | LED-Lichterkette | Guirnalda de luces LED |
| 2 | `olg` heading | Licht für Baum, Haus und Garten | Luz para el árbol, la casa y el jardín |
| 3 | `olg-b1` kicker | Drinnen und draußen | Interior y exterior |
| 4 | `olg-b1` title | Vom Weihnachtsbaum bis zum Gartenzaun | Del árbol de Navidad a la valla del jardín |
| 5 | `olg-b1` body | Ob am Baum im Wohnzimmer oder am Zaun vor dem Haus, die Kette hängt dort, wo du sie brauchst. Nach IP44 ist sie gegen Spritzwasser geschützt. | Ya sea en el árbol del salón o en la valla delante de casa, la guirnalda cuelga donde la necesites. Con protección IP44, está protegida contra salpicaduras de agua. |
| 6 | `olg-b1` alt ¹ | LED-Lichterkette von HeiPard mit warmweißen Lichtpunkten in Bögen über einem verschneiten Gartenzaun bei Dämmerung. | Guirnalda de luces LED de HeiPard con puntos de luz blanco cálido en arcos sobre una valla nevada al anochecer. |
| 7 | `olg-b2` body | Nicht jeder Platz braucht gleich viele Lichtpunkte. Die Serie reicht von 100 bis 1000 LEDs. | No todos los rincones necesitan el mismo número de puntos de luz. La serie va de 100 a 1000 LED. |
| 8 | `olg-r1` title | Ruhig oder bewegt, ganz nach Laune | Fija o en movimiento, según te apetezca |
| 9 | `olg-r2` body | In lockeren Spiralen windet sich die Lichterkette um Stamm und untere Äste der Tanne im Vorgarten und leuchtet in die Dämmerung. | En espirales sueltas, la guirnalda de luces se enrolla alrededor del tronco y las ramas bajas del abeto del jardín delantero y brilla al anochecer. |
| 10 | `olg-r3` body | Die Lichterkette liegt auf der niedrigen Steinmauer und schlingt sich um den Torpfosten. So findet jeder in der Dämmerung den Eingang. | La guirnalda de luces descansa sobre el murete de piedra y se enrolla alrededor del poste de la puerta. Así todos encuentran la entrada al anochecer. |
| 11 | `olg-200m-b2` body | Eng um den Handlauf gewickelt, sitzen die Lichtpunkte dicht beieinander, in lockeren Bögen reichen sie weiter. Die Kette hat 200 LEDs. | Bien enrollados alrededor del pasamanos, los puntos de luz quedan muy juntos; en arcos sueltos llegan más lejos. La guirnalda tiene 200 LED. |
| 12 | `olg-frage-2` frage | Wie wird die Lichterkette mit Strom versorgt? | ¿Cómo se alimenta la guirnalda de luces? |
| 13 | `olg-frage-2` antwort | Sie wird an eine Steckdose angeschlossen. | Se conecta a una toma de corriente. |
| 14 | `olg-frage-3` antwort | Sie ist für innen und außen gedacht und nach IP44 gegen Spritzwasser geschützt. | Está pensada para interior y exterior y, con protección IP44, está protegida contra salpicaduras de agua. |
| 15 | `kat-christmas-tree-lights` text (1. Absatz) | Hänge die Kette von der Spitze aus nach unten, der Ring oder die Aufhängung kommt direkt an die Baumspitze, die Stränge fallen dann gleichmäßig über die Äste. Verteile sie so, dass die Zuleitung am Stamm nach unten läuft. | Cuelga la guirnalda desde la punta hacia abajo: el aro o el colgador va directamente en la punta del árbol y los hilos caen así de forma uniforme sobre las ramas. Distribúyelos de modo que el cable de alimentación baje por el tronco. |

### Französisch (FR)

| Nr. | Metaobjekt, Feld | DE | FR |
|---|---|---|---|
| 1 | `olg` heading_kicker | LED-Lichterkette | Guirlande lumineuse LED |
| 2 | `olg` heading | Licht für Baum, Haus und Garten | De la lumière pour le sapin, la maison et le jardin |
| 3 | `olg-b1` kicker | Drinnen und draußen | Intérieur et extérieur |
| 4 | `olg-b1` title | Vom Weihnachtsbaum bis zum Gartenzaun | Du sapin de Noël à la clôture du jardin |
| 5 | `olg-b1` body | Ob am Baum im Wohnzimmer oder am Zaun vor dem Haus, die Kette hängt dort, wo du sie brauchst. Nach IP44 ist sie gegen Spritzwasser geschützt. | Sur le sapin du salon ou sur la clôture devant la maison, la guirlande se place là où vous en avez besoin. Avec son indice IP44, elle est protégée contre les projections d’eau. |
| 6 | `olg-b1` alt ¹ | LED-Lichterkette von HeiPard mit warmweißen Lichtpunkten in Bögen über einem verschneiten Gartenzaun bei Dämmerung. | Guirlande lumineuse LED de HeiPard avec points lumineux blanc chaud en arcs au-dessus d’une clôture enneigée au crépuscule. |
| 7 | `olg-b2` body | Nicht jeder Platz braucht gleich viele Lichtpunkte. Die Serie reicht von 100 bis 1000 LEDs. | Tous les endroits n’ont pas besoin du même nombre de points lumineux. La série va de 100 à 1000 LED. |
| 8 | `olg-r1` title | Ruhig oder bewegt, ganz nach Laune | Fixe ou animée, selon votre humeur |
| 9 | `olg-r2` body | In lockeren Spiralen windet sich die Lichterkette um Stamm und untere Äste der Tanne im Vorgarten und leuchtet in die Dämmerung. | En spirales lâches, la guirlande lumineuse s’enroule autour du tronc et des branches basses du sapin dans le jardin devant la maison et brille dans le crépuscule. |
| 10 | `olg-r3` body | Die Lichterkette liegt auf der niedrigen Steinmauer und schlingt sich um den Torpfosten. So findet jeder in der Dämmerung den Eingang. | La guirlande lumineuse repose sur le muret en pierre et s’enroule autour du poteau du portail. Ainsi, chacun trouve l’entrée au crépuscule. |
| 11 | `olg-200m-b2` body | Eng um den Handlauf gewickelt, sitzen die Lichtpunkte dicht beieinander, in lockeren Bögen reichen sie weiter. Die Kette hat 200 LEDs. | Enroulés serrés autour de la main courante, les points lumineux sont rapprochés ; en arcs lâches, ils vont plus loin. La guirlande compte 200 LED. |
| 12 | `olg-frage-2` frage | Wie wird die Lichterkette mit Strom versorgt? | Comment la guirlande lumineuse est-elle alimentée ? |
| 13 | `olg-frage-2` antwort | Sie wird an eine Steckdose angeschlossen. | Elle se branche sur une prise. |
| 14 | `olg-frage-3` antwort | Sie ist für innen und außen gedacht und nach IP44 gegen Spritzwasser geschützt. | Elle est conçue pour intérieur et extérieur et, avec son indice IP44, protégée contre les projections d’eau. |
| 15 | `kat-christmas-tree-lights` text (1. Absatz) | Hänge die Kette von der Spitze aus nach unten, der Ring oder die Aufhängung kommt direkt an die Baumspitze, die Stränge fallen dann gleichmäßig über die Äste. Verteile sie so, dass die Zuleitung am Stamm nach unten läuft. | Accrochez la guirlande du haut vers le bas : l’anneau ou l’attache se place directement à la cime du sapin, et les brins retombent ensuite uniformément sur les branches. Répartissez-les de manière à ce que le câble d’alimentation descende le long du tronc. |

### Italienisch (IT)

| Nr. | Metaobjekt, Feld | DE | IT |
|---|---|---|---|
| 1 | `olg` heading_kicker | LED-Lichterkette | Catena luminosa LED |
| 2 | `olg` heading | Licht für Baum, Haus und Garten | Luce per l'albero, la casa e il giardino |
| 3 | `olg-b1` kicker | Drinnen und draußen | Interni ed esterni |
| 4 | `olg-b1` title | Vom Weihnachtsbaum bis zum Gartenzaun | Dall'albero di Natale alla recinzione del giardino |
| 5 | `olg-b1` body | Ob am Baum im Wohnzimmer oder am Zaun vor dem Haus, die Kette hängt dort, wo du sie brauchst. Nach IP44 ist sie gegen Spritzwasser geschützt. | Sull'albero in soggiorno o sulla recinzione davanti a casa, la catena si appende proprio dove ti serve. Con grado di protezione IP44, è protetta dagli schizzi d'acqua. |
| 6 | `olg-b1` alt ¹ | LED-Lichterkette von HeiPard mit warmweißen Lichtpunkten in Bögen über einem verschneiten Gartenzaun bei Dämmerung. | Catena luminosa LED di HeiPard con punti luce bianco caldo ad archi sopra una recinzione innevata al crepuscolo. |
| 7 | `olg-b2` body | Nicht jeder Platz braucht gleich viele Lichtpunkte. Die Serie reicht von 100 bis 1000 LEDs. | Non tutti gli spazi hanno bisogno dello stesso numero di punti luce. La serie va da 100 a 1000 LED. |
| 8 | `olg-r1` title | Ruhig oder bewegt, ganz nach Laune | Fissa o in movimento, secondo il tuo umore |
| 9 | `olg-r2` body | In lockeren Spiralen windet sich die Lichterkette um Stamm und untere Äste der Tanne im Vorgarten und leuchtet in die Dämmerung. | In morbide spirali, la catena luminosa si avvolge attorno al tronco e ai rami bassi dell'abete nel giardino davanti a casa e risplende nel crepuscolo. |
| 10 | `olg-r3` body | Die Lichterkette liegt auf der niedrigen Steinmauer und schlingt sich um den Torpfosten. So findet jeder in der Dämmerung den Eingang. | La catena luminosa poggia sul muretto in pietra e si avvolge attorno al pilastro del cancello. Così tutti trovano l'ingresso al crepuscolo. |
| 11 | `olg-200m-b2` body | Eng um den Handlauf gewickelt, sitzen die Lichtpunkte dicht beieinander, in lockeren Bögen reichen sie weiter. Die Kette hat 200 LEDs. | Avvolti stretti attorno al corrimano, i punti luce sono vicini tra loro; ad archi morbidi arrivano più lontano. La catena ha 200 LED. |
| 12 | `olg-frage-2` frage | Wie wird die Lichterkette mit Strom versorgt? | Come viene alimentata la catena luminosa? |
| 13 | `olg-frage-2` antwort | Sie wird an eine Steckdose angeschlossen. | Si collega a una presa di corrente. |
| 14 | `olg-frage-3` antwort | Sie ist für innen und außen gedacht und nach IP44 gegen Spritzwasser geschützt. | È pensata per interni ed esterni e, con grado di protezione IP44, è protetta dagli schizzi d'acqua. |
| 15 | `kat-christmas-tree-lights` text (1. Absatz) | Hänge die Kette von der Spitze aus nach unten, der Ring oder die Aufhängung kommt direkt an die Baumspitze, die Stränge fallen dann gleichmäßig über die Äste. Verteile sie so, dass die Zuleitung am Stamm nach unten läuft. | Appendi la catena dalla cima verso il basso: l'anello o il gancio va direttamente sulla punta dell'albero e i fili ricadono poi in modo uniforme sui rami. Distribuiscili in modo che il cavo di alimentazione scenda lungo il tronco. |

## Zahlen

| | DE | ES | FR | IT |
|---|---|---|---|---|
| Felder | 55 | 55 | 55 | 55 |
| davon selbst übersetzt | | 44 | 44 | 44 |
| davon aus der Asset-Liste (alt) | | 11 | 11 | 11 |
| verschiedene DE-Texte | 36 | | | |
| Wörter in allen 55 Feldern | 581 | 744 | 742 | 705 |
| Wörter der 36 verschiedenen DE-Texte | 430 | | | |

**Dauer** (alle drei Sprachen in einem Durchgang, Uhrzeiten aus dem Protokoll):

| Schritt | von bis | Dauer |
|---|---|---|
| Quellen lesen: Metaobjekte, Übersetzungsstand, Alt-Liste, Produktdaten, Glossar | 12:37:20 bis 12:38:56 | 1:36 |
| übersetzen ES, FR, IT | 12:38:56 bis 12:39:36 | 0:40 |
| Prüfungen vor dem Schreiben, Liste, Commit 5e090b5 | 12:39:36 bis 12:40:58 | 1:22 |
| Shop-Name prüfen, 18 Aufrufe translationsRegister | 12:40:59 bis 12:44:11 | 3:12 (10,6 s je Aufruf) |
| Gegenlesung über die API | 12:44:18 bis 12:44:47 | 0:29 |
| **Zwischensumme bis „geschrieben und geprüft“** | **12:37:20 bis 12:44:47** | **7:27** |
| Storefront, 64 Seiten | 12:53:42 bis 12:57:59 | 4:17 (4 s je Seite) |
| Auswertung, Belege, dieser Bericht | 12:58 bis 13:02 | 4 min (Tabellen und Entwurf entstanden schon während der Storefront-Läufe) |

Das Glossar war vorher fertig (Abgabe 10.12. mittags) und ist nicht mitgezählt. Ein erster Storefront-Lauf
(12:46 bis 12:51 Uhr) hatte nur die Zusatzblöcke gemessen, nicht die Feature-Blöcke. Er ist nicht mitgezählt. Seine
Galeriewerte stimmen mit dem zweiten Lauf überein.

## Storefront

Geprüft hinter dem Passwort, 8 Produkte, je `/`, `/es`, `/fr`, `/it`, Desktop 1440 und mobil 390, also 64 Seiten.
Lauf 12:53 bis 12:58 Uhr. Gemessen wurde die ganze Feature-Sektion (`[data-heipard-feature-section]`).

| Punkt | Ergebnis |
|---|---|
| Blockzahl und Folge wie DE | 64 von 64 (14 Blöcke bei den sechs Produkten mit Set `olg`, 12 bei 200m und 200w) |
| Bild links oder rechts wie DE | 64 von 64 |
| alle Soll-Texte (Kopf, Kicker, Titel, Text) sichtbar | 64 von 64 |
| alt der Feature-Bilder wie Liste | 64 von 64 |
| Fragen und Pflege-Text vollständig | 64 von 64 |
| kein deutscher Text in der Feature-Sektion (außer Eigennamen und Codes) | 48 von 48 Seiten in ES, FR, IT |
| Serienleiste wie DE | 64 von 64 (gleiche Zahl Links: 6, bei 300-eu 3) |
| Kettenplan und Symbolleiste (4 Symbole) wie DE | 64 von 64. Ein Zeitband hat OLG auch im DE nicht. |
| `lang` der Seite | 64 von 64 richtig |
| Galeriebilder der Asset-Liste: alt wie Liste | ES, FR, IT je 34 von 34, Desktop und mobil |

**Höhen gegenüber DE:**
- Feature-Blöcke: zwischen 7 % niedriger und 7 % höher.
- Kettenplan: bis 10 % höher.
- Fragen und Serienleiste: bis 8 % höher.
- Pflege-Text: bis 17 % höher (FR mobil, der längste Text).

Deutlich höher sind nur zwei Bereiche, deren Beschriftungen aus den Theme-Sprachtexten kommen:
- die Symbolleiste: mobil bis 33 %, am Desktop bis 28 % (IT), weil Beschriftungen wie „Modalità di illuminazione“
  zweizeilig werden;
- die Technik-Tabelle: mobil bis 30 %, weil die Bezeichnungen länger sind.

Das Layout bricht nirgends. Belege: `olg_hp-olg-200_*` und `olg_hp-olg-200m_*` in `uebersetzung-test-olg-belege/`.

## Schätzung für alle 2.865 Felder

Grundlage: die 2.865 Felder je Sprache in den Metaobjekten aus Daniels Schlussmessung vom 06.12. Das sind 623
Metaobjekte: 348 Feature-Blöcke, 71 Feature-Sets, 191 Fragen und 13 Pflege-Texte (Zählung heute, 12:55 Uhr).
Gerechnet mit den Zeiten aus dem Test:

| Schritt | Annahme aus dem Test | ES, FR, IT zusammen | nur eine Sprache |
|---|---|---|---|
| lesen, übersetzen, vorab prüfen, Liste | 3:38 für 55 Felder, also 4 s je Feld (drei Sprachen) | 3 h 10 min | 2 h 20 min |
| schreiben | 10,6 s je Metaobjekt, ein Aufruf trägt alle drei Sprachen | 1 h 50 min | 1 h 50 min |
| gegenlesen über die API | 29 s je 18 Metaobjekte | 17 min | 17 min |
| Storefront, 116 Produkte, Desktop und mobil | 4 s je Seite, DE als Vergleich | 1 h (928 Seiten) | 30 min (464 Seiten) |
| Auswertung und Bericht | | 1 h | 45 min |
| **Summe** | | **rund 7 h 20 min, also etwa 2,5 h je Sprache** | **rund 5 h 45 min** |

Was das heißt:
- Alle drei Sprachen in einem Durchgang sind deutlich günstiger. Schreiben und Gegenlesen fallen je Metaobjekt an,
  egal ob ein Aufruf eine oder drei Sprachen trägt.
- In Blöcken von etwa 18 Metaobjekten wie im Test sind das rund 35 Durchgänge. Realistisch sind das 2 Arbeitstage,
  weil zwischendurch Belege gesichert und Zwischenstände gemeldet werden.
- Einmalig kommen etwa 1 bis 2 Stunden dazu, um das Glossar für die übrigen Familien zu erweitern (Eisregen,
  Vorhänge, Solar, Camping, Fälle mit Netzteil oder Trafo).
- Nicht enthalten: Daniels Durchsicht der Stichproben und die 1.099 Alt-Texte an den Bildern (Sache der Asset-Instanz).
- Unsicher ist vor allem der erste Schritt. OLG hat kurze Texte und viele Wiederholungen (36 verschiedene DE-Texte auf
  55 Felder). Familien mit längeren Texten brauchen mehr Zeit.

## Befunde außerhalb des Tests

Nicht Teil der 55 Felder, beim Prüfen an der Storefront gesehen. Die ES/FR/IT-Sprachdateien des Themes ändere ich
nicht, Leon oder Daniel entscheiden:

- **FR duzt in 5 Theme-Texten**, sonst gilt „vous“ (`locales/fr.json`):
  - Kettenplan: „Voici le chemin de ta guirlande lumineuse“ und „Voici jusqu’à combien tu peux prolonger“;
  - Pflege-Überschrift: „Voici comment tu en garderas longtemps le plaisir“;
  - Versandhinweis: „… pour ton adresse …“;
  - Widerruf: „Tu peux te rétracter …“.
- **IT „catena di luci“** in zwei Theme-Texten (Kettenplan „Ecco come si sviluppa la tua catena di luci“,
  Serienleiste „Stessa catena di luci in una lunghezza diversa“), im Lieferumfang von hp-olg-200m
  („1 × Catena di luci LED“) und im Titel von hp-olg-100. Das Glossar und die übrigen Titel sagen „catena luminosa“.
- **IT Serienleiste „30 fino a 100 m“**: üblich wäre „da 30 a 100 m“ (Theme-Text `range`, auch `range_total`).

## Rückweg

`docs/data/uebersetzung-test-olg-rueckweg.json` enthält 18 Aufrufe translationsRemove, je Metaobjekt genau die
geschriebenen Schlüssel für es, fr und it. Danach sind die Felder leer. Translate & Adapt füllt dann vermutlich
maschinell nach.

Der Pflege-Text hatte vorher eine veraltete ES/FR/IT-Fassung (Netzteil am Fuß des Baums, FR mit „tu“).
translationsRemove stellt sie nicht wieder her. Sie steht in derselben Datei unter `pflege_vorher`.
