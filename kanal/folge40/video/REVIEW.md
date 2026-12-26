# REVIEW – Folge 40 „Der Hauptmann von Köpenick“ (Staffelfinale Staffel 4)

- 38,4 s, 1080×1920, 30 fps, 1152 Frames, H.264 + AAC. 15 Szenen + Hintergrund (acht Looks, an den Schnitten umgeschaltet) + Klotz + Untertitel als Sub-Kompositionen. Loop-Bild ab 37,8 s.
- Quellen: `tools/gen.mjs` (= `cat tools/gen-p1..p4.mjs`; `node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 38.4 28.3`; eigene neue Musik: Comic-Marsch F-Dur, 116 bpm, Oom-pah-Tuba-Bass, Nachschlag-Akkorde, Glockenspiel-Melodie, leiser Snare-Tick, kurze Pause vor der Pointe; neue Effekte drum (Marschtrommel), boots (Stiefelschritte auf Pflaster), stomp, register (Kassenklingeln mit Schublade und Münzen), news (Zeitungsrascheln), chuckle (Lachen ohne Stimme), salute, royal (kleine Fanfare); danach nur die im index.html benutzten WAVs behalten, 36), `tools/master.sh`, `tools/thumb.mjs` („FALSCHER / HAUPTMANN?!“, 126 px, 2 gelbe Wörter, verrät UNIFORM nicht, ≠ Titel). Prüfskripte aus Folge 39 übernommen (overlap, layout, platefit, lidcheck, bounds, cutcheck). CLI 0.10.46, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY / DO_NOT_TRACK), nichts hochgeladen.
- Eigene Grafiken (alle neu, Berlin 1906): acht Hintergründe (Abendstraße mit Dächern, Schornsteinen, zwei Gaslaternen und Kopfsteinpflaster; Schusterwerkstatt mit Bretterwand und Schuhregal; Trödelladen mit Krimskrams-Regal; Nachmittagsstraße mit Häuserfronten am Rand und Pflaster; Amtsstube im Rathaus mit Täfelung und Fliesen; Bühne mit Vorhängen; Blau mit Strahlen; Königs-Violett mit Goldband und rotem Teppich). Generisches rotes Backstein-Rathaus mit Turm und Uhr (keine Flagge, kein echtes Gebäude), Schnürstiefel, Uniformmütze (ohne Kokarde/Abzeichen), Gaslaterne, Werkbank mit Leisten, Spinnennetz, Motte, Staubwolken, Kleiderstange mit braunem Mantel, Uniform (schlichte Knöpfe, keine Abzeichen) und grauem Mantel, Wandspiegel mit Spiegelbild, Kopfsteinstraße zum Rathaus, eiserne Stadtkasse mit Münzen und Scheinen (ohne Schrift), Rampenlicht mit Schneiderpuppe, Zeitungen „EXTRABLATT“, lachende Gesichter, generische Krone (ohne Kreuz/Hoheitszeichen), Urkunde mit schlichtem rotem Siegel, Sprech- und Kommentarblasen.
- Personen NUR als Silhouetten ohne Gesicht: Voigt (Zivil mit Schiebermütze, später Uniform mit Schirmmütze), Soldaten mit Pickelhaube OHNE Wappen, Gewehre nur als schlichte Striche über der Schulter, nach oben, nie gerichtet; Bürgermeister mit Amtskette (schlichtes Medaillon), Schreiber. Der Kaiser erscheint nur als Krone. Keine Gewalt: „verhaftet“ = Soldat steht daneben, Bürgermeister erschrickt.
- Fürwörter: jede Tafel mit „Er/er/ihn“ (2,6 / 4,6 / 7,3 / 10,0 / 12,7 / 15,4 / 21,7 / 32,5 s) zeigt Voigts Silhouette; auch 24,0 s („Und nimmt die STADTKASSE mit.“).
- Klotz-Gag (neu): 10,25 s kommt seine rechte Hand (Vorderkopie des Arms) neben den Kopf, die viel zu große Mütze erscheint IN der Hand, wird 5 Frames gehalten, aufgesetzt, dann salutiert er (Hand rechts neben dem Auge am Mützenschirm) und senkt die Hand. 17,5 s („GEHORCHEN!“) steht er stramm (Arme gerade, Figur samt Mütze gestreckt, ernster Mund). 28,55 s („UNIFORM!“) rutscht die Mütze bis zu den Brauen (Schirm bei Körper-y ≈ 80, Augen ab ≈ 88: Augen bleiben frei, er schaut nach oben). 32,85 s schiebt seine Hand sie wieder hoch. 36,45 s hüpft sie vom Kopf; ganz über dem Kopf übernimmt die Kopie HINTER seinem Körper und fällt hinter ihm aus dem Bild. Ab 37,3 s Frame-0-Gesicht, Loop 37,8 s. Klotz bleibt an seiner Position, Augen nie halb zu, nie verdeckt.

