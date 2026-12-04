# Entwurf „Schnelle Hilfe“ für die Seite Hilfe & Kontakt

**Stand:** Freitag, 04.12.2026, deutsche Zeit. Teil U, Nachtrag 2, Abschnitt 5.3, Punkt 3.

**Regel aus dem Auftrag:** Nur was durch vorhandene Pflege-Texte (`heipard_pflege`, 13 Einträge) und Fragen
(`product_question`) belegt ist und für **jedes** aktive Produkt stimmt. Keine neuen Werte, keine Zusagen. Live geht nur,
was vollständig belegt ist. Bleibt kein Eintrag übrig, entfällt der Bereich.

**Grundlage:** die 13 Pflege-Einträge vom 04.12. (nach Teil U 3) und der Storefront-Lauf vom 03.12. über alle 116
aktiven Produkte (welche Blöcke jede Seite zeigt).

## Kandidaten

| Frage | Satz (Entwurf) | Quelle | stimmt für jedes Produkt? |
|---|---|---|---|
| Darf ich mein Produkt draußen verwenden? | „Ob dein Produkt draußen eingesetzt werden darf, steht in den Technischen Details unter Schutzart.“ | Schlusssatz in 9 von 13 Pflege-Einträgen (kat-led, kat-curtain, kat-cluster, kat-net, kat-icicle, kat-smart, kat-motif, kat-stringlights, kat-camping) | **nein.** Fehlt in kat-christmas-tree-lights, kat-solar, kat-weihnachtsbaum, kat-kunstbaum. 12 Produkte zeigen keine Schutzart (u. a. hp-ctl-210-eu-1, hp-ctl-400-eu-1, hp-rsp-180, pec-150g, pvc-150g, hp-bsm-002, beide SBLB, beide SCWL, hp-solm-12m-ww, hp-ols-a60-16-eu) |
| Wie reinige ich mein Produkt? | „Zum Reinigen genügt ein trockenes Tuch, vorher ausstecken oder ausschalten.“ | kat-led, kat-curtain, kat-cluster, kat-net, kat-smart, kat-weihnachtsbaum, kat-camping, kat-christmas-tree-lights | **nein.** kat-motif sagt „feuchtes Tuch“, kat-solar „Panel mit einem feuchten Tuch abwischen“, kat-stringlights „trockenes oder leicht feuchtes Tuch“, kat-icicle und kat-kunstbaum nennen keine Reinigung |
| Wie lagere ich mein Produkt? | „Lagere es nach der Saison trocken.“ | trockene Lagerung in 9 von 13 Einträgen (kat-led, kat-icicle, kat-solar, kat-smart, kat-weihnachtsbaum, kat-motif, kat-stringlights, kat-camping, kat-kunstbaum) | **nein.** kat-curtain, kat-christmas-tree-lights, kat-cluster und kat-net nennen für die Lagerung kein „trocken“ (dort bezieht sich „trocken“ auf Tuch oder Steckdose); die Art der Lagerung ist je Kategorie verschieden |
| Was ist im Lieferumfang? | „Was im Karton ist, steht auf der Seite deines Produkts unter Lieferumfang.“ | Frage „Was ist im Lieferumfang?“ an vielen Produkten, Block Lieferumfang | **nein.** hp-dgm-048 hat keinen Lieferumfang (Block fehlt) |
| Wo finde ich Hinweise zu Aufbau und Pflege? | „Auf der Seite deines Produkts im Abschnitt Installation & Pflege.“ | Block Installation & Pflege | **nein.** hp-bsm-002 zeigt keinen Pflege-Block (115 von 116) |
| Wo finde ich die technischen Daten? | „Auf der Seite deines Produkts unter Technische Details.“ | Block Technik an 116 von 116 Produkten | stimmt überall, ist aber ein Wegweiser und **nicht** durch Pflege-Texte oder Fragen belegt. Nicht live |

## Ergebnis

Kein Eintrag erfüllt die Regel vollständig. **Der Bereich „Schnelle Hilfe“ entfällt** auf der Seite. Der Einstieg
„Hilfe zu meinem Produkt“ führt stattdessen zur Produktsuche, die auf die Seite des Produkts springt (Abschnitt
Installation & Pflege, wo vorhanden). Dort stehen die geprüften Texte je Produkt.

**Was fehlt, steht in `docs/data/nach-tyler.md`:** häufigste Kundenfragen und Rücksendegründe je Familie, Anleitungen
als PDF.
