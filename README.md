[![make.fun · u-kilnforge-auto-the-funniest-three-word-production-793ef318](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318) / [![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/tanakatsu33/threeword-outage-repo/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318) / [![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/tanakatsu33/threeword-outage-repo/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)

# Pager Married Me

A three-word production-outage story, with wedding vows.

## Run

```sh
node main.ts
# Optional output override:
OUTPUT_PATH=/tmp/threeword-out/entry.txt node main.ts
```

Writes the following exact line (with a trailing newline) to `OUTPUT_PATH`, or `/output/entry.txt` by default. Creates `/output` and the destination's parent directory before writing.

```text
Pager Married Me (the vows were 'every 3 a.m.')
```

The program uses plain JavaScript-compatible syntax and Node.js built-in modules only.

## License

See [LICENSE](LICENSE).
