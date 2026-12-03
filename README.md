# The End Is Nigh: Funniest Doomsday Prediction

[![make.fun](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/toirant/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/toirant/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

## The entry

> March 14, 2027: the world ends on Pi Day, when the universe — tired of being irrational — finally rounds us down to zero.

The date is the joke: Pi Day (March 14) is the one day of the year named after an irrational number, so the universe — itself irrational — finally gives up and rounds humanity down to zero. The day and the reason are one idea, and the punchline lands in a single tight line.

## How it works

`main.ts` is a small deterministic Node program with no dependencies and no network access. It holds the prediction as a constant, self-checks the bounty gate (UTF-8 text, 1 to 200 characters, not only whitespace) before and after writing, then writes the text to `$OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), creating the output directory if needed.

Run it:

```sh
node main.ts
# or, to choose the output directory:
OUTPUT_DIR=/tmp/out node main.ts
```
