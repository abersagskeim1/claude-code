# Folge 47 – Review

Die erste Verkehrsampel der Welt, London 1868: Kutschen-Chaos vor dem Parlament, ein Eisenbahn-Ingenieur (John Peake Knight) baut einen Mast mit zwei Semaphor-Armen und einer Gaslaterne (rot/grün), ein Polizist bedient ihn per Hebel; sie hält nicht lange, und das erste Auto kommt erst 18 Jahre später. Das Video ist 38,8 s lang (1164 Bilder, 30 fps, 1080×1920), 17 Tafeln plus Loop. Alle Bilder sind neu gezeichnet. Aus Folge 46 stammen nur das Werkzeug (Prüfskripte, Generator-Gerüst, Klotz-Rig, Schrift, Mastering).

## Prüfungen (über das ganze Video, nach der letzten Änderung)

| Prüfung | Ergebnis |
|---|---|
| `hyperframes check` | ok, 0 Fehler. Erwartete Warnungen: timeline_track_too_dense (Untertitel), composition_file_too_large (klotz.html), rotation_pivot_drift (Klotz' Arme drehen sich absichtlich um die Schulter), outside_safe_zone (Hook und Namensschild „John Peake Knight“ liegen am TikTok-/Reels-Rand, aber in unserer Zone x 80–1000, y 280–1500) |
| overlap.mjs (40 px) | keine Probleme (0–19,4 s und 19,4–38,8 s) |
| layout.mjs | captions ok, alle Zeilen ≤ 920 px (breiteste Tafel 902 px), keine Waisen; Schlagwortzeilen allein: PARLAMENT., CHAOS!, FUSSGÄNGER …, IDEE., EISENBAHN!, STOPP!, VORSICHT!, GASLICHT!, VERRÜCKTE?, SPÄTER! |
| platefit.mjs | alle 2 Beschriftungen passen (≥ 72 px, ≥ 12 px Rand): „John Peake Knight“ (76 px), „1868“ auf dem Kalender (76 px) |
| lidcheck.mjs | kein Bild mit (halb) geschlossenen Lidern, kein Zwinkern |
| bounds.mjs | Untertitel-Ink x 84–989, y 292–721. Alle Grafiken innerhalb x 80–1000 (Ink 80–999, DOM-Boxen 80–994) |
| cutcheck.py | 0 Löcher an 16 Schnitten und am Loop |
| still.py | längster Stillstand 0,57 s. Loop: Bild 0 gegen das letzte Bild Δ 0,29/255, Helligkeit 79,92 / 79,93 |
| Ton | −14,0 LUFS, True Peak −4,1 dBTP (gemessen am AAC). Audio und Bild sind beide 38,800 s lang |

## Gestaltung
- Grafiken: London in der Dämmerung mit Dächer-Silhouette und braunem Kopfsteinpflaster (Steinreihen in 3 Tönen mit dunklen Fugen, nie Schachbrett), generische Parlaments-Silhouette mit Uhrturm (Zeiger drehen sich) am Fluss, niedliche Comic-Pferde (braun, weiß, dunkelbraun) mit Kutschen und Kutscher-Silhouette, Reiter, Fußgänger-Silhouetten mit Zylinder, Melone und Haube, fliegende Zylinder, Ingenieur-Silhouette mit Zylinder, Backenbart und Hand am Kinn, Glühbirne, Namensschild „John Peake Knight“, Bahnsignal mit klappendem Arm und kleine Dampflok auf Gleis, der hohe gusseiserne Mast mit zwei Semaphor-Armen (klappen aus, waagerecht = STOPP, schräg = VORSICHT) und Gaslaterne, Nachtszene mit Mond und aufleuchtender Laterne, drehende Laterne rot/grün, Polizisten-Silhouette mit Helm (ohne Abzeichen) am Hebel, Wandkalender „1868“ mit davonfliegenden Blättern neben dem verblassenden Mast („Sie“ = die Ampel), Kutsche unter Fragezeichen, Pferd mit Sanduhr und Gedankenblase (gestrichelter Auto-Umriss), Oldtimer ohne Marke, der aus der Ferne heranrollt, staunendes Pferd, heutige generische Ampel mit Wartebalken über Zebrastreifen. Kein Unfall, keine Explosion, keine Marke, kein Wappen, niemand wird verletzt.
- Klotz-Gag: Ab „CHAOS!“ zieht er eine Kelle hinter dem Rücken hervor (der Arm schwingt hinter seinem Körper über links und den Kopf nach oben; die Kelle steckt starr in der Hand und ist zunächst vom Körper verdeckt, dann übernimmt eine Vorderkopie mit greifender Hand – volle Größe, nie wachsend, nie schwebend). Er winkt wie ein Verkehrspolizist und dreht die Kelle rot/grün (10 Wechsel, u. a. bei ROT und GRÜN). Bei „18 JAHRE“ springt sie ihm vor Staunen aus der Hand und fällt hinter seinen Rücken, an der Körperunterkante abgeschnitten (nie vor Gesicht oder Füßen). Vor dem Loop ist sie weg; Klotz bleibt an seinem Platz unten rechts.
- Ton: selbst synthetisierter Londoner Music-Hall-Galopp in B-Dur (Oom-pah-Klavier, Piccolo, Holzblock-Hufklappern) mit Pause vor der Pointe, dazu 38 lokal erzeugte Geräusche (sfx.py, neu: hoof, trot, neigh, snort, flip, lever, clock, putt, gaslit). Wiehern statt Hupen. Nichts heruntergeladen, nichts kostenpflichtig, keine Telemetrie.
- Korrekturen nach dem Kontaktbogen: Hook-Motiv vergrößert, Chaos-Kutschen stehen schon im ersten Bild schräg, Zaumzeug des Pferdes liegt nicht mehr über dem Auge (wirkte wie eine Schramme), Auspuffwolken entfernt (sahen aus wie Pferdeatem), Polizistenhand greift den Hebel, Gedankenblase mit kräftigerem Auto-Umriss, Abstände zu Text und Klotz korrigiert.

## Dateien
- `../folge47.mp4` (nicht im Repo), `../thumbnail.png` („STOPP FÜR / PFERDE?!“, 3 gelbe Wörter, Motiv wie Bild 0)
- Generator: `tools/gen-p1..p4.mjs` → `cat tools/gen-p*.mjs > tools/gen.mjs` → `node tools/gen.mjs .`; Ton: `python3 tools/sfx.py assets/sfx 38.8 32.7`; Mastering: `bash tools/master.sh <raw.mp4> ../folge47.mp4`
- Prüfskripte laufen gegen die Vorschau (`hyperframes preview --background`, URL `http://localhost:3002/api/projects/video/preview`, `PUPPETEER_CORE=<puppeteer-core>`).
