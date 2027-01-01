# Folge 46 – Review

Sie zeigt, wie Albert Einstein mit seinem Ex-Studenten Leó Szilárd einen Kühlschrank ohne Motor erfindet, den eine Firma kauft und nie baut. Das Video ist 36,6 s lang (1098 Bilder, 30 fps, 1080×1920), 16 Tafeln plus Loop. Alle Bilder sind neu gezeichnet. Aus Folge 45 stammen nur das Werkzeug (Prüfskripte, Generator-Gerüst, Klotz-Rig, Schrift, Mastering).

## Prüfungen (über das ganze Video, nach der letzten Änderung)

| Prüfung | Ergebnis |
|---|---|
| `hyperframes check` | ok, 0 Fehler. Die Warnungen sind erwartet: timeline_track_too_dense (Untertitel), composition_file_too_large (klotz.html), rotation_pivot_drift (Klotz' Arm dreht sich absichtlich um die Schulter), outside_safe_zone (Hook, Schlagzeile und Namensschild „Leó Szilárd“ liegen am TikTok-/Shorts-Rand, aber in unserer Zone x 80–1000, y 280–1500), line_unread (E=mc² im Loop-Bild, das ist das Hook-Motiv) |
| overlap.mjs (40 px) | keine Probleme (0–18,3 s und 18,3–36,6 s) |
| layout.mjs | captions ok, alle Zeilen ≤ 920 px (breiteste Tafel 892 px), keine Waisen; Schlagwortzeilen allein: ZEITUNG …, LEÓ SZILÁRD …, KÜHLSCHRANK., MOTOR!, KÜHLGAS., KÜHLSCHRANK? |
| platefit.mjs | alle 7 Beschriftungen passen (≥ 72 px, ≥ 12 px Rand): E=mc² (Kühlschranktür, Tafel), Gefährliches Leck!, Leó Szilárd, Patent, 1930 |
| lidcheck.mjs | kein Bild mit (halb) geschlossenen Lidern, kein Zwinkern |
| bounds.mjs | Untertitel-Ink x 90–989, y 300–891. Alle Grafiken innerhalb x 80–1000 (Ink 84–999, DOM-Boxen 80–999) |
| cutcheck.py | 0 Löcher an 15 Schnitten und am Loop |
| still.py | längster Stillstand 0,60 s. Loop: Bild 0 gegen das letzte Bild Δ 0,24/255, Helligkeit 62,04 / 62,02 |
| Ton | −14,0 LUFS, True Peak −4,1 dBTP (gemessen am AAC). Audio und Bild sind beide 36,600 s lang |

## Gestaltung
- Grafiken: Kühlschrank um 1930 mit Kühltrommel oben und „E=mc²“ auf der Tür (Hook), Berliner Arbeitszimmer mit Formeltafel (Fantasie-Kritzel, die sich zeichnen, plus „E=mc²“), Schreibtisch mit Lampe, Einstein nur als Silhouette mit Wuschelhaar, Zeitung „Gefährliches Leck!“ mit Haarschopf und Händen, undichter Kühlschrank mit grüner Comic-Gaswolke und Warndreieck auf Ständer, drei alte Gasflaschen mit Warndreieck (kein Totenkopf), Glühbirne über der Denker-Silhouette, Szilárd als Silhouette mit runder Brille und Namensschild, Entwurf auf Blaupapier mit Röhren und Kolben (Linien zeichnen sich, Bleistift), Motor mit rotem Verbotsschild und Blasen, Querschnitt mit fließender Flüssigkeit, Blasen im Kocher und fallendem Thermometer, Patenturkunde „1930“ mit Stern-Siegel, Handschlag-Silhouetten mit Geldbeutel und Münzen, Fabrik ohne Namen mit langsam aufgehendem Tor, Aktenschrank mit Plänen, dessen Schublade zuknallt (Staubwolke), neue hellblaue Gasflasche mit grünem Haken, offener Kühlschrank mit Essen. Böden: Dielen, Linoleumstreifen, Betonplatten, nie Schachbrett.
- Klotz-Gag: Bei „Ja, DER Einstein!“ streckt sich sein linker Arm nach oben, die Hand hält vom ersten Bild an eine kleine weiße Professoren-Wuschelperücke in voller Größe, am linken Rand gegriffen und aufrecht neben dem Kopf (links der Augen); der Arm schwenkt sie über den Kopf und setzt sie von oben auf (nie über die Augen; sie sitzt über der Stirn). Ab „Einstein denkt“ hält die rechte Hand ein Stück Kreide in voller Länge vom ersten Bild an, mit dem Arm nach oben gehoben (Hand-Kopie greift sie). Bei „NIE!“ springt die Kreide neben dem Kopf aus der Hand und fällt hinter seinen Rücken, abgeschnitten an der Körperunterkante. Vor dem Loop schiebt ein Windstoß die Perücke vom Kopf nach rechts oben; sie fliegt nach oben rechts davon, wird kleiner und blendet aus (Abstand zur Kühlschranktür, nie über x 1000, keine Büschel neben den Armen, keine Kopie mehr hinter ihm).
- Musik: selbst synthetisierter Berliner Kabarett-Foxtrott in d-Moll (Stride-Bass, Klavier-Zupfer, gedämpftes Horn, leiser Besen) mit Pause vor der Pointe, dazu 48 lokal erzeugte Geräusche (sfx.py, neu: „hiss“). Nichts heruntergeladen, nichts kostenpflichtig, keine Telemetrie.
- Korrekturen nach dem Kontaktbogen: Gaswolke sitzt jetzt am Türspalt, der grüne Puff direkt am Ventil der rechten Flasche, Staubwolke als eine weiche Wolke statt einzelner Kreise, Hook-Motiv und Verbotsschild/Siegel mit mehr Abstand zur Schrift bzw. zu Klotz, Klotz' rechter Arm kehrt nach dem Kreidesprung zurück (Hand blieb sonst am Rand bei x 1001).

## Dateien
- `../folge46.mp4` (nicht im Repo), `../thumbnail.png` („COOLE / IDEE?!“, 2 gelbe Wörter, Motiv wie Bild 0)
- Generator: `tools/gen-p1..p4.mjs` → `cat tools/gen-p*.mjs > tools/gen.mjs` → `node tools/gen.mjs .`; Ton: `python3 tools/sfx.py assets/sfx 36.6 28.9`; Mastering: `bash tools/master.sh <raw.mp4> ../folge46.mp4`

## Nachbesserung nach dem Prüfbericht
- 26,6 s: „Doch die **FIRMA** / baut ihn …“ (nur FIRMA gelb, Fabrik bleibt im Bild). Die Tafel ist 0,3 s länger (2,3 s, damit 5 Wörter lesbar sind); alles danach rückt 0,3 s nach hinten, Gesamtlänge 36,6 s, Musik mit der Pause vor „NIE!“ neu erzeugt.
- 15,6 s: „… entwirft er einen / **NEUEN** / **KÜHLSCHRANK.**“
- 2,6 s: Perücke ohne Hochskalieren, in voller Größe am Rand gegriffen ab dem ersten Bild, dann von oben aufgesetzt, Augen frei.
- 11,0 s: Kreide ohne Wachsen aus Größe 0, in voller Länge in der Hand und mit dem Arm gehoben.
- 34,5 s: Perücke weht nach oben rechts davon (kleiner werdend, ausgeblendet), keine Büschel neben den Armen.
