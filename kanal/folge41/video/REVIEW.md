# REVIEW – Folge 41 „Alle Bananen sind Klone“ (Staffel 5, Mythos-Check)

- 36,5 s, 1080×1920, 30 fps, 1095 Frames, H.264 + AAC. 15 Szenen und die Frage-Szene mit Loop, Hintergrund (elf Looks, an den Schnitten umgeschaltet), Klotz und Untertitel als Sub-Kompositionen. Das Loop-Bild beginnt bei 35,9 s.
- Quellen: `tools/gen.mjs` (= `cat tools/gen-p1..p4.mjs`; `node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 36.5 29.1`). Musik: eigene neue Melodie, tropische Marimba in G-Dur, 112 bpm, Calypso-Bass (3-3-2), Marimba-Akkorde auf dem Off-Beat, Steeldrum-artige Melodie, Shaker, kurze Pause vor der Pointe. Neue Effekte: clone, peelb (Bananenschale), copier, reel (Angelrolle), poof, wilt, swing, nope. Danach sind nur die WAVs geblieben, die index.html benutzt (34). Weitere Werkzeuge: `tools/master.sh` und `tools/thumb.mjs` („KOPIERTE / BANANEN?!“, 164 px, 2 gelbe Wörter, ≠ Titel, verrät ANDERE nicht, Motiv = Frame 0). Werkzeuge, Prüfskripte, Klotz-Figur und Schrift stammen aus Folge 40. CLI 0.10.46, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY / DO_NOT_TRACK), nichts hochgeladen.
- Eigene neue Grafiken (flach, keine Marken, keine Aufkleber, keine Preisschilder): drei identische dicke, schräge Bananen mit deutlichem Stiel und „=“ (Hook und Thumbnail), Supermarkt mit creme-petrolfarbenem Fliesenboden, Obstregal mit Bananenstauden, Äpfeln und Orangen in Kisten, Auslage mit sechs gleich aufleuchtenden Stauden und Schild „1 Sorte“, große Banane mit Namensschild „Cavendish“ an einer Schnur, Bananenscheibe auf einem Brett mit Lupe, Lupen-Großaufnahme mit acht schwarzen Pünktchen, Symbol „keimt nicht“ (Keimling, rot durchgestrichen), Blumentopf mit Erde und Pünktchen und Gießkanne, in dem nichts sprießt, Bananen-Mutterpflanze mit Wurzelstock im Erdschnitt und wachsendem Ableger, Kopierer (Knöpfe ohne Schrift) mit Pflanze auf dem Glas, der drei identische Pflanzen ausspuckt, Angelhaken mit Pose und kleiner Köder-Banane, grünes Comic-Wölkchen (Pilz nur symbolisch, nichts Ekliges) über drei Pflanzen, die gleichzeitig welken (Blätter hängen, werden olivgrün), Retro-Obststand der 1950er mit rot-cremefarbener Markise, alte Bananen mit Schild „Gros Michel“, darüber das grüne Pilz-Wölkchen, die alten Stauden welken, Oma-Silhouette (ohne Gesicht, Dutt) mit Weidenkorb voller alter Bananen, alte (dicker, blasser) und neue Banane mit Pfeil und Schildern zur Pointe, Waage, fast ganz auf der Seite des grünen Hakens (rotes Kreuz gegenüber), zum Schluss zwei neutrale gelbe Bananen mit Fragezeichen und Kommentarblase.
- Beschriftungen im Bild nur „1 Sorte“ (Skript), „Cavendish“ und „Gros Michel“. Keine Jahreszahlen, keine Prozentangaben.
- Fürwörter: „Ihr Name“ steht an derselben Banane, „Jede ist eine KOPIE.“ zeigt Pflanzen (Original und Kopien), „ihrer VORGÄNGERIN“ zeigt (nach Vorgabe des Koordinators) nur den Gros-Michel-Stand; die Cavendish kommt in der Pointe dazu.
- Klotz-Gag (neu): Ab 15,2 s (ABLEGERN) kommt seine linke Hand (vordere Armkopie) neben seinen Körper. Die Banane erscheint IN der Hand, Stiel oben, neben dem Kopf und nie davor. Ab 15,8 s klappen drei Schalenstreifen nacheinander herunter, dabei zupft die Hand jedes Mal kurz. Er hält die geschälte Banane bis 34,55 s. Bei „KOPIE.“ (17,55 s) ploppen zwei identische Mini-Bananen mit Klotz-Augen HINTER seinen Kopfecken links und rechts hoch und wackeln leicht. Abweichung vom Skript-Text „bei KLONE“: Das Wort KLONE steht nur im Hook (Frame 0 = Loop-Bild), deshalb kommen die Minis beim Klon-Wort KOPIE. Bei 34,55 s lässt die Hand los: Die Banane samt Schale fällt links neben seinen Füßen senkrecht aus dem Bild. Die Minis hüpfen und sinken hinter ihm zur Mitte, werden kleiner und sind an der Fußlinie abgeschnitten (nie vor den Füßen). Ab 35,4 s zeigt er das Frame-0-Gesicht, ab 35,9 s läuft der Loop. Klotz bleibt an seiner Position. Seine Augen sind nie halb zu und nie verdeckt.

