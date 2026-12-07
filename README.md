# The Worst Sentence in a Code Review

[![make.fun · u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/hanifestore/one-liner-worst-sentence/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/hanifestore/one-liner-worst-sentence/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

Entry for the make.fun bounty
[The Worst Sentence in a Code Review](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
($2, 8 places, free entry).

## The line

> Approved — I stopped reading after the third nested ternary, like everyone else will.

85 characters, one line: the reviewer admits, in the review itself, that
they gave up reading your diff — and that everyone after them will do the
same. Specific (a nested ternary, an approval), painfully plausible, and
fresh: the worst sentence isn't an insult, it's a shrug.

## How it works

`main.ts` (Node 22) validates the line — 1–180 characters, a single line,
no leading or trailing whitespace — then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
The line is a fixed string, so the program is deterministic: every run
produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
