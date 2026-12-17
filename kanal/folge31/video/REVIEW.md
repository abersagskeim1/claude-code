# REVIEW – Folge 31 „Ein Schokoriegel erfindet die Mikrowelle“ (Staffel 4)

- 36,4 s, 1080×1920, 30 fps, 1092 Frames, H.264 + AAC. 15 Szenen + Hintergrund (1940er-Labor) + Klotz + Untertitel als Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (= `cat tools/gen-p1..p4.mjs`; `node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 36.4 30.52`, eigener 1940er-Labor-Swing F-Dur 112 bpm: Vibraphon, Walking Bass, Besen; neu: zap, beep, clank, melt, rattle, popcorn, crack, splat, rumble, wipe; danach nur die im index.html benutzten WAVs behalten), `tools/master.sh`, `tools/thumb.mjs` („SCHOKO- / ERFINDUNG?!“, 148 px). CLI 0.10.46, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY / DO_NOT_TRACK), nichts hochgeladen.
- Eigene Grafiken (alle neu): Labor-Wand mit Kacheln, Rohr und Kontrolllampen; generisches Radar-Gerät (grün-graues Gehäuse mit Nieten, Hornantenne, zwei Zeigerinstrumente, Glasröhre mit Glühen, Wellenbögen); Werkbank; Oszilloskop-Kasten; Kittel-Figur nur als Silhouette (kein Gesicht); Kitteltasche in Nahaufnahme; Schokoriegel in neutraler Verpackung (creme mit rotem Band, ohne Schrift) und geschmolzen mit Tropfen und Pfütze; Hitzewellen; gestreifte Schüssel mit Maiskörnern, Popcorn; Ei im Eierbecher, Comic-Platzwolke, Schalenhälften; Patent-Urkunde mit Siegel, Hand mit Metallstempel, Stempel „PATENT“; riesiger Schrank-Ofen mit Schild „RADARANGE“ (nur Text); Maßband „1,80 m“; Bodenwaage mit Zeigerskala, Staub, Bodenrisse; kleine generische Mikrowelle mit Tasse; Kommentarblase mit Tipp-Punkten.
- Recht: kein Raytheon-Logo, keine Schoko- oder Mikrowellen-Marke, kein Porträt von Percy Spencer (nur Silhouette/Hand), Namen „Percy Spencer“ und „Radarange“ nur als Text.
- Klotz-Gag (neu): hält ab 18,35 s sein eigenes Ei ans Gerät, es platzt mit dem großen Ei (20,53 s): kleine Platzwolke, Schalen fallen aus dem Bild, Eigelb-Fleck mit Tropfen auf der Stirn bis zum Schluss; 33,9 s hebt Klotz den rechten Arm und wischt den Fleck mit einem karierten Tuch in zwei Strichen weg, das Tuch fällt aus dem Bild (34,65 s); ab 35,3 s Frame-0-Gesicht, Loop 35,8 s.

## Gemessen (nach dem letzten Render, Stand Nachbesserung 2)
- `hyperframes check`: ok, 0 Fehler (Lint vorher: 0 Fehler, 3 Hinweise zu Kompositionsgröße/Dichte).
- overlap 40 px: 1 Treffer `k-egg` ~ Klotz bei 21,43 s = veralteter Seek-Frame des Skripts: Probe (auch kalter Seek von 30 s) und gerendertes Frame 21,43 s zeigen kein Ei (Opazität 0, Ei-Fenster endet 20,63 s); der Lauf davor hatte an dieser Stelle keinen Treffer. Der Treffer davor (Urkunde 38 px unter dem jetzt dreizeiligen c11) ist behoben.
- layout: 16/16 ok. platefit: 3/3 (PATENT 92 px, RADARANGE 76 px, „1,80 m“ 76 px; Innenabstand ≥ 14 px). lidcheck: ok.
- bounds (jedes Frame): DOM x 82–988, Tinte x 82–999; Untertitel-Tinte x 84–997 / y 300–781.
- cutcheck: 0 Löcher an 14 Schnitten + Loop. Frame 0 vs. letztes Frame: mittleres Δ 0,57/255.
- Ton: −14,0 LUFS, True Peak −4,1 dBTP (an der AAC gemessen), Bild = Ton = 36,400 s.

## Nachbesserung 2 (Koordinator)
1. Hook-Badge „1945“ → „1940er“ (Schmelz-Jahr in den Quellen 1945/1946); Patent-Badge „1945“ bei 22,3 s bleibt.
2. Hook: weiße Zeilen „erfindet / die Mikrowelle?!“ 76 px, SCHOKORIEGEL 112 px sticht heraus. Riegel: offenes Ende mit 4 braunen, abgeschrägten Schoko-Stücken (Rippen) und Silberfolie im Zickzack; geschmolzener Riegel ebenso, mit Schoko-Tropfen und Pfütze. Thumbnail neu gerendert.
3. 27,9–30,1 s: Maßband reicht jetzt bis zur Marke; Strichlinie und Schild „1,80 m“ an der Band-Oberkante (y 680), Ofen-Oberkante 20 px darunter (y 700) = „fast 1,80 m“.
4. 9,8 s: „Der Riegel? / GESCHMOLZEN!“
5. 13,9 s: „Spencer testet / POPCORN.“
6. 22,3 s: „[1945] / Spencers Firma / meldet ein / PATENT an.“ Urkunde dafür auf 744×558 verkleinert und 18 px tiefer (Unterkante unverändert), Funke von x 110 auf 140 (blieb sonst bei Drehung/Zoom links unter x 80).
7. Wisch-Gag 33,9–34,65 s: Klotz hebt den rechten Arm (Vorder-Kopie über dem Gesicht), die Hand führt das Tuch in zwei Strichen über die Stirn, Klotz bleibt an seiner Position; ab 34,65 s fällt das Tuch aus dem Bild, der Arm geht in die Frame-0-Pose zurück.
8. 27,6 s: Schild RADARANGE blendet über 6 Frames aus (Opazität + leichtes Verkleinern) statt des harten 2-Frame-Abgangs.

## Nachbesserung 1 nach Sichtung (Kontaktbogen)
- Hook/Thumbnail-Motiv vergrößert (Radar 470 px, geschmolzener Riegel 540 px vorn), Glühen der Röhre kräftiger.
- Popcorn-Stücke größer (110 px) und vom linken Rand weg; Mikrowelle in der Schlussszene größer; Eigelb-Fleck 1,4× größer.
- Ofen-Szene: Ofen startet nur 260 px tiefer (erstes Frame nicht leer, cutcheck vorher 2 Löcher bei 25,4 s), Schild früher; Staub am Boden statt auf halber Höhe.
- Patent-Stempel 0,3 s früher; Ofen auf der Waage fällt nur 20 px (vorher zu nah an „340 KILO!“); Schalenhälften per set/to statt fromTo mit Keyframes (blieben sonst sichtbar).
- Textabweichungen vom Skript stehen in `../skript.md` (Abschnitt „Endwortlaut im Video“).
