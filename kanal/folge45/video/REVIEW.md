# Folge 45 – Review

Sie zeigt, wie der Zahnarzt William Morrison und ein Konditor 1897 die Zuckerwatte-Maschine bauen. Das Video ist 37,9 s lang (1137 Bilder, 30 fps, 1080×1920), 17 Tafeln. Die Bilder sind neu gezeichnet, nur das Werkzeug (Prüfskripte, Klotz, Schrift) stammt aus Folge 44.

## Prüfungen (über das ganze Video, nach der letzten Änderung)

| Prüfung | Ergebnis |
|---|---|
| `hyperframes check` | ok, 0 Fehler. Die Warnungen sind erwartet: line_unread (Zählerstände beim Hochzählen), timeline_track_too_dense (Untertitel), gsap_group_selector_keyframes (Hitzewellen), composition_file_too_large, outside_safe_zone (Hook, „25 Cent“ und Zähler; Ränder von TikTok und Shorts, alles innerhalb unserer Zone x 80–1000), rotation_pivot_drift/off_pivot_rotation (Klotz' Arm dreht sich absichtlich um die Schulter) |
| overlap.mjs (40 px) | keine Probleme (0–19 s und 19–37,9 s) |
| layout.mjs | captions ok, alle Zeilen ≤ 920 px |
| platefit.mjs | alle 4 Schilder passen (≥ 72 px, ≥ 12 px Rand): Patent, Fairy Floss, 25 Cent, Zähler bis 68.000 |
| lidcheck.mjs | kein Bild mit (halb) geschlossenen Lidern, kein Zwinkern bei Klotz |
| bounds.mjs | Untertitel x 80–993, y 300–891. Alle Bilder liegen innerhalb x 80–1000 (Ink 88–995), die DOM-Boxen bei 90–998 |
| cutcheck.py | 0 Löcher an 15 Schnitten |
| still.py | längster Stillstand 0,57 s. Loop: Bild 0 gegen das letzte Bild Δ 0,19/255, Helligkeit 66,36 / 66,35 |
| Ton | −14,0 LUFS, True Peak −4,1 dBTP (gemessen am AAC). Audio und Bild sind beide 37,900 s lang |

## Gestaltung
- Grafiken: Praxis um 1900 mit Behandlungsstuhl, Zahnarzt als Silhouette im Kittel mit Stirnspiegel, Konditor als Silhouette mit Kochmütze (Handschlag, Torte), Werkstatt, Maschine mit Schleuderkopf und Zuckerschaufel, Hitzewellen, Fäden fliegen heraus, rosa Wolke wächst, Patenturkunde mit Sternsiegel, Pavillon der Weltausstellung mit Fantasieflaggen und Menge, Schachtel „Fairy Floss“ (gerader Karton mit offenen Laschen, oben zerzauste fädige Watte), Münzen und Preisschild „25 Cent“, durchgeschnittenes Ticket, wachsende Türme aus Schachteln mit Zähler, Zahnarzt dreht sich um, Zahnfigur zwinkert, Auswahl an Süßigkeiten.
- Klotz-Gag: Ab den Zuckerfäden hält Klotz eine Zuckerwatte, die mitwächst. Bei „ZAHNARZT!“ nimmt er die Zahnbürste dazu, bei der Schlussfrage wirft er beide weg: Sie hüpfen seitlich kurz hoch und fallen dann sichtbar hinter dem Körper aus dem Bild, abgeschnitten an seiner Unterkante.
- Musik: selbst synthetisierter Rummelplatz-Walzer in G-Dur mit Pause vor der Pointe, dazu 41 lokal erzeugte Geräusche (sfx.py). Nichts heruntergeladen, nichts kostenpflichtig.
- Korrekturen nach dem Kontaktbogen: graue Ellipse im Hintergrund der Fäden-Szene entfernt, Fäden heller und dünner, Unterbau der Türme und Zähler vom Schnitt an sichtbar (das Loch bei 27,3 s ist geschlossen), Wurfbahn der Requisiten innerhalb des Bildbereichs.

## Dateien
- `../folge45.mp4` (nicht im Repo), `../thumbnail.png` („SÜSSES / GEHEIMNIS?!“, Motiv wie Bild 0)
- Generator: `tools/gen-p1..p4.mjs` → `tools/gen.mjs` → `node tools/gen.mjs .`

## Nachbesserung nach der Prüfung
1. Bei 29,6 s heißt die Tafel jetzt „Und das alles dank / ausgerechnet einem …“ (6 Wörter, 72 px, damit beide Zeilen ≤ 920 px bleiben; Breite 876 px). Sie steht 2,7 s lang wegen der Lesezeit. Danach kommt „ZAHNARZT!“ allein mit 176 px als größte Schrift. Das Video wird dadurch 1,1 s länger (37,9 s), die Pointe beginnt bei 32,3 s.
2. Die Fairy-Floss-Behälter (Schachtel, Preisszene, Türme) sind jetzt gerade, cremefarbene Kartons mit offenen Laschen und Sternband statt gestreifter Eimer. Oben sitzt fädige, zerzauste Watte mit Strähnen statt runder Kugeln. Das Schild „Fairy Floss“ ist ab dem ersten Bild der Szene voll sichtbar.
3. Wurf am Ende (ab 35,9 s): Watte und Zahnbürste hüpfen seitlich kurz hoch und fallen dann langsamer (0,56 s) sichtbar hinter dem Körper herunter. Sie werden an seiner Unterkante abgeschnitten, nie vor Gesicht oder Füßen.
