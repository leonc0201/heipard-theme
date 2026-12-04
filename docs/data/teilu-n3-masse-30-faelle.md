# 30 Maß-Fälle zur Prüfung an der Storefront (Samstag, 05.12.2026)

Quelle: Asset-Instanz, Nachricht vom 04.12. 14:56, Werte je Variante in `reports/_work/a44_masse_plan.json` (Teil „melden“) im Asset-Repo.
Leons Entscheidung 3 zum dritten Nachtrag: Die Fälle werden in der Launch-Prüfung am Samstag an der Storefront angesehen. Gesetzt ist nichts.
Zurück an die Asset-Instanz gehen nur Fälle, in denen ein Wert falsch ist oder fehlt, mit Seite, Sprache, Ist und Soll. Die Asset-Instanz schreibt erst, wenn Leon einzelne Fälle freigibt.

Wo die Felder im Theme wirken (gelesen 04.12.):
- Kettenplan (`heipard-fb-kettenplan`): Variantenwert, sonst Produktwert (beleuchtete Länge, Zuleitung, Breite, Höhe, Gesamtlänge).
- Serienleiste (`heipard-fb-serienleiter`): beleuchtete Länge, sonst Gesamtlänge, sonst Höhe, je Variante oder Produkt.
- Kennzahl (`heipard-fb-kennzahl`): beleuchtete Länge, Gesamtlänge, Höhe, Breite und weitere.
- Technik-Tabelle: Samstag mit prüfen.

## A) Alle Varianten tragen denselben Wert, das Produktfeld ist leer

| Nr. | Produkt | Feld | Wert an den Varianten | Register | Ist an der Storefront | Befund |
|---|---|---|---|---|---|---|
| 1 | hp-blm-100-eu | zuleitung_m | 0,2 (2 Var.) | belegt | | |
| 2 | hp-blt-100-eu-1 | zuleitung_m | 0,3 (2) | belegt | | |
| 3 | hp-ctl-210-eu-1 | zuleitung_m | 3,0 (2) | belegt | | |
| 4 | hp-ctl-400-eu-1 | zuleitung_m | 3,0 (2) | belegt (beleuchtete Länge und Gesamtlänge seit 04.12. 12:33:59 gesetzt) | | |
| 5 | hp-dfm-400-eu-2 | zuleitung_m | 3,0 (6) | belegt | | |
| 6 | hp-dfm-750-eu | zuleitung_m | 3,0 (4) | belegt | | |
| 7 | hp-isl-360-eu | zuleitung_m | 5,0 (9) | belegt | | |
| 8 | hp-olg-300-eu | zuleitung_m | 3,0 (3) | belegt | | |
| 9 | hp-olt-300-eu | zuleitung_m | 3,0 (3) | belegt | | |
| 10 | hp-dpm-300 | zuleitung_m | 3,0 (8) | uneinheitlich (belegt, unsicher) | | |
| 11 | hp-dpt-300 | zuleitung_m | 3,0 (6) | belegt | | |
| 12 | hp-npt-210 | hoehe_m | 2,0 (3) | kein Registereintrag | | |

## B) Wert nur am Produkt, die Varianten unterscheiden sich

Frage: Wirkt der eine Serienwert je Variante richtig?

| Nr. | Produkt | Feld | Produktwert | Unterschied der Varianten | Ist an der Storefront | Befund |
|---|---|---|---|---|---|---|
| 13 | hp-dct-200 | zuleitung_m | 3,0 | Größe 3x2, 3x3 | | |
| 14 | hp-dct-200 | breite_m | 3,0 | Größe 3x2, 3x3 | | |
| 15 | hp-dfm-600 | zuleitung_m | 3,0 | Länge 9 m, 18 m | | |
| 16 | hp-dlm-100h | zuleitung_m | 3,0 | Länge 10 m, 20 m | | |
| 17 | hp-isl-264 | zuleitung_m | 3,0 | Länge 3,38 m, 8,25 m | | |
| 18 | hp-rsp-180 | zuleitung_m | 5,0 | Höhe 1,8 m, 2,5 m | | |
| 19 | hp-ucp-200 | breite_m | 3,0 | Größe 3x2, 3x3 | | |
| 20 | hp-uct-200-eu | breite_m | 3,0 | Größe 3x2, 3x3 | | |
| 21 | hp-vlm-100l | zuleitung_m | 3,0 | Länge 10, 20, 30 m | | |
| 22 | hp-ols-s11-16 | zuleitung_m | 2,5 | Länge 7,5 m, 12,5 m | | |
| 23 | hp-ols-st38-16 | zuleitung_m | 2,5 | Länge 7,5 m, 12,5 m | | |
| 24 | hp-wwf-180 | zuleitung_m | 3,0 | Höhe 1,8 m, 2,1 m | | |

## C) Nur ein Teil der Varianten hat einen Wert, das Produkt ist leer

| Nr. | Produkt | Feld | Werte | Ist an der Storefront | Befund |
|---|---|---|---|---|---|
| 25 | hp-tpm-400-eu-1 | beleuchtete_laenge_m | 400 LEDs 2,0, 300 LEDs leer | | |
| 26 | hp-tpm-400-eu-1 | gesamtlaenge_m | 400 LEDs 7,0, 300 LEDs leer | | |
| 27 | hp-tpm-400-eu-1 | zuleitung_m | 400 LEDs 5,0, 300 LEDs leer | | |
| 28 | hp-rpm-200 | beleuchtete_laenge_m | 20 m 20,0, 40 m leer | | |
| 29 | hp-uct-200-eu | zuleitung_m | ein Teil der Varianten 3,0, der Rest leer | | |
| 30 | hp-npt-210 | breite_m | Warmweiß 3,0, Weiß und Multicolor leer | | |

Hinweis der Asset-Instanz: Im Bericht A44 stand „12 und 18“. Dort sind B und C zusammen 18 Fälle.
