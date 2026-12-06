# REVIEW – Folge 20 „Caligulas Pferd – Konsul?“ (Staffelfinale Staffel 2, Mythos-Check)

- 38,6 s, 1080×1920, 30 fps, 1158 Frames, H.264 + AAC. 16 Szenen + Hintergrund + Klotz + Untertitel als Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (`node tools/gen.mjs .`; prüft Lesezeit, ≤ 6 Wörter, Hook bis 1,0 s, doppelte IDs, schreibt `tools/cuts.txt`, `tools/klotz.json`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 38.6 27.8`, eigener Marsch in F-Dur, 96 bpm, alle Effekte synthetisiert), `tools/master.sh`, `tools/thumb.mjs` („KONSUL / WIEHER?!“), Prüfskripte overlap (neu: Lorbeer `k-lor` in [35,9; 38,0) von Klotz UND den Szenengrafiken ausgenommen, nie von den Untertiteln), layout, cutcheck, lidcheck, bounds (jedes Frame), platefit (inkl. Klotz-Requisite). Lilita One als Data-URI.
- Neu: Säulen, Tempelfront, Kalender-Rolle, Cartoon-Pferd (Lorbeer, Ein-Auge-Zwinkern), Senatsstuhl, Kaiser nur als Symbol (goldener Lorbeer + Zepter), Schild INCITATUS, Marmorstall, Elfenbein-Krippe, Purpurdecke + Edelstein-Halsband, Schriftrolle mit Feder, Senatoren als Togen ohne Gesicht, Podest KONSUL, Stempel FAKT-CHECK, Rollen SUETON / CASSIUS DIO mit gestricheltem Plan, Urkunde mit Stempel NIE, Lupe, Kommentar-Karte; Mosaikband im Boden.
- Klotz-Gag: Mini-Toga die ganze Folge; bei 18,65 s meldet er sich für den Senat (Arm hoch, dreht hinter dem Körper hoch); bei 35,9 s wirft ihm das Pferd seinen Lorbeer zu, ab 36,5 s trägt er ihn; bei 38,0 s alles weg, Schockpose wie Frame 0.
- Abweichungen vom Skript (Sinn gleich): „Antikes Rom, vor / fast 2.000 Jahren.“, „Name: Incitatus.“ (eine Zeile), „Angeblich: / ein Stall / aus MARMOR.“, „Purpurdecken, / ein Halsband / mit JUWELEN.“, „KONSUL will er / das Pferd machen.“, „FAKT-CHECK: / Aber stimmt das?“, „Viele Historiker / glauben aber:“, „Wen machst du / zum CHEF?“. Pointe „NIE.“ 250 px (größte Schrift; Stempel-NIE 200 px).

## Runde 2 (Prüfung)
- Lorbeer am Kopf (Pferd, Klotz) neu: flacher Ring quer über die Stirn, Blätter seitlich, Ohren höher und deutlich getrennt (Gruppe mit Transform innen, damit die GSAP-Bewegung das Translate nicht überschreibt).
- Hook: Datums-Badge „Vor fast 2.000 Jahren“ (rot, 80 px) über „Ein PFERD in / der Regierung?!“, Hook 3,3 s (Badge-Wörter zählen zur Lesezeit); c02 „Im antiken ROM.“ (1,9 s).
- Fließtext 89 px mit +1,5 % Laufweite; „Konsul wurde / das Pferd NIE.“ (Pointe 205 px, Stempel-NIE 180 px). „Viele Historiker / glauben aber:“ bleibt (ohne „aber“ Waise oder > 920 px).

## Gemessen (nach dem letzten Render)
- check ok (0 Fehler; Warnungen: Untertitel-Dichte, Safe-Zone rechts bei Hook/„?“-Badge, Arm-Drehpunkt an der Schulter gewollt). overlap 40 px: keine Treffer. layout: 17/17 ok (Runde 2). platefit: 8 Beschriftungen ≥ 72 px, ≥ 12 px Innenabstand. lidcheck ok.
- bounds (jedes Frame): DOM x 101–982, Grafik-Tinte x 102–993, Untertitel-Tinte x 82–997 / y 300–691. cutcheck: 0 Löcher an 15 Schnitten + Loop. Frame 0 vs. letztes Frame 0,34/255. −14,0 LUFS, −3,9 dBTP, 38,600 s (Bild und Ton).
