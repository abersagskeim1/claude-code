# REVIEW – Folge 26 „Nintendo verkaufte erst Spielkarten“ (1889; Staffel 3)

- 38,6 s, 1080×1920, 30 fps, 1158 Frames, H.264 + AAC. 17 Szenen + Hintergrund + Klotz + Untertitel als Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (`node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 38.6 32.8`, eigene D-Pentatonik-Melodie 100 bpm; neu: shuffle, block, horn, steam, crank, windchime, chime), `tools/master.sh`, `tools/thumb.mjs` („ERST NUR / KARTEN?!“, 200 px), Prüfskripte wie Folge 25 (layout.mjs: Schlagwort-Zeile „SPIELKARTEN.“ als KW-LINE erlaubt). Lilita One als Data-URI. CLI 0.10.38, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY=1).
- Recht: „Nintendo“, „GAME BOY“ nur als Untertitel; „KYOTO“, „TAXI“, „1889“, „1.000.000+“ als Kanal-Plaketten. Handkonsole eigenes graues Rechteck (drei runde Knöpfe in einer Reihe, Punkt-Lautsprecher, Pixel-Herz, kein Steuerkreuz, kein Schriftzug). Greifarm Stahl/Grün, Klotz' Arm Pappe. Eigene Blumen (Blüte, Ahorn, Gänseblümchen, Tulpe). Chef = Silhouette ohne Gesicht, Techniker = Handschuhe. Keine Flagge (roter Kreis mit gelbem Ring auf Nachtblau, von Karten verdeckt).
- Texte: wie Skript, nur umgestellt wo nötig: „HANAFUDA / heißen die Karten.“, „Das heißt: Karten / mit BLUMEN.“, „Maulbeer-Rinde / war das Material.“, „Eine Firma / für TAXIS!“, „Instant-REIS!“ (mit „Und“ 922 px), „1966“ als Datums-Badge, „Von einem / Techniker / der Fabrik.“, „Über / 1 MILLION / Mal verkauft!“.

## Gemessen (nach dem letzten Render)
- check ok (0 Fehler; Warnungen: Dateigröße/Dichte, Arm-Drehpunkt gewollt, Plattform-UI Hook/1889, „1.000.000+“ als „letzte Zeile“ fehlgedeutet).
- overlap 40 px: keine Treffer. layout 18/18 ok (Hook KW-LINE). platefit 4/4 (≥ 84 px Schrift, ≥ 13 px Innenabstand). lidcheck ok.
- bounds (jedes Frame): DOM x 87–993, Tinte x 94–997, Untertitel-Tinte x 86–991 / y 286–769.
- cutcheck 0 Löcher an 16 Schnitten + Loop, Frame 0 vs. letztes 0,30/255. −14,0 LUFS, −3,5 dBTP (AAC), 38,600 s Bild und Ton.
