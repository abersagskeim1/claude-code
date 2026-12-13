# REVIEW – Folge 27 „War Napoleon wirklich klein?“ (Mythos-Check; Staffel 3)

- 34,7 s, 1080×1920, 30 fps, 1041 Frames, H.264 + AAC. 14 Szenen + Hintergrund + Klotz + Untertitel als Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (`node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 34.7 26.1`, eigene G-Dur-Melodie 104 bpm; neu: quill, clack, pin, wave, shrink, grow, fanfare2), `tools/master.sh`, `tools/thumb.mjs` („WIE GROSS / WIRKLICH?!“, 162 px), Prüfskripte wie Folge 26. Lilita One als Data-URI. CLI 0.10.41, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY=1, DO_NOT_TRACK=1).
- Darstellung: Napoleon nur als Zweispitz-Hut (goldene Kokarde, keine Flaggenfarben) bzw. Figur ohne Kopf/Gesicht, Karikaturist nur als Feder; Witzzeichnung eigen (riesiger Hut, winziger Mantel, Stiefel). Ärmelkanal = Welle zwischen zwei Küsten, keine Flaggen. Lineale ohne Ziffern; Abstände im echten Verhältnis (1 pouce = 1,066 inch). Zahlen im Bild nur „5 Fuß 2 Zoll“, „1803“, „etwa 1,69 m“.
- Texte umgestellt (Zeilenbreite/Waisen): „Frankreichs / berühmter Kaiser.“, „Klingt / WINZIG, oder?“, „Er malt ihn als / MINI-KAISER.“ (130 px), „FRANZÖSISCHES / Maß war das, / kein englisches!“ (120 px), „Welchen Mythos / hast du / GEGLAUBT?“. Pointe NORMAL 200 px.
- Klotz-Gag: misst sich (Lineal mit 3 großen Strichen), geknickt (Mundwinkel, Arm, Augen offen), Lineal kippt und fällt unten aus dem Bild; zur Pointe dreht er es auf die feine Skala, wird höher (nur scaleY), Papierhut landet auf dem Kopf; am Loop alles wie Frame 0.

## Gemessen (nach dem letzten Render)
- check ok (0 Fehler, nur Hinweise). overlap 40 px: keine Treffer. layout 15/15 ok. platefit 7/7. lidcheck ok.
- bounds (jedes Frame): DOM x 93–984, Tinte x 86–991, Untertitel-Tinte x 84–991 / y 282–689.
- cutcheck 0 Löcher an 13 Schnitten + Loop, Frame 0 vs. letztes 0,30/255. −14,0 LUFS, −4,0 dBTP (AAC), 34,700 s Bild und Ton.
