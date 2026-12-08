/* Generates many questions for every curriculum topic and checks they are well formed and self-consistent. */
global.window = globalThis;
var fs = require("fs"), path = require("path");
["curr.js", "curr3.js", "curr4.js", "curr5.js", "curr6.js", "curr7.js", "curr8.js"].forEach(function (f) {
  var p = path.join(__dirname, "..", "js", f);
  if (fs.existsSync(p)) eval(fs.readFileSync(p, "utf8"));
});
var C = globalThis.TourCurr, bad = 0, total = 0;
function fail(t, tier, q, why) { bad++; if (bad < 40) console.log("FAIL", t.id, "tier", tier, why, JSON.stringify(q).slice(0, 300)); }
C.TOPICS.forEach(function (t) {
  if (!t.learn || !t.learn.length) fail(t, -1, {}, "no learn");
  for (var tier = 0; tier <= 2; tier++) {
    var seen = {};
    for (var i = 0; i < 300; i++) {
      var q;
      try { q = C.makeQ(t, tier); } catch (e) { fail(t, tier, {}, "throw " + e.message); break; }
      total++;
      seen[q.ask + (q.svg || "")] = 1;
      var blob = JSON.stringify([q.ask, q.hint, q.steps, q.choices, q.unit]);
      if (/NaN|undefined|Infinity|\[object/.test(blob)) { fail(t, tier, q, "bad text"); continue; }
      if (!q.ask) { fail(t, tier, q, "no ask"); continue; }
      if (!q.steps || !q.steps.length) fail(t, tier, q, "no steps");
      if (!q.hint) fail(t, tier, q, "no hint");
      var input;
      if (q.kind === "choice") {
        if (!q.choices || q.choices.length < 2) { fail(t, tier, q, "few choices"); continue; }
        if (new Set(q.choices).size !== q.choices.length) { fail(t, tier, q, "dup choices"); continue; }
        if (!(q.answer >= 0 && q.answer < q.choices.length)) { fail(t, tier, q, "bad answer idx"); continue; }
        input = q.answer;
      } else if (q.kind === "frac") {
        if (!Array.isArray(q.answer) || !q.answer[1]) { fail(t, tier, q, "bad frac"); continue; }
        input = q.answer[0] + "/" + q.answer[1];
      } else if (q.kind === "pair") {
        input = [String(q.answer[0]).replace(".", ","), String(q.answer[1]).replace(".", ",")];
      } else {
        if (typeof q.answer !== "number" || !isFinite(q.answer)) { fail(t, tier, q, "bad num"); continue; }
        if (Math.abs(q.answer * 1e6 - Math.round(q.answer * 1e6)) > 1e-3 && !q.tol) { fail(t, tier, q, "long decimal"); continue; }
        input = String(q.answer).replace(".", ",");
      }
      if (C.check(q, input) !== true) fail(t, tier, q, "self check failed with " + JSON.stringify(input));
    }
    var variety = Object.keys(seen).length;
    if (variety < 8) console.log("LOW VARIETY", t.id, "tier", tier, variety);
  }
});
var per = {};
C.TOPICS.forEach(function (t) { per[t.grade] = (per[t.grade] || 0) + 1; });
console.log("topics", C.TOPICS.length, JSON.stringify(per), "questions", total, "failures", bad);
if (bad) process.exit(1);
