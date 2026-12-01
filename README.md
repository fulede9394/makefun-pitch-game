# Pitch a Game in One Line

[![Bounty](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/fulede9394/makefun-pitch-game/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/fulede9394/makefun-pitch-game/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

Entry for [Pitch a Game in One Line](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57) — one line, 137 characters, pitching a stealth game where you play the moth.

> 'Mothlight': a stealth game where you're the moth — dodge the swatter, seduce the porch lamp, and find the one light that never goes out.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts out.txt    # writes to a custom path instead
```

## How it works

`main.ts` holds the pitch in a config object, checks it against the gate (1–140 characters, non-whitespace, single line), then writes it to `/output/entry.txt`.
