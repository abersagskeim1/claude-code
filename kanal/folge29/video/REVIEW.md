# REVIEW – Folge 29 „Pac-Man und die Pizza“ (Mythos-Check; Staffel 3)

- 36,6 s, 1080×1920, 30 fps, 1098 Frames, H.264 + AAC. 15 Szenen + Hintergrund + Klotz + Untertitel als Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (`node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 36.6 30.6`, eigener Swing in D-Dur 108 bpm, E-Piano/Bass/Shaker; neu: box, pencil, ping, plopp, slide, brush; keine Chip-/Arcade-Klänge), `tools/master.sh`, `tools/thumb.mjs` („NUR EINE / PIZZA?!“, 210 px), Prüfskripte wie Folge 28. CLI 0.10.46, Telemetrie aus.
- Recht: echte Pizza (Kruste, Soße, Käse, Salami, Basilikum), Lücke oben, Stück daneben; keine Spielfigur, keine Geister/Labyrinth/Punktreihen, Pac-Man/Puck-Man nur als Text in Lilita/Inter. 口 als eigenes SVG (drei Pinselstriche), rundet sich zum geschlossenen roten Ring. Hände ohne Gesicht. Zahlen im Bild nur 1980, 1986.
- Klotz-Gag: Pizzastück taucht neben ihm auf, er greift danach, es rutscht weg und fällt aus dem Bild; bei der Pointe springt es von unten zurück, er fängt es, beißt ab, Tomatensoßen-Bart; vor dem Loop fällt das Stück raus, Bart blendet aus, Frame-0-Pose.

## Gemessen (nach dem letzten Render)
- check ok (0 Fehler; Safe-Zone-Hinweise rechts/unten wie Folge 28). overlap 40 px: keine Treffer. layout 16/16 ok. platefit 4/4. lidcheck ok.
- bounds (jedes Frame): DOM x 87–995, Tinte x 84–995, Untertitel-Tinte x 92–973 / y 300–671.
- cutcheck 0 Löcher an 14 Schnitten + Loop, Frame 0 vs. letztes Δ 0,55/255. −14,0 LUFS, −4,0 dBTP (AAC), Bild = Ton = 36,600 s.

## Nachbesserung
- „Vor ihm: eine / ganze PIZZA.“, „Erster Name: / PUCK-MAN.“ (Variante mit „Spiel“ ergab eine Waise), „Die andere Hälfte: / ein japanisches / ZEICHEN!“ (c11 jetzt 2,7 s). „bedeutet“ und „Er macht / das Eckige RUND.“ verworfen (Waise bzw. 912 px Box/Tinte über 1000).
- PUCK-/PAC-MAN-Schilder und Pfeil bleiben bis zum Schnitt; Badge 1986 erst ab dem Schnitt. Halbring: gleiche Mitte und gleicher Außenradius wie die Pizzahälfte, kein grauer Innenbogen. 口 ohne die zwei kurzen Ansätze. Soßen-Bart klein, orange-rot mit drei Tupfern. Pizzastück fliegt unterhalb der Augen in die Hand.
