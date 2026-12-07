const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

function load(file) {
  const code = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
  vm.runInThisContext(code, { filename: file });
}

load("js/math.js");
load("js/content.js");
const M = globalThis.TourMath;
const C = globalThis.TourContent;

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function expectValue(p) {
  const o = p.operands || [];
  switch (p.check) {
    case "add": return o[0] + o[1];
    case "sub": return o[0] - o[1];
    case "mul": return o[0] * o[1];
    case "div": return o[0] / o[1];
    case "quot": return Math.floor(o[0] / o[1]);
    case "cents": return o.reduce((a, b) => a + b, 0) / 100;
    case "change": return (o[0] - o[1]) / 100;
    case "percent": return (o[0] * o[1]) / 100;
    case "frac": return (o[0] * o[1]) / o[2];
    case "mean": return o.reduce((a, b) => a + b, 0) / o.length;
    case "scale": return o[0] * o[1];
    case "power": return o[0] ** o[1];
    case "eq": return (o[2] - o[1]) / o[0];
    case "pythag": return Math.sqrt(o[0] * o[0] + o[1] * o[1]);
    case "sci": return o[0] * 10 ** o[1];
    case "choice": return null;
    default: throw new Error("unknown check " + p.check);
  }
}

const games = ["cafe", "family", "tickets", "atelier", "rhythm", "ensaio"];
let n = 0;
for (const game of games) {
  for (let grade = 3; grade <= 8; grade++) {
    for (let tier = 0; tier <= 3; tier++) {
      const rng = mulberry32(grade * 1000 + tier * 50 + game.length * 17);
      for (let i = 0; i < 40; i++) {
        const p = M.nextProblem({ game, grade, tier, rng });
        assert.ok(p.ask && p.hint && p.solution, "missing text " + game + grade);
        assert.strictEqual(p.grade, grade);
        if (p.kind === "choice") {
          assert.ok(p.choices[p.answer], "bad choice index");
          if (p.check === "choice") {
            assert.strictEqual(p.choices[p.answer], p.operands[0] + "/" + p.operands[1]);
          }
          assert.strictEqual(M.isCorrect(p, p.answer), true);
          assert.strictEqual(M.isCorrect(p, (p.answer + 1) % 4), false);
        } else {
          const value = expectValue(p);
          assert.ok(Number.isFinite(p.answer), "nan " + p.check);
          assert.ok(Math.abs(p.answer - value) < 1e-6, p.check + " " + p.answer + " vs " + value + " " + JSON.stringify(p.operands));
          if (p.check === "change" || p.check === "cents") assert.ok(p.answer >= -0.001, "negative money");
          if (p.check === "div" || p.check === "eq" || p.check === "frac" || p.check === "percent" || p.check === "mean") {
            assert.ok(Math.abs(p.answer - Math.round(p.answer)) < 1e-6, "non integer " + p.check);
          }
          assert.strictEqual(M.isCorrect(p, String(p.answer).replace(".", ",")), true);
          if (p.unit === "€") assert.strictEqual(M.isCorrect(p, M.euroText(Math.round(p.answer * 100))), true);
          assert.strictEqual(M.isCorrect(p, p.answer + 3), false);
        }
        n++;
      }
    }
  }
}

assert.strictEqual(M.parsePt("1.200"), 1200);
assert.strictEqual(M.parsePt("1.200,50"), 1200.5);
assert.strictEqual(M.parsePt("2,5 €"), 2.5);
assert.strictEqual(M.isCorrect({ kind: "number", decimals: true, answer: 1.5 }, "1,50"), true);

const ids = new Set();
for (const step of C.STEPS) {
  assert.ok(!ids.has(step.id), "dup " + step.id);
  ids.add(step.id);
  assert.strictEqual(step.questions.length, 3, step.id);
  step.questions.forEach((q) => {
    assert.ok(q.choices.length >= 3);
    assert.ok(q.a >= 0 && q.a < q.choices.length);
    assert.ok(q.hint && q.why && q.q);
  });
}
for (const stop of C.STOPS) {
  if (stop.kind === "step") assert.ok(C.stepById(stop.stepId), "missing step " + stop.stepId);
}
const periods = [1, 2, 3].map((p) => C.STOPS.filter((s) => s.period === p).length);
assert.deepStrictEqual(periods, [16, 16, 16]);
for (const sub of C.SUBJECTS) {
  const count = C.STEPS.filter((s) => s.subject === sub.id).length;
  assert.ok(count >= 4, sub.id + " only " + count);
}

console.log("ok", n, "problems;", C.STEPS.length, "steps;", C.STOPS.length, "stops");
