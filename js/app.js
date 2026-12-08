(function () {
  "use strict";
  var M = window.TourMath;
  var Store = window.TourStore;
  var C = window.TourContent;
  var Audio = window.TourAudio;
  var Sync = window.TourSync;

  var state = Store.load();
  if (!state.counts) state.counts = {};
  Audio.setMuted(!!state.muted);
  ensureDay();
  Store.persist();
  Store.recover(state, function (newer) {
    state = newer;
    if (!state.counts) state.counts = {};
    ensureDay();
    bootHash();
    render();
  });

  /* ---------- Online sync between devices ---------- */
  var sync = { status: "off", at: 0, busy: false, again: false, timer: null };
  function syncCode() {
    var c = Sync.getCode();
    if (!c && state.syncCode) { c = Sync.cleanCode(state.syncCode); if (c) Sync.setCode(c); }
    return c;
  }
  function adopt(next) {
    var welcomedBefore = state.welcomed;
    state = next;
    if (!state.counts) state.counts = {};
    ensureDay();
    Store.save(state);
    if (!welcomedBefore && state.welcomed && ui.screen === "intro") ui.screen = "stage";
  }
  function syncNow(loud) {
    var code = syncCode();
    if (!code) { sync.status = "off"; return Promise.resolve(); }
    if (sync.busy) { sync.again = true; return Promise.resolve(); }
    sync.busy = true;
    sync.status = "busy";
    return Sync.pull(code).then(function (remote) {
      var merged = Sync.merge(state, remote);
      merged.syncCode = code;
      // Fans earned here since the last sync are added on top of the online total,
      // so playing on two devices without internet still counts every fan.
      if (remote) {
        var base = typeof state.fansBase === "number" ? state.fansBase : 0;
        merged.fans = Math.max(merged.fans, (Number(remote.fans) || 0) + Math.max(0, state.fans - base));
      }
      merged.fansBase = merged.fans;
      var changedHere = !Sync.same(merged, state);
      if (changedHere) {
        adopt(merged);
        if (loud || remote) render();
      } else if (state.fansBase !== merged.fans) {
        state.fansBase = merged.fans;
        Store.save(state);
      }
      if (!remote || !Sync.same(merged, remote)) return Sync.push(code, state);
    }).then(function () {
      sync.status = "ok";
      sync.at = Date.now();
      if (loud) { ui.toast = "Tudo sincronizado."; render(); }
    }).catch(function () {
      sync.status = "offline";
      if (loud) { ui.toast = "Sem ligação à internet. O progresso fica guardado aqui e sincroniza depois."; render(); }
    }).then(function () {
      sync.busy = false;
      if (sync.again) { sync.again = false; scheduleSync(1500); }
      if (ui.screen === "mom") refreshSyncBox();
    });
  }
  function scheduleSync(ms) {
    if (!syncCode()) return;
    clearTimeout(sync.timer);
    sync.timer = setTimeout(function () { sync.timer = null; syncNow(false); }, ms || 3000);
  }
  function flushSync() {
    var code = syncCode();
    if (!code || !sync.timer) return;
    clearTimeout(sync.timer);
    sync.timer = null;
    Sync.push(code, state, true).catch(function () {});
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") syncNow(false);
    else flushSync();
  });
  window.addEventListener("pagehide", flushSync);
  window.addEventListener("online", function () { syncNow(false); });
  setInterval(function () { if (document.visibilityState === "visible") syncNow(false); }, 120000);

  function startLinkFromHash() {
    var m = /^#ligar=([a-z0-9]+)/i.exec(location.hash || "");
    if (!m) return false;
    var code = Sync.cleanCode(m[1]);
    try { history.replaceState(null, "", "#stage"); } catch (e) {}
    if (!code) return false;
    Sync.setCode(code);
    state.syncCode = code;
    ui.toast = "A ligar este aparelho ao progresso da Charisse...";
    return true;
  }
  function syncLink() {
    var base = location.href.split("#")[0];
    return base + "#ligar=" + syncCode();
  }
  function syncAgo() {
    if (!sync.at) return "";
    var s = Math.round((Date.now() - sync.at) / 1000);
    if (s < 60) return "agora mesmo";
    var mnt = Math.round(s / 60);
    return mnt < 60 ? "há " + mnt + " min" : "há " + Math.round(mnt / 60) + " h";
  }
  function syncBoxHTML() {
    var code = syncCode();
    if (!code) {
      return '<h3>Usar no iPhone e no Chromebook</h3><p class="fine">Liga a sincronização para o progresso ser o mesmo em todos os aparelhos. Cada resposta fica guardada online e continua no outro aparelho.</p>' +
        '<button class="btn gold" data-act="sync-on">Ligar sincronização</button>' +
        '<p class="fine" style="margin-top:12px">Já ligaste noutro aparelho? Cola aqui a ligação ou o código:</p>' +
        '<div class="row"><input id="sync-input" type="text" inputmode="text" autocomplete="off" placeholder="código ou ligação" style="flex:1;min-width:0;min-height:44px;border-radius:12px;border:1px solid var(--line);padding:0 12px;font:inherit"><button class="btn ghost" data-act="sync-join">Ligar</button></div>';
    }
    var state_ = sync.status === "busy" ? "A sincronizar..." : sync.status === "offline" ? "Sem internet agora. Sincroniza sozinho quando voltar." : sync.at ? "Sincronizado " + syncAgo() + "." : "Ligado.";
    return '<h3>Usar no iPhone e no Chromebook</h3><p><b>Sincronização ligada.</b> ' + esc(state_) + '</p>' +
      '<p class="fine">Para ligar outro aparelho, abre esta ligação nele (por exemplo, envia-a por WhatsApp ou e-mail). Guarda-a bem: é a chave do progresso.</p>' +
      '<p style="word-break:break-all;background:rgba(255,246,238,0.08);border-radius:12px;padding:10px 12px;font-size:.85rem">' + esc(syncLink()) + '</p>' +
      '<div class="row"><button class="btn ghost" data-act="sync-share">Partilhar ligação</button><button class="btn ghost" data-act="sync-now">Sincronizar agora</button></div>' +
      '<p class="fine" style="margin-top:10px"><button class="btn ghost" data-act="sync-off" style="padding:8px 14px;font-size:.85rem">Desligar neste aparelho</button></p>';
  }
  function refreshSyncBox() {
    var box = document.getElementById("sync-box");
    if (box) box.innerHTML = syncBoxHTML();
  }
  function daysSince(t) { return t ? Math.floor((Date.now() - t) / 86400000) : null; }
  function installed() {
    try { return window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches; } catch (e) { return false; }
  }
  function backupDue() {
    var started = state.fans > 0 || Object.keys(state.steps || {}).length > 0;
    if (!started) return false;
    var d = daysSince(state.lastBackup);
    return d === null || d >= 7;
  }

  var ui = {
    screen: "stage",
    round: null,
    quiz: null,
    duo: null,
    draft: "",
    picked: null,
    toast: "",
    celebrate: null,
    confirmReset: false,
    armed: null
  };
  var clockTimer = null;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function levelOf(fans) {
    return Math.min(C.LEVELS.length, 1 + Math.floor((fans || 0) / C.FANS_PER_LEVEL));
  }
  function levelName() { return C.LEVELS[levelOf(state.fans) - 1]; }
  function gradeUnlocked(g) {
    if (g <= 3) return true;
    return !!(state.math.grades[g - 1] && state.math.grades[g - 1].confident);
  }
  function focusGrade() {
    var g = state.math.focus || 3;
    if (!gradeUnlocked(g)) g = 3;
    state.math.focus = g;
    return g;
  }
  function ensureDay() {
    var t = Store.today();
    if (!state.day || state.day.date !== t) {
      state.day = { date: t, math: 0, quizOk: 0, steps: 0, style: 0, bonus: false };
    }
  }
  function log(text) {
    state.log.unshift({ t: Date.now(), text: text });
    state.log = state.log.slice(0, 30);
  }
  function save() { Store.save(state); scheduleSync(); }
  function unlockSongs() {
    C.SONGS.forEach(function (song) {
      if (state.fans >= song.need && state.songsOn.indexOf(song.id) === -1) state.songsOn.push(song.id);
    });
  }
  function addFans(n) {
    var before = levelOf(state.fans);
    state.fans += n;
    unlockSongs();
    var after = levelOf(state.fans);
    state.levelSeen = after;
    if (after > before) return { levelUp: true, name: C.LEVELS[after - 1] };
    return { levelUp: false };
  }
  function touchStreak() {
    var t = Store.today();
    var s = state.streak;
    if (s.last === t) return;
    if (!s.last) {
      s.n = 1; s.last = t; s.best = Math.max(s.best || 0, 1);
      return;
    }
    if (s.last === Store.addDays(t, -1)) {
      s.n += 1; s.last = t; s.best = Math.max(s.best, s.n);
      if (s.n % 7 === 0) s.freezes = Math.min(3, (s.freezes || 0) + 1);
      return;
    }
    if (s.freezes > 0 && s.last === Store.addDays(t, -2)) {
      s.freezes -= 1;
      s.n += 1; s.last = t; s.best = Math.max(s.best, s.n);
      ui.toast = "Usei um coração de pausa. A série continua, sem culpa.";
      return;
    }
    var had = s.n;
    s.n = 1; s.last = t; s.best = Math.max(s.best || 0, 1);
    if (had > 1) ui.toast = "Novo refrão hoje. O teu melhor ficou guardado.";
  }
  function meter(g) {
    if (g.confident) return 100;
    var countPart = Math.min(1, (g.firstTry || 0) / 16);
    var roll = g.roll || [];
    var avg = roll.length ? roll.reduce(function (a, b) { return a + b; }, 0) / roll.length : 0;
    return Math.round(100 * (0.72 * countPart + 0.28 * Math.min(1, avg / 0.75)));
  }
  function recordMath(grade, quality) {
    var g = state.math.grades[grade];
    var out = { tierMsg: "", confident: false };
    if (quality == null) return out;
    g.seen += 1;
    g.sinceTier = (g.sinceTier || 0) + 1;
    if (quality > 0) g.correct += 1;
    if (quality === 1) g.firstTry += 1;
    g.roll.push(quality);
    if (g.roll.length > 20) g.roll.shift();
    var last = g.roll.slice(-8);
    if ((g.sinceTier || 0) >= 8 && last.length >= 8) {
      var avg = last.reduce(function (a, b) { return a + b; }, 0) / last.length;
      if (avg >= 0.85 && g.tier < 3) {
        g.tier += 1; g.sinceTier = 0;
        out.tierMsg = "Estas contas estão leves. Subimos um degrau, devagar.";
      } else if (avg < 0.35 && g.tier > 0) {
        g.tier -= 1; g.sinceTier = 0;
        out.tierMsg = "Voltámos a um degrau mais macio. O palco espera.";
      }
    }
    var window = g.roll.slice(-10);
    var wavg = window.length ? window.reduce(function (a, b) { return a + b; }, 0) / window.length : 0;
    if (!g.confident && g.firstTry >= 16 && g.tier >= 2 && window.length >= 10 && wavg >= 0.75) {
      g.confident = true;
      out.confident = true;
    }
    return out;
  }
  function periodNow() {
    var m = new Date().getMonth() + 1;
    if (m >= 9) return 1;
    if (m <= 3) return 2;
    if (m <= 6) return 3;
    return 0;
  }
  function stopDone(stop) {
    if (stop.kind === "math") {
      var g = state.math.grades[stop.grade];
      return stop.mode === "confident" ? !!g.confident : g.correct >= 6;
    }
    return !!(state.steps[stop.stepId] && state.steps[stop.stepId].done);
  }
  function doneCount(period) {
    return C.STOPS.filter(function (s) { return (!period || s.period === period) && stopDone(s); }).length;
  }
  function awardBadges() {
    var fresh = [];
    function give(id) {
      if (state.badges.indexOf(id) === -1) { state.badges.push(id); fresh.push(id); }
    }
    var any = false;
    for (var g = 3; g <= 8; g++) if (state.math.grades[g].correct > 0) any = true;
    if (any) give("primeira");
    if ((state.counts.cafe || 0) >= 6) give("cafe");
    if ((state.counts.rhythm || 0) >= 8) give("ritmo");
    if (state.styled) give("look");
    var stepsDone = Object.keys(state.steps).some(function (id) { return state.steps[id].done; });
    if (stepsDone) give("entrevista");
    if (state.streak.n >= 3 || state.streak.best >= 3) give("serie3");
    if (state.streak.n >= 7 || state.streak.best >= 7) give("serie7");
    if (state.fans >= 50) give("fans50");
    if (state.fans >= 200) give("fans200");
    if (doneCount() >= 10) give("mapa10");
    if (state.duoPlays) give("duo");
    for (var gg = 3; gg <= 8; gg++) if (state.math.grades[gg].confident) give("g" + gg);
    if (fresh.length) {
      var badge = C.BADGES.filter(function (b) { return b.id === fresh[0]; })[0];
      ui.toast = "Medalha nova: " + (badge ? badge.nome : fresh[0]);
    }
    return fresh;
  }
  function maybeBonus() {
    ensureDay();
    var d = state.day;
    var q2 = d.steps >= 1 || d.quizOk >= 3;
    if (!d.bonus && d.math >= 6 && q2 && d.style >= 1) {
      d.bonus = true;
      addFans(15);
      ui.toast = "As três missões do dia estão feitas. +15 fãs.";
      Audio.play("fanfare");
    }
  }
  function progCard() {
    var T = window.TourCurr;
    if (!T) return "";
    var done = 0, total = T.TOPICS.length;
    T.GRADES.forEach(function (g) { done += T.gradeDone(state, g).done; });
    var nx = T.nextTopic(state), due = T.dueReviews(state).length;
    return '<div class="card light" style="margin-bottom:14px"><p class="kicker">Novo · Programa completo</p><h2>Matemática do 3.º ao 8.º ano</h2>' +
      "<p>Todos os temas da escola: números, álgebra, dados e geometria, ano a ano. " + done + " de " + total + " temas dominados." + (due ? " " + due + " para rever." : "") + "</p>" +
      '<div class="bar" style="margin:8px 0"><span style="width:' + Math.round(100 * done / Math.max(1, total)) + '%"></span></div>' +
      '<div class="row"><button class="btn gold" data-act="c-home">Abrir o programa</button>' +
      (nx ? '<button class="btn ghost" data-act="c-open" data-id="' + nx.id + '">Continuar: ' + esc(nx.t) + "</button>" : "") + "</div></div>";
  }
  if (window.TourCurr) window.TourCurr.init({
    addFans: function (n) { var up = addFans(n); if (up.levelUp && !ui.celebrate) celebrate(up.name, "Subiste de nível."); },
    save: function () {},
    touch: function () { touchStreak(); ensureDay(); state.day.math += 1; },
    celebrate: function (title, text) { celebrate(title, text); }
  });

  function celebrate(title, text, nextGrade) {
    ui.celebrate = { title: title, text: text, nextGrade: nextGrade || null };
    Audio.play("fanfare");
    burst();
  }

  function go(screen) {
    ui.screen = screen;
    ui.draft = "";
    ui.picked = null;
    var hash = "#" + screen;
    if (screen === "quiz" && ui.quiz) hash = "#quiz-" + ui.quiz.id;
    try {
      if (location.hash !== hash) {
        history.pushState(null, "", hash);
      }
    } catch (err) {}
    render();
    window.scrollTo(0, 0);
  }

  function startRound(game) {
    var grade = focusGrade();
    var tier = state.math.grades[grade].tier;
    ui.round = {
      game: game,
      n: 1,
      total: game === "rhythm" ? 8 : 6,
      first: 0,
      fans: 0,
      attempts: 0,
      hint: false,
      waiting: false,
      over: false,
      revealed: false,
      feedback: null,
      problem: M.nextProblem({ game: game, grade: grade, tier: tier })
    };
    ui.draft = "";
    ui.picked = null;
    go("play");
  }
  function currentProblem() {
    if (ui.screen === "duo" && ui.duo) return ui.duo.problem;
    if (ui.round) return ui.round.problem;
    return null;
  }
  function submitPlay(fromDuo) {
    var box = fromDuo ? ui.duo : ui.round;
    if (!box || box.waiting || box.over) return;
    var p = box.problem;
    var input = p.kind === "choice" ? ui.picked : ui.draft;
    if (p.kind === "choice" && (input == null || input === "")) return;
    if (p.kind !== "choice" && !String(ui.draft).length) return;
    var ok = M.isCorrect(p, input);
    if (!ok) {
      box.attempts += 1;
      box.hint = true;
      Audio.play("hint");
      render();
      return;
    }
    var first = box.attempts === 0 && !box.hint;
    var fans = first ? 8 : 4;
    if (!fromDuo && box.game === "rhythm") fans = first ? 6 : 3;
    if (fromDuo) fans = first ? 5 : 3;
    var up = addFans(fans);
    ensureDay();
    if (!fromDuo) {
      var rec = recordMath(focusGrade(), first ? 1 : 0.5);
      state.day.math += 1;
      touchStreak();
      state.counts[box.game] = (state.counts[box.game] || 0) + 1;
      box.first += first ? 1 : 0;
      box.fans += fans;
      if (rec.confident && !state.math.grades[focusGrade()].celebrated) {
        state.math.grades[focusGrade()].celebrated = true;
        var ng = focusGrade() < 8 ? focusGrade() + 1 : null;
        celebrate(focusGrade() + ".º ano à vontade", "Podes continuar a brincar neste ano. O próximo já está aberto, quando quiseres.", ng);
      } else if (rec.tierMsg) ui.toast = rec.tierMsg;
    } else {
      state.day.math += 1;
      if (ui.duo.turn === "charisse") touchStreak();
    }
    if (fromDuo) {
      ui.duo.shine[ui.duo.turn] += 1;
      ui.duo.fans = (ui.duo.fans || 0) + fans;
    }
    log((fromDuo ? "Dupla · " : "Conta certa · ") + (fromDuo ? ui.duo.turn : gameLabel(box.game)) + " · " + focusGrade() + ".º");
    awardBadges();
    maybeBonus();
    if (up.levelUp && !ui.celebrate) celebrate(up.name, "Subiste de nível. A digressão ouve-te.");
    else if (up.levelUp) ui.toast = "Subiste de nível: " + up.name + ".";
    else Audio.play("ok");
    box.waiting = true;
    box.revealed = false;
    box.feedback = { ok: true, fans: fans, first: first };
    save();
    render();
  }
  function revealPlay(fromDuo) {
    var box = fromDuo ? ui.duo : ui.round;
    if (!box || box.waiting) return;
    box.revealed = true;
    box.waiting = true;
    box.feedback = { ok: false, shown: true };
    Audio.play("hint");
    save();
    render();
  }
  function nextPlay() {
    var box = ui.round;
    if (box.n >= box.total) { box.over = true; box.waiting = false; render(); return; }
    box.n += 1;
    box.attempts = 0;
    box.hint = false;
    box.waiting = false;
    box.revealed = false;
    box.feedback = null;
    ui.draft = "";
    ui.picked = null;
    var grade = focusGrade();
    box.problem = M.nextProblem({ game: box.game, grade: grade, tier: state.math.grades[grade].tier });
    render();
  }
  function nextDuo() {
    if (!ui.duo || ui.duo.over) return;
    if (Date.now() >= ui.duo.ends) { endDuo(); return; }
    ui.duo.turn = ui.duo.turn === "charisse" ? "mom" : "charisse";
    ui.duo.attempts = 0;
    ui.duo.hint = false;
    ui.duo.waiting = false;
    ui.duo.feedback = null;
    ui.draft = "";
    ui.picked = null;
    ui.duo.problem = duoProblem();
    render();
  }
  function duoProblem() {
    var keys = ["juntar", "tirar", "filas"];
    var key = keys[Math.floor(Math.random() * keys.length)];
    var wrapped = window.TourPath.bank(key).map(function (item) {
      return { id: "duo-" + item.id, raw: item, concept: key };
    });
    var q = window.TourTrack.pick(state, wrapped);
    var fresh = !!q;
    if (q) window.TourTrack.mark(state, q.id);
    else q = wrapped[Math.floor(Math.random() * wrapped.length)];
    var raw = q.raw;
    var ask, answer, solution;
    if (q.concept === "juntar") { ask = raw.a + " + " + raw.b; answer = raw.a + raw.b; solution = ask + " = " + answer; }
    else if (q.concept === "tirar") { ask = raw.a + " − " + raw.b; answer = raw.a - raw.b; solution = ask + " = " + answer; }
    else { ask = raw.a + " × " + raw.b; answer = raw.a * raw.b; solution = ask + " = " + answer; }
    return { kind: "number", ask: ask, answer: answer, scene: [fresh ? "Conta nova, ainda não saída nesta sessão" : "Conta para aquecer a voz"], hint: "Parte os números ou conta nos dedos.", solution: solution, decimals: false, grade: 2, tier: 0, game: "duo" };
  }
  function startDuo() {
    ui.duo = {
      ends: Date.now() + 5 * 60 * 1000,
      turn: "charisse",
      shine: { charisse: 0, mom: 0 },
      fans: 0,
      attempts: 0,
      hint: false,
      waiting: false,
      over: false,
      feedback: null,
      problem: duoProblem()
    };
    ui.draft = "";
    go("duo");
  }
  function endDuo() {
    if (!ui.duo || ui.duo.over) return;
    ui.duo.over = true;
    state.duoPlays = (state.duoPlays || 0) + 1;
    state.duoBest = {
      t: Date.now(),
      charisse: ui.duo.shine.charisse,
      mom: ui.duo.shine.mom,
      fans: ui.duo.fans || 0
    };
    addFans(8);
    awardBadges();
    log("Dupla de cinco minutos");
    save();
    celebrate("A dupla fez um bis", "Charisse e a mãe brilharam juntas. Não há vencedora: há palco para as duas.");
    render();
  }

  function startQuiz(id) {
    var step = C.stepById(id);
    if (!step) { go("subjects"); return; }
    ui.quiz = { id: id, i: 0, attempts: 0, hint: false, firsts: 0, over: false, feedback: null };
    ui.picked = null;
    go("quiz");
  }
  function submitQuiz() {
    var quiz = ui.quiz;
    var step = C.stepById(quiz.id);
    var question = step.questions[quiz.i];
    if (quiz.waiting || quiz.over || ui.picked == null) return;
    if (Number(ui.picked) !== question.a) {
      quiz.attempts += 1;
      quiz.hint = true;
      Audio.play("hint");
      render();
      return;
    }
    var first = quiz.attempts === 0 && !quiz.hint;
    if (first) quiz.firsts += 1;
    var fans = first ? 6 : 3;
    var up = addFans(fans);
    ensureDay();
    state.day.quizOk += 1;
    touchStreak();
    quiz.feedback = { ok: true, fans: fans, why: question.why };
    quiz.waiting = true;
    if (up.levelUp) celebrate(up.name, "Subiste de nível.");
    else Audio.play("ok");
    if (quiz.i === step.questions.length - 1) {
      var prev = state.steps[step.id] || { done: false, tries: 0 };
      var was = prev.done;
      state.steps[step.id] = { done: true, firsts: quiz.firsts, tries: (prev.tries || 0) + 1, t: Date.now() };
      if (!was) {
        var up2 = addFans(12);
        if (up2.levelUp && !up.levelUp) celebrate(up2.name, "Subiste de nível.");
        state.day.steps += 1;
        log("Paragem acesa · " + step.title);
      }
    }
    awardBadges();
    maybeBonus();
    save();
    render();
  }
  function nextQuiz() {
    var step = C.stepById(ui.quiz.id);
    if (ui.quiz.i >= step.questions.length - 1) { ui.quiz.over = true; ui.quiz.waiting = false; render(); return; }
    ui.quiz.i += 1;
    ui.quiz.attempts = 0;
    ui.quiz.hint = false;
    ui.quiz.waiting = false;
    ui.quiz.feedback = null;
    ui.picked = null;
    render();
  }

  function gameLabel(id) {
    var g = M.GAMES.filter(function (x) { return x.id === id; })[0];
    return g ? g.nome : id;
  }
  function wear(slot, id) {
    var item = C.itemById(id);
    if (item && state.fans < item.need) return;
    state.look[slot] = id;
    state.styled = true;
    ensureDay();
    state.day.style += 1;
    awardBadges();
    maybeBonus();
    Audio.play("click");
    save();
    render();
  }
  function hear(song) {
    if (state.fans < song.need) return;
    if (state.songsOn.indexOf(song.id) === -1) state.songsOn.push(song.id);
    ensureDay();
    state.day.style += 1;
    Audio.melody(song.notes, song.bpm);
    maybeBonus();
    save();
  }

  function avatar(look) {
    var skins = ["#f3c9ae", "#e0ac7a", "#c68642", "#8d5524", "#5a3317"];
    var skin = skins[look.skin] || skins[2];
    var hair = look.color || "#3a2318";
    var top = (C.itemById(look.top) || {}).color || "#ff4f8b";
    var bottom = (C.itemById(look.bottom) || {}).color || "#355f86";
    var shoe = (C.itemById(look.shoes) || {}).color || "#f4f1ea";
    var hairShape = "";
    if (look.hair === "pony") hairShape = '<path d="M78 78c8-40 70-40 78 4 10 8 18 30 8 48-18-20-60-22-86-6 2-18 4-32 0-46z" fill="' + hair + '"/>';
    else if (look.hair === "braids") hairShape = '<path d="M70 70c20-36 80-36 96 8l8 20-16 8c-8-16-24-22-40-20-16 2-30 8-40 22l-16-8z" fill="' + hair + '"/><rect x="62" y="110" width="14" height="70" rx="7" fill="' + hair + '"/><rect x="124" y="110" width="14" height="78" rx="7" fill="' + hair + '"/>';
    else if (look.hair === "bob") hairShape = '<path d="M58 92c6-48 92-52 112-6 6 18 4 46-8 62H66c-12-16-14-38-8-56z" fill="' + hair + '"/>';
    else if (look.hair === "buns") hairShape = '<circle cx="62" cy="78" r="22" fill="' + hair + '"/><circle cx="140" cy="78" r="22" fill="' + hair + '"/><path d="M72 86c10-28 62-30 78 2 4 18-2 36-14 46H84c-10-12-16-28-12-48z" fill="' + hair + '"/>';
    else hairShape = '<path d="M54 96c8-52 108-54 122 2 8 28-2 62-20 78-8-28-22-40-42-42-18 2-34 16-42 40-16-16-24-46-18-78z" fill="' + hair + '"/>';
    var acc = "";
    if (look.acc === "mic") acc = '<rect x="150" y="168" width="10" height="46" rx="5" fill="#ddd"/><circle cx="155" cy="160" r="14" fill="#222"/><circle cx="155" cy="160" r="6" fill="#ffc857"/>';
    if (look.acc === "sun") acc = '<rect x="78" y="104" width="48" height="16" rx="6" fill="#241018"/><circle cx="90" cy="112" r="6" fill="#7ec8ff"/><circle cx="114" cy="112" r="6" fill="#7ec8ff"/>';
    if (look.acc === "hoops") acc = '<circle cx="74" cy="118" r="7" fill="none" stroke="' + hair + '" stroke-width="3"/><circle cx="128" cy="118" r="7" fill="none" stroke="' + hair + '" stroke-width="3"/>';
    if (look.acc === "cap") acc = '<path d="M62 86c18-28 70-30 92-4 2 8-8 14-20 14H78c-12 0-18-4-16-10z" fill="' + top + '"/><path d="M58 92h70c8 8 8 12 0 14H70c-10-2-16-8-12-14z" fill="#241018"/>';
    if (look.acc === "star") acc = '<polygon points="100,150 104,160 114,160 106,166 109,176 100,170 91,176 94,166 86,160 96,160" fill="#ffc857"/>';
    var legs = look.bottom === "skirt"
      ? '<path d="M78 196h48l10 52H68z" fill="' + bottom + '"/>'
      : '<rect x="78" y="196" width="18" height="58" rx="8" fill="' + bottom + '"/><rect x="104" y="196" width="18" height="58" rx="8" fill="' + bottom + '"/>';
    return '<svg class="avatar" viewBox="0 0 200 280" aria-hidden="true">' +
      hairShape +
      '<circle cx="102" cy="108" r="36" fill="' + skin + '"/>' +
      '<circle cx="90" cy="106" r="3.2" fill="#241018"/><circle cx="116" cy="106" r="3.2" fill="#241018"/>' +
      '<path d="M92 122c6 8 16 8 22 0" fill="none" stroke="#a85a68" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="78" y="146" width="48" height="58" rx="16" fill="' + top + '"/>' +
      '<rect x="62" y="154" width="20" height="40" rx="10" fill="' + skin + '"/>' +
      '<rect x="122" y="154" width="20" height="40" rx="10" fill="' + skin + '"/>' +
      legs +
      '<rect x="74" y="248" width="26" height="12" rx="5" fill="' + shoe + '"/>' +
      '<rect x="106" y="248" width="26" height="12" rx="5" fill="' + shoe + '"/>' +
      acc +
      "</svg>";
  }

  function shell(body) {
    var navOn = ui.screen;
    if (navOn === "play" || navOn === "prog" || navOn === "ctopic") navOn = "math";
    if (navOn === "quiz") navOn = "subjects";
    if (navOn === "duo" || navOn === "badges" || navOn === "setlist") navOn = navOn === "duo" ? "mom" : "stage";
    var nav = ui.screen === "intro" ? "" : (
      '<nav class="nav wrap">' +
      navBtn("stage", "★", "Palco", navOn) +
      navBtn("map", "🗺", "Mapa", navOn) +
      navBtn("math", "♫", "Contas", navOn) +
      navBtn("subjects", "🎤", "Bastidores", navOn) +
      navBtn("looks", "👗", "Looks", navOn) +
      navBtn("mom", "💛", "Mãe", navOn) +
      "</nav>"
    );
    var toast = ui.toast ? '<div class="toast" role="status" aria-live="polite">' + esc(ui.toast) + "</div>" : "";
    return '<div class="wrap">' +
      '<header class="topbar"><button class="brand" data-act="go" data-screen="stage"><span>World Tour</span><b>A Tour da Charisse</b></button>' +
      '<div class="pills"><span class="pill">★ ' + state.fans + '</span><span class="pill">🔥 ' + (state.streak.n || 0) + '</span>' +
      '<button type="button" class="pill aquecimento" data-act="trivia" data-tag="all">Aquecimento</button>' +
      '<button class="icon-btn" data-act="mute" aria-label="Som">' + (state.muted ? "🔇" : "🔊") + "</button></div></header>" +
      toast + nav + "<main>" + body + "</main></div>" + overlay();
  }
  function navBtn(screen, icon, label, on) {
    return '<button data-act="go" data-screen="' + screen + '"' + (on === screen ? ' class="on"' : "") + "><b>" + icon + "</b>" + label + "</button>";
  }
  function overlay() {
    if (!ui.celebrate) return "";
    var c = ui.celebrate;
    var extra = c.nextGrade ? '<button class="btn gold" data-act="open-grade" data-grade="' + c.nextGrade + '">Experimentar o ' + c.nextGrade + ".º ano</button>" : "";
    return '<div class="overlay"><div class="card"><p class="kicker">Aconteceu</p><h2>' + esc(c.title) + "</h2><p>" + esc(c.text) + '</p><div class="row" style="justify-content:center">' +
      extra + '<button class="btn" data-act="close-cele">Continuar</button></div></div></div>';
  }

  function renderIntro() {
    var skins = ["#f3c9ae", "#e0ac7a", "#c68642", "#8d5524", "#5a3317"];
    return shell(
      '<section class="hero-intro"><p class="kicker">Sem notas · sem pressa</p>' +
      "<h1>O palco é teu, Charisse.</h1>" +
      '<p class="lede">Cada conta certa acende um foco. Cada passo pequeno abre uma paragem nova, do 3.º ano até ao 8.º, e pelas disciplinas deste ano. Não há reprovação. Se a conta ainda não estiver certa, há uma pista e outra tentativa.</p>' +
      '<div class="grid-2"><div class="card">' + avatar(state.look) +
      "<p>Escolhe a pele e a cor do cabelo. O resto do guarda-roupa abre-se com os fãs.</p>" +
      '<div class="swatches">' + skins.map(function (col, i) {
        return '<button class="skin' + (state.look.skin === i ? " on" : "") + '" style="background:' + col + '" data-act="skin" data-val="' + i + '" aria-label="Tom ' + (i + 1) + '"></button>';
      }).join("") + "</div><div class=\"swatches\" style=\"margin-top:8px\">" +
      C.HAIR_COLORS.map(function (c) {
        return '<button class="swatch' + (state.look.color === c.id ? " on" : "") + '" style="background:' + c.id + '" data-act="hair-color" data-val="' + c.id + '" aria-label="' + esc(c.nome) + '"></button>';
      }).join("") + "</div></div>" +
      '<div class="card light"><h2>Três coisas que crescem contigo</h2><ul><li>Fãs, níveis e uma série de dias gentil.</li><li>Canções originais e looks de palco.</li><li>Um mapa do ano letivo, em três períodos, partido em passos pequenos.</li></ul>' +
      '<button class="btn" data-act="enter">Subir ao palco</button></div></div></section>'
    );
  }

  function questRow(label, value, goal) {
    var pct = Math.min(100, Math.round(100 * value / goal));
    return '<div class="quest"><div><b>' + label + '</b><div class="bar" style="margin-top:6px"><span style="width:' + pct + '%"></span></div></div><span>' + Math.min(value, goal) + "/" + goal + "</span></div>";
  }
  function renderStage() {
    ensureDay();
    var d = state.day;
    var next = C.STOPS.filter(function (s) { return !stopDone(s); })[0];
    var period = periodNow();
    var inPeriod = C.STOPS.filter(function (s) { return s.period === (period || 1); });
    var lit = inPeriod.filter(stopDone).length;
    var how = state.howTo ? "" : '<div class="card light" style="margin-bottom:12px"><p class="kicker">Como começar</p><h3>Onde tocar hoje</h3>' +
      "<p>A lição de hoje está em <b>Contas</b>. Toca nesse botão e abre o passo com o contorno dourado. É pequeno: primeiro mexe-se, o nome da conta vem depois.</p>" +
      "<p>O quiz das séries, das canções e dos filmes é o botão <b>Aquecimento</b>, em cima à direita. Não conta para nota. As mesmas pausas também estão no fim de <b>Bastidores</b>.</p>" +
      '<button class="btn" data-act="how-ok">Já percebi</button></div>';
    if (backupDue()) how += '<div class="card light" style="margin-bottom:12px"><p class="kicker">Para a mãe</p><h3>Guardar o progresso</h3>' +
      "<p>Uma vez por semana, guarda uma cópia do progresso. Assim nada se perde até ao fim do ano, mesmo que o telemóvel mude.</p>" +
      '<button class="btn gold" data-act="backup">Guardar cópia agora</button></div>';
    return shell(
      '<section class="screen">' + how + '<div class="grid-2"><div class="card stage-card">' + avatar(state.look) +
      '<div><p class="kicker">' + esc(levelName()) + "</p><h2>Olá, Charisse.</h2>" +
      '<p class="lede">A matemática começa nos cestos e nas filas, no 2.º ano, e sobe quando percebes porquê. O símbolo chega depois de mexeres.</p>' +
      '<div class="statline"><span class="pill">' + state.fans + ' fãs</span><span class="pill">série ' + state.streak.n + '</span><span class="pill">melhor ' + state.streak.best + '</span><span class="pill">pausas ' + state.streak.freezes + "</span></div>" +
      '<div class="row" style="margin-top:12px"><button class="btn" data-act="go" data-screen="math">Ensaiar contas</button>' +
      '<button class="btn ghost" data-act="go" data-screen="map">Ver o mapa</button></div></div></div>' +
      '<div>' + window.TourLesson.paceHTML(state) + '<div class="card" style="margin-top:12px"><h3>Missões de hoje</h3>' +
      questRow("Seis contas", d.math, 6) +
      questRow("Uma entrevista, ou três respostas", d.steps ? 3 : d.quizOk, 3) +
      questRow("Um look ou uma canção", d.style ? 1 : 0, 1) +
      (d.bonus ? '<p class="good">O dia já deu bónus. Podes continuar à vontade.</p>' : '<p class="fine">São convites, não deveres. Uma já chega para o dia brilhar.</p>') +
      "</div><div class=\"card\" style=\"margin-top:12px\"><h3>Perto de ti</h3><p>" +
      (period ? "Estás no " + period + ".º período. Neste troço: " + lit + " de " + inPeriod.length + " luzes." : "É verão. O mapa do ano fica guardado, sem relógio a apertar.") +
      "</p>" + (next ? '<button class="btn gold" data-act="open-stop" data-id="' + next.id + '">Próximo passo · ' + esc(next.title) + "</button>" : "<p>O mapa deste ano está aceso.</p>") +
      '<div class="row" style="margin-top:10px"><button class="btn ghost" data-act="go" data-screen="setlist">Setlist</button><button class="btn ghost" data-act="go" data-screen="badges">Medalhas</button></div></div></div></div></section>'
    );
  }

  function renderMap() {
    var now = periodNow();
    var html = '<section class="screen"><p class="kicker">Ano letivo em três períodos</p><h2>O mapa até junho</h2>' +
      '<p class="lede">São ' + C.STOPS.length + " paragens pequenas. Já acendeste " + doneCount() + ". O período em que estás é o que importa agora. O resto do ano fica visível, sem pressa.</p>";
    if (!now) html += '<p class="soft">Julho e agosto são intervalo. Nada se perde.</p>';
    C.PERIODS.forEach(function (per) {
      var stops = C.STOPS.filter(function (s) { return s.period === per.id; });
      var lit = stops.filter(stopDone).length;
      var markedNext = false;
      html += '<section class="period"><header><div><h3>' + per.nome + " · " + per.alcunha + '</h3><span class="fine">' + per.quando + "</span></div><div>" +
        (now === per.id ? '<span class="now-tag">estás aqui</span>' : "") + "<b>" + lit + "/" + stops.length + "</b></div></header><div class=\"pearls\">";
      stops.forEach(function (s) {
        var done = stopDone(s);
        var cls = done ? "done" : "";
        if (!done && !markedNext && (now === 0 || now === per.id)) { cls = "next"; markedNext = true; }
        html += '<button class="pearl ' + cls + '" data-act="open-stop" data-id="' + s.id + '"><small>' + (s.kind === "math" ? "Matemática" : esc(C.subjectById(s.subject).nome)) + "</small><b>" + esc(s.title) + "</b></button>";
      });
      html += "</div></section>";
    });
    html += "</section>";
    return shell(html);
  }

  function renderMath() {
    var g = focusGrade();
    var grades = "";
    for (var i = 3; i <= 8; i++) {
      var info = state.math.grades[i];
      var open = gradeUnlocked(i);
      grades += '<button class="grade' + (i === g ? " on" : "") + '" data-act="focus" data-grade="' + i + '"' + (open ? "" : " disabled") + "><b>" + i + ".º</b><span><span class=\"bar\"><span style=\"width:" + meter(info) + '%"></span></span><small class="fine">' +
        (info.confident ? "à vontade" : open ? meter(info) + "% do conforto · degrau " + (info.tier + 1) : "abre quando o " + (i - 1) + ".º ficar confortável") +
        "</small></span><span>" + (info.confident ? "★" : open ? "→" : "·") + "</span></button>";
    }
    var games = M.GAMES.map(function (game) {
      return '<button class="game" data-act="play" data-game="' + game.id + '"><small>' + esc(game.tag) + "</small><b>" + esc(game.nome) + "</b><span>" + esc(game.vibe) + "</span></button>";
    }).join("");
    return shell('<section class="screen"><p class="kicker">Matemática primeiro</p><h2>Contas com música à volta</h2>' +
      '<p class="lede">Começas no 3.º ano, mesmo que na escola vás no 8.º. A dificuldade sobe quando acertas com folga, e desce se precisares. Errar não fecha a porta.</p>' +
      '<div class="grid-2"><div class="card"><h3>Ano em palco: ' + g + '.º</h3><p>' + esc(M.GRADE_INFO[g].foco) + "</p>" + grades +
      '<p class="fine">À vontade: 16 contas à primeira, no degrau 3 ou 4, com folga nas últimas. Podes repetir o ano quanto quiseres.</p></div>' +
      '<div class="games">' + games + "</div></div></section>");
  }

  function answerText(p) {
    if (p.kind === "choice") return p.choices[p.answer];
    if (p.unit === "€" || p.decimals) {
      var cents = Math.round(p.answer * 100);
      if (p.unit === "€") return M.euroText(cents);
    }
    return M.numText(p.answer) + (p.unit && p.unit !== "€" ? " " + p.unit : "");
  }
  function problemCard(p, box, duo) {
    var scene = (p.scene || []).map(function (line) { return "<span>" + esc(line) + "</span>"; }).join("");
    var beat = p.seconds ? '<div class="beat" id="beat" style="--p:1"><i></i></div><div class="fine" id="beat-label">o compasso</div>' : "";
    var field = "";
    if (p.kind === "choice") {
      field = '<div class="choices">' + p.choices.map(function (ch, idx) {
        return '<button data-act="pick" data-i="' + idx + '"' + (String(ui.picked) === String(idx) ? ' class="on"' : "") + ">" + esc(ch) + "</button>";
      }).join("") + "</div>";
    } else if (!box.waiting) {
      var shown = ui.draft === "" ? "·" : ui.draft;
      field = '<div class="display" id="answer-display" role="status" aria-label="A tua resposta">' + esc(shown) + '</div><div class="keys">' +
        [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<button data-act="key" data-key="' + n + '">' + n + "</button>"; }).join("") +
        (p.decimals ? '<button data-act="key" data-key=",">,</button>' : '<button data-act="key" data-key="sign">±</button>') +
        '<button data-act="key" data-key="0">0</button><button data-act="key" data-key="del">⌫</button></div>' +
        (p.decimals && focusGrade() >= 7 ? '<button class="btn ghost" data-act="key" data-key="sign">Mudar o sinal</button>' : "");
    }
    var hint = box.hint && !box.waiting ? '<div class="hint" id="hint-box" role="status"><b>Pista.</b> ' + esc(p.hint) + "</div>" : '<div class="hint" id="hint-box" hidden></div>';
    var feedback = "";
    if (box.waiting && box.feedback && box.feedback.ok) {
      feedback = '<div class="good" role="status"><b>' + (box.feedback.first ? "À primeira." : "Fechaste a conta.") + "</b> +" + box.feedback.fans + " fãs. " + esc(p.solution || "") + "</div>";
    } else if (box.waiting && box.revealed) {
      feedback = '<div class="soft"><b>Olha como se faz.</b> ' + esc(p.solution || answerText(p)) + "<br>Resposta: " + esc(answerText(p)) + "</div>";
    }
    var actions = box.waiting
      ? '<button class="btn" data-act="' + (duo ? "duo-next" : "next") + '">' + (duo ? "Passar o microfone" : "Seguinte") + "</button>"
      : '<div class="row"><button class="btn" data-act="' + (duo ? "duo-ok" : "ok") + '">Confirmar</button><button class="btn ghost" data-act="' + (duo ? "duo-show" : "show") + '">Ver como se faz</button></div>';
    return beat + '<div class="scene">' + scene + '</div><div class="ask">' + esc(p.ask) + "</div>" + field + hint + feedback + actions;
  }
  function renderPlay() {
    var box = ui.round;
    if (!box) return shell("<p>Escolhe um jogo.</p>");
    if (box.over) {
      return shell('<section class="screen problem card light"><p class="kicker">' + esc(gameLabel(box.game)) + "</p><h2>Fim deste ensaio</h2><p>" +
        box.first + " à primeira, em " + box.total + " contas. Ganhaste " + box.fans + " fãs neste ensaio.</p>" +
        '<p>Conforto no ' + focusGrade() + ".º ano: " + meter(state.math.grades[focusGrade()]) + "%.</p>" +
        '<div class="row"><button class="btn" data-act="play" data-game="' + box.game + '">Outra vez</button><button class="btn ghost" data-act="go" data-screen="stage">Palco</button></div></section>');
    }
    var p = box.problem;
    return shell('<section class="screen problem"><p class="kicker">' + esc(gameLabel(box.game)) + " · " + focusGrade() + ".º ano · " + box.n + "/" + box.total + "</p>" +
      '<div class="card light">' + problemCard(p, box, false) + "</div></section>");
  }
  function renderSubjects() {
    var blocks = C.SUBJECTS.map(function (sub) {
      var steps = C.STEPS.filter(function (s) { return s.subject === sub.id; });
      var done = steps.filter(function (s) { return state.steps[s.id] && state.steps[s.id].done; }).length;
      var list = steps.map(function (s) {
        var on = state.steps[s.id] && state.steps[s.id].done;
        return '<button class="pearl ' + (on ? "done" : "") + '" data-act="quiz" data-id="' + s.id + '"><small>' + (on ? "acesa" : "3 perguntas") + "</small><b>" + esc(s.title) + "</b></button>";
      }).join("");
      return '<section class="card" style="margin-bottom:12px"><h3 style="color:' + sub.cor + '">' + esc(sub.nome) + "</h3><p>" + esc(sub.curto) + " · " + done + "/" + steps.length + '</p><div class="pearls">' + list + "</div></section>";
    }).join("");
    return shell('<section class="screen"><p class="kicker">8.º ano · bastidores</p><h2>Entrevistas curtas</h2><p class="lede">Cada paragem tem três perguntas, em linguagem simples. Se falhares, fica uma pista. A paragem acende quando as três estão certas, mesmo que precises de ajuda.</p>' + blocks + "</section>");
  }
  function renderQuiz() {
    var quiz = ui.quiz;
    var step = quiz && C.stepById(quiz.id);
    if (!step) return shell("<p>Escolhe uma entrevista.</p>");
    if (quiz.over) {
      return shell('<section class="screen problem card light"><p class="kicker">' + esc(C.subjectById(step.subject).nome) + "</p><h2>" + esc(step.title) + " acesa</h2><p>" +
        quiz.firsts + " de " + step.questions.length + " à primeira. A paragem ficou no mapa.</p>" +
        '<div class="row"><button class="btn" data-act="go" data-screen="subjects">Mais entrevistas</button><button class="btn ghost" data-act="go" data-screen="map">Mapa</button></div></section>');
    }
    var question = step.questions[quiz.i];
    if (!quiz.order || quiz.orderFor !== quiz.i) {
      quiz.order = window.TourTrack.shuffle(question.choices.map(function (_, i) { return i; }));
      quiz.orderFor = quiz.i;
    }
    var choices = quiz.order.map(function (idx) {
      return '<button data-act="pick" data-i="' + idx + '"' + (String(ui.picked) === String(idx) ? ' class="on"' : "") + ">" + esc(question.choices[idx]) + "</button>";
    }).join("");
    var hint = quiz.hint && !quiz.waiting ? '<div class="hint"><b>Pista.</b> ' + esc(question.hint) + "</div>" : "";
    var feedback = quiz.waiting ? '<div class="good">' + esc(question.why) + "</div>" : "";
    var lead = step.lead ? '<pre class="soft" style="white-space:pre-wrap;font-family:inherit">' + esc(step.lead) + "</pre>" : "";
    var actions = quiz.waiting
      ? '<button class="btn" data-act="quiz-next">Seguinte</button>'
      : '<button class="btn" data-act="quiz-ok">Confirmar</button>';
    return shell('<section class="screen problem"><p class="kicker">' + esc(step.frame) + " · " + (quiz.i + 1) + "/" + step.questions.length + "</p><h2>" + esc(step.title) + "</h2>" +
      '<p class="fine">' + esc(step.ae) + '</p><div class="card light">' + lead + '<div class="ask">' + esc(question.q) + '</div><div class="choices">' + choices + "</div>" +
      hint + feedback + actions + "</div></section>");
  }
  function renderLooks() {
    var slots = [
      ["hair", "Cabelo"],
      ["top", "Top"],
      ["bottom", "Baixo"],
      ["shoes", "Sapatos"],
      ["acc", "Extra"]
    ];
    var blocks = slots.map(function (slot) {
      var items = C.ITEMS.filter(function (it) { return it.slot === slot[0]; });
      return "<h3>" + slot[1] + "</h3><div class=\"look-grid\">" + items.map(function (it) {
        var open = state.fans >= it.need;
        var on = state.look[slot[0]] === it.id;
        return '<button class="item' + (on ? " on" : "") + '" data-act="wear" data-slot="' + slot[0] + '" data-id="' + it.id + '"' + (open ? "" : " disabled") + "><b>" + esc(it.nome) + "</b><small>" + (open ? (on ? "em uso" : "disponível") : "abre aos " + it.need + " fãs") + "</small></button>";
      }).join("") + "</div>";
    }).join("");
    return shell('<section class="screen grid-2"><div class="card">' + avatar(state.look) + "<p>Os fãs abrem peças. Nada se perde se trocares.</p></div><div class=\"card\">" + blocks + "</div></section>");
  }
  function renderSetlist() {
    var songs = C.SONGS.map(function (song) {
      var open = state.fans >= song.need;
      return '<article class="song"><div><b>' + esc(song.title) + "</b>" +
        (open ? '<p>' + esc(song.verse) + "</p>" : '<p class="fine">Abre aos ' + song.need + " fãs.</p>") +
        '</div>' + (open ? '<button class="btn" data-act="hear" data-id="' + song.id + '">Ouvir</button>' : "") + "</article>";
    }).join("");
    return shell('<section class="screen"><p class="kicker">Originais · sem letras de mais ninguém</p><h2>Setlist</h2><p class="lede">Melodias feitas de propósito para esta digressão. O botão toca um motivo curto, gerado no momento.</p><div class="card">' + songs + "</div></section>");
  }
  function renderBadges() {
    var list = C.BADGES.map(function (b) {
      var on = state.badges.indexOf(b.id) !== -1;
      return '<div class="pearl ' + (on ? "done" : "") + '"><b>' + (on ? "★ " : "") + esc(b.nome) + "</b><small>" + esc(b.desc) + "</small></div>";
    }).join("");
    return shell('<section class="screen"><h2>Medalhas</h2><p>São lembranças, não notas.</p><div class="pearls">' + list + "</div></section>");
  }
  function renderMom() {
    var rows = "";
    for (var g = 3; g <= 8; g++) {
      var info = state.math.grades[g];
      rows += "<tr><td>" + g + ".º ano</td><td>" + (info.confident ? "à vontade" : gradeUnlocked(g) ? "a praticar · degrau " + (info.tier + 1) : "ainda fechado") +
        "</td><td>" + info.firstTry + " à primeira</td><td>" + info.correct + " certas</td><td>" + meter(info) + "%</td></tr>";
    }
    var subs = C.SUBJECTS.map(function (sub) {
      var steps = C.STEPS.filter(function (s) { return s.subject === sub.id; });
      var done = steps.filter(function (s) { return state.steps[s.id] && state.steps[s.id].done; }).length;
      return "<li><b>" + esc(sub.nome) + "</b>: " + done + " de " + steps.length + " paragens</li>";
    }).join("");
    var recent = state.log.slice(0, 8).map(function (item) {
      var d = new Date(item.t);
      return "<li>" + esc(d.toLocaleString("pt-PT", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })) + " · " + esc(item.text) + "</li>";
    }).join("") || "<li>Ainda não há ensaios guardados neste aparelho.</li>";
    var duo = state.duoBest ? "<p>Última dupla: Charisse " + state.duoBest.charisse + " brilhos, mãe " + state.duoBest.mom + " brilhos, " + state.duoBest.fans + " fãs juntos.</p>" : "<p>Ainda não houve desafio a dois neste aparelho.</p>";
    return shell('<section class="screen mom"><p class="kicker">Vista da mãe</p><h2>Como vai a digressão</h2>' +
      '<div class="grid-2"><div class="card"><dl><dt>Fãs</dt><dd>' + state.fans + " · " + esc(levelName()) + "</dd><dt>Série</dt><dd>" + state.streak.n + " dias · melhor " + state.streak.best + " · corações de pausa " + state.streak.freezes + "</dd><dt>Matemática agora</dt><dd>" + focusGrade() + ".º ano. " + esc(M.GRADE_INFO[focusGrade()].foco) + "</dd></dl>" +
      '<button class="btn" data-act="duo">Desafio da mãe · 5 minutos</button><p class="fine">Passam o microfone à vez, com contas simples de juntar, tirar e filas. No fim os dois brilham. Não há derrota.</p>' + duo + "</div>" +
      '<div class="card"><h3>Matemática, ano a ano</h3><table><tbody>' + rows + "</tbody></table></div></div>" +
      '<div class="card" style="margin-top:12px">' + window.TourLesson.momBits(state) + '<h3>Outras disciplinas</h3><ul>' + subs + "</ul><h3>Últimos passos</h3><ul>" + recent + "</ul>" +
      (ui.confirmReset
        ? '<p>Isto apaga os fãs e o mapa guardados neste aparelho.' + (syncCode() ? ' Com a sincronização ligada, o progresso volta da cópia online.' : '') + '</p><button class="btn" data-act="reset-yes">Apagar mesmo</button> <button class="btn ghost" data-act="reset-no">Cancelar</button>'
        : '<button class="btn ghost" data-act="reset">Recomeçar neste aparelho</button>') +
      '<div id="sync-box" style="margin-top:16px">' + syncBoxHTML() + '</div>' +
      '<h3 style="margin-top:16px">Cópia de segurança</h3><p class="fine">O progresso grava-se sozinho a cada resposta. A cópia é uma rede extra: guarda-a uma vez por semana (por exemplo no WhatsApp ou no e-mail). Última cópia: ' +
      (state.lastBackup ? (daysSince(state.lastBackup) === 0 ? "hoje" : "há " + daysSince(state.lastBackup) + " dias") : "ainda nenhuma") + ".</p>" +
      (installed() ? "" : '<p class="fine"><b>Importante:</b> adiciona o jogo ao ecrã principal (no iPhone: Safari, botão Partilhar, "Adicionar ao ecrã principal"; no Android: menu do Chrome, "Instalar app"). Aberto a partir do ícone, o progresso fica mais seguro. Não uses o modo privado.</p>') +
      '<div class="row"><button class="btn ghost" data-act="backup">Guardar cópia</button><label class="btn ghost" style="cursor:pointer">Repor cópia<input type="file" id="restore-file" accept="application/json,.json" hidden></label></div>' +
      '<p class="fine">Os passos seguem as Aprendizagens Essenciais da DGE para o 8.º ano, e a matemática sobe desde o 3.º com base nas AE de cada ano (Despacho n.º 8209/2021). Em Contas, o Programa de Matemática cobre os quatro temas das AE do 3.º ao 8.º ano: Números, Álgebra, Dados e Probabilidades, e Geometria e Medida (99 temas). ' + (syncCode() ? "O progresso fica guardado online e neste aparelho." : "Sem sincronização, o progresso fica só neste navegador.") + '</p></div></section>');
  }
  function renderDuo() {
    if (!ui.duo) return renderMom();
    if (ui.duo.over) {
      return shell('<section class="screen problem card light"><h2>Cinco minutos, duas luzes</h2><p>Charisse: ' + ui.duo.shine.charisse + " brilhos. Mãe: " + ui.duo.shine.mom + " brilhos.</p><p>Juntas puseram " + (ui.duo.fans || 0) + ' fãs na digressão, mais um bis de 8.</p><button class="btn" data-act="go" data-screen="mom">Voltar à vista da mãe</button></section>');
    }
    var left = Math.max(0, ui.duo.ends - Date.now());
    var mm = String(Math.floor(left / 60000)).padStart(1, "0");
    var ss = String(Math.floor((left % 60000) / 1000)).padStart(2, "0");
    var who = ui.duo.turn === "charisse" ? "Vez da Charisse" : "Vez da mãe";
    return shell('<section class="screen problem"><div class="duo-top"><div><p class="kicker">' + who + '</p><div class="clock" id="clock">' + mm + ":" + ss + '</div></div><div><span class="pill">Charisse ' + ui.duo.shine.charisse + '</span> <span class="pill">Mãe ' + ui.duo.shine.mom + '</span></div></div>' +
      '<div class="card light">' + problemCard(ui.duo.problem, ui.duo, true) + '</div><button class="btn ghost" data-act="duo-end">Fechar o bis agora</button></section>');
  }

  function render() {
    ensureDay();
    var root = document.getElementById("app");
    var html;
    if (!state.welcomed && ui.screen !== "intro") ui.screen = "intro";
    switch (ui.screen) {
      case "intro": html = renderIntro(); break;
      case "map": html = renderMap(); break;
      case "math": html = shell(progCard() + window.TourLesson.mapHTML(state)); break;
      case "prog": html = shell(window.TourCurr.progHTML(state, ui)); break;
      case "ctopic": html = ui.cur ? shell(window.TourCurr.topicHTML(state, ui)) : shell(window.TourCurr.progHTML(state, ui)); break;
      case "lesson": html = shell(window.TourLesson.lessonHTML(ui)); break;
      case "play": html = renderPlay(); break;
      case "subjects": html = shell(window.TourLesson.subjectsHTML(state)); break;
      case "topic": html = shell(window.TourLesson.topicHTML(ui)); break;
      case "trivia": html = shell(window.TourLesson.triviaHTML(ui)); break;
      case "quiz": html = renderQuiz(); break;
      case "looks": html = renderLooks(); break;
      case "setlist": html = renderSetlist(); break;
      case "badges": html = renderBadges(); break;
      case "mom": html = renderMom(); break;
      case "duo": html = renderDuo(); break;
      default: html = renderStage();
    }
    root.innerHTML = html;
    armBeat();
    armClock();
  }

  function armBeat() {
    var p = ui.screen === "play" && ui.round && !ui.round.waiting && !ui.round.over ? ui.round.problem : null;
    if (!p || !p.seconds) { ui.armed = null; return; }
    var stamp = p.ask + "|" + ui.round.n;
    if (ui.armed === stamp) return;
    ui.armed = stamp;
    var started = Date.now();
    var total = p.seconds * 1000;
    clearInterval(ui.beatTimer);
    ui.beatTimer = setInterval(function () {
      if (!ui.round || ui.round.waiting || ui.screen !== "play") { clearInterval(ui.beatTimer); return; }
      var left = Math.max(0, total - (Date.now() - started));
      var bar = document.getElementById("beat");
      if (bar) bar.style.setProperty("--p", String(left / total));
      var lab = document.getElementById("beat-label");
      if (lab) lab.textContent = left <= 0 ? "o compasso abrandou" : Math.ceil(left / 1000) + " s";
      if (left <= 0) {
        clearInterval(ui.beatTimer);
        if (ui.round && !ui.round.hint) {
          ui.round.hint = true;
          var h = document.getElementById("hint-box");
          if (h) { h.hidden = false; h.innerHTML = "<b>O compasso espera.</b> " + esc(ui.round.problem.hint); }
          Audio.play("hint");
        }
      }
    }, 200);
  }
  function armClock() {
    clearInterval(clockTimer);
    if (ui.screen !== "duo" || !ui.duo || ui.duo.over) return;
    clockTimer = setInterval(function () {
      if (!ui.duo || ui.screen !== "duo") { clearInterval(clockTimer); return; }
      var left = ui.duo.ends - Date.now();
      if (left <= 0) { clearInterval(clockTimer); endDuo(); return; }
      var el = document.getElementById("clock");
      if (el) {
        var mm = Math.floor(left / 60000);
        var ss = String(Math.floor((left % 60000) / 1000)).padStart(2, "0");
        el.textContent = mm + ":" + ss;
      }
    }, 250);
  }

  function key(k) {
    if (k === "del") ui.draft = ui.draft.slice(0, -1);
    else if (k === "sign") ui.draft = ui.draft.charAt(0) === "-" ? ui.draft.slice(1) : "-" + ui.draft;
    else if (k === ",") {
      if (ui.draft.indexOf(",") === -1) ui.draft += ",";
    } else if (ui.draft.replace("-", "").length < 8) ui.draft += k;
    var el = document.getElementById("answer-display");
    if (el) el.textContent = ui.draft === "" ? "·" : ui.draft;
    else render();
  }

  function openStop(id) {
    var stop = null;
    for (var i = 0; i < C.STOPS.length; i++) if (C.STOPS[i].id === id) stop = C.STOPS[i];
    if (!stop) return;
    if (stop.kind === "math") {
      var g = stop.grade;
      if (!gradeUnlocked(g)) {
        while (g > 3 && !gradeUnlocked(g)) g -= 1;
      }
      state.math.focus = g;
      save();
      go("math");
      return;
    }
    startQuiz(stop.stepId);
  }

  document.body.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act]");
    if (!t) return;
    Audio.unlock();
    var act = t.getAttribute("data-act");
    var fansBefore = state.fans;
    var screenBefore = ui.screen;
    if (act.indexOf("c-") === 0 && window.TourCurr && window.TourCurr.handle(act, t, state, ui)) {
      unlockSongs();
      var lv1 = levelOf(fansBefore), lv2 = levelOf(state.fans);
      if (lv2 > lv1) {
        if (!ui.celebrate) ui.celebrate = { title: C.LEVELS[lv2 - 1], text: "Subiste de nível.", nextGrade: null };
        else ui.toast = "Subiste de nível: " + C.LEVELS[lv2 - 1] + ".";
        Audio.play("fanfare");
      }
      save();
      if (ui.screen !== screenBefore) {
        try { history.pushState(null, "", "#" + ui.screen); } catch (err) {}
      }
      render();
      if (act !== "c-pick" && act !== "c-check" && act !== "c-show" && act !== "c-skip") window.scrollTo(0, 0);
      if (ui.celebrate) burst();
      if (act === "c-check" || act === "c-show") {
        var fb = document.querySelector(".cq .good, .cq .hint");
        if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: "nearest" });
      }
      return;
    }
    if (window.TourLesson && window.TourLesson.handle(act, t, state, ui)) {
      unlockSongs();
      var lvA = levelOf(fansBefore), lvB = levelOf(state.fans);
      if (lvB > lvA) {
        if (!ui.celebrate) ui.celebrate = { title: C.LEVELS[lvB - 1], text: "Subiste de nível.", nextGrade: null };
        else ui.toast = "Subiste de nível: " + C.LEVELS[lvB - 1] + ".";
        Audio.play("fanfare");
      }
      save();
      render();
      if (ui.celebrate) burst();
      return;
    }
    if (act === "go") { ui.toast = ""; go(t.getAttribute("data-screen")); return; }
    if (act === "enter") { state.welcomed = true; save(); go("stage"); return; }
    if (act === "how-ok") { state.howTo = true; save(); render(); return; }
    if (act === "skin") { state.look.skin = Number(t.getAttribute("data-val")); save(); render(); return; }
    if (act === "hair-color") { state.look.color = t.getAttribute("data-val"); save(); render(); return; }
    if (act === "mute") { state.muted = !state.muted; Audio.setMuted(state.muted); save(); render(); return; }
    if (act === "play") { ui.toast = ""; startRound(t.getAttribute("data-game")); return; }
    if (act === "focus") {
      var g = Number(t.getAttribute("data-grade"));
      if (gradeUnlocked(g)) { state.math.focus = g; save(); render(); }
      return;
    }
    if (act === "key") { key(t.getAttribute("data-key")); return; }
    if (act === "pick") { ui.picked = Number(t.getAttribute("data-i")); render(); return; }
    if (act === "ok") { submitPlay(false); return; }
    if (act === "show") { revealPlay(false); return; }
    if (act === "next") { nextPlay(); return; }
    if (act === "quiz") { startQuiz(t.getAttribute("data-id")); return; }
    if (act === "quiz-ok") { submitQuiz(); return; }
    if (act === "quiz-next") { nextQuiz(); return; }
    if (act === "open-stop") { openStop(t.getAttribute("data-id")); return; }
    if (act === "wear") { wear(t.getAttribute("data-slot"), t.getAttribute("data-id")); return; }
    if (act === "hear") {
      var song = C.SONGS.filter(function (s) { return s.id === t.getAttribute("data-id"); })[0];
      if (song) hear(song);
      return;
    }
    if (act === "duo") { startDuo(); return; }
    if (act === "duo-ok") { submitPlay(true); return; }
    if (act === "duo-show") { revealPlay(true); return; }
    if (act === "duo-next") { nextDuo(); return; }
    if (act === "duo-end") { endDuo(); return; }
    if (act === "close-cele") { ui.celebrate = null; render(); return; }
    if (act === "open-grade") {
      var ng = Number(t.getAttribute("data-grade"));
      if (gradeUnlocked(ng)) state.math.focus = ng;
      ui.celebrate = null;
      save();
      go("math");
      return;
    }
    if (act === "backup") { backup(); return; }
    if (act === "sync-on") {
      var code = Sync.newCode();
      Sync.setCode(code);
      state.syncCode = code;
      save();
      syncNow(true);
      render();
      return;
    }
    if (act === "sync-join") {
      var inp = document.getElementById("sync-input");
      var raw = inp ? inp.value : "";
      var mm = /ligar=([a-z0-9]+)/i.exec(raw);
      var joined = Sync.cleanCode(mm ? mm[1] : raw);
      if (!joined) { ui.toast = "Esse código não parece certo. Copia a ligação inteira do outro aparelho."; render(); return; }
      Sync.setCode(joined);
      state.syncCode = joined;
      syncNow(true);
      render();
      return;
    }
    if (act === "sync-now") { syncNow(true); refreshSyncBox(); return; }
    if (act === "sync-share") {
      var link = syncLink();
      if (navigator.share) { navigator.share({ title: "A Tour da Charisse", text: "Abre esta ligação no outro aparelho:", url: link }).catch(function () {}); }
      else if (navigator.clipboard) { navigator.clipboard.writeText(link).then(function () { ui.toast = "Ligação copiada."; render(); }); }
      return;
    }
    if (act === "sync-off") {
      Sync.setCode("");
      delete state.syncCode;
      Store.save(state);
      sync.status = "off";
      ui.toast = "Este aparelho deixou de sincronizar. O progresso online continua guardado.";
      render();
      return;
    }
    if (act === "reset") { ui.confirmReset = true; render(); return; }
    if (act === "reset-no") { ui.confirmReset = false; render(); return; }
    if (act === "reset-yes") {
      Store.clear();
      state = Store.defaultState();
      state.welcomed = true;
      state.counts = {};
      save();
      ui.confirmReset = false;
      ui.celebrate = null;
      go("stage");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (ui.screen === "play" || ui.screen === "duo") {
      var box = ui.screen === "duo" ? ui.duo : ui.round;
      if (!box || box.waiting || !box.problem || box.problem.kind === "choice") return;
      if (e.key === "Enter") { e.preventDefault(); submitPlay(ui.screen === "duo"); }
      else if (e.key === "Backspace") { e.preventDefault(); key("del"); }
      else if (e.key >= "0" && e.key <= "9") key(e.key);
      else if (e.key === "," || e.key === ".") key(",");
      else if (e.key === "-") key("sign");
    } else if (ui.screen === "ctopic" && e.key === "Enter" && e.target && e.target.tagName === "INPUT") {
      e.preventDefault();
      var btn = document.querySelector('[data-act="c-check"]') || document.querySelector('[data-act="c-next"]');
      if (btn) btn.click();
    } else if (ui.screen === "quiz" && e.key >= "1" && e.key <= "4" && ui.quiz && ui.quiz.order) {
      var shown = ui.quiz.order[Number(e.key) - 1];
      if (shown == null) return;
      ui.picked = shown;
      render();
    }
  });

  function backup() {
    try {
      var blob = new Blob([JSON.stringify({ app: "charisse-world-tour", v: 1, saved: Date.now(), state: state })], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "tour-da-charisse-" + Store.today() + ".json";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      state.lastBackup = Date.now();
      save();
      ui.toast = "Cópia guardada.";
    } catch (err) {
      ui.toast = "Não deu para guardar a cópia neste aparelho.";
    }
    render();
  }
  document.body.addEventListener("change", function (e) {
    if (!e.target || e.target.id !== "restore-file" || !e.target.files || !e.target.files[0]) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        var raw = data && data.app === "charisse-world-tour" ? data.state : null;
        if (!raw || typeof raw !== "object") throw new Error("bad");
        Store.save(raw);
        state = Store.load();
        if (!state.counts) state.counts = {};
        state.welcomed = true;
        save();
        ui.toast = "Progresso reposto.";
      } catch (err) {
        ui.toast = "Este ficheiro não é uma cópia da Tour.";
      }
      go("mom");
    };
    reader.readAsText(e.target.files[0]);
  });

  function burst() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var c = document.getElementById("confetti");
    if (!c) return;
    var ctx = c.getContext("2d");
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    var bits = [];
    var colors = ["#ff4f8b", "#ffc857", "#2ec4b6", "#fff6ee", "#d4c2ff"];
    for (var i = 0; i < 90; i++) {
      bits.push({
        x: c.width / 2, y: c.height / 3,
        vx: (Math.random() - 0.5) * 14, vy: Math.random() * -12 - 2,
        g: 0.25 + Math.random() * 0.2, s: 4 + Math.random() * 6,
        color: colors[i % colors.length], life: 70 + Math.random() * 20
      });
    }
    var frame = 0;
    function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      bits.forEach(function (b) {
        b.x += b.vx; b.y += b.vy; b.vy += b.g; b.life -= 1;
        ctx.globalAlpha = Math.max(0, b.life / 80);
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, b.s, b.s * 0.6);
      });
      frame++;
      if (frame < 90) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, c.width, c.height);
    }
    tick();
  }

  function bootHash() {
    var h = (location.hash || "").replace("#", "");
    if (!state.welcomed) { ui.screen = "intro"; return; }
    if (h.indexOf("quiz-") === 0) { startQuiz(h.slice(5)); return; }
    var known = ["stage", "map", "math", "lesson", "subjects", "topic", "trivia", "looks", "setlist", "badges", "mom", "intro"];
    ui.screen = known.indexOf(h) >= 0 ? h : "stage";
  }

  function onBack() {
    var h = (location.hash || "").replace("#", "");
    if (!state.welcomed) return;
    if (h.indexOf("quiz-") === 0) {
      if (!ui.quiz || ui.quiz.id !== h.slice(5)) startQuiz(h.slice(5));
      else if (ui.screen !== "quiz") { ui.screen = "quiz"; render(); }
      return;
    }
    if (h === "play" && !ui.round) h = "math";
    if (h === "ctopic" && !ui.cur) h = "prog";
    if (h === "duo" && !ui.duo) h = "mom";
    var known = ["stage", "map", "math", "lesson", "subjects", "topic", "trivia", "looks", "setlist", "badges", "mom", "intro", "play", "duo", "prog", "ctopic"];
    if (known.indexOf(h) >= 0 && ui.screen !== h) {
      ui.screen = h;
      ui.toast = "";
      render();
      window.scrollTo(0, 0);
    }
  }
  window.addEventListener("hashchange", onBack);
  window.addEventListener("popstate", onBack);

  function announceOffline() {
    if (state.offlineSaved) return;
    state.offlineSaved = true;
    Store.save(state);
    ui.toast = "Pronto para usar sem internet.";
    render();
  }
  if (navigator.serviceWorker) {
    var hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (hadController && !window.__tourReloaded) {
        window.__tourReloaded = true;
        window.location.reload();
      }
    });
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      function watch(worker) {
        if (!worker) return;
        worker.addEventListener("statechange", function () {
          if (worker.state === "installed" && navigator.serviceWorker.controller) worker.postMessage({ type: "skip-waiting" });
        });
      }
      watch(reg.installing);
      if (reg.waiting && navigator.serviceWorker.controller) reg.waiting.postMessage({ type: "skip-waiting" });
      reg.addEventListener("updatefound", function () { watch(reg.installing); });
      return navigator.serviceWorker.ready;
    }).then(function () {
      announceOffline();
    }).catch(function () {});
  }

  unlockSongs();
  var linked = startLinkFromHash();
  bootHash();
  render();
  setTimeout(function () { syncNow(linked); }, linked ? 50 : 600);
  window.TourApp = {
    state: function () { return state; },
    problem: function () { return currentProblem(); },
    quiz: function () { return ui.quiz; },
    cur: function () { return ui.cur; }
  };
})();
