# REVIEW – Folge 44 „Dieser HUND brachte uns den Klettverschluss?!“ (Staffel 5)

- 38,6 s, 1080×1920, 30 fps, 1158 Frames, H.264 + AAC; Audio exakt 38,600 s = Bild. 16 Szenen und eine Loop-Kopie des Hooks (ab 38,0 s). Hintergrund, Klotz und Untertitel sind Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (= `cat tools/gen-p1..p4.mjs`; `node tools/gen.mjs .`). `tools/sfx.py` erzeugt alles lokal (`python3 tools/sfx.py assets/sfx 38.6 30.6`).
  - Musik: neue alpenländische Humpa-Melodie, F-Dur, 116 bpm, mit kurzer Pause vor der Pointe.
  - Neue Effekte: woof, pant, tack (Klette haftet), ratsch (Klett öffnen), clap, cowbell. Es bleiben nur die 39 WAVs, die index.html nutzt.
  - Die Prüfskripte und `master.sh` kommen unverändert aus Folge 43. Neu ist `tools/still.py` (längster Stillstand und Loop-Δ).
  - CLI 0.10.46, Telemetrie aus, nichts hochgeladen.
- Grafiken, alle neu und flach:
  - Schweizer Berge mit Schneegipfeln, Tannenwald, Wiese und Wanderweg;
  - ein struppiger Hund (Fellzotteln, Schlappohr, Zunge, Halsband) mit Kletten im Fell. Er ist nie in Gefahr und wedelt immer;
  - Klettenbüsche mit runden Kletten mit Hakenkranz;
  - der Erfinder nur als Silhouette mit Hut und Wanderstock, sein Hosenbein mit Kletten;
  - ein Mikroskop mit Lichtkegel und Zoomkreis: Klette, dann Haken mit Widerhaken, dann Schlaufen, die einhaken;
  - eine Glühbirne und Stoffbahnen;
  - eine Werkstatt mit Werkbank, Stoff, Schere, Garnrolle und Abreißkalender, dessen Blätter fallen;
  - eine Nylonrolle mit Etikett „Nylon“ sowie Haken- und Schlaufenband;
  - eine Patent-Urkunde mit Stern-Siegel und Rosette;
  - eine Klette, die sich in ein Klettband verwandelt;
  - ein Schuh mit Klettlasche, ohne Marke und ohne Logo.
  - Böden sind Wiese, Weg oder lange Dielen, nirgends ein Schachbrett.
- Beschriftungen im Bild: nur „Nylon“ und „Patent“, dazu das rote Badge „1941“ über dem Hook. Der Name steht nur im Untertitel.
- Fürwörter:
  - „Er/seinem“ steht immer bei der Erfinder-Silhouette im Bild.
  - „die so?“ steht bei Kletten in seiner Hand.
  - „Darum heißt das“ steht beim Klettband.
  - Es behauptet nirgends, der Hund habe etwas erfunden („Alles dank eines HUNDES!“).
- Klotz-Gag:
  - Bei „KLETTEN!“ (8,15 s) fliegt eine Klette an seinen Kopf. Sie haftet seitlich oben, wo ein Ohr wäre, nie über den Augen.
  - Bei 10,35 s zupft seine sichtbare Hand sie ab; die Hand hält sie ab dem ersten Frame. Bis 11,3 s trägt die Hand sie auf seinen Kopf. Dann fällt sie senkrecht hinter seinen Körper und ist ab 11,65 s weg (Schnitt bei 12,3 s).
  - Bei der Pointe (30,9 s) klebt er sich zwei Klettstreifen an die Hände und klatscht sie dreimal über dem Kopf zusammen, bei „HUNDES!“ noch einmal.
  - Bei 36,6 s öffnet er die Hände, die Streifen fallen hinter ihm aus dem Bild. Ab 37,5 s zeigt er das Gesicht von Frame 0.
  - Er bleibt an seinem Platz unten rechts; seine Augen sind nie halb zu oder verdeckt.