## Nachbesserungen nach Sichtung (Kontaktbogen per Read angesehen)
1. „Schau mal in / den / SUPERMARKT.“: „den“ stand allein in der Zeile → „Schau mal / in den / SUPERMARKT.“
2. Die letzte Tafel hatte die Waise „probieren?“ → PROBIEREN? als gelbes Schlagwort in eigener Zeile.
3. Retro-Stand: Die alte Staude lag über den Äpfeln → sie hängt jetzt unter der Markise. Die neue Staude mit dem Schild „Cavendish“ ist ab dem Schnitt da (vorher zeigte der Pfeil ins Leere). „Gros Michel“ verblasst nur bis 65 %, damit es lesbar bleibt.
4. Overlap: Kopien im Kopierer-Bild, Pflanzen beim Pilz, ein Funkeln bei der Oma waren zu nah an den Mini-Bananen → höher gesetzt. Fragezeichen der letzten Tafel, Bananen der Pointe, Retro-Stand und Hook-„?“ waren zu nah am Text → tiefer gesetzt.
5. Bounds: Die Lupe flog von rechts über x 1000 herein (Start näher). Die Bodenleiste beim Ableger lief mit dem Ken-Burns-Zoom über x 80 hinaus → schmaler.
6. cutcheck: Bei 19,3 s (Haken blendete ein) und 31,3 s (Haken klein) gab es fast leere Schnittbilder → jetzt sind sie ab dem Schnittframe sichtbar (nur Skalierung).

## Nachbesserung 1 (Koordinator)
1. 31,3 s: Text jetzt „Mythos? / **FAST WAHR!**“ (FAST WAHR! gelb, 770 px breit). Statt des grünen Hakens steht da eine Waage. Ihr Balken kippt um 16° fast ganz auf die Seite mit dem grünen Haken und wackelt kurz, auf der anderen Seite liegt ein kleines rotes Kreuz. Ton: slide, boing, tick statt der Hüpfer.
2. 23,7–26,4 s (VORGÄNGERIN): Zu sehen sind nur der Gros-Michel-Stand (Schild „Gros Michel“) und zwei alte Bananenstauden daneben. Darüber schwebt das grüne Pilz-Wölkchen, aus dem Sporen-Pünktchen fallen. Bei 1,0 s welken die Stauden (Blätter hängen, olivgrün), und die alte Staude am Stand hängt schlaff und blasst aus. Pfeil, neue Banane und Schild „Cavendish“ kommen erst bei ANDERE! (29,1 s). Ton: poof, wilt, sigh.
3. 2,5–9,1 s: Der Supermarktboden hat jetzt creme-petrolfarbene Fliesen mit dunkler Sockelleiste statt des grau-weißen Rasters.
4. 19,3–21,4 s: Unter dem Bogen des Angelhakens hängt eine kleine Banane als Köder, die Hakenspitze mit Widerhaken liegt davor.
5. Frame 0 und Thumbnail: Die drei Bananen sind dicker (pralle Form), um 12° schräg gestellt und haben einen großen grünen Stiel mit dunkler Kante. Hook-Text und Loop sind unverändert. Das Loop-Bild nutzt dieselbe Zeichnung, das Thumbnail ist neu gerendert.
6. 33,3 s: Die zweite Banane ist jetzt eine neutrale gelbe Banane (leicht schräg) mit „?“ statt der roten.
7. Sichtung: Das Pilz-Wölkchen am Stand saß zu nah am Text (26 px) → tiefer gesetzt. Der Köder war zuerst vom Hakenbogen verdeckt → hängt jetzt sichtbar darunter.

## Gemessen (nach der letzten Änderung; Render, Thumbnail und alle Prüfungen auf demselben Stand, ganze Folge)

| Prüfung | Ergebnis |
|---|---|
| hyperframes check --no-cache | bestanden, 0 Fehler. Warnungen: Gruppen-Keyframes (gewollt synchron, „Klone“), Dateigröße/Dichte (Lint), Drehpunkt-Hinweis Klotz-Arm (Schulter, gewollt), Safe-Zone-Hinweise YouTube/TikTok-Rand (Kanal-Zone x 80–1000 / y 280–1500 eingehalten), line_unread für die Schilder der Pointe (keine Schlusszeile; die Schlusszeile ist die Frage-Tafel, 2,6 s) |
| overlap (40 px) | no problems (0–18,3 s und 18,3–36,5 s) |
| layout | captions ok, keine Waisen. Breiteste Zeile 900 px („SUPERMARKT.“). Schlagworte 140 px, VORGÄNGERIN! 122 px (sonst > 920 px). Pointe ANDERE! 200 px = größte Schrift, eigene Tafel nach „Die Banane deiner Oma / war eine …“. Rotes Badge „MYTHOS-CHECK“ über dem Hook, Hook ab Frame 0 vollständig |
| platefit | 5/5 (≥ 72 px; Innenabstand ≥ 17 px) |
| lidcheck | ok, kein Zwinkern, keine halb geschlossenen Lider |
| bounds (jedes Frame) | DOM x 88–993, Tinte x 82–991, Untertitel-Tinte x 86–993 / y 300–719 |
| cutcheck | 0 Löcher an 15 Schnitten + Loop |
| Loop | Frame 0 vs. letztes Frame: mittleres Δ 0,33/255, kein Abdunkeln. Längster Stillstand 1 Frame |
| Ton | −14,0 LUFS, True Peak −3,9 dBTP (an der AAC gemessen), Bild = Ton = 36,500 s |
| SFX | 34 WAVs, alle benutzt, alle lokal synthetisiert |
