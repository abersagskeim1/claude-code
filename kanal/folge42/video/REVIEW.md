# REVIEW – Folge 42 „Tiere vor Gericht – die Ratten von Autun“ (Staffel 5)

- 38,3 s, 1080×1920, 30 fps, 1149 Frames, H.264 + AAC. 15 Szenen plus die Frage-Szene mit Loop. Dazu Hintergrund (neun Looks, an den Schnitten umgeschaltet), Klotz und Untertitel als Sub-Kompositionen. Das Loop-Bild beginnt bei 37,7 s.
- Quellen: `tools/gen.mjs` (= `cat tools/gen-p1..p4.mjs`; `node tools/gen.mjs .`) und `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 38.3 30.4`).
  - Musik: eigene neue Melodie, ein kleiner mittelalterlicher Tanz in D-dorisch mit 104 bpm. Gezupfte Laute (Karplus-Strong), Quint-Bordun, blockflötenartige Melodie und Tabor; kurze Pause vor der Pointe.
  - Neue Effekte: ratsq, munch, unroll, tremble, grr (Katze, leise und nicht bedrohlich), patter, wigpuff, tock. Es sind nur die 34 WAVs geblieben, die index.html benutzt.
  - Weitere Werkzeuge: `tools/master.sh` und `tools/thumb.mjs` („RATTEN- / PROZESS?!“, 176 px, ein gelbes Wort mit Bindestrich, ≠ Titel, verrät KATZEN nicht, Motiv = Frame 0).
  - Werkzeuge, Prüfskripte, Klotz-Figur und Schrift stammen aus Folge 41. Die Klotz-Figur hat einen neuen, versteckten Zeigefinger `k-fing` an der linken Hand und einen verlängerbaren linken Arm (`k-armLr`, `k-handL`).
  - CLI 0.10.46, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY / DO_NOT_TRACK), nichts hochgeladen.
- Eigene neue Grafiken, alle flach:
  - Ratten: niedliche Comic-Ratten (große Augen, rosa Ohren, kleiner Schwanz am Rand, nichts Ekliges), mit vollen Backen oder ängstlich.
  - Gericht: Richterhammer mit rundem Klotz, Pergament-Vorladung mit schlichtem Wachssiegel (Stern, kein Wappen), Gerichtssaal mit leerer Anklagebank, Richterpult, Richter-Silhouette (Kappe, Beffchen) und tickender Wanduhr. Der Hintergrund zeigt Bogenfenster, Holzvertäfelung und Dielenboden.
  - Figuren: Anwalts-Silhouette mit Robe, Beffchen und Barett (mit Buch bzw. erhobenem Zeigefinger), Ausrufer-Silhouette mit Federhut, Handglocke, Vorladung und Schallwellen vor dem Kirchturm.
  - Orte: Fachwerkstädtchen (vier Häuser, Kirchturm mit schwingender Glocke) mit Ortsschild „Autun“, Gerstenfeld, dessen Ähren nacheinander verschwinden, Karte mit acht Dörfern, Wegen und Fluss (nur drei Dörfer haben die Rolle, die anderen Ratten ein „?“), Weg vom Feld zum Gerichtsgebäude mit Pfotenspuren, Straße mit Warnschild (rotes Dreieck, gezeichnetes „!“).
  - Pointe: drei grimmige Katzen-Silhouetten auf warmen Bruchsteinmauern. Sie sitzen nur da, Schwanz und Blick bewegen sich, sie jagen nicht. Davor zittern Ratten.
  - Schluss: Akte, deren Deckel zuklappt, mit Staubwölkchen und Sandkörnern; Richterhammer mit Fragezeichen und Kommentarblase.
  - Böden sind Dielen, Kopfstein oder Feld, nirgends ein Schachbrett.
- Beschriftungen im Bild: nur „Autun“ (zweimal) und „Anklage“. Keine Jahreszahl außer dem Badge „1500er“.
- Fürwörter: „Also wird die Vorladung ÜBERALL verlesen“ nennt die Vorladung jetzt beim Namen; der Ausrufer hält sie (Pergament mit Siegel) hoch. „Sie bekommen sogar einen ANWALT“ folgt direkt auf „Ratten sollen vor GERICHT selbst erscheinen.“
- Klotz-Gag (neu):
  - Ab 12,0 s (ANWALT) hält seine sichtbare linke Hand (Arm-Kopie) vom ersten Frame an eine weiße Anwaltsperücke an der linken Locke. Die Perücke ist zuerst klein und steht senkrecht nach oben und außen, wächst beim Hochheben und kippt erst über Brauenhöhe waagerecht. Die Hand führt sie über den Kopf und setzt sie oberhalb der Brauen auf; die Locken hängen seitlich neben dem Gesicht, nie über den Augen.
  - Bei „Der Anwalt sagt:“ (16,4–18,6 s) hebt er wie der Anwalt einen Arm mit Zeigefinger: jetzt den linken (freie Bildseite), der Arm ist dabei 20 % länger (84 → 101 Einheiten), der Zeigefinger ist länger, heller und weiß umrandet und wackelt kurz.
  - Bei „KATZEN!“ (30,7 s) springt eine Mini-Ratte hinter seinem Rücken hoch, lugt über seine Schulter und zittert.
  - Bei 36,4 s hüpft die Perücke vom Kopf und fällt hinter ihm aus dem Bild (Kopie hinter dem Körper, an der Fußlinie abgeschnitten). Die Mini-Ratte sinkt hinter ihm weg.
  - Ab 37,2 s zeigt er das Frame-0-Gesicht. Klotz bleibt an seiner Position, die Augen sind nie halb zu und nie verdeckt.