## Gemessen (nach dem letzten Render; Render, Thumbnail und alle Prüfungen auf demselben Stand)
- `hyperframes check --no-cache`: bestanden, 0 Fehler. Warnungen: Dichte captions.html / Länge klotz.html (Lint), zwei 0,04-s-Überlappungen von Arm-Tweens (28,66 s) und eine bei den Rampenlicht-Strahlen (0,35 s) ohne sichtbare Wirkung, Drehpunkt-Hinweis Klotz-Arme (Schulter, gewollt), Safe-Zone-Hinweis YouTube-Shorts-Rand für den Hook (Kanal-Zone x 80–1000 / y 280–1500 eingehalten).
- overlap 40 px: keine Probleme (ganze Folge, 1152 Frames). Mütze nur in ihrem EXEMPT-Fenster aus `tools/klotz.json` nah an Klotz.
- layout: 17/17 ok, keine Waisen; breiteste Zeile 910 px („Wegen der / UNIFORM!“). Schlagworte 140 px, RATHAUS?! 120, STADTKASSE 118, BÜRGERMEISTER! 112 px (sonst > 920 px); Pointe UNIFORM! 192 px = größte Schrift (200 px wäre 947 px breit), eigene Tafel; das frühere UNIFORM (7,3 s) normal 140 px. Rotes Badge „1906“ über dem Hook (und im Loop-Bild). Hook ab Frame 0 vollständig.
- platefit: 2/2 („Schuster“ 76 px, Innenabstand ≥ 21 px; „EXTRABLATT“ 72 px, ≥ 15 px). lidcheck: ok, kein Zwinkern.
- bounds (jedes Frame): DOM x 82–999, Tinte x 80–991; Untertitel-Tinte x 82–989 / y 300–825.
- cutcheck: 0 Löcher an 15 Schnitten + Loop. Frame 0 vs. letztes Frame: mittleres Δ 0,25/255 (kein Abdunkeln). Längster Stillstand 5 Frames.
- Ton: −14,0 LUFS, True Peak −3,9 dBTP (an der AAC gemessen), Bild = Ton = 38,400 s.

## Nachbesserung nach Sichtung (Kontaktbogen)
1. Hook: „Rathaus?!“ brach allein in die letzte Zeile und lag am Turm → RATHAUS?! als zweites Schlagwort (120 px), Rathaus kleiner und tiefer, Fragezeichen tiefer.
2. Tafel 12: „Niemand fragt nach.“ zu breit, „Warum?“ allein → „Keiner fragt nach. / WARUM?“; BÜRGERMEISTER!/STADTKASSE/UNIFORM! schmaler (≤ 920 px).
3. Overlap: Hammer am Namen VOIGT, Fragezeichen am Hook-Text, Hauptmann-Silhouette, drehende Strahlen (Pointe, Kaiser) zu nah an den Texten → tiefer gesetzt, Strahlen drehen innerhalb ihres Kastens.
4. Bounds: Silhouetten und Requisiten am linken Rand liefen mit dem Ken-Burns-Zoom über x 80 → ab x ≥ 100; Zeitungen fliegen nicht mehr von außerhalb herein, sondern ploppen auf; Mütze kippt beim Herunterfallen nach links (blieb sonst rechts nicht unter x 1000).
5. Salut: Hand näher an den Mützenschirm; Schild „Schuster“ breiter (Innenabstand).

## Nachbesserung 1 (Koordinator)

Umgesetzt (Text unverändert, daher kein neuer Endwortlaut; Frame 0 unverändert, daher kein neues Thumbnail):
1. 21,7–24,0 s Bürgermeister: Arme unten, linke Hand an der Wange, die zwei „!“ und Schweißtropfen bleiben, nur leichtes Zittern statt Armwedeln. Er steht jetzt rechts, der Soldat in der Mitte. Voigt zeigt mit dem Arm schräg nach unten zum Soldaten (Finger zeigt nach unten rechts), nicht auf den Bürgermeister.
2. 32,5–35,2 s Kaiser: Voigt steht ruhig, ohne Hut, Kopf leicht gesenkt, hält die Mütze in der rechten Hand. Kein Springen und keine Armschwünge mehr, nur ein ganz leichtes Atmen. Klotz staunt („wow“: runde Augen, offener Mund) statt zu grinsen.
3. Ca. 24 s Kasse: Leuchtkranz, Funkelsterne, fliegende Münzen und Scheine entfernt, ebenso der Effekt „sparkle“. In der Truhe liegen matte Münzen (ohne Glanzring) und zwei Scheine. Der Deckel öffnet ruhig, Voigt greift zu.
4. 28,55 s: Die Mütze rutscht sichtbar bis knapp über die Brauen und wackelt 0,6 s lang (y 0 → 14 → 9 → 13 → 11 → 12 u, Drehung −5/4/−3/2/0°). Mood „capup“ ohne gesenkte Brauen und mit voller Augengröße. Die Augen bleiben frei (lidcheck ok, Zoom-Snapshots 28,7 / 29,2 s).
5. Ca. 37,1 s: Die hintere Mützenkopie fällt senkrecht hinter Klotz und schrumpft dabei auf 0,5, schmaler als sein Körper. Sie steckt in einem Clip-Kasten, der auf Körperhöhe y 250 u endet, also über dem Spalt zwischen den Füßen. So taucht sie nie unter oder vor den Füßen auf (Zoom-Snapshots 37,0–37,25 s alle 1–2 Frames).
6. Ca. 10,55 s: Die Mütze wächst in 0,12 s (≈ 4 Frames, power2.out) aus der Hand nach oben, Skalierung 0,6 → 1, Ursprung an der Hand (transformOrigin 89 % 72 %), danach wieder 50 % 100 %.

Prüfungen (ganze Folge, nacheinander):

| Prüfung | Ergebnis |
|---|---|
| hyperframes check --no-cache | 0 Fehler (die bekannten Safe-Zone-Warnungen betreffen den Caption-Container) |
| overlap (Abstand 40) | no problems |
| layout | 17/17 captions ok |
| platefit | 2/2 ok |
| lidcheck | ok: kein Zwinkern, keine halb geschlossenen Lider |
| bounds | DOM 82–986, Ink 80–991, Caption-Ink x 82–989 / y 300–825 |
| cutcheck | 0 Löcher |
| Loop Δ | 0,46/255 |
| Master | −14,0 LUFS / −3,9 dBTP (AAC), Bild = Ton = 38,400 s |
| SFX | 36 WAVs, alle benutzt |
