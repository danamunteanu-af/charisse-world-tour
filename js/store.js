/* Progress lives on this device only. */
(function (root) {
  "use strict";
  var KEY = "charisse-world-tour-v1";

  function today(d) {
    d = d || new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function addDays(iso, n) {
    var p = iso.split("-");
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    d.setDate(d.getDate() + n);
    return today(d);
  }

  function blankGrades() {
    var o = {};
    for (var g = 2; g <= 8; g++) {
      o[g] = { tier: 0, roll: [], sinceTier: 0, correct: 0, firstTry: 0, seen: 0, confident: false, celebrated: false };
    }
    return o;
  }

  function defaultState() {
    return {
      v: 2,
      welcomed: false,
      seen: {},
      mastery: {},
      fans: 0,
      levelSeen: 1,
      streak: { n: 0, best: 0, last: "", freezes: 1 },
      math: { focus: 3, grades: blankGrades() },
      steps: {},
      look: { skin: 2, hair: "waves", color: "#3a2318", top: "tee", bottom: "jeans", shoes: "sneak", acc: "mic" },
      songsOn: [],
      badges: [],
      log: [],
      duoBest: null,
      muted: false,
      offlineSaved: false,
      howTo: false,
      day: { date: "", math: 0, quizOk: 0, steps: 0, style: 0, bonus: false },
      freshNote: ""
    };
  }

  function mergeGrade(g) {
    var b = blankGrades()[3];
    var o = Object.assign({}, b, g || {});
    if (!Array.isArray(o.roll)) o.roll = [];
    if (typeof o.sinceTier !== "number") o.sinceTier = o.roll.length;
    return o;
  }

  function normalize(raw) {
    var base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    var s = Object.assign(base, raw);
    s.math = Object.assign(base.math, raw.math || {});
    s.math.grades = blankGrades();
    var incoming = (raw.math && raw.math.grades) || {};
    for (var g = 2; g <= 8; g++) s.math.grades[g] = mergeGrade(incoming[g]);
    s.streak = Object.assign(base.streak, raw.streak || {});
    s.look = Object.assign(base.look, raw.look || {});
    s.day = Object.assign(base.day, raw.day || {});
    if (!s.steps || typeof s.steps !== "object") s.steps = {};
    if (!Array.isArray(s.badges)) s.badges = [];
    if (!Array.isArray(s.log)) s.log = [];
    if (!Array.isArray(s.songsOn)) s.songsOn = [];
    if (!s.seen || typeof s.seen !== "object" || Array.isArray(s.seen)) s.seen = {};
    if (!s.mastery || typeof s.mastery !== "object" || Array.isArray(s.mastery)) s.mastery = {};
    if (s.math.focus < 2 || s.math.focus > 8) s.math.focus = 2;
    s.v = 2;
    return s;
  }

  function load() {
    try {
      var raw = root.localStorage.getItem(KEY);
      if (!raw) return defaultState();
      return normalize(JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function save(state) {
    try {
      root.localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function clear(state) {
    try { root.localStorage.removeItem(KEY); } catch (e) {}
  }

  root.TourStore = {
    KEY: KEY,
    today: today,
    addDays: addDays,
    defaultState: defaultState,
    load: load,
    save: save,
    clear: clear
  };
})(typeof window !== "undefined" ? window : globalThis);
