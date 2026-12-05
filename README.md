# Chain Reaction — Last-Letter Word Chain

A small, complete word game you can actually play. Open `index.html` in any
browser — no build step, no network, no sign-up.

**Play it:** https://dianenal.github.io/chain-reaction-word-game/ *(after the
repo is published — or just open `index.html` locally)*

## The twist

Most word games ask you to *find* words. This one asks you to *chain* them:
every word you play must start with the **last letter** of the previous word,
against a 90-second clock.

- **Streaks pay.** Every 3 words in a row without a miss raises your
  multiplier (up to ×5).
- **Rare letters pay.** Each J, Q, X, Z in a word is worth +2 bonus points.
- **One Swap per game.** Stuck on a nasty letter? Swap the word on screen for
  a fresh one — your streak resets.
- **No dead ends.** The dictionary was audited: every word has at least one
  legal follower, and start words never end in J, Q, X or Z.

## Rules (the whole game, in three sentences)

1. Type a word that starts with the last letter of the word on screen.
2. Longer words and longer streaks earn more points; rare letters (J, Q, X, Z)
   pay +2 each.
3. You have 90 seconds — chain as many real words as you can. No repeats.

Example: **planet** → **train** → **noble** → **eagle** …

## Controls

- Type a word, press **Enter** (or click GO) to play it.
- **Swap start word** — once per game, replaces the word on screen.
- **Play again** — starts a fresh 90-second round.
- Best score is saved in your browser (localStorage).

## Scoring

| | Points |
|---|---|
| Each letter in your word | 1 × streak multiplier (×1–×5) |
| Each J, Q, X, Z in your word | +2 |
| Streak multiplier | +1 every 3 consecutive valid words, capped at ×5 |

## The word list

14,370 common English words (3–8 letters), built from the public
`google-20000-english` frequency list
([first20hours/google-10000-english](https://github.com/first20hours/google-10000-english)),
with a small blocklist for abbreviations, trademarks and adult terms, plus a
handful of hand-verified rare-letter words (xenon, xylem, xenia, xeric, xebec,
xyst, xray). The full list is in `words/dictionary.json`; the start-word pool
(common 3–6 letter words never ending in J/Q/X/Z) is in
`words/start-words.json`. Regenerate the game with `node scripts/build.mjs`.

## Files

- `index.html` — the whole game, single file (dictionary inlined, 212 KB)
- `src/index.template.html` — the template `build.mjs` renders
- `scripts/build.mjs` — injects the dictionary into the template
- `tests/test-game.mjs` — logic tests (run with `node tests/test-game.mjs`)
- `words/` — dictionary and start-word pool
- `screenshots/` — captures of the game running (taken in a desktop browser)

## Tests

`node tests/test-game.mjs` — 23 checks, all passing: dictionary sanity
(14,370 unique real words, no blocklisted terms), validation (wrong letter,
too short, not a word, repeat), scoring math, swap-once rule, 90-second timer,
30 simulated full games (none ever stuck, 60 words each), and a dead-end audit
over the whole dictionary (0 dead ends).

## License

MIT — see `LICENSE`.
