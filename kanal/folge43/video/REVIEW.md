# REVIEW – Folge 43 „Der Kartoffel-Trick des Alten Fritz“ (Staffel 5, Mythos-Check)

- 38,0 s, 1080×1920, 30 fps, 1140 Frames, H.264 + AAC. 15 Szenen plus die Frage-Szene mit Loop. Dazu Hintergrund (zwölf Looks, an den Schnitten umgeschaltet), Klotz und Untertitel als Sub-Kompositionen. Das Loop-Bild beginnt bei 37,4 s.
- Quellen: `tools/gen.mjs` (= `cat tools/gen-p1..p4.mjs`; `node tools/gen.mjs .`) und `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 38.0 30.1`).
  - Musik: eigene neue Melodie, ein kleines preußisches Hof-Menuett in G-Dur, 3/4 mit 132 bpm. Cembaloartiges Zupfen (Karplus-Strong), Laufbass, Querpfeifen-Melodie und leise Rührtrommel; kurze Pause vor der Pointe.
  - Neue Effekte: owl, tiptoe, stall (weicher „Bandstopp“ beim stockenden Daumen), sizzle, burble (Brunnen), potland, toss, mill. Es sind nur die 40 WAVs geblieben, die index.html benutzt.
  - Weitere Werkzeuge: `tools/master.sh` und `tools/thumb.mjs` („KÖNIGLICHE / KNOLLE?!“, 152 px, zwei gelbe Wörter; weder „KARTOFFEL“ noch „KÖNIG“ allein, also keine Wiederholung des Titels; verrät das Grab nicht; Motiv = Frame 0).
  - Werkzeuge, Prüfskripte, Klotz-Figur und Schrift stammen aus Folge 42. Prüfskripte unverändert übernommen (sie lesen `tools/klotz.json` mit den neuen EXEMPT-Fenstern für die Kartoffel).
  - CLI 0.10.46, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY / DO_NOT_TRACK), nichts hochgeladen.
- Eigene neue Grafiken, alle flach:
  - Preußisches Ackerland: Himmel, Hügel, perspektivische Ackerfurchen; Bockwindmühle mit Holzbock, Treppe, Steert und vier sich drehenden Gitterflügeln.
  - Kartoffelfeld: Kartoffelpflanzen mit Blättern und weiß-lila Blüten auf Erdhügeln; Kartoffeln regnen herab und landen mit Stauchung.
  - König: nur Silhouette im Profil mit Dreispitz, langem Rock, Stiefeln und Krückstock. Kein Gesicht, kein Porträt, keine Nachbildung eines Gemäldes. Bei „TRICK“ geht über ihm eine Glühbirne an.
  - Pergament mit Wellenrand, Eselsohr, Schreiblinien (kein echter Text), Unterschrift-Schnörkel und Schild „Befehl“; Wachssiegel mit Kartoffelblüte (kein Wappen); Federkiel und Tintenfass.
  - Bauern: drei Silhouetten mit verschränkten Armen und skeptischen Brauen (Hut bzw. Kopftuch), Heugabel steht senkrecht daneben (nur Werkzeug), „?“.
  - Wachposten: Silhouetten mit Dreispitz, Kreuzriemen, Hände hinter dem Rücken, keine Waffe. Sie stehen am Kartoffelfeld hinter einem Holzzaun.
  - Glänzende Kartoffel: goldene Kartoffel mit Facetten und Glanzsternen auf einem Steinsockel, drehende Strahlen, zwei staunende Bauern mit „!“.
  - Mondnacht: Mond, Sterne, dunkles Feld; Silhouette schleicht auf Zehenspitzen mit Sack (eine Kartoffel lugt heraus), eine Wache schaut weg.
  - „Klingt GENIAL. Aber …“: großer Daumen hoch (Emoji-Stil) mit Strahlen und hüpfenden Kartoffeln; bei „Aber …“ stockt alles, die Strahlen erlöschen, der Daumen kippt zur Seite, rotes „?“.
  - Leere Akte (aufgeklappte Mappe, leere Blätter), Lupe sucht, Staubwölkchen.
  - Zweigeteiltes Bild: grüne Karte mit Pergament und Haken | rote Karte mit Wachposten und „?“ (das „?“ kommt mit „Trick: LEGENDE.“).
  - Schlossgarten: einstöckiges Schloss mit grüner Kuppel auf Weinbergterrassen mit Glasnischen, Mitteltreppe, Kegelhecken, Springbrunnen, Kiesweg.
  - Grabplatte: schlichter liegender Stein mit Schild „Friedrich II.“, sieben Kartoffeln, zwei bunte Blumensträuße, Kegelhecken. Keine Kreuze, keine Totenköpfe.
  - Waage: halb grüner Haken, halb „?“, pendelt sich waagerecht ein.
  - Schluss: Pommes in roter Schachtel, Püree mit schmelzender Butter, Pellkartoffel mit Butter und Dampf, Kommentar-Blase.
  - Hook / Frame 0: Kartoffel auf Samtkissen mit Goldquasten auf Steinsockel hinter einer Samtkordel, Wachposten-Silhouette daneben, zwei „?“.
  - Keine Wappen, Adler oder Flaggen. Böden sind Furchen, Rasen, Kies oder Dielen, nirgends ein Schachbrett.
