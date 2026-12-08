/* Programa completo de Matemática, 3.º ao 8.º ano.
   Segue as Aprendizagens Essenciais de Matemática (Despacho n.º 8209/2021).
   Cada tema: aprender (explicação + exemplo resolvido), praticar (dificuldade sobe sozinha),
   prova curta para dominar, e revisão espaçada. Os temas de cada ano estão em curr3.js ... curr8.js. */
(function (root) {
  "use strict";

  var DOMAINS = { N: "Números", A: "Álgebra", D: "Dados e Probabilidades", G: "Geometria e Medida" };
  var GRADES = [3, 4, 5, 6, 7, 8];
  var TOPICS = [];
  var BY_ID = {};
  var hooks = { addFans: function () {}, save: function () {}, celebrate: function () {}, touch: function () {}, render: function () {} };

  /* ---------- helpers shared by the grade files ---------- */
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuf(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
  function round(x, d) { var p = Math.pow(10, d || 0); return Math.round(x * p) / p; }
  /* Portuguese number format: 12 345,6 */
  function fmt(x, dec) {
    if (typeof x !== "number") return String(x);
    var neg = x < 0;
    var v = Math.abs(x);
    var s = dec != null ? v.toFixed(dec) : String(round(v, 6));
    if (s.indexOf("e") >= 0) s = v.toFixed(8).replace(/0+$/, "");
    var parts = s.split(".");
    var int = parts[0];
    if (int.length > 4) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (neg ? "−" : "") + int + (parts[1] ? "," + parts[1] : "");
  }
  function euro(x) { return fmt(x, x % 1 === 0 ? 0 : 2) + " €"; }
  function frac(n, d) { return '<span class="fr"><sup>' + n + "</sup>&frasl;<sub>" + d + "</sub></span>"; }
  /* multiple choice: answer + distinct wrong options (strings) */
  function mc(answer, wrongs, extra) {
    var a = String(answer);
    var opts = [a];
    wrongs.forEach(function (w) { w = String(w); if (opts.indexOf(w) === -1 && opts.length < 4) opts.push(w); });
    opts = shuf(opts);
    var q = { kind: "choice", choices: opts, answer: opts.indexOf(a) };
    if (extra) for (var k in extra) q[k] = extra[k];
    return q;
  }
  /* numeric distractors near a value */
  function near(v, spread, n, opts) {
    opts = opts || {};
    var out = [];
    var guard = 0;
    while (out.length < (n || 3) && guard++ < 200) {
      var d = ri(1, spread) * (Math.random() < 0.5 ? -1 : 1);
      var w = opts.step ? round(v + d * opts.step, 6) : v + d;
      if (opts.min != null && w < opts.min) continue;
      if (w !== v && out.indexOf(w) === -1) out.push(w);
    }
    return out;
  }

  /* ---------- small SVG drawings ---------- */
  var INK = "#241018", PINK = "#ff4f8b", GOLD = "#ffc857", TEAL = "#2bb3a3", SOFT = "#f6e7dc";
  function svg(w, h, body, label) {
    return '<svg class="cv" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + (label || "figura") + '">' + body + "</svg>";
  }
  function txt(x, y, s, size, anchor, color) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 14) + '" text-anchor="' + (anchor || "middle") + '" fill="' + (color || INK) + '" font-family="inherit" font-weight="700">' + s + "</text>";
  }
  function barFrac(n, d) {
    var w = 280, cell = w / d, b = "";
    for (var i = 0; i < d; i++) b += '<rect x="' + (10 + i * cell) + '" y="10" width="' + cell + '" height="44" fill="' + (i < n ? PINK : "white") + '" stroke="' + INK + '" stroke-width="2"/>';
    return svg(300, 64, b, n + " de " + d + " partes pintadas");
  }
  function pie(n, d) {
    var cx = 70, cy = 70, r = 60, b = "";
    if (d === 1) return svg(140, 140, '<circle cx="70" cy="70" r="60" fill="' + (n ? PINK : "white") + '" stroke="' + INK + '" stroke-width="2"/>');
    for (var i = 0; i < d; i++) {
      var a0 = (i / d) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / d) * 2 * Math.PI - Math.PI / 2;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      b += '<path d="M' + cx + " " + cy + " L" + x0.toFixed(1) + " " + y0.toFixed(1) + " A" + r + " " + r + " 0 " + (1 / d > 0.5 ? 1 : 0) + " 1 " + x1.toFixed(1) + " " + y1.toFixed(1) + 'Z" fill="' + (i < n ? PINK : "white") + '" stroke="' + INK + '" stroke-width="2"/>';
    }
    return svg(140, 140, b, n + " de " + d + " fatias pintadas");
  }
  function clock(h, m) {
    var b = '<circle cx="80" cy="80" r="70" fill="white" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 1; i <= 12; i++) {
      var a = i / 12 * 2 * Math.PI - Math.PI / 2;
      b += txt((80 + 56 * Math.cos(a)).toFixed(1), (85 + 56 * Math.sin(a)).toFixed(1), i, 13);
    }
    var am = m / 60 * 2 * Math.PI - Math.PI / 2, ah = ((h % 12) + m / 60) / 12 * 2 * Math.PI - Math.PI / 2;
    b += '<line x1="80" y1="80" x2="' + (80 + 36 * Math.cos(ah)).toFixed(1) + '" y2="' + (80 + 36 * Math.sin(ah)).toFixed(1) + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
    b += '<line x1="80" y1="80" x2="' + (80 + 54 * Math.cos(am)).toFixed(1) + '" y2="' + (80 + 54 * Math.sin(am)).toFixed(1) + '" stroke="' + PINK + '" stroke-width="4" stroke-linecap="round"/>';
    b += '<circle cx="80" cy="80" r="5" fill="' + INK + '"/>';
    return svg(160, 160, b, "relógio de ponteiros");
  }
  /* angle drawing, deg in 0..360 */
  function angle(deg) {
    var cx = 90, cy = 100, r = 80, a = -deg * Math.PI / 180;
    var b = '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + r) + '" y2="' + cy + '" stroke="' + INK + '" stroke-width="3"/>';
    b += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + r * Math.cos(a)).toFixed(1) + '" y2="' + (cy + r * Math.sin(a)).toFixed(1) + '" stroke="' + INK + '" stroke-width="3"/>';
    var rr = 26, large = deg > 180 ? 1 : 0;
    if (deg === 90) b += '<rect x="' + cx + '" y="' + (cy - 18) + '" width="18" height="18" fill="none" stroke="' + PINK + '" stroke-width="2.5"/>';
    else if (deg >= 359) b += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr + '" fill="none" stroke="' + PINK + '" stroke-width="2.5"/>';
    else b += '<path d="M' + (cx + rr) + " " + cy + " A" + rr + " " + rr + " 0 " + large + " 0 " + (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1) + '" fill="none" stroke="' + PINK + '" stroke-width="2.5"/>';
    return svg(190, 190, b, "ângulo");
  }
  /* rectangle on a grid (area/perimeter) */
  function gridRect(w, h, opts) {
    opts = opts || {};
    var c = Math.min(26, Math.floor(260 / Math.max(w, h + 1))), b = "";
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      b += '<rect x="' + (10 + x * c) + '" y="' + (10 + y * c) + '" width="' + c + '" height="' + c + '" fill="' + (opts.fill === false ? "white" : SOFT) + '" stroke="' + INK + '" stroke-opacity=".35"/>';
    }
    b += '<rect x="10" y="10" width="' + (w * c) + '" height="' + (h * c) + '" fill="none" stroke="' + PINK + '" stroke-width="3"/>';
    if (opts.labels) { b += txt(10 + w * c / 2, 10 + h * c + 18, opts.labels[0], 13); b += txt(10 + w * c + 8, 14 + h * c / 2, opts.labels[1], 13, "start"); }
    return svg(w * c + (opts.labels ? 70 : 20), h * c + (opts.labels ? 34 : 20), b, "retângulo de " + w + " por " + h);
  }
  /* polyline shape on a grid from unit cells list [[x,y],...] */
  function cells(list) {
    var maxX = 0, maxY = 0, c = 26, b = "";
    list.forEach(function (p) { maxX = Math.max(maxX, p[0]); maxY = Math.max(maxY, p[1]); });
    for (var y = 0; y <= maxY; y++) for (var x = 0; x <= maxX; x++) b += '<rect x="' + (10 + x * c) + '" y="' + (10 + y * c) + '" width="' + c + '" height="' + c + '" fill="white" stroke="' + INK + '" stroke-opacity=".15"/>';
    list.forEach(function (p) { b += '<rect x="' + (10 + p[0] * c) + '" y="' + (10 + p[1] * c) + '" width="' + c + '" height="' + c + '" fill="' + PINK + '" stroke="' + INK + '" stroke-width="1.5"/>'; });
    return svg((maxX + 1) * c + 20, (maxY + 1) * c + 20, b, "figura em quadrículas");
  }
  /* coordinate grid with labelled points [{x,y,l}] ; letters on x if opts.letters */
  function plane(pts, opts) {
    opts = opts || {};
    var minX = opts.min != null ? opts.min : 0, max = opts.max || 6, c = Math.floor(240 / (max - minX)), off = 30, b = "";
    var size = (max - minX) * c;
    function X(v) { return off + (v - minX) * c; }
    function Y(v) { return off + size - (v - minX) * c; }
    for (var i = minX; i <= max; i++) {
      b += '<line x1="' + X(i) + '" y1="' + Y(minX) + '" x2="' + X(i) + '" y2="' + Y(max) + '" stroke="' + INK + '" stroke-opacity="' + (i === 0 ? ".8" : ".15") + '"/>';
      b += '<line x1="' + X(minX) + '" y1="' + Y(i) + '" x2="' + X(max) + '" y2="' + Y(i) + '" stroke="' + INK + '" stroke-opacity="' + (i === 0 ? ".8" : ".15") + '"/>';
      b += txt(X(i), Y(minX) + 18, opts.letters ? "ABCDEFGHIJ"[i - minX] : i, 12);
      if (!(i === 0 && !opts.letters && minX === 0)) b += txt(X(minX) - 12, Y(i) + 4, i, 12);
    }
    (opts.segs || []).forEach(function (s) {
      /* clip the segment to the visible grid (Liang-Barsky) */
      var x0 = s[0], y0 = s[1], dx = s[2] - s[0], dy = s[3] - s[1], t0 = 0, t1 = 1, ok = true;
      [[-dx, x0 - minX], [dx, max - x0], [-dy, y0 - minX], [dy, max - y0]].forEach(function (pq) {
        if (!ok) return;
        if (pq[0] === 0) { if (pq[1] < 0) ok = false; return; }
        var r = pq[1] / pq[0];
        if (pq[0] < 0) { if (r > t1) ok = false; else if (r > t0) t0 = r; }
        else { if (r < t0) ok = false; else if (r < t1) t1 = r; }
      });
      if (!ok) return;
      b += '<line x1="' + X(x0 + t0 * dx) + '" y1="' + Y(y0 + t0 * dy) + '" x2="' + X(x0 + t1 * dx) + '" y2="' + Y(y0 + t1 * dy) + '" stroke="' + (s[4] || PINK) + '" stroke-width="3"/>';
    });
    (opts.polys || []).forEach(function (p) {
      b += '<polygon points="' + p.pts.map(function (q) { return X(q[0]) + "," + Y(q[1]); }).join(" ") + '" fill="' + (p.fill || PINK) + '" fill-opacity=".35" stroke="' + (p.stroke || PINK) + '" stroke-width="2.5"/>';
    });
    pts.forEach(function (p) {
      b += '<circle cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="6" fill="' + (p.c || PINK) + '" stroke="' + INK + '" stroke-width="1.5"/>';
      if (p.l) b += txt(X(p.x) + 10, Y(p.y) - 8, p.l, 14, "start");
    });
    return svg(size + off + 20, size + off + 26, b, "referencial");
  }
  /* bar chart: data [{l, v}] or double [{l, v, w}] */
  function bars(data, opts) {
    opts = opts || {};
    var max = 0;
    data.forEach(function (d) { max = Math.max(max, d.v, d.w || 0); });
    var top = opts.top || Math.ceil(max / 5) * 5 || 5, base = opts.base || 0, H = 150, bw = data[0].w != null ? 18 : 30, gap = 18, b = "";
    var W = 40 + data.length * (bw * (data[0].w != null ? 2 : 1) + gap);
    for (var t = base; t <= top; t += opts.step || Math.max(1, Math.round((top - base) / 5))) {
      var y = 10 + H - (t - base) / (top - base) * H;
      b += '<line x1="34" y1="' + y + '" x2="' + W + '" y2="' + y + '" stroke="' + INK + '" stroke-opacity=".15"/>' + txt(28, y + 4, t, 11, "end");
    }
    data.forEach(function (d, i) {
      var x = 42 + i * (bw * (d.w != null ? 2 : 1) + gap);
      var h1 = (d.v - base) / (top - base) * H;
      b += '<rect x="' + x + '" y="' + (10 + H - h1) + '" width="' + bw + '" height="' + h1 + '" fill="' + PINK + '"/>';
      if (d.w != null) { var h2 = (d.w - base) / (top - base) * H; b += '<rect x="' + (x + bw) + '" y="' + (10 + H - h2) + '" width="' + bw + '" height="' + h2 + '" fill="' + TEAL + '"/>'; }
      b += txt(x + bw * (d.w != null ? 1 : 0.5), H + 28, d.l, 11);
    });
    b += '<line x1="34" y1="' + (10 + H) + '" x2="' + W + '" y2="' + (10 + H) + '" stroke="' + INK + '"/>';
    if (opts.legend) b += txt(W - 4, H + 46, opts.legend, 11, "end");
    return svg(W + 10, H + (opts.legend ? 54 : 40), b, "gráfico de barras");
  }
  function numberLine(min, max, marks, step) {
    var W = 300, b = '<line x1="10" y1="40" x2="' + (W - 10) + '" y2="40" stroke="' + INK + '" stroke-width="2"/>';
    function X(v) { return 10 + (v - min) / (max - min) * (W - 20); }
    for (var v = min; v <= max + 1e-9; v = round(v + (step || 1), 6)) {
      b += '<line x1="' + X(v) + '" y1="34" x2="' + X(v) + '" y2="46" stroke="' + INK + '"/>' + txt(X(v), 64, fmt(v), 11);
    }
    (marks || []).forEach(function (m) { b += '<circle cx="' + X(m.v) + '" cy="40" r="7" fill="' + PINK + '"/>' + txt(X(m.v), 24, m.l, 14); });
    return svg(W, 74, b, "reta numérica");
  }
  function triangle(a, b, c, labels) {
    /* draws a right triangle with legs a (horizontal) b (vertical) scaled; labels array [la, lb, lc] */
    var s = 180 / Math.max(a, b), A = a * s, B = b * s, x0 = 64, y0 = 20 + B;
    var g = '<polygon points="' + x0 + "," + y0 + " " + (x0 + A) + "," + y0 + " " + x0 + "," + (y0 - B) + '" fill="' + SOFT + '" stroke="' + INK + '" stroke-width="2.5"/>';
    g += '<rect x="' + x0 + '" y="' + (y0 - 14) + '" width="14" height="14" fill="none" stroke="' + PINK + '" stroke-width="2"/>';
    g += txt(x0 + A / 2, y0 + 20, labels[0]) + txt(x0 - 8, y0 - B / 2, labels[1], 14, "end") + txt(x0 + A / 2 + 12, y0 - B / 2 - 6, labels[2], 14, "start");
    return svg(A + 150, B + 46, g, "triângulo retângulo");
  }

  var H = { ri: ri, pick: pick, shuf: shuf, gcd: gcd, lcm: lcm, round: round, fmt: fmt, euro: euro, frac: frac, mc: mc, near: near,
    svg: svg, txt: txt, barFrac: barFrac, pie: pie, clock: clock, angle: angle, gridRect: gridRect, cells: cells, plane: plane, bars: bars,
    numberLine: numberLine, triangle: triangle, C: { INK: INK, PINK: PINK, GOLD: GOLD, TEAL: TEAL, SOFT: SOFT } };

  function add(grade, list) {
    list.forEach(function (t, i) {
      t.grade = grade;
      t.order = i;
      TOPICS.push(t);
      BY_ID[t.id] = t;
    });
  }

  /* ---------- progress ---------- */
  function key(id) { return "c-" + id; }
  function prog(state, id) {
    var k = key(id);
    if (!state.mastery[k]) state.mastery[k] = { stage: "discover", correct: 0, tier: 0, run: 0, mastered: false, reviewAt: 0, visits: 0 };
    return state.mastery[k];
  }
  function peek(state, id) { return state.mastery[key(id)] || null; }
  function status(state, id) {
    var m = peek(state, id);
    if (!m) return "novo";
    if (m.mastered && m.reviewAt && m.reviewAt < Date.now()) return "rever";
    if (m.mastered) return "dominado";
    return "a praticar";
  }
  function gradeTopics(g) { return TOPICS.filter(function (t) { return t.grade === g; }); }
  function gradeDone(state, g) {
    var list = gradeTopics(g);
    var done = list.filter(function (t) { var m = peek(state, t.id); return m && m.mastered; }).length;
    return { done: done, total: list.length };
  }
  function nextTopic(state) {
    for (var i = 0; i < GRADES.length; i++) {
      var list = gradeTopics(GRADES[i]);
      for (var j = 0; j < list.length; j++) if (status(state, list[j].id) === "a praticar") return list[j];
    }
    for (var a = 0; a < GRADES.length; a++) {
      var l2 = gradeTopics(GRADES[a]);
      for (var b = 0; b < l2.length; b++) if (status(state, l2[b].id) === "novo") return l2[b];
    }
    return null;
  }
  function dueReviews(state) { return TOPICS.filter(function (t) { return status(state, t.id) === "rever"; }); }

  /* ---------- question generation ---------- */
  function makeQ(topic, tier, avoid) {
    var q = null;
    for (var i = 0; i < 12; i++) {
      q = topic.gen(H, tier);
      if (!avoid || avoid.indexOf(q.ask + (q.svg || "")) === -1) break;
    }
    q.kind = q.kind || "num";
    return q;
  }
  function parseNum(s) {
    s = String(s || "").trim().replace(/\s/g, "").replace("−", "-").replace(",", ".");
    if (s === "" || s === "-" || s === ".") return NaN;
    if (/^-?\d+\/\d+$/.test(s)) { var p = s.split("/"); return Number(p[0]) / Number(p[1]); }
    return Number(s);
  }
  function check(q, input) {
    if (q.kind === "choice") return Number(input) === q.answer;
    if (q.kind === "pair") {
      var a = parseNum(input[0]), b = parseNum(input[1]);
      return Math.abs(a - q.answer[0]) < 1e-6 && Math.abs(b - q.answer[1]) < 1e-6;
    }
    if (q.kind === "frac") {
      var s = String(input || "").trim().replace(/\s/g, "");
      var m = /^(-?\d+)\/(\d+)$/.exec(s);
      var target = q.answer[0] / q.answer[1];
      if (!m) {
        var v = parseNum(s);
        return !q.simplest && q.answer[1] === 1 ? Math.abs(v - target) < 1e-9 : (q.answer[1] === 1 && Math.abs(v - target) < 1e-9);
      }
      var n = Number(m[1]), d = Number(m[2]);
      if (!d || Math.abs(n / d - target) > 1e-9) return false;
      if (q.simplest && gcd(n, d) !== 1) return "simplify";
      return true;
    }
    var x = parseNum(input);
    if (isNaN(x)) return false;
    return Math.abs(x - q.answer) <= (q.tol || 1e-6);
  }
  function answerText(q) {
    if (q.kind === "choice") return q.choices[q.answer];
    if (q.kind === "pair") return (q.labels || ["x", "y"])[0] + " = " + fmt(q.answer[0]) + ", " + (q.labels || ["x", "y"])[1] + " = " + fmt(q.answer[1]);
    if (q.kind === "frac") return q.answer[1] === 1 ? String(q.answer[0]) : q.answer[0] + "/" + q.answer[1];
    return fmt(q.answer) + (q.unit ? " " + q.unit : "");
  }

  /* ---------- views ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function pill(st) {
    var map = { novo: ["Novo", ""], "a praticar": ["A praticar", "on"], dominado: ["Dominado ✓", "ok"], rever: ["Rever", "on"] };
    var p = map[st] || map.novo;
    return '<span class="cpill ' + p[1] + '">' + p[0] + "</span>";
  }
  function progHTML(state, ui) {
    var g = (ui.prog && ui.prog.grade) || state.progGrade || firstOpenGrade(state);
    var gd = gradeDone(state, g);
    var next = nextTopic(state);
    var due = dueReviews(state);
    var html = '<section><p class="kicker">Programa de Matemática · 3.º ao 8.º ano</p><h1>Toda a matemática da escola</h1>' +
      '<p class="lede">Os temas das Aprendizagens Essenciais de cada ano, em passos pequenos. Primeiro aprendes com um exemplo, depois praticas, e no fim mostras que sabes.</p>';
    if (!state.placementDone) {
      html += '<div class="card light" style="margin:12px 0"><p class="kicker">Para começar</p><h3>Teste de ponto de partida</h3>' +
        "<p>Umas perguntas por ano, do 3.º para cima. O que já sabes fica marcado e começas onde faz falta. Leva uns 10 a 20 minutos.</p>" +
        '<button class="btn gold" data-act="c-place">Fazer o teste</button></div>';
    }
    if (next || due.length) {
      html += '<div class="card" style="margin:12px 0"><p class="kicker">Próximo passo</p>';
      if (due.length) html += '<p>Há ' + due.length + (due.length === 1 ? " tema para rever" : " temas para rever") + ". Rever ajuda a não esquecer.</p>" +
        '<button class="btn ghost" data-act="c-open" data-id="' + due[0].id + '">Rever: ' + esc(due[0].t) + "</button> ";
      if (next) html += '<p style="margin-top:8px"><b>' + next.grade + ".º ano · " + DOMAINS[next.d] + "</b><br>" + esc(next.t) + "</p>" +
        '<button class="btn gold" data-act="c-open" data-id="' + next.id + '">Continuar</button>';
      html += "</div>";
    }
    html += '<div class="ctabs" role="tablist">' + GRADES.map(function (y) {
      var d = gradeDone(state, y);
      return '<button role="tab" data-act="c-grade" data-grade="' + y + '" class="' + (y === g ? "on" : "") + '"><b>' + y + '.º</b><small>' + d.done + "/" + d.total + "</small></button>";
    }).join("") + "</div>";
    html += '<div class="card"><h2>' + g + ".º ano</h2>" +
      '<div class="bar" style="margin:6px 0 4px"><span style="width:' + Math.round(100 * gd.done / Math.max(1, gd.total)) + '%"></span></div>' +
      '<p class="fine">' + gd.done + " de " + gd.total + " temas dominados.</p>";
    ["N", "A", "D", "G"].forEach(function (d) {
      var list = gradeTopics(g).filter(function (t) { return t.d === d; });
      if (!list.length) return;
      html += '<h3 style="margin-top:14px">' + DOMAINS[d] + "</h3>";
      list.forEach(function (t) {
        html += '<button class="ctopic" data-act="c-open" data-id="' + t.id + '"><span>' + esc(t.t) + "</span>" + pill(status(state, t.id)) + "</button>";
      });
    });
    html += '<p class="fine" style="margin-top:12px">Podes abrir qualquer tema, pela ordem que estiveres a dar na escola. Se um tema custar, o jogo mostra a base do ano anterior.</p></div></section>';
    return html;
  }
  function firstOpenGrade(state) {
    for (var i = 0; i < GRADES.length; i++) { var d = gradeDone(state, GRADES[i]); if (d.done < d.total) return GRADES[i]; }
    return 8;
  }

  function qHTML(q, box, opts) {
    opts = opts || {};
    var h = '<div class="cq">';
    if (q.svg) h += '<div class="cfig">' + q.svg + "</div>";
    h += '<p class="cask">' + q.ask + "</p>";
    var locked = box.done;
    if (q.kind === "choice") {
      h += '<div class="choices">' + q.choices.map(function (c, i) {
        var cls = box.picked === i ? " on" : "";
        if (locked && i === q.answer) cls = " right";
        return '<button data-act="c-pick" data-i="' + i + '" class="' + cls + '"' + (locked ? " disabled" : "") + ">" + c + "</button>";
      }).join("") + "</div>";
    } else if (q.kind === "pair") {
      var L = q.labels || ["x", "y"];
      h += '<div class="row cpair"><label>' + L[0] + ' = <input id="c-in0" inputmode="decimal" autocomplete="off" value="' + esc((box.val || [])[0] || "") + '"' + (locked ? " disabled" : "") + "></label>" +
        "<label>" + L[1] + ' = <input id="c-in1" inputmode="decimal" autocomplete="off" value="' + esc((box.val || [])[1] || "") + '"' + (locked ? " disabled" : "") + "></label></div>";
    } else {
      var ph = q.kind === "frac" ? "ex.: 3/4" : "a tua resposta";
      h += '<div class="row cinput"><input id="c-in" inputmode="' + (q.kind === "frac" ? "text" : "decimal") + '" autocomplete="off" placeholder="' + ph + '" value="' + esc(box.val || "") + '"' + (locked ? " disabled" : "") + ">" +
        (q.unit ? "<span>" + q.unit + "</span>" : "") + "</div>";
      if (q.kind === "frac") h += '<p class="fine">Escreve a fração com uma barra, por exemplo 3/4.</p>';
    }
    if (box.msg) h += '<div class="' + (box.ok ? "good" : "hint") + '" role="status">' + box.msg + "</div>";
    if (box.showSteps && q.steps) h += '<div class="soft"><b>Como se faz</b><ol>' + q.steps.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol></div>";
    if (!locked) {
      h += '<div class="row" style="margin-top:12px"><button class="btn" data-act="c-check">Confirmar</button>' +
        (opts.noHelp ? "" : (box.tries > 0 ? '<button class="btn ghost" data-act="c-show">Ver como se faz</button>' : "")) + "</div>";
    } else {
      h += '<div class="row" style="margin-top:12px"><button class="btn gold" data-act="c-next">' + (opts.nextLabel || "Seguinte") + "</button></div>";
    }
    return h + "</div>";
  }

  function topicHTML(state, ui) {
    var c = ui.cur;
    if (!c) return "";
    if (c.placement) return placementHTML(state, ui);
    var t = BY_ID[c.id];
    var m = prog(state, t.id);
    var head = '<button class="btn ghost" data-act="c-back" style="margin-bottom:8px">← Programa</button>' +
      '<p class="kicker">' + t.grade + ".º ano · " + DOMAINS[t.d] + "</p><h1>" + esc(t.t) + "</h1>";
    if (c.view === "learn") {
      var ex = c.example;
      var h = head + '<div class="card light"><h3>Aprende</h3>' + t.learn.map(function (p) { return "<p>" + p + "</p>"; }).join("") +
        (t.fig ? '<div class="cfig">' + t.fig(H) + "</div>" : "") + "</div>";
      if (ex) {
        h += '<div class="card" style="margin-top:12px"><p class="kicker">Exemplo resolvido</p>' +
          (ex.svg ? '<div class="cfig">' + ex.svg + "</div>" : "") + '<p class="cask">' + ex.ask + "</p>" +
          '<div class="soft"><ol>' + (ex.steps || []).map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol><p><b>Resposta: " + answerText(ex) + "</b></p></div></div>";
      }
      var base = (t.base || []).map(function (id) { return BY_ID[id]; }).filter(Boolean);
      if (base.length) h += '<p class="fine" style="margin-top:10px">Base: ' + base.map(function (b) { return '<button class="linkish" data-act="c-open" data-id="' + b.id + '">' + esc(b.t) + " (" + b.grade + ".º)</button>"; }).join(", ") + "</p>";
      h += '<div class="row" style="margin-top:12px"><button class="btn gold" data-act="c-practice">' + (m.mastered ? "Rever com 3 perguntas" : m.correct ? "Continuar a praticar" : "Começar a praticar") + "</button>" +
        '<button class="btn ghost" data-act="c-example">Outro exemplo</button></div>';
      return h;
    }
    if (c.view === "proof-intro") {
      return head + '<div class="card light"><p class="kicker">Mostra que sabes</p><h2>Prova do tema</h2><p>5 perguntas, sem pistas. Se acertares 4 à primeira, o tema fica dominado e ganhas 40 fãs.</p>' +
        '<button class="btn gold" data-act="c-proof-go">Começar a prova</button> <button class="btn ghost" data-act="c-practice">Praticar mais um pouco</button></div>';
    }
    if (c.view === "result") {
      return head + '<div class="card light"><h2>' + esc(c.resultTitle) + "</h2><p>" + c.resultText + '</p><div class="row">' +
        '<button class="btn gold" data-act="c-after">' + (c.resultNext ? "Próximo tema" : "Voltar ao programa") + "</button>" +
        (c.resultRetry ? '<button class="btn ghost" data-act="c-practice">Praticar mais</button>' : "") + "</div></div>";
    }
    var label, pct;
    if (c.view === "proof") { label = "Prova · pergunta " + (c.proof.i + 1) + " de 5"; pct = 100 * c.proof.i / 5; }
    else if (c.view === "review") { label = "Revisão · " + (c.rev.i + 1) + " de 3"; pct = 100 * c.rev.i / 3; }
    else {
      var lvl = ["fácil", "médio", "desafio"][m.tier || 0];
      label = "Prática · nível " + lvl + " · " + (m.run || 0) + " de 3 seguidas";
      pct = Math.round(100 * ((m.tier || 0) * 3 + (m.run || 0)) / 9);
    }
    var hb = head + '<p class="fine">' + label + '</p><div class="bar" style="margin-bottom:10px"><span style="width:' + pct + '%"></span></div>';
    hb += '<div class="card light">' + qHTML(c.q, c, { noHelp: c.view === "proof" }) + "</div>";
    if (c.view === "practice") hb += '<div class="row" style="margin-top:10px"><button class="btn ghost" data-act="c-learn">Rever a explicação</button></div>';
    if (c.struggle && t.base && t.base.length && c.view === "practice") {
      var bt = BY_ID[t.base[0]];
      if (bt) hb += '<div class="hint">Este tema assenta em <b>' + esc(bt.t) + "</b> (" + bt.grade + '.º ano). Queres revê-lo primeiro? <button class="linkish" data-act="c-open" data-id="' + bt.id + '">Abrir</button></div>';
    }
    return hb;
  }

  /* ---------- placement test ---------- */
  function placementQs(g) {
    var list = shuf(gradeTopics(g));
    var doms = {};
    var chosen = [];
    list.forEach(function (t) { if (!doms[t.d]) { doms[t.d] = 1; chosen.push(t); } });
    list.forEach(function (t) { if (chosen.length < 8 && chosen.indexOf(t) === -1) chosen.push(t); });
    return shuf(chosen.slice(0, 8)).map(function (t) { return { id: t.id, q: makeQ(t, 1) }; });
  }
  function placementHTML(state, ui) {
    var c = ui.cur, p = c.placement;
    var head = '<button class="btn ghost" data-act="c-back" style="margin-bottom:8px">← Programa</button><p class="kicker">Teste de ponto de partida</p>';
    if (p.finished) {
      var passed = p.passed;
      var txt2 = passed.length ? "Já sabes o essencial de: " + passed.map(function (g) { return g + ".º"; }).join(", ") + " ano." : "Vamos começar pelo 3.º ano, com calma.";
      return head + '<div class="card light"><h2>Começa no ' + p.start + '.º ano</h2><p>' + txt2 + "</p>" +
        "<p>Os temas desses anos ficaram marcados como sabidos. De vez em quando aparecem para rever, para não esquecer.</p>" +
        '<button class="btn gold" data-act="c-grade" data-grade="' + p.start + '">Ver o ' + p.start + ".º ano</button></div>";
    }
    var item = p.qs[p.i];
    var t = BY_ID[item.id];
    return head + "<h1>" + p.grade + '.º ano</h1><p class="fine">Pergunta ' + (p.i + 1) + " de " + p.qs.length + " · " + esc(t.t) + ". Sem pressa e sem pistas: responde o que souberes.</p>" +
      '<div class="bar" style="margin-bottom:10px"><span style="width:' + Math.round(100 * p.i / p.qs.length) + '%"></span></div>' +
      '<div class="card light">' + qHTML(item.q, c, { noHelp: true, nextLabel: p.i + 1 < p.qs.length ? "Seguinte" : "Ver resultado" }) +
      (c.done ? "" : '<button class="linkish" data-act="c-skip" style="margin-top:8px">Ainda não aprendi isto</button>') + "</div>";
  }
  function finishPlacementGrade(state, ui) {
    var p = ui.cur.placement;
    var need = Math.ceil(p.qs.length * 0.75);
    if (p.ok >= need) {
      p.passed.push(p.grade);
      gradeTopics(p.grade).forEach(function (t) {
        var m = prog(state, t.id);
        if (!m.mastered) { m.mastered = true; m.placed = true; m.stage = "master"; m.tier = 2; m.reviewAt = Date.now() + ri(2, 14) * 86400000; }
      });
      if (state.math && state.math.grades && state.math.grades[p.grade]) state.math.grades[p.grade].confident = true;
      if (p.grade < 8) {
        p.grade += 1; p.qs = placementQs(p.grade); p.i = 0; p.ok = 0;
        return;
      }
      p.start = 8;
    } else p.start = p.grade;
    p.finished = true;
    state.placementDone = true;
    state.progGrade = p.start;
    if (state.math) state.math.focus = Math.max(3, Math.min(8, p.start));
  }

  /* ---------- actions ---------- */
  function readInput(q) {
    if (q.kind === "pair") {
      var a = document.getElementById("c-in0"), b = document.getElementById("c-in1");
      return [a ? a.value : "", b ? b.value : ""];
    }
    var el = document.getElementById("c-in");
    return el ? el.value : "";
  }
  function newQ(state, ui) {
    var c = ui.cur, t = BY_ID[c.id], m = prog(state, t.id);
    var tier = c.view === "proof" ? (c.proof.i < 2 ? 1 : 2) : c.view === "review" ? ri(1, 2) : (m.tier || 0);
    c.recent = c.recent || [];
    c.q = makeQ(t, tier, c.recent);
    c.recent.push(c.q.ask + (c.q.svg || ""));
    if (c.recent.length > 12) c.recent.shift();
    c.tries = 0; c.picked = null; c.val = null; c.msg = ""; c.ok = false; c.done = false; c.showSteps = false;
  }
  function open(state, ui, id) {
    var t = BY_ID[id];
    if (!t) return;
    var m = prog(state, id);
    m.visits = (m.visits || 0) + 1;
    ui.cur = { id: id, view: "learn", example: makeQ(t, 0) };
    ui.screen = "ctopic";
  }
  function handle(act, el, state, ui) {
    if (act === "c-home") { ui.screen = "prog"; return true; }
    if (act === "c-grade") { ui.prog = { grade: Number(el.getAttribute("data-grade")) }; state.progGrade = ui.prog.grade; ui.screen = "prog"; ui.cur = null; hooks.save(); return true; }
    if (act === "c-open") { open(state, ui, el.getAttribute("data-id")); hooks.save(); return true; }
    if (act === "c-back") { ui.cur = null; ui.screen = "prog"; return true; }
    if (act === "c-place") {
      ui.cur = { placement: { grade: 3, qs: placementQs(3), i: 0, ok: 0, passed: [] }, tries: 0, done: false, msg: "" };
      ui.screen = "ctopic";
      return true;
    }
    var c = ui.cur;
    if (!c) return false;
    var t = c.id ? BY_ID[c.id] : null;
    if (act === "c-example" && t) { c.example = makeQ(t, ri(0, 1)); return true; }
    if (act === "c-learn" && t) { c.view = "learn"; c.example = makeQ(t, 0); return true; }
    if (act === "c-practice" && t) {
      var m0 = prog(state, t.id);
      if (m0.mastered) { c.view = "review"; c.rev = { i: 0, ok: 0 }; }
      else { c.view = "practice"; if (m0.stage === "discover") m0.stage = "apply"; }
      newQ(state, ui);
      hooks.save();
      return true;
    }
    if (act === "c-proof-go" && t) { c.view = "proof"; c.proof = { i: 0, ok: 0 }; newQ(state, ui); prog(state, t.id).stage = "master"; return true; }
    if (act === "c-after") {
      if (c.resultNext) open(state, ui, c.resultNext);
      else { ui.cur = null; ui.screen = "prog"; }
      return true;
    }
    if (act === "c-pick") { if (!c.done) c.picked = Number(el.getAttribute("data-i")); return true; }
    if (act === "c-show") {
      var qq = c.placement ? null : c.q;
      if (!qq) return true;
      c.showSteps = true; c.done = true; c.ok = false;
      c.msg = "A resposta é <b>" + answerText(qq) + "</b>. Vê os passos e tenta a próxima.";
      if (c.view === "practice") { var mm = prog(state, t.id); mm.run = 0; c.fails = (c.fails || 0) + 1; c.struggle = c.fails >= 2; }
      hooks.save();
      return true;
    }
    if (act === "c-skip" && c.placement) {
      c.done = true; c.ok = false; c.msg = "Sem problema. Isto aprende-se no programa.";
      return true;
    }
    if (act === "c-check") return doCheck(state, ui);
    if (act === "c-next") {
      if (c.placement) {
        var p = c.placement;
        p.i += 1;
        if (p.i >= p.qs.length) finishPlacementGrade(state, ui);
        c.tries = 0; c.picked = null; c.val = null; c.msg = ""; c.ok = false; c.done = false;
        hooks.save();
        return true;
      }
      if (c.view === "proof" && c.proof.i >= 5) return finishProof(state, ui);
      if (c.view === "review" && c.rev.i >= 3) return finishReview(state, ui);
      if (c.view === "practice" && prog(state, t.id).tier >= 2 && prog(state, t.id).run >= 3) { c.view = "proof-intro"; return true; }
      newQ(state, ui);
      return true;
    }
    return false;
  }
  function doCheck(state, ui) {
    var c = ui.cur;
    var q = c.placement ? c.placement.qs[c.placement.i].q : c.q;
    if (c.done) return true;
    var input = q.kind === "choice" ? c.picked : readInput(q);
    if (q.kind === "choice" && (input === null || input === undefined)) { c.msg = "Escolhe uma opção primeiro."; c.ok = false; return true; }
    if (q.kind !== "choice") c.val = input;
    if (q.kind !== "choice" && q.kind !== "pair" && String(input).trim() === "") { c.msg = "Escreve a tua resposta primeiro."; c.ok = false; return true; }
    var res = check(q, input);
    if (res === "simplify") { c.msg = "Está certo, mas simplifica a fração até não dar mais."; c.ok = false; return true; }

    if (c.placement) {
      c.done = true; c.ok = !!res;
      if (res) { c.placement.ok += 1; c.msg = "Certo."; }
      else c.msg = "A resposta era <b>" + answerText(q) + "</b>.";
      return true;
    }
    var t = BY_ID[c.id], m = prog(state, t.id);
    var first = c.tries === 0;
    c.tries += 1;
    if (res) {
      c.ok = true; c.done = true;
      hooks.touch();
      if (c.view === "practice") {
        if (first) {
          m.correct = (m.correct || 0) + 1;
          m.run = (m.run || 0) + 1;
          c.fails = 0; c.struggle = false;
          hooks.addFans(3);
          if (m.run >= 3 && (m.tier || 0) < 2) { m.tier = (m.tier || 0) + 1; m.run = 0; c.msg = pick(["Certo!", "Isso mesmo!", "Boa!"]) + " Subiste para o nível " + ["fácil", "médio", "desafio"][m.tier] + "."; }
          else if (m.run >= 3 && m.tier >= 2) c.msg = "Certo! Estás pronta para a prova do tema.";
          else c.msg = pick(["Certo! +3 fãs.", "Isso mesmo! +3 fãs.", "Boa! +3 fãs."]);
        } else { hooks.addFans(1); c.msg = "Certo, à segunda. +1 fã."; m.run = 0; }
      } else if (c.view === "proof") {
        if (first) c.proof.ok += 1;
        c.proof.i += 1;
        c.msg = first ? "Certo." : "Certo, mas não contou para a prova.";
      } else if (c.view === "review") {
        if (first) { c.rev.ok += 1; hooks.addFans(2); }
        c.rev.i += 1;
        c.msg = first ? "Certo. +2 fãs." : "Certo, à segunda.";
      }
      hooks.save();
      return true;
    }
    // wrong
    if (c.view === "proof") {
      c.done = true; c.ok = false; c.proof.i += 1;
      c.msg = "Não foi desta. A resposta era <b>" + answerText(q) + "</b>.";
      c.showSteps = true;
      return true;
    }
    if (c.view === "review" && c.tries >= 2) {
      c.done = true; c.rev.i += 1; c.showSteps = true;
      c.msg = "A resposta era <b>" + answerText(q) + "</b>.";
      return true;
    }
    if (c.view === "practice") m.run = 0;
    if (c.tries >= 2) {
      c.done = true; c.showSteps = true;
      c.msg = "A resposta era <b>" + answerText(q) + "</b>. Vê os passos. A próxima vai correr melhor.";
      c.fails = (c.fails || 0) + 1; c.struggle = c.fails >= 2;
    } else {
      c.msg = "<b>Pista.</b> " + (q.hint || "Lê outra vez com calma e tenta de novo.");
    }
    hooks.save();
    return true;
  }
  function nextAfter(state, t) {
    var list = gradeTopics(t.grade);
    for (var i = t.order + 1; i < list.length; i++) if (!(peek(state, list[i].id) || {}).mastered) return list[i].id;
    var nt = nextTopic(state);
    return nt ? nt.id : null;
  }
  function finishProof(state, ui) {
    var c = ui.cur, t = BY_ID[c.id], m = prog(state, t.id);
    if (c.proof.ok >= 4) {
      var wasNew = !m.mastered;
      m.mastered = true; m.stage = "master"; m.reviewAt = Date.now() + 7 * 86400000;
      if (wasNew) hooks.addFans(40);
      c.view = "result"; c.resultTitle = "Tema dominado!";
      c.resultText = "Acertaste " + c.proof.ok + " de 5 à primeira. " + (wasNew ? "+40 fãs. " : "") + "Daqui a uma semana aparece para uma revisão rápida.";
      c.resultNext = nextAfter(state, t); c.resultRetry = false;
      hooks.celebrate("Tema dominado", t.t);
    } else {
      m.run = 0; m.stage = "apply";
      c.view = "result"; c.resultTitle = "Quase!";
      c.resultText = "Acertaste " + c.proof.ok + " de 5 à primeira. Precisas de 4. Pratica mais umas perguntas e volta a tentar.";
      c.resultNext = null; c.resultRetry = true;
    }
    hooks.save();
    return true;
  }
  function finishReview(state, ui) {
    var c = ui.cur, t = BY_ID[c.id], m = prog(state, t.id);
    var ok = c.rev.ok >= 2;
    var days = ok ? Math.min(60, Math.max(14, Math.round(((m.reviewAt || Date.now()) - (m.lastReview || Date.now() - 7 * 86400000)) / 86400000) * 2)) : 2;
    m.lastReview = Date.now();
    m.reviewAt = Date.now() + days * 86400000;
    if (!ok && m.placed) { m.mastered = false; m.placed = false; m.tier = 1; m.run = 0; m.stage = "apply"; }
    c.view = "result";
    c.resultTitle = ok ? "Ainda sabes!" : "Vale a pena praticar";
    c.resultText = ok ? "Acertaste " + c.rev.ok + " de 3. Próxima revisão daqui a " + days + " dias." : "Acertaste " + c.rev.ok + " de 3. " + (m.mastered ? "Revemos outra vez daqui a 2 dias." : "O tema voltou para a prática, para consolidar.");
    c.resultNext = null; c.resultRetry = !ok;
    hooks.save();
    return true;
  }

  root.TourCurr = {
    add: add,
    H: H,
    TOPICS: TOPICS,
    BY_ID: BY_ID,
    DOMAINS: DOMAINS,
    GRADES: GRADES,
    init: function (h) { for (var k in h) hooks[k] = h[k]; },
    progHTML: progHTML,
    topicHTML: topicHTML,
    handle: handle,
    open: open,
    status: status,
    gradeDone: gradeDone,
    nextTopic: nextTopic,
    dueReviews: dueReviews,
    check: check,
    answerText: answerText,
    makeQ: makeQ
  };
})(typeof window !== "undefined" ? window : globalThis);
