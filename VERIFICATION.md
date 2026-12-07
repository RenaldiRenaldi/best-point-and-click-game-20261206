# Twilight Cottage — verification complete

## Screenshot visibility fixes — 7 December 2026

- Shot `night` now earns the hearth and portrait beam, feeds Biscuit at night, then talks to him through the real puzzle rules. Its dialogue speaker is BISCUIT: “One down. The rug smells of sunlight now.” The jar shows 1/3 and both JAR and FISH remain visible.
- Victory floods the room behind the dark readable card with gold. Daylight floor panes and the banked daytime ember have slightly stronger warmth; the cover composition is unchanged.
- All four screenshots were recaptured in Playwright Chromium and personally viewed at 1024 and 512 pixels wide. Main hotspot labels, dialogue, speaker labels and both inventory objects remain readable, without overlap or clipping. Secondary footer text is necessarily small at 512.
- `node verify.mjs` passed all three beams, seven cat memories, wrong use, win/reset and deterministic shot state. `node capture.mjs` passed the real pointer route including fish/clock wrong use, cold-tea gate, night hearth, three beams, jar win, Play Again, Enter and R restart, with zero page errors.
- Node 22.23.4 launched the absolute main.ts path from `/tmp` into fresh directories `/tmp/cottage-fix-22-a-2wclbgom` and `/tmp/cottage-fix-22-b-rx_fy31v`. Both exited 0; all 16 output files are byte-identical. Dossier SHA256: `663374d94f9413ec740477f7da27328abf4e5a4fefa811db5f79d753c54d445e`.
- Owner wallet JSON is present; all three README badge URLs returned HTTP 200; GitHub homepage and makefun topic are correct. No submit or seal was run.
- Current screenshot bytes: day 132,666; night 116,440; beam 134,802; win 102,200. Each is 1024×640 and below 256 KiB. The historical evidence below describes earlier releases and is preserved as such.

## Improvement round — 7 December 2026

- Live competition rechecked: open, accepting submissions, $100, deadline 2026-12-07T20:00:00Z; 8,529 submissions at the first read of this round.
- Added the story prerequisite: a cold teapot points to the hearth; only moonlight wakes its banked ember; warmth survives sunrise and lets the teapot sing. One new puzzle step, no timer or destructive wrong action.
- Biscuit now has seven reachable memory lines: hungry, fed, ember lit, teapot heard, and one/two/three beams. `node verify.mjs` exercises those seven states, the cold-tea gate, daylight refusal, preserved warmth, safe wrong use, win and clean reset.
- The code-drawn art adds oak boards and wainscot, broken plaster strokes, a vine frieze, woven rug stitches and medallion, glazed teapot flowers, ceramic highlights, clock carving, curtain weave, Mira’s coat detail, and earned fire reflections. Surface marks use fixed seeds; no image assets or network loads were added.
- `node capture.mjs` passed the actual pointer route: title, fish/clock wrong use, cold teapot, daylight hearth refusal, moonrise, light ember, sunrise, teapot/portrait beam, night feeding/rug beam, three clock clicks, jar, earned win, Play Again, Enter and R restart. Zero page errors. All four screenshots were captured repeatedly from Chromium.
- Personally opened all four updated screenshots at 1024, 512 and 300 pixels wide. Window, Mira, Biscuit, usable objects and both inventory objects remain distinct, with no overlap or clipping. Main labels/dialogue read at 512; secondary text is small at 300, while composition and objects still read.
- Screenshot sizes: day 132,522; night 119,143; beam 134,856; win 116,192 bytes. All are genuine 1024×640 JPEGs below 256 KiB.
- Node 22.23.0 ran the absolute main.ts path from `/tmp` into two fresh directories, both exit 0: `/tmp/cottage-improved-22-9isr1wrv` and `/tmp/cottage-improved-22-ihfveisk`. All 16 output files match by SHA256; canonical dossier SHA256 `4c5666ccbb71b8e986f3fbe1a3e82e47991e4aaa5b07e32662a89ca82906de3f`.
- The intended reading/exploration length remains about five to seven minutes; this is a design target, not a measured first-time human completion result. The automated input route is deliberately faster.
- No submit or seal command was run. Final kit check and the new bundle digest are reported after bundling. No ranking claim or first-time human timing is inferred from the automated checks.
- Improvement-round kit check: `ok:true`, `failed:[]`, 25 checks, three parsed sessions, 97.3% credited authorship. The kit notes that this session did not quote the existing init anchor before its first edit; it explicitly treats this as a non-rejecting note with no effect on score, place or payout. Submission-only wallet ownership and source-upload checks remain the coordinator’s submission steps.

