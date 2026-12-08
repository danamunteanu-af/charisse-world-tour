/* Keeps progress the same on every device (iPhone, Chromebook...).
   Each family has a secret sync code. The progress is stored online under that code.
   When two copies differ, they are merged so nothing she did on either device is lost. */
(function (root) {
  "use strict";
  var API = "https://charisse-tour-sync.netlify.app/api/progress/";
  var CODE_KEY = "charisse-world-tour-sync-code";
  var STAGE_RANK = { discover: 0, play: 1, understand: 2, translate: 3, apply: 4, master: 5, retrieve: 6 };

  function num(v) { return typeof v === "number" && isFinite(v) ? v : 0; }
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function clone(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  function union(a, b) {
    var out = arr(a).slice();
    arr(b).forEach(function (x) { if (out.indexOf(x) === -1) out.push(x); });
    return out;
  }

  function gradeScore(g) { g = obj(g); return [g.confident ? 1 : 0, num(g.seen), num(g.correct)]; }
  function masteryScore(m) { m = obj(m); return [m.mastered ? 1 : 0, STAGE_RANK[m.stage] || 0, num(m.correct), num(m.visits)]; }
  function better(sa, sb) {
    for (var i = 0; i < sa.length; i++) {
      if (sa[i] > sb[i]) return 1;
      if (sa[i] < sb[i]) return -1;
    }
    return 0;
  }

  /* Merge two saved progress objects. Progress only ever goes up. Settings come from the newer copy. */
  function merge(a, b) {
    if (!a) return clone(b);
    if (!b) return clone(a);
    var aNew = num(a.savedAt) >= num(b.savedAt);
    var newer = aNew ? a : b;
    var older = aNew ? b : a;
    var m = clone(older);
    Object.keys(newer).forEach(function (k) { m[k] = clone(newer[k]); });

    m.welcomed = !!(a.welcomed || b.welcomed);
    m.howTo = !!(a.howTo || b.howTo);
    m.styled = !!(a.styled || b.styled);
    m.placementDone = !!(a.placementDone || b.placementDone);
    m.fans = Math.max(num(a.fans), num(b.fans));
    m.levelSeen = Math.max(num(a.levelSeen), num(b.levelSeen)) || 1;
    m.duoPlays = Math.max(num(a.duoPlays), num(b.duoPlays));
    m.lastBackup = Math.max(num(a.lastBackup), num(b.lastBackup)) || undefined;
    m.badges = union(a.badges, b.badges);
    m.songsOn = union(a.songsOn, b.songsOn);

    var da = obj(a.duoBest), db = obj(b.duoBest);
    m.duoBest = (a.duoBest || b.duoBest) ? clone(num(da.t) >= num(db.t) ? a.duoBest || b.duoBest : b.duoBest) : null;

    m.counts = {};
    [a.counts, b.counts].forEach(function (c) {
      Object.keys(obj(c)).forEach(function (k) { m.counts[k] = Math.max(num(m.counts[k]), num(c[k])); });
    });

    // math grades
    var ma = obj(a.math), mb = obj(b.math);
    m.math = clone(obj(newer.math));
    m.math.grades = {};
    var ga = obj(ma.grades), gb = obj(mb.grades);
    Object.keys(ga).concat(Object.keys(gb)).forEach(function (g) {
      if (m.math.grades[g]) return;
      var pick = better(gradeScore(ga[g]), gradeScore(gb[g])) >= 0 ? (ga[g] || gb[g]) : gb[g];
      m.math.grades[g] = clone(pick);
      var other = pick === ga[g] ? gb[g] : ga[g];
      if (other) {
        m.math.grades[g].confident = !!(pick.confident || other.confident);
        m.math.grades[g].celebrated = !!(pick.celebrated || other.celebrated);
        m.math.grades[g].firstTry = Math.max(num(pick.firstTry), num(other.firstTry));
      }
    });

    // subject steps (interviews)
    m.steps = {};
    var sa = obj(a.steps), sb = obj(b.steps);
    Object.keys(sa).concat(Object.keys(sb)).forEach(function (id) {
      if (m.steps[id]) return;
      var x = obj(sa[id]), y = obj(sb[id]);
      var base = clone(num(x.t) >= num(y.t) ? (sa[id] || sb[id]) : sb[id]);
      base.done = !!(x.done || y.done);
      base.tries = Math.max(num(x.tries), num(y.tries));
      base.firsts = Math.max(num(x.firsts), num(y.firsts));
      m.steps[id] = base;
    });

    // lessons and topics
    m.mastery = {};
    var xa = obj(a.mastery), xb = obj(b.mastery);
    Object.keys(xa).concat(Object.keys(xb)).forEach(function (id) {
      if (m.mastery[id]) return;
      var pick = better(masteryScore(xa[id]), masteryScore(xb[id])) >= 0 ? (xa[id] || xb[id]) : xb[id];
      m.mastery[id] = clone(pick);
    });

    // situations already seen (so questions do not repeat)
    m.seen = {};
    var ea = obj(a.seen), eb = obj(b.seen);
    Object.keys(ea).concat(Object.keys(eb)).forEach(function (id) {
      if (m.seen[id]) return;
      var x = ea[id], y = eb[id];
      if (x && y && typeof x === "object" && typeof y === "object") {
        var s = clone(num(x.n) >= num(y.n) ? x : y);
        if (x.first && y.first) s.first = Math.min(x.first, y.first);
        m.seen[id] = s;
      } else m.seen[id] = clone(x || y);
    });

    // streak of days
    var ta = obj(a.streak), tb = obj(b.streak);
    var lastA = String(ta.last || ""), lastB = String(tb.last || "");
    var st = clone(lastA > lastB ? ta : lastB > lastA ? tb : (num(ta.n) >= num(tb.n) ? ta : tb));
    st.best = Math.max(num(ta.best), num(tb.best), num(st.n));
    m.streak = st;

    // today's missions
    var dA = obj(a.day), dB = obj(b.day);
    if (dA.date && dA.date === dB.date) {
      m.day = { date: dA.date };
      ["math", "quizOk", "steps", "style"].forEach(function (k) { m.day[k] = Math.max(num(dA[k]), num(dB[k])); });
      m.day.bonus = !!(dA.bonus || dB.bonus);
    } else m.day = clone(String(dA.date || "") > String(dB.date || "") ? dA : dB);

    // recent activity log
    var seenLog = {};
    m.log = arr(a.log).concat(arr(b.log)).filter(function (e) {
      var k = e && (e.t + "|" + e.text);
      if (!e || seenLog[k]) return false;
      seenLog[k] = true;
      return true;
    }).sort(function (x, y) { return num(y.t) - num(x.t); }).slice(0, 30);

    m.savedAt = Math.max(num(a.savedAt), num(b.savedAt));
    return m;
  }

  function same(a, b) {
    var x = clone(a), y = clone(b);
    if (x) { delete x.savedAt; delete x.fansBase; }
    if (y) { delete y.savedAt; delete y.fansBase; }
    return JSON.stringify(x) === JSON.stringify(y);
  }

  function getCode() {
    try { return root.localStorage.getItem(CODE_KEY) || ""; } catch (e) { return ""; }
  }
  function setCode(code) {
    try {
      if (code) root.localStorage.setItem(CODE_KEY, code);
      else root.localStorage.removeItem(CODE_KEY);
    } catch (e) {}
  }
  function cleanCode(text) {
    var c = String(text || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    return /^[a-z0-9]{16,64}$/.test(c) ? c : "";
  }
  function newCode() {
    var chars = "abcdefghjkmnpqrstuvwxyz23456789";
    var out = "";
    var bytes = new Uint8Array(20);
    (root.crypto || root.msCrypto).getRandomValues(bytes);
    for (var i = 0; i < bytes.length; i++) out += chars[bytes[i] % chars.length];
    return out;
  }

  function pull(code) {
    return fetch(API + code, { cache: "no-store" }).then(function (res) {
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("pull " + res.status);
      return res.json();
    });
  }
  function push(code, state, keepalive) {
    return fetch(API + code, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state),
      keepalive: !!keepalive
    }).then(function (res) {
      if (!res.ok) throw new Error("push " + res.status);
      return true;
    });
  }

  root.TourSync = {
    API: API,
    merge: merge,
    same: same,
    getCode: getCode,
    setCode: setCode,
    cleanCode: cleanCode,
    newCode: newCode,
    pull: pull,
    push: push
  };
})(typeof window !== "undefined" ? window : globalThis);
