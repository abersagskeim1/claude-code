# REVIEW – Folge 34 „Der Teddybär und der Präsident“ (Staffel 4)

- 38,2 s, 1080×1920, 30 fps, 1146 Frames, H.264 + AAC. 16 Szenen + Hintergrund (drei Looks, an den Schnitten umgeschaltet) + Klotz + Untertitel als Sub-Kompositionen. Loop-Bild ab 37,6 s.
- Quellen: `tools/gen.mjs` (= `cat tools/gen-p1..p4.mjs`; `node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 38.2 32.1`; neue eigene Ragtime-Folk-Melodie G-Dur 112 bpm: gezupfte Banjo-artige Melodie, Kontrabass-„Umm“, weiche Akkord-Tupfer, Shaker; neu: stitch (Nadel und Faden), croak (Frosch fern), chirp (Grille); danach nur die im index.html benutzten WAVs behalten, 42), `tools/master.sh`, `tools/thumb.mjs` („TEDDY = / PRÄSIDENT?!“, 150 px). Prüfskripte aus Folge 33 übernommen (overlap, layout, platefit, lidcheck, bounds, cutcheck). CLI 0.10.46, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY / DO_NOT_TRACK), nichts hochgeladen.
- Eigene Grafiken (alle neu): Sumpfwald im US-Süden (Moos hängt von oben, zwei bemooste Randstämme, Zypressen-Silhouetten im Nebel, warmes Herbstlicht tief, dunkles Wasser mit Seerosenblättern und Zypressenknien, Glühwürmchen); Brooklyn-Straße in der Dämmerung (Ziegelwände, ferne Häuser, Gaslaterne, Kopfsteinpflaster); deutsche Messehalle innen (Dachstuhl, Lampen, Fachwerk-Seitenwände, Dielenboden); Silhouette im Profil mit Kampagnen-Hut, Schnurrbart- und Zwicker-Andeutung (Büste; Varianten mit Fernglas und Hand am Kinn); Schilf; Fernglas-Blick auf leere Lichtung (schwenkt); niedlicher schwarzer Bär (dunkles Fell, helle Schnauze, natürliche Augen; ängstlich / erleichtert mit geschlossenen Freude-Augen), unverletzt, Seil locker (Schlaufe um den Stamm, durchhängendes Seil, weite lose Schlinge); Sumpfbaum mit Moos; rote Stopp-Hand; Atemwölkchen; „UNFAIR!“-Bild: gefesselter Bär mit lockerem Seil am Baum, Angst-Tropfen, großes wackelndes „Daumen runter“; eigene Sepia-Zeitungsseite (Kopfband ohne Namen, Textzeilen als Striche) mit eigener Strichzeichnung (Bärchen, Hut am Boden, Herz), von einer Feder gezeichnet; Schaufenster mit Streifen-Markise, Spielzeug (Bauklötze, Trommel, Segelboot), Tür; Hand mit Manschette hält die Zeitung; Nadel mit rotem Faden, Garnrolle; Plüschbär (hellbraun, gestrichelte Nähte, Knopfaugen mit zwei Löchern, gestickte Nase; Teile fliegen zusammen); Schild „TEDDY’S / BEAR“; Namensschild „THEODORE“ → Pfeil → „TEDDY“; Fachwerk-Messehalle mit Wimpeln; Messestand mit Plüschbär mit Gelenkscheiben (Arme/Beine schwingen); Bestellzettel, Stempel mit Häkchen-Abdruck (kein Text); Holzkisten; Mini-Teddys; Sprechblase, Herzen.
- Echter Bär (schwarz, Augen mit Weiß, keine Nähte) und Plüschbär (hellbraun, Nähte, Knopfaugen) sind klar unterscheidbar.
- Recht/Taktgefühl: kein Gewehr, kein Schuss, kein Schussgeräusch, kein verletztes oder totes Tier; keine Porträts (Roosevelt nur Silhouette, Michtoms nur Hand und Nadel), keine Marken/Logos (kein Firmenname, kein „Knopf im Ohr“), keine Nachbildung der Berryman-Karikatur.
- Klotz-Gag (neu): 7,25 s (Bär taucht auf) greifen beide Hände (Vorderkopien der Arme) sein eigenes kleines Holzschild mit gemaltem Mini-Klotz und heben es bis unter die Augen; er zittert, die Augen schauen ängstlich zum Bären. 12,1 s („NEIN!“) erleichtert: er lässt los, das Schild fällt aus dem Bild. 20,85 s hebt die linke Hand, ein Mini-Teddy erscheint darauf neben seinem Gesicht, Knuddeln mit Herzen und Quetschen; ab 22,3 s trägt er ihn an der Seite. 32,4 s (Pointe) regnen 10 Mini-Teddys um ihn herum aus dem Bild. 36,1 s rutscht ihm der Teddy aus der Hand und fällt aus dem Bild; ab 37,1 s Frame-0-Gesicht, Loop 37,6 s. Klotz bleibt an seiner Position, Augen nie halb zu.

