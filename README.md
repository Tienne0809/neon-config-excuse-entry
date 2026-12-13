# Neon Config — One-Line Excuse


[![make.fun](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8.svg)](https://make.fun/bounty/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8)
[![rank](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8/Tienne0809/neon-config-excuse-entry/rank.svg)](https://make.fun/bounty/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8)
[![reward](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8/Tienne0809/neon-config-excuse-entry/reward.svg)](https://make.fun/bounty/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8)

A single-line entry: an AI agent's excuse for adding a 400-line config file
just to print hello world.

## What it does

Running `main.ts` deterministically writes the one-line entry, followed by a
newline, to `/output/entry.txt`. If that path is not writable, it falls back
to `./output/entry.txt`.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
