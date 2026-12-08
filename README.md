# Your Houseplant's One-Line Review of You

[![Competition](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![Rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/prosky1/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277-entry/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![Reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/prosky1/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277-entry/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

Entry for the [Your Houseplant's One-Line Review of You](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277) bounty on make.fun: the one-line performance review a houseplant would give its caretaker, in the plant's own voice, judged pairwise.

## The line

> I asked for water and got a mist, a pep talk, and a YouTube video about resilience.

83 characters, one sentence, one line.

## How it works

`main.ts` (Node 22+, standard library only) validates the line — non-empty, at most 199 characters, a single line, exactly one sentence, no surrounding or double whitespace — then writes it verbatim to `/output/entry.txt` and verifies the round-trip by reading the file back and comparing bytes.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
