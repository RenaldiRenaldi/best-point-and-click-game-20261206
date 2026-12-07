# Twilight Cottage

![Best Point-and-Click Game](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![Current rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/RenaldiRenaldi/best-point-and-click-game-20261206/rank.svg)
![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/RenaldiRenaldi/best-point-and-click-game-20261206/reward.svg)

[Competition page](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

Mira keeps the last little cottage between evening and night. Click the sun in the window to change the same room's hour, read the clues in its objects, and help Biscuit the cat find three sleeping sunbeams.

## Play

Serve game/ as static files and open game/index.html in a desktop browser. Click a glowing object to look or use it. Click the fish in the inventory, then Biscuit at night. Click the window's sun or moon to change the room. The jar holds the beams; click it when it is full.

The room, characters, and interface are drawn in Canvas 2D. The game makes no network requests and uses no external assets.

Enter starts the adventure. Escape puts away the selected fish. R restarts at the title; Play Again resets the completed story. See VERIFICATION.md for the outstanding browser and packaging checks.

## Build and screenshots

Node 22.18+ runs `node main.ts`, which copies game/ and screenshots/ to MAKEFUN_OUTPUT_DIR (default /output) and writes the canonical make.fun dossier. `node serve.ts` previews this repository at http://127.0.0.1:8080.

`node verify.mjs` checks the rules, inventory recovery, cat memory, ending and reset without a browser. `node capture.mjs` uses Playwright Chromium to capture the four shot scenes and exercise a complete win through real pointer events. Set PLAYWRIGHT_MODULE to an installed Playwright package path if needed.

Anchor from makefun init: makefun anchor 3831befd1fd34d10b022b2022d76b12707b34bbf round 34601073.
