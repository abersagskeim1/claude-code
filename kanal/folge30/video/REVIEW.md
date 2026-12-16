# REVIEW – Folge 30 „Krake Paul tippt die WM“ (Staffel 3, Finale)

- 37,2 s, 1080×1920, 30 fps, 1116 Frames, H.264 + AAC. 16 Szenen + Hintergrund (Nacht-Aquarium) + Klotz + Untertitel als Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (= `cat tools/gen-p1..p4.mjs`; `node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 37.2 31.7`, eigene Insel-Melodie G-Dur 100 bpm, Marimba/Bass/Shaker; neu: blubb, splash, lid, tick, grumble, roll, stadium (synthetisch, weich), gulp, stempel), `tools/master.sh`, `tools/thumb.mjs` („8 VON 8?!“, 202 px). CLI 0.10.46, Telemetrie aus.
- Recht: eigene Comic-Krake (rotbraun, runder Kopf, große offene Augen, 8 eingerollte Arme mit Saugnäpfen), durchsichtige Boxen mit Muschel, Länder nur als Text-Schilder (DEUTSCHLAND/GEGNER/SPANIEN/ENGLAND), generischer Fußball, generischer Henkelpokal (keine Figuren, keine Weltkugel). Keine Flaggen, Wappen, Logos (FIFA/Sea Life). Zahlen im Bild nur 2010, 7, 8 von 8.
- Klotz-Gag: bindet sich acht Papp-Arme um (16,65 s), bei „8 von 8“ zwei Mini-Boxen, öffnet beide gleichzeitig, zwei Muscheln im Mund, schluckt sie (30,35 s); winkt am Ende (Papp-Arme + linker Arm); vor dem Loop fallen die Papp-Arme aus dem Bild, Frame-0-Pose.

## Gemessen (nach dem letzten Render)
- check ok (0 Fehler; Hinweise: Safe-Zone unten bei Schildern wie Folge 29, Deckel-Drehpunkt absichtlich am Scharnier). overlap 40 px: keine Treffer. layout 17/17 ok. platefit 13/13. lidcheck ok.
- bounds (jedes Frame): DOM x 84–998, Tinte x 80–999, Untertitel-Tinte x 86–993 / y 300–689.
- cutcheck 0 Löcher an 15 Schnitten + Loop, Frame 0 vs. letztes Δ 0,62/255. −14,0 LUFS, −4,0 dBTP (AAC), Bild = Ton = 37,200 s.

## Nachbesserung
- „Auch im Halbfinale:“ (Tinte bis x 75) → „Im Halbfinale: / SPANIEN!“. „Gegen England tippte er Deutschland.“ (DEUTSCHLAND. 140 px > 920) → „Paul tippt gegen / ENGLAND.“; „wieder“ in c11 gestrichen; „SPANIEN / wird Weltmeister!“ (WELTMEISTER! 140 px zu breit); „Wer tippt die / nächste WM?“.
- Papp-Gürtel unter den Mund verlegt (Muscheln sichtbar), Klotz winkt mit links (rechter Arm hätte x 1005 erreicht), Bälle/Blasen/Wasserlinie nach innen, Scheinwerfer im Finale entfernt (wirkten als graues V), Rosette weg vom 8. Feld.
