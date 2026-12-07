/* Original tones only. No samples, no copyrighted melodies. */
(function (root) {
  "use strict";
  var ctx = null;
  var muted = false;

  function ac() {
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, t, dur, type, gain) {
    var c = ac();
    if (!c) return;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = type || "triangle";
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain || 0.07, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  function play(name) {
    if (muted) return;
    var c = ac();
    if (!c) return;
    var t = c.currentTime + 0.01;
    if (name === "ok") {
      tone(523.25, t, 0.11, "triangle", 0.06);
      tone(659.25, t + 0.08, 0.12, "triangle", 0.06);
      tone(783.99, t + 0.16, 0.22, "triangle", 0.05);
    } else if (name === "hint") {
      tone(392, t, 0.14, "sine", 0.045);
      tone(329.63, t + 0.1, 0.22, "sine", 0.035);
    } else if (name === "fanfare") {
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        tone(f, t + i * 0.11, 0.24, "triangle", 0.06);
      });
      tone(1318.5, t + 0.48, 0.35, "sine", 0.04);
    } else if (name === "click") {
      tone(740, t, 0.035, "square", 0.018);
    } else if (name === "whoosh") {
      tone(220, t, 0.18, "sine", 0.03);
      tone(440, t + 0.08, 0.2, "triangle", 0.04);
    }
  }

  function melody(notes, bpm) {
    if (muted || !notes || !notes.length) return;
    var c = ac();
    if (!c) return;
    var beat = 60 / (bpm || 108);
    var t0 = c.currentTime + 0.02;
    notes.forEach(function (n, i) {
      if (!n) return;
      var freq = 440 * Math.pow(2, (n - 69) / 12);
      tone(freq, t0 + i * beat * 0.5, beat * 0.4, "triangle", 0.055);
    });
  }

  root.TourAudio = {
    play: play,
    melody: melody,
    unlock: function () { ac(); },
    setMuted: function (v) { muted = !!v; },
    isMuted: function () { return muted; }
  };
})(typeof window !== "undefined" ? window : globalThis);
