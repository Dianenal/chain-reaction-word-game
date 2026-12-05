# SUBMIT.md — Chain Reaction (make.fun word game bounty)

Bounty: **Build a Word Game People Want to Play**
Page: https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
Prize: $100 USDC, 10 places (1st $30 … 10th $1)
Deadline: **2026-12-06 20:00 UTC = 2026-12-07 04:00 CST**

## The game

**Chain Reaction** — a last-letter word chain game. A word is on screen; you
type a word starting with its last letter, against a 90-second clock. Longer
words and longer streaks earn more points (multiplier up to ×5), rare letters
J/Q/X/Z pay +2 each, one Swap per game rescues you from a nasty letter.
Rules fit in three sentences; a round lasts 90 seconds. Single-file
`index.html`, fully offline, 14,370-word real dictionary (no invented words,
no dead ends — audited).

## What was verified here

- `node scripts/build.mjs` — builds `index.html` (212 KB, 14,370 words).
- `node tests/test-game.mjs` — **23/23 checks pass**: dictionary sanity,
  validation (wrong letter / too short / not a word / repeat), scoring math,
  swap-once rule, 90-second timer, 30 simulated full games (all finish on the
  timer, none ever stuck, 60 words each), dead-end audit over the whole
  dictionary (0 dead ends).
- GitHub access verified: `GET /user` → **Dianenal** (created 2018-12-27,
  0 public repos), via the `custom.github` connector (fine-grained PAT in
  Secure Vault, Contents read/write).
- Rules read from the bounty page and the official requirements API
  (`/api/competitions/<slug>/requirements`): deliverables are `repo_url`,
  `commit_sha` (full 40-char sha, on a branch) and a transcript `bundle` made
  by the kit CLI; screenshots under `screenshots/` are what the judge
  compares; repo must be created after the bounty opened (2026-12-02) — a
  fresh repo satisfies this; root `LICENSE` carries an SPDX line (MIT).

## Repository

- Intended name: **`chain-reaction-word-game`** (public, under Dianenal)
- Intended URL: https://github.com/Dianenal/chain-reaction-word-game
- Commit SHA: **TBD — files not pushed yet (see blockers below)**
- Contents to push: `index.html`, `README.md`, `LICENSE`,
  `words/dictionary.json`, `words/start-words.json`,
  `src/index.template.html`, `scripts/build.mjs`, `tests/test-game.mjs`,
  `screenshots/README.md`, `SUBMIT.md` (+ real screenshots once captured).

## Blockers (need the user / parent agent)

1. **Repo creation blocked.** `POST /user/repos` via the connector returned
   403 (`policy_denied`, rule `POST /user/repos`) — this session cannot create
   repositories through the API. Per the connector doc, the fallback is: the
   user creates the **empty public repo `chain-reaction-word-game`** on
   github.com, then files are uploaded through the Contents API
   (`PUT /repos/Dianenal/chain-reaction-word-game/contents/<path>`, one call
   per file). After the push, verify with
   `GET /repos/Dianenal/chain-reaction-word-game` and pin the final commit
   SHA here.
2. **Screenshots not captured.** No working browser exists in this VM
   (Playwright download blocked; bundled Chromium refuses to start with a
   domain-policy error). Capture 3–4 real screenshots in desktop Chrome per
   `screenshots/README.md`, commit them under `screenshots/` before
   submitting — the judge compares those pictures.
3. **Submission itself is not done** (per instructions): it needs the user's
   make.fun sign-in (GitHub-linked, as repo owner) or a payout wallet in
   `.makefun/owner.json`, plus the kit CLI to make the transcript bundle
   (`node cli/makefun.mjs bundle`) and submit. Download the current kit at
   submission time and run `check` before submitting; do not submit after the
   deadline (2026-12-06 20:00 UTC).

## Submission steps (for the parent agent, once 1–2 are done)

1. User creates empty public repo `chain-reaction-word-game` on github.com.
2. Upload all files above via the Contents API; record the final commit SHA.
3. Capture 3–4 screenshots in desktop Chrome, commit to `screenshots/`.
4. Download the bounty kit, run `bundle` for the transcripts and `check`.
5. Submit on make.fun with repo URL + commit SHA + bundle before
   2026-12-06 20:00 UTC; keep the submission ID for the user.
