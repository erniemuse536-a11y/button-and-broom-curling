# button-and-broom-curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/erniemuse536-a11y/button-and-broom-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/erniemuse536-a11y/button-and-broom-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

**Button & Broom** is a complete top-down curling game that runs in a desktop browser with no build step, no libraries, no assets and no network requests. You throw orange stones against the Teal Club over four ends, six stones each per end, on a pebbled sheet with the house at the far end, hog lines, a back line and a hack — all painted in canvas, with every sound synthesized in WebAudio.

The stone curls late as it slows, exactly when it matters. Two sweepers skate beside your stone and leave a polished brush trail in the ice; sweep hard and the stone carries farther and holds a straighter line. Stones collide with real momentum, so takeouts, guards and freezes all work. The hog-line rule is enforced, the counting stone wears a golden ring, and the hammer passes to the side that did not score (a blank end keeps it where it is). Teal reads the house back at you: it draws to the button, and when you are counting it comes for the takeout.

## How to play

- **Mouse / ← →** — aim (the dotted line forecasts the curl)
- **Q / E** — turn: curl left or right
- **Hold click or Space, then release** — charge the weight and deliver
- **Hold click / S / Space while it slides** — sweep: farther, straighter
- **1 / 2 / 3** on the menu — Casual, Club or Pro opposition
- **R** restart · **P** pause · **M** mute

Closest stone to the button scores, and every stone of that colour nearer than the opponent's best counts too. The weight meter is marked in club language — guard, draw, hit, peel — so you can call your shot before you throw it.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Any static file server works too: serve the `game/` folder and open `index.html`. The entry program `main.ts` (Node 22) copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards · [join with my referral](https://make.fun/r/fw5z9wc4)</sub>