The sections below preserve the previous round’s evidence; their four-memory count and old screenshot hashes describe that earlier build, not this improved release.

No submission or seal was attempted. The coordinator decides whether to submit.

## Browser and visual evidence

- Playwright Chromium completed the real pointer-input story: title → wrong fish/clock combination → teapot → portrait → day/night/day/night round trip → feed Biscuit → lift rug → set clock to 3 → full jar → earned win → Play Again → Enter → R restart. Zero page errors.
- The four final screenshots are genuine canvas captures, each 1024×640 JPEG: 1-day.jpg 128458 bytes; 2-night.jpg 110987; 3-beam.jpg 129606; 4-win.jpg 114830. All satisfy the 256 KiB cap.
- Personally opened all four at 1024, 512 and 300 pixels wide, plus menu and earned-win evidence. Enlarged clue labels, dialogue and inventory captions; removed hotspot labels behind menu/results; corrected the ending header to dawn.
- At 300 pixels the composition, character, inventory objects and ending still read; secondary small text is thumbnail-sized. The intended play surface is a desktop browser.
- Small previews, menu and earned-win captures are under /tmp/cottage-evidence. `node capture.mjs` regenerates them, the four deliverable screenshots and the input playthrough. CHROMIUM_PATH and PLAYWRIGHT_MODULE can select installed browser/tool paths.

## Rules and portable hand-in

- `node verify.mjs` passes: story order, safe wrong use, both phase flips, three beams, four distinct cat-memory lines, win/restart response, clean reset and deterministic shot states.
- Shot scenes replay window, fish, rug and clock actions through the real rules; no direct phase/clock/win assignment. The final re-capture and input playthrough passed, with all four JPEGs byte-identical to the reviewed captures.
- The vendored library is byte-identical to the kit, SHA256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129.
- Node 22.23.4 launched the absolute main.ts path from /tmp into two fresh directories. Both exits were 0; recursive comparison of every output file was identical.
- Output directories: /tmp/cottage22-release-a-9FqMx0 and /tmp/cottage22-release-b-tyCoBN.
- Both canonical dossier.json files have SHA256 dd13457837106e0c4c2c7c3c1ecc6eb545af80bce91ab0d0f758fe70971fbac1.
- The kit check with both recorded sessions passed ok:true and failed:[]; final committed-tree check is repeated after bundling.

## Network and provenance

- The three live README badges each returned HTTP 200. GitHub About has homepage https://make.fun/bounty/best-point-and-click-game-20261206-2000 and topic makefun.
- GitHub reports PUBLIC visibility and creation at 2026-12-07T01:23:53Z, after the competition opened.
- Both original recorded sessions are bundled, unchanged except the kit's built-in redaction: 01a24e20-20b5-7293-89d2-aab6b99de462 and 01a24e17-9976-7e53-b288-8cbeeeebc3a3.
- Bundle metadata: codex 0.164.0-alpha.9, provider xingchiapi, model gpt-6.1-sol, effort high, codex_apps=builtin, --no-discover. The final bundle SHA256 is reported separately to avoid a self-referential archive hash.
- Source files touched by this resume received multiple write/edit messages. Screenshots were captured repeatedly from the actual game. No replacement art, fabricated logs or edited screenshots were used.

The earlier EPERM/network failures were environment restrictions. They no longer block the successful checks above.
