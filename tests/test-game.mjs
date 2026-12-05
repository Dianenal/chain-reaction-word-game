// Logic tests for Chain Reaction. Loads the inline <script> from index.html
// (document is undefined in Node, so the UI wiring is skipped) and exercises
// the pure game factory: validation, scoring, swap, timer, full-game sims,
// and a dictionary dead-end audit.
// Usage: node tests/test-game.mjs
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const m = html.match(/<script>([\s\S]*?)<\/script>/);
if (!m) throw new Error("no inline script found");
const script = m[1];

let passed = 0, failed = 0;
function check(name, cond, extra) {
  if (cond) { passed++; }
  else { failed++; console.log("FAIL:", name, extra ?? ""); }
}

// Seeded RNG for deterministic tests
function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

const testCode = `
;(function () {
  const out = {};
  // --- dictionary sanity ---
  out.dictSize = WORDS.length;
  out.dictUnique = new Set(WORDS).size === WORDS.length;
  out.dictAlpha = WORDS.every(w => /^[a-z]{3,8}$/.test(w));
  out.dictHasQuiz = WORD_SET.has("quiz") && WORD_SET.has("zebra") && WORD_SET.has("xenon");
  out.noBad = !["fuck","xnxx","xerox","xbox","jpg","xml"].some(w => WORD_SET.has(w));
  out.startsOk = START_WORDS.length > 1000 && START_WORDS.every(w => w.length >= 3 && w.length <= 6 && !/[jqxz]$/.test(w));

  // --- validation ---
  const g = createGame({ random: rng(42) });
  g.start();
  const first = g.state.current;
  out.startEndsSafe = !/[jqxz]$/.test(first);
  const need = g.state.requiredLetter;
  out.rejectWrongLetter = g.submit("apple").ok === false || "apple"[0] === need;
  out.rejectShort = g.submit("ab").ok === false;
  out.rejectNonDict = g.submit(need + "zzzz").ok === false;
  out.rejectNonAlpha = g.submit(need + "12").ok === false;
  // find a real valid word for the required letter
  const valid = WORDS.find(w => w[0] === need && w.length >= 3);
  const r1 = g.submit(valid);
  out.acceptValid = r1.ok === true;
  out.scoreAfterOne = g.state.score;
  out.rejectRepeat = g.submit(valid).ok === false;
  out.chainLen = g.state.chain.length;

  // --- scoring math ---
  const s0 = scoreWord("quiz", 0);   // 4 letters x1 + rare q,z = 4+4=8
  const s3 = scoreWord("quiz", 3);   // mult 2: 8 + 4 = 12
  const s6 = scoreWord("apple", 6);  // mult 3: 15 + 0 = 15
  out.scoreQuiz0 = s0.points === 8;
  out.scoreQuiz3 = s3.points === 12;
  out.scoreApple6 = s6.points === 15;
  out.multCap = scoreWord("apple", 30).mult === 5;

  // --- swap ---
  const g2 = createGame({ random: rng(7) });
  g2.start();
  const before = g2.state.current;
  const sw = g2.swap();
  out.swapOk = sw.ok === true && g2.state.current !== before && g2.state.swapsLeft === 0 && g2.state.streak === 0;
  out.swapTwiceRejected = g2.swap().ok === false;

  // --- timer / game over ---
  const g3 = createGame({ random: rng(9) });
  g3.start();
  g3.tick(89999);
  out.stillPlaying = g3.state.status === "playing";
  g3.tick(1);
  out.overAtZero = g3.state.status === "over" && g3.state.timeLeft === 0;
  out.noSubmitAfterOver = g3.submit("apple").ok === false;

  // --- full-game simulation: greedy solver plays 90s ---
  function solveOne(seed) {
    const gg = createGame({ random: rng(seed) });
    gg.start();
    let steps = 0, stuck = 0;
    while (gg.state.status === "playing" && steps < 500) {
      steps++;
      const needL = gg.state.requiredLetter;
      const cand = WORDS.find(w => w[0] === needL && !gg.state.used.has(w));
      if (!cand) { stuck++; break; }
      gg.submit(cand);
      gg.tick(1500); // ~1.5s per word
    }
    return { score: gg.state.score, words: gg.state.chain.length - 1, stuck, over: gg.state.status, steps };
  }
  const sims = [];
  for (let seed = 1; seed <= 30; seed++) sims.push(solveOne(seed));
  out.simCount = sims.length;
  out.simAllOver = sims.every(s => s.over === "over");
  out.simNeverStuck = sims.every(s => s.stuck === 0);
  out.simMinWords = Math.min(...sims.map(s => s.words));
  out.simMaxWords = Math.max(...sims.map(s => s.words));
  out.simMinScore = Math.min(...sims.map(s => s.score));

  // --- dead-end audit: every dictionary word must have a follower ---
  const byFirst = {};
  for (const w of WORDS) (byFirst[w[0]] = byFirst[w[0]] || []).push(w);
  let deadEnds = [];
  for (const w of WORDS) {
    const last = w[w.length - 1];
    if (!byFirst[last] || byFirst[last].length === 0) deadEnds.push(w);
  }
  out.deadEndCount = deadEnds.length;
  out.deadEndSample = deadEnds.slice(0, 5);
  return out;
})();
`;

const sandbox = { console, rng };
vm.createContext(sandbox);
const result = vm.runInContext("var __RESULT__;\n" + script + "\n;__RESULT__ = " + testCode.trim().replace(/^;/, ""), sandbox);

for (const [k, v] of Object.entries(result)) {
  if (typeof v === "boolean") check(k, v === true, JSON.stringify(v));
  else console.log("info:", k, "=", JSON.stringify(v));
}
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
