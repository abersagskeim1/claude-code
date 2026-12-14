# REVIEW – Folge 28 „Tulpenmanie“ (Mythos-Check; Staffel 3)

- 36,5 s, 1080×1920, 30 fps, 1095 Frames, H.264 + AAC. 15 Szenen + Hintergrund + Klotz + Untertitel als Sub-Kompositionen.
- Quellen: `tools/gen.mjs` (`node tools/gen.mjs .`), `tools/sfx.py` (`python3 tools/sfx.py assets/sfx 36.5 30.7`, eigener F-Dur-Walzer 150 bpm, Drehorgel-Klang; neu: coins, latch, glass, creak, handbell, whistle, crunch, clang, sigh, sniff), `tools/master.sh`, `tools/thumb.mjs` („5.000 GULDEN?!“, 122 px, eine Zeile, Punkt eigenes Element), Prüfskripte wie Folge 27. Lilita One als Data-URI. CLI 0.10.38, Telemetrie aus (HYPERFRAMES_NO_TELEMETRY=1, DO_NOT_TRACK=1).
- Darstellung: Waage Tulpe ↔ Treppengiebelhaus (Hook/Thumbnail), Grachtenhäuser, geflammte Tulpe mit Stiel/Blättern, Virus lila, rund, gewellt (keine Stacheln, kein Gesicht), Tulpenzwiebel braun mit Spitze vs. Küchenzwiebel golden mit Schalenringen (Biss zeigt weiße Ringe), Gitter hell und rund, Historikerin nur Hand + Ärmel. Keine Flaggen, Gesichter, Namen, Gemälde. Zahlen im Bild nur 1637, 5.000 Gulden, FEB (Februar 1637 im Text).
- Text-Umstellungen: „Holland, vor / fast 400 Jahren.“, „Die Preise steigen / und steigen.“, „Angeblich aß / ein Matrose / eine Zwiebel.“ („eine Tulpenzwiebel.“ ist 924 px > 920; „Angeblich“ bleibt), „Pleitefälle? / Sie fand / KEINEN.“ (200 px).
- Klotz-Gag: Mini-Tresor links neben ihm (Tür auf, EINE Zwiebel glitzert, zu), beim Absturz tätschelt er ihn; bei KEINEN atmet er aus (Wölkchen); am Ende holt er eine „Zwiebel“ – Küchenzwiebel – beißt hinein, Tränen in offenen Augen. Ab 35,28 s fallen Zwiebel und Tresor unten raus, Tränen blenden aus, Mimik zur Frame-0-Pose.

## Gemessen (nach dem letzten Render)
- check ok (0 Fehler; Hinweis Safe-Zone rechts für Hook, Tinte endet bei x 989). overlap 40 px: keine Treffer. layout 16/16 ok. platefit 3/3 (+ Klotz-Requisiten ohne Beschriftung). lidcheck ok.
- bounds (jedes Frame): DOM x 85–995, Tinte x 90–995, Untertitel-Tinte x 86–989 / y 300–711.
- cutcheck 0 Löcher an 14 Schnitten + Loop, Frame 0 vs. letztes Δ 0,54/255. −14,0 LUFS, −4,0 dBTP (AAC), Bild = Ton = 36,500 s.
