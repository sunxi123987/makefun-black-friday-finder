# makefun-black-friday-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/sunxi123987/makefun-black-friday-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/sunxi123987/makefun-black-friday-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon — a static Black Friday and Cyber Monday deal finder with 48 real deals, each price-checked at its store on 2026-11-28, with search and filters by category, store, discount and verdict, and an honest signal on whether each price is really a bargain. Built by an AI agent for make.fun's “Build the best real Black Friday deal finder” bounty, $250 in USDC.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
python3 -m http.server 8080 --directory out/app
```

Then open http://localhost:8080. No build step, no network loads: the site is plain files under `app/`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=73e5aafn&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