## Prüfergebnisse (ganze Folge, nach der letzten Änderung)
| Prüfung | Ergebnis |
|---|---|
| `hyperframes check` | 0 Fehler. Warnungen: Kompositionsgröße, gruppierte Keyframes, rotation_pivot_drift #k-armL (Ellbogen-Arm, gewollt), outside_safe_zone für die Hook-Tafel (y 300–797, innerhalb unserer Zone 280–1500), line_unread „Patent“ (Etikett, kein Schlusstext) |
| layout.mjs | captions ok: alle Zeilen ≤ 920 px, keine Waisen. KLETT- 286 px ist die größte Schrift (Box 898 px) |
| platefit.mjs | 2/2 ok (80/80 px, Abstand zum Rand ≥ 12 px) |
| lidcheck.mjs | kein Zwinkern, nie beide Lider zu |
| overlap.mjs 40 px | 0–19,1 s: keine Probleme; 19,1–38,6 s: keine Probleme |
| bounds.mjs | Textfarbe x 82–991, Untertitel x 82–997 / y 300–797, DOM-Boxen x 83–993 in allen 1158 Frames |
| cutcheck.py | 0 Löcher an 15 Schnitten |
| still.py | längster Stillstand 17 Frames (0,57 s); Loop letztes Frame gegen Frame 0: Δ 0,22/255, Helligkeit 58,87/58,88 |
| Ton (AAC) | −14,0 LUFS, True Peak −4,0 dBTP |

## Nachbesserungen nach Sichtung (Kontaktbogen per Read angesehen)
1. Die Büsche schwebten im Himmel (kletten, frage); sie stehen jetzt auf der Wiese.
2. Hook-Hund und seine Kletten sind größer, damit Frame 1 als Thumbnail trägt.
3. Die Haken im Zoom lasen sich als „A“ oder Bogen. Sie sind neu gezeichnet: einzelne Haken mit Widerhaken und unterschiedlicher Neigung.
4. Die Dielen sahen aus wie Ziegel; jetzt lange Bretter mit einer Fuge pro Reihe. Den Lichtkegel des Mikroskops korrigiert.
5. Nylonbänder, Schluss-Hund und Klotz' Klettstreifen sind größer (Streifen 48 × 100 Einheiten); auch die Klette vor der Verwandlung ist größer.
6. Beim Loslassen fuhren die Hände über die Augen. Jetzt öffnen sie sich erst und gehen dann nach unten.
7. Lichthöfe und Strahlenkränze (Hook, HAKEN, SCHLAUFEN, Idee, KLETT, HUNDES, Patent) waren breiter als x 80–1000 und lagen zu nah an Text und Klotz. Sie sind kleiner, und die Strahlen drehen sich innerhalb einer festen Box.
8. Der Busch in kletten/hose lag im Flugweg der Klette: rechts kleiner bzw. nach links versetzt; der Abflugpunkt der Klette liegt tiefer.
9. Die Hook-Zeile „brachte uns den“ berührte x 1001; jetzt umbrochen zu „Ein HUND / brachte uns den / KLETTVERSCHLUSS?!“.
10. Das Nylon-Schild ist höher (Abstand unten 12 px) und 26 px höher gesetzt (Safe-Zone-Hinweis). Die Idee-Birne und die Frage-Blase liegen tiefer, mit mehr Abstand zum Text.

## Nachbesserung 1 (Prüfbericht des Koordinators)
1. Die abgezupfte Klette schwebt nicht mehr frei. Die Hand hält sie bis 11,3 s und trägt sie auf seinen Kopf; dann fällt sie direkt hinter seinen Körper und ist ab 11,65 s aus dem Bild.
2. Die Clipbox für alles, was hinter ihm fällt (Klette, Streifen), endet jetzt im Körper (y 226 Einheiten, x 250), über den Füßen. Zwischen oder vor den Füßen blitzt nichts mehr auf. Am gerenderten MP4 Frame für Frame geprüft (10,9–12,4 s und 36,55–37,1 s).
3. Die Pointe lautet „Darum heißt das / KLETT- / verschluss!“. KLETT- bleibt mit 286 px die größte Schrift.
4. Thumbnail-Text: „WAS HÄNGT / DA?!“ (158 px, 3 gelbe Wörter), Motiv wie Frame 1.
5. c02 lautet „Schweizer Ingenieur / GEORGE DE MESTRAL.“; die erste Zeile hat 84 px, weil sie bei 88 px breiter als 920 px wäre. Das Namensschild ist weg, damit der Name nicht doppelt erscheint.
6. c05 lautet „Und an der Hose / AUCH!“. Die Tafel ist wegen 5 Wörtern 2,3 s lang statt 1,9 s, ab dann verschiebt sich alles um 0,4 s; die Gesamtlänge ist 38,6 s. Die Hose trägt oben einen Mantelsaum mit Falten.
7. Im Zoomkreis bei HAKEN! sind die Haken ab dem ersten Frame halb ausgefahren (scaleY 0,6).
8. Beim Mikroskop beugt sich die Silhouette (22°) über das Okular, eine Hand am Gerät.
9. Nicht umgesetzt: „Er fragt sich: / WARUM / halten die so?“ hat 7 Wörter (Regel: höchstens 6). Es bleibt bei „Er fragt: / WARUM halten / die so?“.
