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
| 1 | hp-blm-100-eu | zuleitung_m | 0,2 (2 Var.) | belegt | DE, alle 2 Varianten: Technik und Kettenplan 0,2 m | richtig |
| 2 | hp-blt-100-eu-1 | zuleitung_m | 0,3 (2) | belegt | alle 2: 0,3 m | richtig |
| 3 | hp-ctl-210-eu-1 | zuleitung_m | 3,0 (2) | belegt | alle 2: 3 m | richtig |
| 4 | hp-ctl-400-eu-1 | zuleitung_m | 3,0 (2) | belegt (beleuchtete Länge und Gesamtlänge seit 04.12. 12:33:59 gesetzt) | alle 2: 3 m | richtig |
| 5 | hp-dfm-400-eu-2 | zuleitung_m | 3,0 (6) | belegt | alle 6: 3 m | richtig |
| 6 | hp-dfm-750-eu | zuleitung_m | 3,0 (4) | belegt | alle 4: 3 m | richtig |
| 7 | hp-isl-360-eu | zuleitung_m | 5,0 (9) | belegt | alle 9: 5 m | richtig |
| 8 | hp-olg-300-eu | zuleitung_m | 3,0 (3) | belegt | alle 3: 3 m | richtig |
| 9 | hp-olt-300-eu | zuleitung_m | 3,0 (3) | belegt | alle 3: 3 m | richtig |
| 10 | hp-dpm-300 | zuleitung_m | 3,0 (8) | uneinheitlich (belegt, unsicher) | alle 8: 3 m | richtig |
| 11 | hp-dpt-300 | zuleitung_m | 3,0 (6) | belegt | alle 6: 3 m | richtig |
| 12 | hp-npt-210 | hoehe_m | 2,0 (3) | kein Registereintrag | alle 3: Höhe 2 m (Technik, Kachel); Kettenplan nur an Warmweiß, siehe Fall 30 | richtig |

## B) Wert nur am Produkt, die Varianten unterscheiden sich

Frage: Wirkt der eine Serienwert je Variante richtig?

| Nr. | Produkt | Feld | Produktwert | Unterschied der Varianten | Ist an der Storefront | Befund |
|---|---|---|---|---|---|---|
| 13 | hp-dct-200 | zuleitung_m | 3,0 | Größe 3x2, 3x3 | alle 6: Zuleitung 3 m | richtig, eine Zuleitung für beide Größen |
| 14 | hp-dct-200 | breite_m | 3,0 | Größe 3x2, 3x3 | alle 6: Breite 3 m | richtig, beide Größen sind 3 m breit |
| 15 | hp-dfm-600 | zuleitung_m | 3,0 | Länge 9 m, 18 m | alle 4: 3 m | richtig |
| 16 | hp-dlm-100h | zuleitung_m | 3,0 | Länge 10 m, 20 m | alle 2: 3 m | richtig |
| 17 | hp-isl-264 | zuleitung_m | 3,0 | Länge 3,38 m, 8,25 m | alle 6: 3 m | richtig |
| 18 | hp-rsp-180 | zuleitung_m | 5,0 | Höhe 1,8 m, 2,5 m | beide: Zuleitung 5 m (Technik), Kennzahl zeigt die Höhe | richtig |
| 19 | hp-ucp-200 | breite_m | 3,0 | Größe 3x2, 3x3 | alle 6: Breite 3 m | richtig, beide Größen 3 m breit |
| 20 | hp-uct-200-eu | breite_m | 3,0 | Größe 3x2, 3x3 | alle 6: Breite 3 m | richtig, beide Größen 3 m breit |
| 21 | hp-vlm-100l | zuleitung_m | 3,0 | Länge 10, 20, 30 m | alle 3: 3 m | richtig |
| 22 | hp-ols-s11-16 | zuleitung_m | 2,5 | Länge 7,5 m, 12,5 m | beide: 2,5 m | richtig |
| 23 | hp-ols-st38-16 | zuleitung_m | 2,5 | Länge 7,5 m, 12,5 m | beide: 2,5 m | richtig |
| 24 | hp-wwf-180 | zuleitung_m | 3,0 | Höhe 1,8 m, 2,1 m | beide: Zuleitung 3 m (Technik), Kennzahl zeigt die Höhe | richtig |

## C) Nur ein Teil der Varianten hat einen Wert, das Produkt ist leer

| Nr. | Produkt | Feld | Werte | Ist an der Storefront | Befund |
|---|---|---|---|---|---|
| 25 | hp-tpm-400-eu-1 | beleuchtete_laenge_m | 400 LEDs 2,0, 300 LEDs leer | 400 LEDs: 2 m; 300 LEDs: keine Angabe, Kettenplan fehlt ganz | fehlt an 300 LEDs |
| 26 | hp-tpm-400-eu-1 | gesamtlaenge_m | 400 LEDs 7,0, 300 LEDs leer | 400 LEDs: 7 m; 300 LEDs: keine Angabe | fehlt an 300 LEDs |
| 27 | hp-tpm-400-eu-1 | zuleitung_m | 400 LEDs 5,0, 300 LEDs leer | 400 LEDs: 5 m; 300 LEDs: keine Angabe | fehlt an 300 LEDs |
| 28 | hp-rpm-200 | beleuchtete_laenge_m | 20 m 20,0, 40 m leer | 20 m: 20 m; 40 m: keine beleuchtete Länge | fehlt an 40 m |
| 29 | hp-uct-200-eu | zuleitung_m | ein Teil der Varianten 3,0, der Rest leer | 3 x 2 m (4 Var.): 3 m; Kupferdraht 3 x 3 m Warmweiß und Kaltweiß: keine Zuleitung | fehlt an 2 Varianten |
| 30 | hp-npt-210 | breite_m | Warmweiß 3,0, Weiß und Multicolor leer | Warmweiß: Breite 3 m; Weiß und Multicolor: keine Breite, Kettenplan fehlt ganz | fehlt an Weiß und Multicolor |

## Ergebnis (Samstag, 05.12., 09:16 bis 09:22)

Gelesen an der Storefront, DE am Desktop, jede Variante einzeln über `?variant=` (95 Varianten der 25 Produkte):
Technik-Tabelle, Kettenplan, Kennzahl, Kacheln und Serienleiste. Die Werte sind Zahlen und hängen nicht an der Sprache.

- **Fälle 1 bis 24 richtig.** Der Wert steht an jeder Variante in der Technik-Tabelle und, wo es einen Kettenplan gibt,
  auch dort. In B passt der eine Wert zu jeder Variante (Breite 3 m bei 3 x 2 m und 3 x 3 m, gleiche Zuleitung bei
  allen Längen).
- **Fälle 25 bis 30: Wert fehlt** an den Varianten ohne eigenen Wert. Die Angabe fehlt an der Storefront dann ganz
  (kein Rückfall, weil das Produktfeld leer ist). An hp-tpm-400-eu-1 (300 LEDs) und hp-npt-210 (Weiß, Multicolor)
  entfällt dadurch der ganze Kettenplan.
- Diese sechs Fälle gingen um 09:35 an die Asset-Instanz, mit Seite, Sprache, Ist und Soll. Ein Soll-Wert ist nicht
  belegt, sie schreibt erst nach Leons Freigabe.

Hinweis der Asset-Instanz: Im Bericht A44 stand „12 und 18“. Dort sind B und C zusammen 18 Fälle.
