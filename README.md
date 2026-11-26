# The Printer Apology

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/ujang201/printer-apology/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/ujang201/printer-apology/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)

One apology note as if an office printer wrote it — at most 120 characters, judged in pairs by a house judge model.

## The apology

> "Sorry I ate your report and jammed on page 39. The cheap paper tasted like regret, and honestly, so did the staples." (116 characters)

## Why it works

It is the printer speaking, not the office writing about the printer. Three things every office worker recognises: the printer eating a report and jamming mid-print, the cheap paper it is fed, and the staples it keeps swallowing. The first-person apology — "Sorry I ate your report" — makes it a genuine note from the machine. The "page 39" detail is deliberate: a jam on the last page hurts more than a jam on the first. The punch lands at the end: the staples, the smallest indignity, are what finally got to it.

## How it runs

`main.ts` is a deterministic TypeScript program (Node 22): no randomness, no clock, no network, no input. It validates the apology against the gate (UTF-8 text, 1–120 characters, not only whitespace, a single line) and writes it to `$OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when `OUTPUT_DIR` is unset).

```
node main.ts
```

Built with [make.fun](https://make.fun/r/wfjv7kgb).
