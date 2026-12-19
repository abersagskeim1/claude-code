# REVIEW – Folge 33 „Wombats machen Würfel“ (Staffel 4, Mythos-Check)

- 38,9 s, 1080×1920, 30 fps, 1167 Frames, H.264 + AAC. 15 Szenen + Hintergrund (australischer Busch bei Nacht) + Klotz + Untertitel als Sub-Kompositionen. Loop-Bild ab 38,3 s. (Stand Nachbesserung 1, siehe unten.)
- Quellen: `tools/gen.mjs` (= `cat tools/gen-p1..p4.mjs`; `node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 38.9 33.1`; eigene Busch-Nacht-Melodie A-Moll-Pentatonik 104 bpm: Mallet-Melodie, warmer tiefer Bordun, gezupfter Bass, Klanghölzer; neu: squeak (Ballon), pump, giggle (Pokal-Kichern aus Tönen, keine Stimme), jingle (Medaille); danach nur die im index.html benutzten WAVs behalten), `tools/master.sh`, `tools/thumb.mjs` („ECKIGER / KOT?!“, 210 px). Prüfskripte aus Folge 32 übernommen (overlap, layout, platefit, lidcheck, bounds, cutcheck). CLI 0.10.46, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY / DO_NOT_TRACK), nichts hochgeladen.
- Eigene Grafiken (alle neu): Busch bei Nacht (Sternenhimmel nur oben, Mondsichel, zwei Eukalyptus-Silhouetten, rote Erde mit Kieseln und Grasbüscheln); eigene Wombat-Figur (Seitenansicht, tiefer gedrungener Tonnen-Körper, breiter flacher fast eckiger Kopf direkt am Körper ohne Hals, keine helle Schnauze, große dunkle Nase direkt am Kopf, kleine Ohren seitlich hinten, Knopfauge, Stummelbeine; Varianten: winkt mit der Vorderpfote, schnuppert mit wackelnder Nase); saubere braune Cartoon-Würfel mit weichen runden Kanten (drei Brauntöne, Glanzlicht, winzige Sprenkel, keine Augen/Punkte, kein Dampf, keine Fliegen); weicher Klumpen und Kugel im selben Material; Zähler-Schild 1 → 100; Lineal (mm-Striche, ohne Ziffern) mit gelb markierten 2 cm und Doppelpfeil; kreisende Fragezeichen; S-förmige stilisierte Röhre (pfirsichfarbener Schlauch mit Querrippen und offenen Enden, kein Organ) mit Lupe; Handpumpe + langer blauer Modellier-Ballon in derselben pfirsichfarbenen gerippten Röhre; Röhre in Zonen (steif dunkel gerippt / weich hell, die weichen beulen sich aus, Dehn-Pfeile); Stein; generischer Pokal ohne Logo (Stern bzw. lachendes Gesicht), Lach-Striche; Siegerpodest; Schild „PHYSIK“; Tier-Silhouetten Koala, Schnabeltier, Känguru (#34407A, 4-px-Kontur) mit „?“; Mini-Medaille an rotem Band.
- Recht: kein Ig-Nobel-Logo, keine Porträts (Forschende nicht gezeigt), „Ig-Nobelpreis“ nur als Text. Nichts Ekliges, nichts Totes (verunglückte Versuchstiere werden weder erwähnt noch gezeigt).
- Klotz-Gag (neu): 5,0 s springt ein Würfel auf seine linke Hand, die Hand hebt ihn neben sein Gesicht (Vorderkopie des Arms, Würfel liegt sichtbar auf der Hand), Klotz schaut den Würfel an, ab 5,75 s erschrocken an sich herunter (er ist ja selbst ein Klotz), ein Schweißtropfen läuft; gleichzeitig schnuppert der Wombat mit Schnupper-Strichen in seine Richtung. 6,4 s lässt er los, der Würfel fällt aus dem Bild, der Arm geht zurück. 33,1–33,46 s (Pointe) kommt von oben eine Mini-Medaille am Band, ab dem ersten Frame als ganze Medaille sichtbar; sie rutscht hinter seinen Kopf, danach sieht man nur die kleine Bandschlaufe über dem Kopf und vorn ein kurzes V-Band mit der Scheibe weit unter dem Mund (≥ 29 px); ab 33,46 s grinst Klotz stolz. 36,9 s rutscht die Medaille ab und fällt aus dem Bild; ab 37,8 s Frame-0-Gesicht, Loop 38,3 s. Klotz bleibt an seiner Position, Augen nie halb zu.

## Gemessen (nach dem letzten Render, Stand Nachbesserung 1)
- `hyperframes check`: ok, 0 Fehler. Warnungen: 2 Lint-Hinweise (Dichte captions.html, Länge klotz.html), 1 rotation_pivot_drift am Klotz-Arm (gewollt: Arm dreht um die Schulter), 1 Safe-Zone-Hinweis YouTube rechts (Untertitel-Tinte bis x 995; Kanal-Zone x ≤ 1000 eingehalten, wie in den Vorfolgen).
- overlap 40 px: keine Probleme (ganze Folge, jedes Frame; Würfel an Klotz und beide Medaillen-Ebenen nur in ihren EXEMPT-Fenstern aus `tools/klotz.json`). overlap.mjs zählt einen Treffer erst, wenn er nach einem zweiten (kalten) Seek desselben Frames noch da ist – der Vorschau-Player malte bei sequentiellem Seek gelegentlich ein Frame der Klotz-Ebene mit veraltetem Stand (nicht reproduzierbar, im Render nicht vorhanden).
- layout: 17/17 ok (keine Waisen; breiteste Zeilen 902 px „100 WÜRFEL?!“ und „LUFTBALLONS auf!“, 912 px „REVIER-Zeichen.“). platefit: 2/2 (Zähler 150 px, „PHYSIK“ 80 px; Innenabstand ≥ 17 px). lidcheck: ok, kein Zwinkern.
- bounds (jedes Frame): DOM x 86–994, Tinte x 80–997; Untertitel-Tinte x 82–995 / y 300–779.
- cutcheck: 0 Löcher an 15 Schnitten + Loop. Frame 0 vs. letztes Frame: mittleres Δ 0,49/255.
- Ton: −14,0 LUFS, True Peak −4,0 dBTP (an der AAC gemessen), Bild = Ton = 38,900 s.
- Größte Schrift: „PHYSIK!“ 200 px (Pointe); Schlagworte 140 px („LUFTBALLONS“ 112 px, sonst > 920 px); „2 cm“ mit schmalem geschütztem Leerzeichen (U+202F, Einheit klein), „100“ Lilita 140 px.

## Nachbesserung 1 (Koordinator)
1. Wombat neu gezeichnet (sah wie ein Bärenjunges aus): tiefer, gedrungener Tonnen-Körper, breiter flacher, fast eckiger Kopf direkt am Körper (kein Hals), keine helle Schnauze, große breite dunkle Nase direkt am Kopf, kleine Ohren seitlich weiter hinten, kleines Knopfauge, kurze Stummelbeine. Gilt in allen Szenen (Hook, Winken, Schnuppern, Revier, Loop) und im Thumbnail.
2. Hook: „Dieses Tier macht / 100 WÜRFEL?!“ (Schlagwort-Zeile 902 px). Thumbnail-Text bleibt „ECKIGER / KOT?!“.
3. Medaille: kommt als ganze Medaille (Schlaufe, Band, Scheibe) von oben, rutscht hinter den Kopf; danach nur kurze Bandschlaufe über dem Kopf + kurzes V-Band vorn mit Scheibe ≥ 29 px unter dem Mund; kein Rahmen um den Körper mehr. Stolzes Grinsen ab der Landung (33,46 s).
4. Ballon-Röhre im selben Pfirsichton wie der Darm-Schlauch; beide mit Querrippen, der S-Schlauch mit offenen Enden (Schlauch, nicht Wurst/Wurm). Text „Sie blasen darin / LUFTBALLONS auf!“ (Tafel 2,0 → 2,4 s).
5. „Die Darmwand: / mal steif, / mal WEICH!“ (Tafel 2,4 → 2,7 s), Bild mit steifen und weichen Zonen bleibt.
6. „Würfel rollen / kaum WEG!“
7. „Den Ig-Nobelpreis / für Forschung zum / LACHEN.“ (Tafel 2,4 → 2,7 s); „PHYSIK!“ bleibt die größte Schrift.
8. Tier-Silhouetten heller (#34407A) mit 4-px-Kontur.
Film 37,9 → 38,9 s; Musik neu für die neue Länge erzeugt.

## Nachbesserung nach Sichtung (Kontaktbogen, erste Fassung)
1. Hook: „macht“ stand allein in der Zeile → „Dieses Tier macht / WÜRFEL?!“.
2. Winkender Wombat: die erhobene Pfote lag über dem Kopf und wirkte wie eine Maske → Pfote nach vorn unter der Schnauze, winkt auf und ab; Winke-Striche daneben.
3. Ballon-Szene: der weiße Kontur-Schatten (drop-shadow) machte die halbdurchsichtige Röhre undurchsichtig, der blaue Ballon war unsichtbar → Röhre ohne Schatten-Filter, weiße Außenkontur im SVG; Ballon jetzt deutlich sichtbar. Formen-Röhre deckend, Klumpen/Würfel darüber.
4. Zähler-Szene: im Schnitt-Frame 6,8 s fast leer (cutcheck: 2 Löcher) → Schild und erste Würfelreihe sind ab dem Schnitt-Frame da.
5. Fragen-Szene: die Silhouetten verschwanden 0,45 s vor dem Loop (fast leeres Bild) → sie gehen erst in den letzten 6 Frames, im Loop-Frame steht das Hook-Bild.
6. Würfel in Klotz' Hand größer (88 Einheiten), Blick nach unten deutlicher.
7. Rand/Abstand: Funkeln am linken Rand, Pumpe, Schnupper-Striche, Formen-Röhre und Würfel nach innen; Pokal „PREIS“ tiefer (war 23 px an der Untertitelzeile); Podest kleiner und links (Medaille kommt von oben).
8. Schild „PHYSIK“ 84 → 80 px (Innenabstand war 10 px).
9. Textabweichungen vom Skript stehen in `../skript.md` (Abschnitt „Endwortlaut im Video“).
