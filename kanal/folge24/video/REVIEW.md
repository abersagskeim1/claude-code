# REVIEW – Folge 24 „Der große Mond-Schwindel“ (1835; Staffel 3)

- 37,2 s, 1080×1920, 30 fps, 1116 Frames, H.264 High + AAC. 15 Szenen + Hintergrund + Klotz + Untertitel als Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (`node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 37.2 28.4`, eigene D-Dur-Melodie 112 bpm, alle Effekte synthetisiert), `tools/master.sh`, `tools/thumb.mjs` („FLEDERMAUS- / MENSCHEN?!“, 140 px), Prüfskripte wie Folge 23. Lilita One + EB Garamond Bold (OFL) als Data-URI. CLI 0.10.28, Telemetrie aus.
- Recht: „THE SUN“ / „NEW YORK · 1835“ nur schwarze Serifenschrift auf vergilbtem Papier, kein roter Kasten, kein Logo; alles andere Blindzeilen/eigene Schraffur. Astronom = Zylinder, Reporter = Feder + Tintenfass, ohne Gesicht/Namen. Fledermaus-PERSON aufrecht (Kopf, Körper, Arme mit Händen, Beine, Flughaut Arm–Hüfte), braun-beige, freundlich, kein Emblem, kein Umhang, keine Zähne.
- Nachbesserung: „NEW YORK · 1835“ (72 px) unter jedem „THE SUN“ (Hook/Loop/Thumbnail, Zeitung, Banner, Klotz-Zeitung). Klotz' Zeitung 680×250 komplett auf dem Kopf. Pappflügel fallen unten aus dem Bild. Keine Sterne hinter dem Textblock. Untertitel: alter Text ist 0,07 s vor dem Schnitt weg, der neue startet 0,1 s davor (nie beide, nie leer).
- Texte (Sinn gleich): „Sechs Artikel. / Ab dem [25. August]“ (Datum als rote Plakette, sonst > 920 px), „Ein berühmter / Astronom sah / es angeblich.“ (Wunschreihenfolge gibt immer Waise oder > 920 px), „Menschen mit / FLEDERMAUS- / FLÜGELN!“ (Umbruch nur am Bindestrich; in einer Zeile ≥ 140 px = 1713 px; layout.mjs zählt die zweite Kompositum-Hälfte nicht als Waise), „Alles / ERFUNDEN – / vom Reporter!“ („von einem Reporter!“ 932 px; ERFUNDEN 165 px = größte Schrift), „Sein Teleskop / war RIESIG.“, „Der Astronom / ahnte nichts.“, „„Der große / Mond-Schwindel“ / heißt es heute.“

## Gemessen (nach dem letzten Render)
- check ok (0 Fehler; Warnungen: Untertitel-Dichte, Dreh-Drift Arme/Flügel gewollt, Safe-Zone Plattform-UI Hook/Kalender, line_unread „THE SUN“ im Loop = Hook-Bild).
- overlap 40 px: keine Treffer. layout 16/16 ok. platefit 9/9 (≥ 72 px, ≥ 26 px Innenabstand). lidcheck ok.
- bounds (jedes Frame): DOM x 80–992, Tinte x 82–995, Untertitel-Tinte x 86–993 / y 300–681.
- cutcheck 0 Löcher an 14 Schnitten + Loop, Frame 0 vs. letztes 0,37/255. −14,0 LUFS, −4,0 dBTP, 37,200 s (Bild und Ton).
