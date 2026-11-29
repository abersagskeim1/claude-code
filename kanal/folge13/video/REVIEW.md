# REVIEW – Folge 13 „Ein Hund als Bürgermeister“ (Staffel 2)

- 36,8 s, 1080×1920, 30 fps, 1104 Frames, H.264 + AAC. 14 Szenen + Hintergrund + Klotz + Untertitel als Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (`node tools/gen.mjs .`; prüft Lesezeit, ≤ 6 Wörter, Hook bis 1,0 s, doppelte IDs, schreibt `tools/cuts.txt`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 36.8 30.7`, Banjo-Groove + Effekte, selbst synthetisiert), `tools/master.sh`, `tools/thumb.mjs` („GEWÄHLT?!“), Prüfskripte overlap, layout, cutcheck, lidcheck, bounds (aus Folge 12). Lilita One als data-URI.
- Neu: Veranda eines Holzladens mit Wilbur (Schärpe, Mini-Zylinder, Konfetti im Grafikbereich), Abreißkalender 1998, Fluss mit Laden und Ortsschild RABBIT HASH, Rathaus mit Banner KEINE STADT, Wahlurne mit Pfoten-Plakaten (Pitbull-Porträt), Münze „$“ fällt in den Schlitz, Münzen fliegen zum HISTORISCHER VEREIN, Goofy (Mischling), Lucy Lou (Border Collie), Wilbur (Französische Bulldogge) auf Podest, Fallblatt-Zähler ÜBER 13.000 mit Stimmzettel-Regen darunter, Klotz-Plakat mit Zähler 1 und Steppenläufer, Stimmzettel mit einem Kreuz, leeres Podest mit Schärpe und „?“.
- Klotz-Gag: hält ab 25,15 s eigenes Plakat KLOTZ, zeigt bei „EINE“ auf sich, salutiert ab 33,85 s dem Hund. Position 700/1480, Lider immer offen; ab 36,2 s Gesicht, Arme und Requisiten im selben Frame wie Frame 0.
- Abweichungen vom Skript (gegen Waisen/Breite): „Dieser / BÜRGER- / MEISTER ist / ein Hund.“, „Seit 1998. / Wirklich wahr.“, „Der Ort: / Rabbit Hash / in Kentucky.“, „Jede Stimme / kostet / einen DOLLAR.“, „Erster / Bürgermeister: / Mischling Goofy.“, „Die ERSTE / Bürgermeisterin / kam später.“, „2020 dann: / Bulldogge Wilbur.“, „Genau EINE / Stimme. / Seine eigene.“, „Wen würdest du / Bürgermeister / werden lassen?“. Lucy-Lou-Zeilen bleiben zwei Einblendungen in einer Szene.

## Gemessen (nach dem letzten Render)
- check ok (Warnungen: Safe-Zones der Plattformen, Drehpunkt k-armL, Dichte). overlap 40 px: keine Treffer. layout: 16 Einblendungen ok, max. Breite 880. lidcheck ok.
- bounds: DOM x 85–1000, Grafik-Tinte x 86–999, Untertitel-Tinte x 96–979 / y 300–777. cutcheck: 0 Löcher an 13 Schnitten + Loop.
- Ton: −14,0 LUFS, True Peak −3,9 dBTP, Audio 36,800 s wie das Bild.