- Beschriftungen im Bild: nur „Friedrich II.“ (zweimal) und „Befehl“. Rote Badges „MYTHOS-CHECK 1756“ (Hook) und „1756“ (Befehl).
- Fürwörter: „Er will …“ und „Er erlässt …“ folgen direkt auf „König FRIEDRICH II.“; „Legende: Der König …“ nennt ihn beim Namen (statt „Er“ nach den Bauern); „Er lässt das Feld BEWACHEN“ folgt auf die Königs-Silhouette; „Auf Friedrichs Grab“ nennt ihn beim Namen, die Grabplatte trägt „Friedrich II.“.
- Klotz-Gag (neu):
  - Ab 5,1 s (KARTOFFELN!) hält seine sichtbare linke Hand (Arm-Kopie) eine Kartoffel, die ab dem ersten Frame in der Hand liegt und dort wächst. Er jongliert sie in kleinen Würfen (0,6 s) knapp über der Handfläche; die Hand federt mit, die Kartoffel dreht sich.
  - Bei „Trick: LEGENDE.“ (26,7 s) wirft er zu hoch: Sie fliegt über seinen Kopf und fällt hinter seinen Rücken (Kopie hinter dem Körper in einer Clipbox, die an der Fußlinie endet).
  - Bei „KARTOFFELN!“ (30,35 s) hebt er eine Kartoffel wie einen Pokal hoch (ab dem ersten Frame in der Hand), sie wackelt stolz.
  - Bei 35,9 s fällt sie ihm links neben dem Körper aus der Hand und rollt hinter ihm weg (hinter Körper und Füßen, rechts innerhalb des rechten Fußes abgeschnitten, kommt nie vor Gesicht oder Füße).
  - Ab 36,9 s zeigt er das Frame-0-Gesicht. Klotz bleibt an seiner Position, die Augen sind nie halb zu und nie verdeckt.

