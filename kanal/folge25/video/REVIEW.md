# REVIEW – Folge 25 „Die erste Webcam filmte Kaffee“ (1991; Staffel 3)

- 38,5 s, 1080×1920, 30 fps, 1155 Frames, H.264 + AAC. 15 Szenen + Hintergrund + Klotz + Untertitel als Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (`node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 38.5 32.4`, eigene F-Dur-Melodie 104 bpm; neu: brew, click, knock, coin, clink, pour, drip, tvon, scan), `tools/master.sh`, `tools/thumb.mjs` („KAMERA FÜR / KAFFEE?!“, 154 px, Zeile ≤900 px), Prüfskripte wie Folge 24. Lilita One als Data-URI. CLI 0.10.34, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY=1).
- Recht: „CAMBRIDGE“, „eBay“, „DEUTSCHLAND“ nur als Lilita-Text auf Kanal-Plaketten (Creme/Gelb); „SPIEGEL ONLINE“ nur als Untertitel. Kein Logo, kein Wappen, keine Karte/Flagge (Pfeil + „DEUTSCHLAND“). Forscher = Tassen. Pixelbild und Kanne eigene Zeichnung.
- Texte: wie Skript, nur umbrochen; „Ist noch Kaffee da?“ → „Noch Kaffee da?“ (sonst 7 Wörter); „2001:“ als Datums-Badge (Zeile sonst 941 px). Hook: „Diese WEBCAM / filmte / nur KAFFEE.“ (jede andere Aufteilung Waise oder > 920 px).

## Gemessen (nach dem letzten Render)
- check ok (0 Fehler; Warnungen: Untertitel-Dichte, Dateilänge, Dreh-Drift Arm gewollt, Plattform-UI Hook).
- overlap 40 px: keine Treffer. layout 17/17 ok. platefit 4/4 (≥ 72 px, ≥ 18 px Innenabstand). lidcheck ok.
- bounds (jedes Frame): DOM x 81–999, Tinte x 80–999, Untertitel-Tinte x 90–991 / y 300–829.
- cutcheck 0 Löcher an 15 Schnitten + Loop, Frame 0 vs. letztes 0,40/255. −14,0 LUFS, −3,8 dBTP (AAC), 38,500 s Bild und Ton.
- Nachbesserung: Thumbnail „KAMERA FÜR / KAFFEE?!“; c14 „Für 3.350 Pfund.“ mit 3.350 als gelbes Lilita-Keyword (140 px, Punkt eigenes Element, Kontur), Zahl+Einheit in nowrap-Gruppe, gleiche Wortabstände; c07 „Die Labor-Monitore / zeigten das Bild.“ (die gewünschten Varianten wären >920 px bzw. hätten ein Waisenwort); Pfund-Stapel ab 30.6 s mit je 3 Münzen; Klotz trabt 7.4–9.35 s im 0.2-s-Takt mit Speed-Lines, Becher 120×108; Pappkamera ab 35.7 s 180×138, hellbeige mit dunkler Kontur und Glaslinse, beim Winken nach links versetzt (Augen frei).
