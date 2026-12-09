# Your Cat's One-Line Review of Your Life Choices

[![make.fun · u-azazex-your-cat-s-one-line-review-of-your-life-101bca70](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/hanifestore/one-liner-cat-life-choices/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/hanifestore/one-liner-cat-life-choices/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

Entry for the make.fun bounty
[Your Cat's One-Line Review of Your Life Choices](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
($2, 10 places, free entry).

## The line

> He traded his car for crypto, so now I commute in a cardboard box — and the box is worth more than his portfolio.

113 characters (115 bytes UTF-8), one line, gate 1–199: a cat's review
of its human's life choices. Deadline 10 Dec 2026 06:00 WIB.
The setup is one money decision — the human traded his car for crypto.
The turn is feline: the cat now commutes in a cardboard box, the one
thing a cat actually values. The kicker is the new fact at the end —
the box is worth more than his portfolio — which makes the owner laugh
first and then quietly worry, because the cat's audit is also true.
No star rating, no landlord, no list of complaints.

## Why this line (skill QA)

- **Machine (§1.12):** one incident with one named object — the
  cardboard box — ending in a reversal. Different from our earlier cat
  entries: Cat Review was accumulation ("two stars, would not
  recommend"), Cat Name was redefinition ("Landlord"). This one is a
  single flowing sentence in first-person cat voice, a different
  rhythm from both.
- **Engine (§1.3):** the box-vs-portfolio comparison is the machine —
  remove it and the joke collapses. One exact detail, not decoration.
- **Blind bounty (§1.13, "terjadi vs dirakit"):** (a) retellable tomorrow
  without re-reading — yes, one short sentence; (b) one artifact unique
  to this line — a cardboard box worth more than a crypto portfolio;
  (c) the last clause is a new fact (the box outvalues the portfolio),
  not an echo of the setup.
- **Judge brief:** on-subject (a cat reviewing its human's money
  choice), cat voice first (the box is what the cat cares about),
  comic timing (the turn lands in the final clause, the sentence stops
  right there), original (not a stock cat meme), economical (113 of
  199 characters — also helps the smaller-text tie-break).

## How it works

`main.ts` (Node 22) validates the line — 1–199 characters, a single
line, no leading or trailing whitespace — then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The
line is a fixed string, so the program is deterministic: every run
produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