## Nachbesserungen nach Sichtung (Kontaktbogen per Read angesehen)
1. Grabplatte: Eine Kartoffel lag auf dem Schild „Friedrich II.“. Platte größer, Schild mittig oben, Kartoffeln links/rechts davon und in einer Reihe an der Vorderkante.
2. Klotz' Kartoffel war zu klein, um das Jonglieren zu erkennen: 76 → 100 Einheiten (87 × 65 px).
3. Hook: Lichthof und Wache waren zu nah am Hook-Text (36 px): Lichthof kleiner und tiefer, Wache 10 px tiefer.
4. TRICK: Strahlenkranz drehte sich beim Rotieren in den Text; kleiner, tiefer, nur 30°. König, Birne und Strahlen weiter links (Abstand zu Klotz' Kartoffel).
5. LEGENDE-Wurf: Die Kartoffel flog bis an die rote Karte; der Wurf geht jetzt nur knapp über seinen Kopf, die Karten sind 20 px kürzer.
6. Wurf zu weit nach rechts beim Wegrollen (DOM-Box > 1000 px): Rollziel 312 → 286 Einheiten, endet ungedreht.
7. GENIAL: Das erste Frame war fast leer (cutcheck: Loch bei 21,7 s). Daumen größer, Strahlen vom ersten Frame an voll, zwei hüpfende Kartoffeln dazu, die beim Stocken umkippen.
8. Kleinere Rand- und Abstandskorrekturen: Pflanzen, Zaun, Sockel, Kegelhecken, Blumen, Funkelsterne, Wache (bounds, overlap 40 px).

## Nachbesserung 1 (Koordinator, Feinschliff)
1. Namensschild „Friedrich II.“ (2,7–4,8 s) und Grabschild „Friedrich II.“ (30,1–32,5 s) bleiben bis zum Schnitt stehen und gehen mit dem Bild, statt mit der Texttafel auszublenden.
2. 30,1 s: „Auf Friedrichs / Grab liegen / KARTOFFELN!“ (statt „seinem“); KARTOFFELN! bleibt mit 150 px die größte Schrift.
3. 23,7 s: „KEINE.“ kommt 0,4 s nach „Beweise dafür?“ (lesbar noch 1,34 s, nötig 1,1 s).
4. Hook-Badge „MYTHOS-CHECK 1756“: Badge-Tinte x 105–974 (869 px ≤ 920). Das Badge ist kein Schild (`.plate`), sondern Teil der Hook-Tafel; platefit misst es deshalb nicht, layout prüft seine Tinte. Die zwei Badge-Wörter brauchen 0,35 s Lesezeit mehr, daher ist die Hook-Tafel 2,7 s statt 2,6 s lang. Alle späteren Schnitte liegen 0,1 s später, die Folge ist 38,0 s lang. Das Thumbnail wurde aus Frame 0 neu gerendert, mit demselben Motiv und wie vorher ohne Badge.

## Gemessen (nach der letzten Änderung; Render, Thumbnail und alle Prüfungen auf demselben Stand, ganze Folge)

| Prüfung | Ergebnis |
|---|---|
| hyperframes check | bestanden, 0 Fehler. Warnungen: Gruppen-Keyframes (gewollt synchron), Dateigröße/Dichte (Lint), Drehpunkt-Hinweis Klotz-Kartoffel (gewollt), Safe-Zone-Hinweis YouTube-Rand (Kanal-Zone x 80–1000 / y 280–1500 eingehalten) |
| overlap (40 px) | no problems (0–19 s und 19–38 s) |
| layout | captions ok, keine Waisen. Breiteste Tafel 908 px (Tinte). Schlagworte 140 px; schmaler nur, wo die Zeile sonst > 920 px wäre: SKEPTISCH. 126, HEIMLICH 112. Pointe KARTOFFELN! 150 px = größte Schrift (200 px wären 1196 px breit). Rote Badges „MYTHOS-CHECK 1756“ (Tinte x 105–974) und „1756“, Hook ab Frame 0 vollständig, max. 6 Wörter je Tafel |
| platefit | 3/3 (≥ 72 px; Innenabstand ≥ 14 px) |
| lidcheck | ok, kein Zwinkern, keine halb geschlossenen Lider |
| bounds (jedes Frame) | DOM x 80–997, Tinte x 84–993, Untertitel-Tinte x 82–995 / y 300–843 |
| cutcheck | 0 Löcher an 15 Schnitten + Loop (1140 Frames) |
| Loop | Frame 0 vs. letztes Frame: mittleres Δ 0,52/255, Helligkeit 64,03 / 64,03, kein Abdunkeln. Längster Stillstand 1 Frame |
| Ton | −14,0 LUFS, True Peak −4,2 dBTP (an der AAC gemessen), Bild = Ton = 38,000 s |
| SFX | 40 WAVs, alle benutzt, alle lokal synthetisiert |
