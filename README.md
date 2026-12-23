
# Skyline Sprint

A 60-second event-booth mini game built for **Category 3 (Event Mini Game)** of the
Cloud9 x JetBrains: Sky's The Limit Hackathon 2026.

Catch golden orbs, dodge red blocks, build combos. One round, instant restart,
keyboard (arrows / A,D) and touch buttons — designed for a fan walking up to a booth.

## Run
Open `index.html` in any browser, or serve the folder: `python3 -m http.server 8000`

## Test
`node tests/game.test.mjs` — deterministic core-logic tests (movement clamping,
orb scoring, block damage, 60-second round end, seed determinism).

## JetBrains tooling
Junie CLI (JetBrains coding agent) is installed for this project
(`junie --version` → 26.9.7) with project config in `.junie/`. Authentication with a
JetBrains account / hackathon trial code is the remaining step before Junie-assisted
iteration; no claim of Junie-generated code is made until that session runs.

## License
MIT — see LICENSE.
