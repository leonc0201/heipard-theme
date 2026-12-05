# Teil U, Punkt 5: Menütest mit deutschen Namen (Samstag, 05.12.2026)

Stand: 10:00 Uhr. **Nichts ist live.** Leon wählt, erst dann ändere ich etwas.

## Aufbau des Tests

- Neues Menü „zz Menütest Punkt 5 (kann weg)“ (Handle `zz-menuetest-punkt-5`, ID 323642458445), gleicher Aufbau wie
  `main-menu`, nur die sechs Unterpunkte unter „Lichterketten“ mit deutschen Namen.
- Eigenes Vorschau-Theme #200475672909 „zz-vorschau Teil U Menütest Punkt 5 (kann weg)“, Kopie des Live-Themes. Darin
  zeigt `sections/header-group.json` auf das Testmenü. Sonst ist nichts geändert.
- Live-Theme, `main-menu` und die Kollektionen sind unverändert.

## Aufnahmen (DE, Cookie-Leiste geschlossen)

| Ansicht | jetzt (live) | neu (Vorschau) |
|---|---|---|
| Mega-Menü Desktop (1440 px) | `teilu-menuetest/jetzt_1_mega_desktop.png` | `teilu-menuetest/neu_1_mega_desktop.png` |
| Menü mobil (390 px), Lichterketten offen | `teilu-menuetest/jetzt_2_menue_mobil.png` | `teilu-menuetest/neu_2_menue_mobil.png` |
| Kollektionsseite `/collections/curtain` | `teilu-menuetest/jetzt_3_kollektion_desktop.png` | `teilu-menuetest/neu_3_kollektion_desktop.png` |

Die Kollektionsseite sieht in beiden Fassungen gleich aus („Curtain“). Der Titel der Seite ist der Kollektionstitel,
nicht der Menüname. Deutsch wird er erst mit der Liste unten.

## Passen die Namen zum Inhalt?

| Menüname neu | Kollektion (Handle) | Produkte | Passt? |
|---|---|---|---|
| Klassische Lichterketten | `led-string-lights` | 46 aktiv (+2 Entwurf) | **Nur zum Teil.** Die Mehrzahl sind einfarbige Ketten für drinnen und draußen, auch Glühbirnen-Ketten, Batterie-Ketten und Lichterschlauch. Drin liegen aber auch zwei Smart-Produkte („Smarte RGB-Baum-Lichterkette 2 m … Ring“, „Smarte RGB-Cluster-Lichterkette mit App, 9 m“), eine „Baum-Lichterkette mit Ring“ und Halloween. Die sind nicht „klassisch“. |
| Für den Weihnachtsbaum | `christmas-tree-lights` | 21 | Ja. |
| Lichtervorhänge | `curtain` | 8 | Ja. |
| Eisregen | `icicle` | 6 | Ja. |
| Cluster-Lichterketten | `cluster` | 3 | Ja. Die smarte RGB-Cluster-Lichterkette (9 m) liegt aber nicht hier, sondern in `led-string-lights`. |
| Lichternetze | `net` | 3 | Ja. |

**Mein Rat zu „Klassische Lichterketten“:** Entweder die zwei Baum-Ketten mit Ring nach „Für den Weihnachtsbaum“ und
die RGB-Cluster-Kette nach „Cluster“ zuordnen (Sortiment, Leons Wort), oder neutral „LED-Lichterketten“ nennen.

## Liste: deutscher Titel und SEO-Titel der sechs Kollektionen

Heute: Titel englisch, SEO-Titel und SEO-Beschreibung leer, deshalb zeigt DE z. B. „Curtain | HeiPard“. Das Theme
hängt „| HeiPard“ selbst an (`layout/theme.liquid`, Zeile 91), der SEO-Titel braucht die Marke also nicht.

| Handle | Titel heute | Titel DE (Vorschlag) | SEO-Titel DE (Vorschlag) | EN-Titel (Übersetzung) |
|---|---|---|---|---|
| `led-string-lights` | LED String Lights | Klassische Lichterketten *oder* LED-Lichterketten | LED-Lichterketten für innen und außen | LED String Lights |
| `christmas-tree-lights` | Christmas Tree Lights | Lichterketten für den Weihnachtsbaum | Lichterketten für den Weihnachtsbaum | Christmas Tree Lights |
| `curtain` | Curtain | Lichtervorhänge | LED-Lichtervorhänge für Fenster und Wand | Curtain Lights |
| `icicle` | Icicle | Eisregen-Lichterketten | Eisregen-Lichterketten für Dach und Fassade | Icicle Lights |
| `cluster` | Cluster | Cluster-Lichterketten | Cluster-Lichterketten mit dichten Lichtpunkten | Cluster Lights |
| `net` | Net | Lichternetze | LED-Lichternetze für Hecke und Busch | Net Lights |

- Beim Weihnachtsbaum und beim Eisregen weicht der Seitentitel vom Menünamen ab: „Für den Weihnachtsbaum“ und
  „Eisregen“ allein lesen sich als Überschrift einer Seite schwach. Im Menü bleiben die kurzen Namen.
- Alle SEO-Titel bleiben mit „ | HeiPard“ unter 60 Zeichen.
- Handles bleiben, Links und Filter ändern sich nicht.

## Was beim Live-Gang mit muss

1. **EN-Übersetzungen der Menüpunkte.** Im Testmenü zeigt EN die deutschen Namen, auch „View all Lichterketten“
   (live heißt der Oberpunkt auf EN „Fairy lights“). Vor dem Live-Gang setze ich für alle sieben Punkte die EN-Namen
   (Spalte EN oben, Oberpunkt „Fairy lights“). Geprüft 09:56 auf `/en` im Vorschau-Theme.
2. **EN-Titel der Kollektionen** als Übersetzung setzen, sonst zeigt EN den neuen deutschen Titel oder eine
   Maschinenübersetzung.
3. **ES, FR, IT:** Translate & Adapt füllt fehlende Übersetzungen selbst. Das ist Daniels Bereich, ich fasse dort
   nichts an und gebe ihm die Liste.
4. **Weg zum Live-Gang**, je nach Leons Wahl: entweder die sechs Titel in `main-menu` ändern (kein Theme-Eingriff),
   oder das Testmenü übernehmen. Ich rate zu ersterem.
5. Danach lösche ich das Testmenü. Das Vorschau-Theme #200475672909 löscht Leon (`themeDelete` ist für mich gesperrt).
