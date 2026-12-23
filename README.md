# Oasis Kart Grand Prix

[![make.fun bounty](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/xupeng118/makefun-oasis-kart/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/xupeng118/makefun-oasis-kart/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

A top-down kart racer in a single offline HTML file. Eight karts line up on
the grid of a palm-ringed oasis circuit — grandstand, bunting, a pond in the
infield — and race three laps for the chequered flag. You start fifth, with
four rivals to chase and three breathing down your neck.

## How to race

Open `game/index.html` in any desktop or mobile browser. No build step, no
network traffic, nothing to install.

- **↑ / W** — drive · **↓ / S** — brake and reverse
- **← →** or **A / D** — steer
- **Shift** (hold while steering) — drift; release after a second for a boost
- **Space** — use your item (also starts the race and restarts it)
- **P** — pause · **R** — restart · **M** — mute
- On touch screens, on-screen buttons steer, drive, brake and fire items

## The race

Grab the golden **? item boxes** scattered around the circuit for one of four
items: a **Turbo Melon** boost, a **Bubble Shield** that blocks one hit, an
**Oil Slick** to drop behind you, or a **Pepper Rocket** that spins the kart
it catches. Chevron **boost pads** fling you down the straights, red-and-white
kerbs mark the edge, and the sand and grass beyond them drag you down — cut
the hairpin and you will feel it. Rival karts pick up and use items too, slow
for the bends, and lean on you in the pack.

The HUD keeps the lap counter, your position out of eight, the race clock and
your best lap, a live standings strip, a circuit minimap with every kart on
it, your held item and a speedometer. Cross the line after lap three and the
results board shows the full classification.

## Under the hood

Everything is procedural canvas drawing — the Catmull-Rom circuit with its
kerbs, chequered start line and numbered grid slots, the pond, palms, tyre
stacks and grandstand crowd, and the eight karts with drivers, spoilers and
boost flames. Lap and position tracking follows each kart's progress along
the centreline, so shortcuts cannot fake a lap. Sound is synthesised with
WebAudio — an engine hum that follows your speed, countdown beeps, pickup and
item cues — and only starts after your first key press or tap.

`main.ts` (Node 22.18+, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored make.fun library:

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

Screenshot poses are built in: open the game with `?demo=grid`, `?demo=race`,
`?demo=item` or `?demo=finish`.

MIT licensed.
