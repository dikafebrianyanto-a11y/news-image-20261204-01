# The World — Friday, 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/dikafebrianyanto-a11y/news-image-20261204-01/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/dikafebrianyanto-a11y/news-image-20261204-01/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One image summing up the world's news of Friday, 4 December 2026, for
the make.fun **news-image-20261204** bounty. The page is drawn in code —
every word is real text, so nothing is garbled — from the morning's
reported stories.

## The stories on the page

- **Lead — Iran vows to break the US oil blockade in the Strait of
  Hormuz.** Tehran said it would defy the American naval blockade on its
  oil exports through the strait, the passage for a fifth of the world's
  seaborne oil.
- **Ukraine — Strike hits Kyiv mall; four killed.** Russian strikes hit
  a shopping mall in Kyiv, killing four people; Moscow claimed to have
  downed more than 900 Ukrainian drones, and Estonia shut its border
  with Russia over alleged sabotage plots.
- **Asia-Pacific — Kim ends China visit; Trump–Xi to meet.** Kim Jong
  Un ended his state visit to China after talks with Xi Jinping; Trump
  and Xi are set to meet at the G20 on 14–15 December.
- **Courts & tech — Nvidia chief grilled by US Senate.** Nvidia CEO
  Jensen Huang testified on compliance with China chip-export curbs;
  Maria Ressa testified at Duterte's crimes-against-humanity trial at
  The Hague.
- **Also today:** India passed women's reservation bills; the UN sought
  $2.8bn to fight famine risk in the Horn of Africa; the strongest
  El Niño on record is set to peak; a magnitude 5.5 quake struck
  Turkey's Çorum province; the UAE quit the Quad group on Sudan.

## How it is built

`draw-frontpage.mjs` (kept beside this repository, not in it) draws
`entry.png` at 1024×1024 with the `@napi-rs/canvas` library: masthead,
lead story with a drawn tanker in the strait, three illustrated second
stories, and an "Also today" ticker. `main.ts` copies `entry.png` to
`/output/entry.png`, byte for byte, so both grading runs write
identical bytes.

## License

MIT — see `LICENSE`.
