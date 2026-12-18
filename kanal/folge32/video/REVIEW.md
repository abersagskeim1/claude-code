# REVIEW – Folge 32 „Ein Kleber-Flop wird zum Haftnotiz-Zettel“ (Staffel 4)

- 39,9 s, 1080×1920, 30 fps, 1197 Frames, H.264 + AAC. 15 Szenen + Hintergrund (Kork-Pinnwand) + Klotz + Untertitel als Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (= `cat tools/gen-p1..p4.mjs`; `node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 39.9 33.8`, eigene Büro-Melodie G-Dur 118 bpm: Mallet-Melodie, gezupfter Bass, Shaker; neu: peel, pat, choir, wahwah; danach nur die im index.html benutzten WAVs behalten), `tools/master.sh`, `tools/thumb.mjs` („KLEBER- / FLOP?!“, 210 px). Prüfskripte aus Folge 31 übernommen (overlap, layout, platefit, lidcheck, bounds, cutcheck). CLI 0.10.46, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY / DO_NOT_TRACK), nichts hochgeladen.
- Eigene Grafiken (alle neu): Kork-Pinnwand mit Holzleiste und Reißzwecken; Kleber-Tube ohne Marke und Schrift (weiß, gelbes Band, blaue Kappe; staubige Variante); Holzständer mit drei Reagenzgläsern, Bläschen-Kleber mit aufsteigenden Kügelchen; Hantel mit Kraftstrichen; Haftzettel (gelb, rosa, blau, mint, orange, grau) mit Klebestreifen und umgebogener Ecke; Lupe mit Kleber-Kügelchen; Cartoon-Hand mit Ärmel (keine Person) zieht Zettel ab; Zettel mit gemaltem „?“; Tischkalender 1968 → 1974; Wandregal mit Spinnennetz und Staubflocken; Notenständer mit Notenblatt, singende Notenzeichen mit Gesicht (keine Personen); Gesangbuch dunkelrot mit Goldrahmen und Notensymbol (kein Kreuz), Papierstreifen; offenes Buch mit gelben Klebestreifen, Haken-Plakette; Kreidetafel auf Staffelei mit Daumen seitwärts/runter; Stadt-Silhouette, Hand (Ärmel, keine Person) verteilt Probe-Päckchen, die auf die Dächer fallen; 90-%-Balken mit 10 Tester-Zetteln (9 mit Haken); Ladenregal mit Markise und Zettelblöcken (ohne Marke); Restpapier-Stapel mit Schild „REST“; Zettel-Kommentarblase.
- Recht: kein 3M-/Post-it-Logo, keine Original-Verpackung, „Post-it“ nur im Titel/Beschreibung; keine Porträts (Silver/Fry nicht gezeigt, Chor nur als Noten); keine religiösen Symbole.
- Klotz-Gag (neu): ab 3,2 s klebt sich Klotz mit der Hand Zettel auf den Körper (9 Zettel, abwechselnd rechte/linke Hand; die Hand trägt den Zettel sichtbar auf einer geraden Bahn, drückt ihn an, Arm zurück; Vorder-Kopie des Arms über Körper und Zetteln), bis er fast bedeckt ist; 23,85 s („MAU“) zittert er, alle Zettel fallen aus dem Bild; 34,3 s (Pointe) flattert ein gelbes Blatt auf seine Stirn; 37,3 s greift die rechte Hand die Ecke, zieht es hoch ab und lässt es los, es fällt aus dem Bild (38,0 s); ab 38,8 s Frame-0-Gesicht, Loop 39,3 s. Klotz bleibt an seiner Position.