## Gemessen (nach dem letzten Render)
- `hyperframes check`: bestanden, 0 Fehler. Warnungen: 2 Lint-Hinweise (Dichte captions.html, Länge klotz.html), 1 rotation_pivot_drift am Klotz-Arm (gewollt: Arm dreht um die Schulter), 1 Safe-Zone-Hinweis TikTok/YouTube rechts (Kanal-Zone x 80–1000 eingehalten, wie in den Vorfolgen), 1 Craft-Hinweis „TEDDY“-Schild 1,5 s (Schild, keine Schlusszeile).
- overlap 40 px: keine Probleme (ganze Folge, jedes Frame; Schild, Teddy, Herzen und Regen-Teddys nur in ihren EXEMPT-Fenstern aus `tools/klotz.json`).
- layout: 17/17 ok (keine Waisen; breiteste Zeilen 906 px „Helfer binden einen“ / „eine KARIKATUR.“, 902 px „bestellt 3.000“, 902 px „bestellt 3.000“). platefit: 3/3 („TEDDY’S / BEAR“ 74 px, bleibt bis zum Schnitt, „THEODORE“ 80 px, „TEDDY“ 96 px; Innenabstand ≥ 17 px). lidcheck: ok, kein Zwinkern.
- bounds (jedes Frame): DOM x 81–998, Tinte x 82–997; Untertitel-Tinte x 80–997 / y 300–917.
- cutcheck: 0 Löcher an 15 Schnitten + Loop. Frame 0 vs. letztes Frame: mittleres Δ 0,46/255.
- Stand: nach Nachbesserung 1 (Koordinator), alle Werte neu gemessen.
- Ton: −14,0 LUFS, True Peak −4,0 dBTP (an der AAC gemessen), Bild = Ton = 38,200 s.
- Größte Schrift: „3.000“ / „STÜCK!“ 190 px (Pointe; Punkt als eigenes Element); Schlagworte 140 px (schmaler nur wo die Zeile sonst > 920 px: BÄRENJAGD 126, KARIKATUR 122, PLÜSCHBÄREN/DEUTSCHLAND 132). Rote Badges „1902“ (Hook) und „1903“ (Pointen-Tafel).

## Nachbesserung 1 (Koordinator)
1. Badge „1903“ von „Gleichzeitig in DEUTSCHLAND:“ entfernt, jetzt auf der Pointen-Tafel „[1903] Ein Amerikaner / bestellt 3.000 / STÜCK!“ (Stempel und oberste Kiste starten tiefer, 40 px Abstand zur höheren Tafel).
2. „Ein Ladenbesitzer / sieht die / ZEICHNUNG.“ statt „sieht das BILD.“ (Schlagwort allein in der Zeile, 140 px, keine Waise).
3. Schild „TEDDY’S / BEAR“ bleibt bis zum Schnitt stehen, Schaufenster nie leer.
4. Tafel 14: „Dort gibt es auch / PLÜSCHBÄREN!“.
5. Blau-weiße Kugel aus dem Schaufenster entfernt (saß wie ein Kopf auf der Manschette).
6. Waage ersetzt: gefesselter Bär mit lockerem Seil am Baum plus großes „Daumen runter“.
Neu gerendert, alle Prüfskripte erneut: check 0 Fehler, overlap 0, layout 17/17, platefit 3/3, lidcheck ok, bounds ok, cutcheck 0 Löcher, Loop Δ 0,46/255, −14,0 LUFS / −4,0 dBTP, 38,200 s.

## Nachbesserung nach Sichtung (Kontaktbogen, erste Fassung)
1. Waisen: „auf“ (Tafel 2) und „eine“ (Tafel 8) standen allein → Schlagwort schmaler, jetzt „auf BÄRENJAGD.“ und „eine KARIKATUR.“ in einer Zeile; „bestellt“ allein (Tafel 15) → „bestellt 3.000 / STÜCK!“.
2. Zeilen > 920 px (PLÜSCHBÄREN, DEUTSCHLAND, Pointe) verkleinert; Schlagwort-Zeilenhöhe 1,16 (das „g“ von „gibt“ berührte „PLÜSCHBÄREN!“).
3. Feder und Nadel standen im ersten Szenen-Frame oben links (Startposition fehlte) → starten am ersten Strich.
4. Regen-Teddys kamen den Kisten zu nah → Kisten nach links, Regen nur rechts um Klotz; Regen-Teddys und Klotz' Teddy größer.
5. Rand: Schilf, Silhouette, Waage, Hand mit Zeitung, Namensschild-Teddy, Bestellzettel nach innen; Nadel stichelt nicht mehr am linken Arm (Faden ragte über x 80).
6. Bärenköpfchen in der Waagschale größer (war kaum zu erkennen).
7. Textabweichungen vom Skript stehen in `../skript.md` (Abschnitt „Endwortlaut im Video“).
