# Twilight Cottage — verification complete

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
