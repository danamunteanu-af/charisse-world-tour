/* Seen-question memory. A browser tab is one session.
   Nothing already shown in this session comes back.
   Across sessions, a question waits until the whole bank has been seen. */
(function (root) {
  "use strict";
  var SKEY = "charisse-session-seen-v2";

  function loadSession() {
    try {
      var raw = root.sessionStorage.getItem(SKEY);
      if (!raw) return {};
      var o = JSON.parse(raw);
      return o && typeof o === "object" ? o : {};
    } catch (e) {
      return {};
    }
  }
  function saveSession(map) {
    try { root.sessionStorage.setItem(SKEY, JSON.stringify(map)); } catch (e) {}
  }

  var session = loadSession();

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function ever(state, id) {
    return !!(state.seen && state.seen[id]);
  }
  function inSession(id) {
    return !!session[id];
  }
  function mark(state, id) {
    if (!id) return;
    session[id] = 1;
    saveSession(session);
    if (!state.seen) state.seen = {};
    var prev = state.seen[id] || { n: 0, first: Date.now() };
    prev.n = (prev.n || 0) + 1;
    prev.last = Date.now();
    if (!prev.first) prev.first = prev.last;
    state.seen[id] = prev;
  }

  function pick(state, bank) {
    var fresh = [];
    var later = [];
    for (var i = 0; i < bank.length; i++) {
      var q = bank[i];
      if (session[q.id]) continue;
      if (!ever(state, q.id)) fresh.push(q);
      else later.push(q);
    }
    var pool = fresh.length ? fresh : later;
    if (!pool.length) return null;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function counts(state, bank) {
    var seenEver = 0;
    var seenSession = 0;
    for (var i = 0; i < bank.length; i++) {
      if (ever(state, bank[i].id)) seenEver++;
      if (session[bank[i].id]) seenSession++;
    }
    return { total: bank.length, seenEver: seenEver, seenSession: seenSession, leftSession: bank.length - seenSession };
  }

  function resetSession() {
    session = {};
    saveSession(session);
  }

  root.TourTrack = {
    shuffle: shuffle,
    mark: mark,
    pick: pick,
    counts: counts,
    inSession: inSession,
    ever: ever,
    resetSession: resetSession,
    sessionSize: function () { return Object.keys(session).length; }
  };
})(typeof window !== "undefined" ? window : globalThis);