## Nachbesserungen nach Sichtung (Kontaktbogen per Read angesehen)
1. Der Richter war fast ganz vom Pult verdeckt: Pult kleiner und tiefer gesetzt, Kopf und Schultern sind jetzt sichtbar.
2. Karte: Eine Dorf-Rolle lag über dem Schild „Autun“. Zwei Dörfer wurden verschoben, das Schild ist schmaler und liegt obenauf.
3. Hook: Das Fragezeichen der linken Ratte lag auf dem Siegel. Es steht jetzt links, das Pergament ist kleiner. Hook-Grafiken 35–45 px tiefer gesetzt, weil das Overlap-Skript sie zu nah am Hook-Text fand. Der Hammer ruht waagerecht und senkt sich zum Klopfen.
4. Akte: Der offene Deckel war unsichtbar (nur Papier zu sehen). Die Akte ist neu gezeichnet: Der offene Deckel liegt links und klappt über die Papiere.
5. Gerichtssaal-Fenster waren graue Flecken: jetzt Bogenfenster mit Sprossen.
6. Klotz-Zeigefinger: Der Arm war zuerst hinter dem Kopf versteckt, danach ragte die Hand beim Hochschwingen über x 1000 (bounds). (Überholt durch Nachbesserung 1: jetzt zeigt der linke Arm.)
7. „AUTUN.“ 130 px (Tinte lag bei x 79) und Schild „Anklage“ höher (Innenabstand unten 10 → 18 px).

## Nachbesserung 1 (Koordinator, Feinschliff)
1. 20,9 s: „Also wird / die Vorladung / ÜBERALL verlesen.“ (statt „Also wird sie …“). „Also wird die Vorladung“ in einer Zeile wäre 1110 px, daher drei Zeilen; ÜBERALL 110 px, Zeile 890 px. Mit 6 Wörtern braucht die Tafel 2,1 s Lesezeit, sie dauert jetzt 2,7 s.
2. Ausgleich dafür 23,6 s (vorher 23,2 s): „Die Ratten? / Wieder NICHT da!“ ohne „Und“ (5 Wörter, 2,3 s Tafel). Alle späteren Schnitte (25,9 / 28,6 / 30,4 …) und der Loop bleiben, wo sie waren.
3. 30,4 s: „Draußen lauern / KATZEN!“; KATZEN! bleibt mit 200 px die größte Schrift.
4. 9,0 s: nur ein gelbes Schlagwort: „Ratten sollen / vor GERICHT / selbst erscheinen.“, „erscheinen.“ weiß. „vor GERICHT erscheinen.“ passt in keine Zeile ≤ 920 px, und „erscheinen.“ allein wäre eine Waise. Deshalb steht „selbst“ davor; „Die“ fällt weg, damit es bei 6 Wörtern bleibt.
5. 12,0 s: Die Perücke ist ab dem ersten Frame in der Hand (vorher erst ab 12,3 s). Sie ist um die gehaltene Locke gedreht und skaliert, sodass sie nie frei schwebt und nie übers Gesicht läuft; der Weg der Hand führt außen links vorbei. Der „Plopp“ liegt jetzt bei 12,0 s.
6. 16,5–18,5 s: Der Zeigearm ist rund 20 % länger, der Finger ist deutlich abgesetzt (58 statt 38 Einheiten, hell mit weißem Rand und Nagel). Rechts wäre er so über x 1000 gekommen (Messung 1014 px). Er zeigt deshalb mit dem linken Arm schräg nach oben, die Augen bleiben frei; bounds DOM max. 1000 px, Tinte 997 px.
7. Thumbnail unverändert, Frame 0 ist gleich geblieben.

## Gemessen (nach Nachbesserung 1; Render, Thumbnail und alle Prüfungen auf demselben Stand, ganze Folge)

| Prüfung | Ergebnis |
|---|---|
| hyperframes check --no-cache | bestanden, 0 Fehler. Warnungen: Gruppen-Keyframes (gewollt synchron), Dateigröße/Dichte (Lint), Drehpunkt-Hinweis Klotz-Arm (Schulter, gewollt), Safe-Zone-Hinweis YouTube-Rand beim Hook (Kanal-Zone x 80–1000 / y 280–1500 eingehalten), line_unread für das Kartenschild „Autun“ (keine Schlusszeile) |
| overlap (40 px) | no problems (0–19,2 s und 19,2–38,3 s) |
| layout | captions ok, keine Waisen. Breiteste Tafel 906 px. Schlagworte 140 px; schmaler nur, wo die Zeile sonst > 920 px wäre: AUTUN. 130, VORLADUNG … 132, ÜBERALL 110, NICHT 128. GEFÄHRLICH! 150 px, Pointe KATZEN! 200 px = größte Schrift. Rotes Badge „1500er“ über dem Hook, Hook ab Frame 0 vollständig, max. 6 Wörter je Tafel |
| platefit | 3/3 (≥ 72 px; Innenabstand ≥ 16 px) |
| lidcheck | ok, kein Zwinkern, keine halb geschlossenen Lider |
| bounds (jedes Frame) | DOM x 86–1000, Tinte x 84–997, Untertitel-Tinte x 82–995 / y 282–811 |
| cutcheck | 0 Löcher an 15 Schnitten + Loop |
| Loop | Frame 0 vs. letztes Frame: mittleres Δ 0,24/255, kein Abdunkeln. Längster Stillstand 3 Frames |
| Ton | −14,0 LUFS, True Peak −4,0 dBTP (an der AAC gemessen), Bild = Ton = 38,300 s |
| SFX | 34 WAVs, alle benutzt, alle lokal synthetisiert |
