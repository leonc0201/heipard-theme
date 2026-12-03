# Fortführung der Liste für Daniel: Stellen nur auf Deutsch und Englisch (Teil T)

**Stand:** 03.12.2026 (deutsche Zeit). Schließt an `docs/data/teils-liste-daniel-es-fr-it.md` (Teil S) an.

**Für:** Daniel, zur Übersetzung nach Spanisch, Französisch und Italienisch (Pflicht vor dem Launch).

**Was hier steht:** Alles, was in Teil T im Shop neu geschrieben oder geändert wurde, dazu Funde auf ES, FR und IT zur
Durchsicht. Die genauen Werte DE und EN stehen in `docs/data/teilt-texte.csv`.

## Teil T (03.12.2026)

| Bereich | Stelle in Translate & Adapt | Umfang | Liste |
|---|---|---|---|
| Pflege-Text Camping-Lichterketten (Abschnitt 3) | Metaobjekte, Typ „HeiPard Installation & Pflege“, Eintrag **kat-camping**: Feld „text“ (3 Absätze) | neu, DE und EN gesetzt, ES/FR/IT leer | `teilt-texte.csv` |
| Pflege-Text Kunstbäume (Abschnitt 4) | Metaobjekte, Typ „HeiPard Installation & Pflege“, Eintrag **kat-kunstbaum**: Feld „text“ (2 Absätze) | neu, DE und EN gesetzt, ES/FR/IT leer | `teilt-texte.csv` |

Wo die Texte erscheinen: Block „Installation & Pflege“ an hp-cl-1-eu und hp-cl-2-eu (kat-camping) sowie an pec-150g
und pvc-150g (kat-kunstbaum). Solange ES/FR/IT leer sind, zeigen diese vier Seiten dort den deutschen Text.

## Hinweise

- **kat-kunstbaum** ist der bisherige Text von kat-weihnachtsbaum ohne die drei Satzteile zu den Lichtern. Gibt es
  für kat-weihnachtsbaum schon ES/FR/IT (dort am 03.12. als veraltet markiert), kannst du die Übersetzung von dort
  nehmen und die Licht-Satzteile streichen:
  1. „Die Lichter verbindest du an den Steckverbindungen zwischen den Segmenten.“
  2. „einmal einschalten und“
  3. „, die Lichter bleiben am Baum“
- **kat-camping** ist ein neuer Text. Kein Wert darin (keine Ladezeit, keine Kapazität, keine Laufzeit).
- Das Feld **„kategorie“** sieht nur der Admin, es erscheint nicht auf der Seite. Es braucht keine Übersetzung.
- **kat-weihnachtsbaum** (jetzt nur noch an hp-rsp-180) ist unverändert, ebenso kat-led.
- **hp-ol-s11-50 (gemeldet von der Asset-Instanz):** Die Beschreibung ist auf ES, FR und IT als veraltet markiert
  (`outdated: true`), der DE-Text wurde also nach der Übersetzung geändert. Die Seite zeigt dort bis zur Erneuerung
  die alte Übersetzung. Bitte gegen den aktuellen DE-Text erneuern.
