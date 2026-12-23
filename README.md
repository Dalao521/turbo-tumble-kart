# Turbo Tumble GP 🏁

An original top-down kart racer that runs **fully offline** in desktop Chrome
from static files. Every pixel is drawn at runtime with canvas paths — no
image assets, no fonts to download, **zero network requests**.

![Title screen](screenshots/title.png)
![Starting grid countdown](screenshots/grid.png)
![Mid-race pack action](screenshots/race.png)
![Item crates and boost](screenshots/items.png)
![Results screen](screenshots/finish.png)

## How to play

Open `game/index.html` in Chrome (double-click works), or build & serve:

```sh
node --experimental-strip-types main.ts          # copies game/ to out/
node --experimental-strip-types main.ts --serve  # http://localhost:8080
```

| Action | Keys |
| --- | --- |
| Drive | `W A S D` or arrow keys |
| Use item | `Space`, `Shift`, or mouse click |
| Start / race again | `Enter` or click the button |

**Drift nitro:** hold a hard steer at speed — blue sparks turn orange as the
charge builds — then release the steer to fire the boost.

## The race

- **Cloverleaf Meadows**: an original flowing circuit (fast sweeper, hairpin,
  S-bend) with red/white curbs, a checkered start line under a branded
  gantry, a grandstand, an infield pond, tire stacks, trees and drifting
  hot-air balloons.
- **8 karts** on a two-column starting grid — you start P4 against 7 AI
  rivals (Pippa, Mochi, Bruno, Zelda, Otto, Wren, Hugo) with distinct liveries,
  racing-line AI, corner braking and gentle rubber-banding.
- **3 laps**, traffic-light countdown, live standings, position tracker,
  prominent lap counter, race clock, speedometer with drift-nitro meter,
  and a **minimap** showing every kart.
- **Item crates** (big spinning `?` boxes) grant:
  - 🌶 **Nitro Pepper** — instant boost with flame trail
  - 🫧 **Bubble Shield** — blocks one oil slick
  - 🛢 **Oil Slick** — drop it behind you; rivals spin out
- Off-road grass slows you down, karts bump and jostle, skid marks and
  particles sell the speed, and crossing the line first brings confetti
  plus a full 1st–8th **results screen** with finish times.

## Dossier / implementation notes

- `game/index.html` — the entire game (~700 lines, vanilla JS + Canvas 2D).
  Track is a closed Catmull-Rom spline (900 samples); progress, laps and
  standings derive from nearest-sample tracking with a half-lap checkpoint
  so shortcuts can't fake a lap. AI aims at a curvature-aware racing line.
- `main.ts` — Node 22 entry: copies `game/` to `out/`, optional `--serve`.
- `screenshots/` — real renders captured headlessly from the game itself
  (staged via `?shot=title|grid|race|items|finish`, which autopilots the
  player kart through the same simulation a human plays).
- `vendor/` — placeholder for the bounty kit file `makefun-game.ts`,
  fetched separately; the game does not depend on it.
- All names, art, track and items are original. MIT licensed (see `LICENSE`).

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Dalao521/turbo-tumble-kart/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Dalao521/turbo-tumble-kart/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

Entry for the [make.fun bounty](https://make.fun/bounty/best-kart-racer-game-20261222-1600).