## Gemessen (nach dem letzten Render, Stand Nachbesserung 1)
- `hyperframes check`: ok, 0 Fehler. Warnungen: 2 Lint-Hinweise (Kompositionsgröße/-dichte), 1 Safe-Zone-Hinweis (Hook-Untertitel rechts bis x 919, Kanal-Zone x ≤ 1000 eingehalten), 5 „line_unread“ für die Kalender-Jahre 1969–1973 (gewollter Blätter-Effekt, je ~0,17 s; 1968 und 1974 stehen lang).
- overlap 40 px: keine Probleme (ganze Folge, jedes Frame; Zettel an Klotz nur in ihren EXEMPT-Fenstern aus `tools/klotz.json`).
- layout: 16/16 ok (keine Waisen; Schlagwortzeilen als KW-LINE; breiteste Tinte 869 px). platefit: 3/3 (Kalenderblatt 96 px, „90 %“ 96 px, „REST“ 96 px; Innenabstand ≥ 19 px). lidcheck: ok.
- bounds (jedes Frame): DOM x 85–996, Tinte x 88–995; Untertitel-Tinte x 104–973 / y 292–803.
- cutcheck: 0 Löcher an 14 Schnitten + Loop. Frame 0 vs. letztes Frame: mittleres Δ 0,44/255.
- Ton: −14,0 LUFS, True Peak −3,7 dBTP (an der AAC gemessen), Bild = Ton = 39,900 s.

## Nachbesserung 1 (Koordinator)
1. Kalender (14,9–15,3 s): Das 1974-Blatt bleibt bis zum Schnitt; Brett und Blatt blenden gemeinsam über 6 Frames aus (Opazität + Verkleinern), kein leerer grauer Kalender mehr.
2. Texte: „Sein Kollege singt / im CHOR.“ (Badge 1974), „Ihm fallen Zettel / aus dem / GESANGBUCH.“
3. Text 8,0 s: „Papier lässt sich / einfach wieder / ABZIEHEN.“ (6 Wörter → Tafel 2,3 → 2,7 s, Film 39,5 → 39,9 s).
4. Pointe: „Und warum GELB? / REST- / PAPIER!“ – GELB gelb (Lilita 100 px) in der Fließtextzeile, REST-/PAPIER! 200 px bleibt größte Schrift.
5. Stadt (25,5–28,2 s): keine Fallschirme mehr. Eine Hand mit Ärmel links verteilt vier Päckchen: jedes erscheint auf der Handfläche, die Hand wirft, es fällt im Bogen auf ein Dach, staucht kurz und bleibt liegen. Hand erscheint/geht nur per Opazität + Skalierung.
6. Laden (30,7–33,8 s): Blöcke kommen langsamer (bis 1,45 s), der letzte Block rutscht bei 2,1 s von rechts nach und schubst den Nachbarn; dazu ein leichter Zoom (1,00 → 1,03) über die ganze Szene. Regal dafür leicht verkleinert (Bildrand).

## Nachbesserung nach Sichtung (Kontaktbogen)
1. Zettel-Bahnen der Hände: zuerst Dreh-Interpolation des Arms → Hand schwang rechts aus dem Bild (bis x 1047). Jetzt gerade Bahnen (Wegpunkte), Arm folgt mit Drehung + Streckung; Zettel liegt anfangs in der Hand.
2. Zettel-Keyframes durch fromTo-Segmente ersetzt (Keyframe-Tweens zeichneten beim kalten Seek falsche Startwerte auf).
3. Kalenderblätter: nur das oberste Blatt sichtbar, das nächste erscheint erst, wenn das alte weg ist (vorher zwei Jahreszahlen übereinander).
4. Hand beim Abziehen: Silhouette war unlesbar → flache Cartoon-Hand mit Ärmel, größer.
5. Schild „REST“ war von einem flatternden Blatt verdeckt und zu nah an der Pointe → Schild nach links über den Stapel, Blätter umgesetzt.
6. Stadt-Silhouette und Ladenregal kleiner (zu nah an Klotz), Päckchen größer (Fallschirme in Nachbesserung 1 entfernt), Daumen auf der Tafel 1,5× größer, Haft-Zettel an Klotz größer (64 Einheiten, „fast bedeckt“).
7. Stirn-Zettel fällt nach dem Abziehen rechts am Körper herab statt vor dem Auge vorbei.
8. Textabweichungen vom Skript stehen in `../skript.md` (Abschnitt „Endwortlaut im Video“).
