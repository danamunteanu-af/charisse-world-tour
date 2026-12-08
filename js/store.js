/* Progress lives on this device. It is written to two places (localStorage and IndexedDB),
   the browser is asked to keep it permanently, and the newest copy always wins on startup. */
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
      var raw = root.localStorage.getItem(KEY) || root.localStorage.getItem(KEY + "-mirror");
      if (!raw) return defaultState();
      var st = normalize(JSON.parse(raw));
      loadedAt = st.savedAt || 0;
      return st;
    } catch (e) {
      return defaultState();
    }
  }

  var DB = "charisse-world-tour";
  var dbPromise = null;
  function db() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!root.indexedDB) { reject(new Error("no idb")); return; }
      var req = root.indexedDB.open(DB, 1);
      req.onupgradeneeded = function () { req.result.createObjectStore("kv"); };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
    dbPromise.catch(function () { dbPromise = null; });
    return dbPromise;
  }
  var recovering = true;
  var pending = null;
  var loadedAt = 0;
  function idbPut(text) {
    if (recovering) { pending = text; return; }
    db().then(function (d) {
      var tx = d.transaction("kv", "readwrite");
      tx.objectStore("kv").put(text, KEY);
    }).catch(function () {});
  }
  function idbGet() {
    return db().then(function (d) {
      return new Promise(function (resolve) {
        var req = d.transaction("kv", "readonly").objectStore("kv").get(KEY);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { resolve(null); };
      });
    }).catch(function () { return null; });
  }

  function save(state) {
    state.savedAt = Date.now();
    var text = JSON.stringify(state);
    idbPut(text);
    try {
      root.localStorage.setItem(KEY, text);
      root.localStorage.setItem(KEY + "-mirror", text);
      return true;
    } catch (e) {
      return false;
    }
  }

  /* If the IndexedDB copy is newer than what localStorage gave us, hand it back. */
  function recover(current, done) {
    function finish(newer) {
      recovering = false;
      var queued = pending;
      pending = null;
      if (newer) {
        newer.savedAt = Date.now();
        save(newer);
        done(newer);
      } else if (queued) idbPut(queued);
      else if (current && current.savedAt) idbPut(JSON.stringify(current));
    }
    idbGet().then(function (text) {
      if (!text) { finish(null); return; }
      var other;
      try { other = normalize(JSON.parse(text)); } catch (e) { finish(null); return; }
      finish((other.savedAt || 0) > loadedAt ? other : null);
    });
  }

  /* Ask the browser not to clear this site's data when space is low or the site is unused. */
  function persist() {
    try {
      if (root.navigator && navigator.storage && navigator.storage.persist) {
        return navigator.storage.persisted().then(function (yes) { return yes || navigator.storage.persist(); }).catch(function () { return false; });
      }
    } catch (e) {}
    return Promise.resolve(false);
  }

  function clear(state) {
    try { root.localStorage.removeItem(KEY); root.localStorage.removeItem(KEY + "-mirror"); } catch (e) {}
    db().then(function (d) { d.transaction("kv", "readwrite").objectStore("kv").delete(KEY); }).catch(function () {});
  }

  root.TourStore = {
    KEY: KEY,
    today: today,
    addDays: addDays,
    defaultState: defaultState,
    load: load,
    save: save,
    recover: recover,
    persist: persist,
    clear: clear
  };
})(typeof window !== "undefined" ? window : globalThis);
