/* Discover → Play → Understand → Translate → Apply → Master. */
(function (root) {
  "use strict";
  var STAGES = ["discover", "play", "understand", "translate", "apply", "master"];
  var STAGE_PT = {
    discover: "Descobrir",
    play: "Brincar",
    understand: "Perceber",
    translate: "Traduzir",
    apply: "Aplicar",
    master: "Dominar",
    retrieve: "Lembrar"
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function scopeLine(concept) {
    if (!concept || !concept.microscope) return "";
    return '<div class="scope">' + esc(concept.microscope) + "</div>";
  }

  function cardFor(q) {
    return {
      id: q.id,
      q: q.q,
      options: root.TourTrack.shuffle(q.choices.slice()),
      answer: q.answer,
      why: q.why || ""
    };
  }

  function ensureMastery(state, id) {
    if (!state.mastery[id]) state.mastery[id] = { stage: "discover", correct: 0, mastered: false, reviewAt: 0, visits: 0 };
    return state.mastery[id];
  }

  function friendly(concept, item) {
    if (concept.id === "juntar") return item.a <= 5 && item.b <= 5;
    if (concept.id === "tirar") return item.a <= 10 && item.b <= 4;
    if (concept.id === "filas") return item.a <= 4 && item.b <= 5;
    if (concept.id === "repartir") return item.total <= 12;
    if (concept.id === "medir") return item.cm <= 30;
    if (concept.id === "area") return item.a <= 4 && item.b <= 4;
    if (concept.id === "decimais") return item.cents <= 250;
    if (concept.id === "fracoes") return item.den <= 4;
    if (concept.id === "percentagem") return item.price <= 40;
    if (concept.id === "potencias") return item.side <= 4 && item.exp === 2;
    if (concept.id === "raiz") return item.side <= 4;
    if (concept.id === "elevador") return Math.abs(item.delta) <= 3;
    if (concept.id === "misterio" || concept.id === "balanca") return item.boxes <= 2 && item.x <= 4 && item.loose <= 3;
    if (concept.id === "pitagoras") return item.a === 6 && item.b === 8;
    if (concept.id === "proporcao") return item.unit <= 3 && item.next <= 3;
    if (concept.id === "volume") return item.cubes <= 24;
    if (concept.id === "funcao") return item.n <= 3 && item.m <= 3;
    return true;
  }
  function conceptById(id) {
    return root.TourPath.byId(id) || (root.TourDecks && root.TourDecks.byId(id));
  }
  function bankFor(concept) {
    if (concept.subject && root.TourDecks) return root.TourDecks.bank(concept.id);
    return root.TourPath.bank(concept.id);
  }
  function homeFor(concept) {
    return concept.subject ? "subjects" : "math";
  }
  function loadPlay(state, ui, concept, stage) {
    var bank = bankFor(concept);
    if (concept.subject && (stage === "play")) {
      var easy = bank.filter(function (item) { return item.easy; });
      if (easy.length) bank = easy;
    }
    if (stage === "play" || stage === "discover") {
      var small = bank.filter(function (item) { return friendly(concept, item); });
      if (small.length) bank = small;
    }
    var q = root.TourTrack.pick(state, bank);
    ui.lesson.stage = stage;
    ui.lesson.card = null;
    if (!q) {
      ui.lesson.model = null;
      ui.lesson.empty = true;
      return;
    }
    ui.lesson.empty = false;
    root.TourTrack.mark(state, q.id);
    ui.lesson.model = root.TourLabs.open(concept, q);
    if (stage === "play") ui.lesson.model.rodPlay = true;
  }

  function openConcept(state, ui, id) {
    var concept = conceptById(id);
    if (!concept) return;
    if (!root.TourPath.ready(state, concept)) {
      ui.toast = "Ainda falta uma base. Abre primeiro o que está a verde-água no mapa.";
      return;
    }
    var m = ensureMastery(state, id);
    m.visits = (m.visits || 0) + 1;
    var stage = "discover";
    if (m.mastered && m.reviewAt && m.reviewAt < Date.now()) stage = "retrieve";
    else if (m.stage && !m.mastered) stage = m.stage;
    ui.lesson = { id: id, stage: stage, model: null, card: null, explain: 0, empty: false };
    ui.screen = "lesson";
    if (stage === "play" || stage === "apply" || stage === "master" || stage === "retrieve") loadPlay(state, ui, concept, stage);
  }

  function advanceMath(state, ui) {
    var concept = conceptById(ui.lesson.id);
    var order = ["discover", "play", "understand", "translate", "apply", "master"];
    var i = order.indexOf(ui.lesson.stage);
    var next = order[i + 1];
    if (ui.lesson.stage === "retrieve") {
      var m = ensureMastery(state, concept.id);
      m.reviewAt = Date.now() + 5 * 86400000;
      m.stage = "master";
      ui.toast = "A memória ficou mais firme. Voltamos a isto mais tarde, com outra pergunta.";
      ui.screen = homeFor(concept);
      return;
    }
    if (!next) {
      var m2 = ensureMastery(state, concept.id);
      m2.mastered = true;
      m2.stage = "master";
      var days = [2, 5, 12, 20][Math.min(3, (m2.correct || 1) - 1)] || 7;
      m2.reviewAt = Date.now() + days * 86400000;
      ui.toast = concept.title + " ficou dominado. O mapa guarda isso, sem nota.";
      ui.celebrate = { title: concept.title, text: "Percebeste porquê, não só o resultado. Podes voltar quando quiseres.", nextGrade: null };
      ui.screen = homeFor(concept);
      return;
    }
    ui.lesson.stage = next;
    ensureMastery(state, concept.id).stage = next;
    ui.lesson.model = null;
    ui.lesson.card = null;
    if (next === "understand") {
      ui.lesson.card = cardFor({
        id: concept.id + "-why-" + (ensureMastery(state, concept.id).visits || 1),
        q: "O que é que a brincadeira mostrou?",
        answer: concept.why,
        choices: [concept.why].concat([
          "Funciona porque alguém chamou a isto uma regra, e as regras não se explicam.",
          "O símbolo obriga o número, mesmo que os objetos digam outra coisa.",
          "Contar outra vez, sem mexer nos objetos, muda o total."
        ]),
        why: concept.why
      });
      root.TourTrack.mark(state, ui.lesson.card.id + "-" + ui.lesson.card.options.join("|").length);
    }
    if (next === "play" || next === "apply" || next === "master") loadPlay(state, ui, concept, next);
  }

  function openTopic(state, ui, id) {
    var topic = root.TourSubjects.byId(id);
    if (!topic) return;
    var key = "topic:" + id;
    var m = ensureMastery(state, key);
    m.visits = (m.visits || 0) + 1;
    ui.topic = { id: id, stage: m.mastered && m.reviewAt < Date.now() ? "ask" : "discover", asked: 0, correct: 0, model: null, card: null };
    ui.screen = "topic";
    if (ui.topic.stage === "ask") nextSubjectQuestion(state, ui, topic);
  }

  function nextSubjectQuestion(state, ui, topic) {
    var q = root.TourTrack.pick(state, topic.questions);
    if (!q) {
      ui.topic.stage = "empty";
      ui.topic.card = null;
      return;
    }
    root.TourTrack.mark(state, q.id);
    ui.topic.card = cardFor(q);
    ui.topic.stage = "ask";
  }

  function mapHTML(state) {
    var years = [2, 3, 4, 5, 6, 7, 8];
    var html = '<section class="screen"><p class="kicker">WhyLab · descobrir porquê</p><h2>O mapa da matemática</h2>' +
      '<p class="lede">Começa no 2.º ano, mesmo que a escola vá no 8.º. Primeiro mexe-se nos objetos. O símbolo chega depois. Nada se repete nesta sessão.</p>' + paceHTML(state);
    years.forEach(function (year) {
      html += "<h3>" + year + ".º ano</h3><div class=\"pearls\">";
      root.TourPath.CONCEPTS.filter(function (c) { return c.year === year; }).forEach(function (c) {
        var st = root.TourPath.statusOf(state, c);
        var label = { pronto: "pronto", bloqueado: "base em falta", "a caminho": "a caminho", dominado: "dominado", rever: "hora de lembrar" }[st];
        html += '<button class="pearl ' + (st === "dominado" ? "done" : st === "pronto" || st === "rever" ? "next" : "") + '" data-act="open-concept" data-id="' + c.id + '"><small>' + esc(c.strand) + " · " + label + "</small><b>" + esc(c.title) + "</b></button>";
      });
      html += "</div>";
    });
    var due = root.TourPath.CONCEPTS.filter(function (c) { return root.TourPath.statusOf(state, c) === "rever"; }).length;
    html += '<p class="fine">Para rever agora: ' + due + ". Visto nesta sessão: " + root.TourTrack.sessionSize() + " perguntas.</p></section>";
    return html;
  }

  function lessonHTML(ui) {
    var lesson = ui.lesson;
    if (!lesson) return "<p>Escolhe um conceito no mapa.</p>";
    var concept = conceptById(lesson.id);
    var stage = lesson.stage;
    var crumbs = STAGES.map(function (s) {
      return '<span class="' + (s === stage ? "now-tag" : "fine") + '">' + STAGE_PT[s] + "</span>";
    }).join(" · ");
    var body = "<p class=\"kicker\">" + concept.year + ".º ano · " + esc(concept.ae) + "</p><h2>" + esc(concept.title) + "</h2><p>" + crumbs + "</p>";
    if (stage === "discover") {
      body += '<div class="card light"><p>' + esc(concept.discover) + "</p>" + scopeLine(concept) + '<button class="btn" data-act="stage-next">Quero mexer</button></div>';
    } else if (stage === "translate") {
      body += '<div class="card light"><p>' + esc(concept.translate) + '</p><p class="fine">O símbolo nomeia o que já fizeste. Não substitui a brincadeira.</p><button class="btn" data-act="stage-next">Aplicar noutro sítio</button></div>';
    } else if (lesson.empty) {
      body += '<div class="card light"><p>Nesta sessão já viste todas as situações deste tema. O baralho volta numa sessão nova, não agora.</p><button class="btn" data-act="go" data-screen="' + homeFor(concept) + '">Voltar</button></div>';
    } else if (lesson.model && (stage === "play" || stage === "apply" || stage === "master" || stage === "retrieve")) {
      body += '<div class="card light">' + (stage === "apply" ? "<p><b>Outra situação.</b> A mesma ideia, objetos novos.</p>" : "") +
        (stage === "master" ? "<p><b>Sozinha.</b> Mostra que percebes, sem copiar o exemplo.</p>" : "") +
        (stage === "retrieve" ? "<p><b>Memória.</b> Já dominaste isto. Uma situação nova, para ver se ficou.</p>" : "") +
        (stage === "play" ? scopeLine(concept) : "") +
        root.TourLabs.html(lesson.model);
      if (lesson.model.ok) body += '<button class="btn" data-act="stage-next">Seguinte</button>';
      body += '<button class="btn ghost" data-act="explain">Explica de outra maneira</button>';
      if (lesson.explainNote) body += '<div class="soft">' + esc(lesson.explainNote) + "</div>";
      body += "</div>";
    } else if (lesson.card) {
      body += mcqHTML(lesson.card, "understand-pick");
    }
    return '<section class="screen">' + body + "</section>";
  }

  function mcqHTML(card, act) {
    return '<div class="card light"><div class="ask">' + esc(card.q) + '</div><div class="choices">' +
      card.options.map(function (opt, i) {
        return '<button type="button" data-act="' + act + '" data-i="' + i + '">' + esc(opt) + "</button>";
      }).join("") + "</div>" +
      (card.feedback ? '<div class="' + (card.good ? "good" : "hint") + '">' + esc(card.feedback) + "</div>" : "") +
      (card.good ? '<button class="btn" data-act="mcq-next">Seguinte</button>' : "") +
      "</div>";
  }

  function topicHTML(ui) {
    var t = ui.topic;
    if (!t) return "<p>Escolhe um tema.</p>";
    var topic = root.TourSubjects.byId(t.id);
    var counts = root.TourTrack.counts({ seen: root.__stateSeen || {} }, topic.questions);
    var body = '<p class="kicker">' + esc(topic.ae) + "</p><h2>" + esc(topic.title) + "</h2>";
    if (t.stage === "discover") {
      body += '<div class="card light"><p>' + esc(topic.discover) + '</p><button class="btn" data-act="topic-sort">Separar à mão</button></div>';
    } else if (t.stage === "sort") {
      body += '<div class="card light">' + root.TourLabs.html(t.model);
      if (t.model.ok) body += '<button class="btn" data-act="topic-ask">Agora as perguntas novas</button>';
      body += "</div>";
    } else if (t.stage === "translate") {
      body += '<div class="card light"><p>' + esc(topic.translate) + '</p><p>Nesta visita: ' + t.correct + " certas em " + t.asked + '.</p><button class="btn" data-act="topic-finish">Guardar</button></div>';
    } else if (t.stage === "empty") {
      body += '<div class="card light"><p>Já viste todas as perguntas deste tema nesta sessão. Não as repito agora.</p><button class="btn" data-act="go" data-screen="subjects">Outros temas</button></div>';
    } else if (t.card) {
      body += mcqHTML(t.card, "topic-pick");
    }
    return '<section class="screen">' + body + "</section>";
  }

  function allSteps() {
    var list = root.TourPath.CONCEPTS.slice();
    if (root.TourDecks) list = list.concat(root.TourDecks.CONCEPTS);
    return list;
  }
  function pace(state) {
    var start = new Date(2026, 11, 7).getTime();
    var end = new Date(2027, 4, 15).getTime();
    var now = Date.now();
    var frac = (now - start) / (end - start);
    if (frac < 0) frac = 0;
    if (frac > 1) frac = 1;
    var steps = allSteps();
    var done = steps.filter(function (c) { return state.mastery[c.id] && state.mastery[c.id].mastered; }).length;
    var weeks = Math.max(1, Math.round((end - now) / (7 * 86400000)));
    var perWeek = Math.max(1, Math.ceil((steps.length - done) / weeks));
    return { done: done, total: steps.length, weeks: weeks, perWeek: perWeek, frac: frac };
  }
  function paceHTML(state) {
    var p = pace(state);
    var pct = Math.round(100 * p.done / p.total);
    var expected = p.frac * p.total;
    var line = "O 8.º ano cabe até meados de maio. Faltam cerca de " + p.weeks + " semanas. Com cerca de " + p.perWeek + " passos por semana, cada passo fica pequeno.";
    if (p.done + 1 < expected) line = "Ainda cabe tudo até maio. Os passos são pequenos. Faltam cerca de " + p.weeks + " semanas.";
    else if (p.done > expected + 1) line = "Vais com folga. Faltam cerca de " + p.weeks + " semanas, e cada passo continua pequeno.";
    return '<div class="card"><p class="kicker">Plano até 15 de maio de 2027</p><h3>' + p.done + " de " + p.total + " passos acesos</h3>" +
      '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
      "<p>" + line + "</p></div>";
  }
  function subjectsHTML(state) {
    var names = { pt: "Português", en: "Inglês", cn: "Ciências Naturais", fq: "Físico-Química", hi: "História", ge: "Geografia" };
    var html = '<section class="screen"><p class="kicker">8.º ano · o mesmo caminho da matemática</p><h2>Bastidores</h2>' +
      '<p class="lede">Cada tema começa pequeno: descobres, mexes, percebes, e só depois aparece o nome. O inglês está no topo do B1 e no B2, com filmes, canções e diálogos. As frases de principiante saíram.</p>' +
      paceHTML(state);
    Object.keys(names).forEach(function (id) {
      var topics = root.TourDecks.CONCEPTS.filter(function (c) { return c.subject === id; });
      var done = topics.filter(function (t) { return state.mastery[t.id] && state.mastery[t.id].mastered; }).length;
      var deck = topics.reduce(function (n, t) { return n + root.TourDecks.bank(t.id).length; }, 0);
      html += "<h3>" + names[id] + " · " + done + "/" + topics.length + " · " + deck + ' situações</h3><div class="pearls">';
      topics.forEach(function (t) {
        var st = root.TourPath.statusOf(state, t);
        html += '<button class="pearl ' + (st === "dominado" ? "done" : st === "pronto" || st === "rever" ? "next" : "") + '" data-act="open-concept" data-id="' + t.id + '"><small>' + esc(t.strand) + "</small><b>" + esc(t.title) + "</b></button>";
      });
      html += "</div>";
    });
    html += '<p class="fine">Pausas: <button class="btn ghost" data-act="trivia" data-tag="lia">Liamani</button> <button class="btn ghost" data-act="trivia" data-tag="mal">Malachi</button> <button class="btn ghost" data-act="trivia" data-tag="freya">Freya</button> <button class="btn ghost" data-act="trivia" data-tag="or-">Olivia Rodrigo</button> <button class="btn ghost" data-act="trivia" data-tag="zara">Zara</button> <button class="btn ghost" data-act="trivia" data-tag="dean">Olivia Dean</button> <button class="btn ghost" data-act="trivia" data-tag="mf-">Modern Family</button> <button class="btn ghost" data-act="trivia" data-tag="fr-">Friends</button> <button class="btn ghost" data-act="trivia" data-tag="mv-">Marvel</button></p></section>';
    return html;
  }

  function openTrivia(state, ui, tag) {
    var all = !tag || tag === "all";
    var bank = all ? root.TourTrivia.ITEMS.slice() : root.TourTrivia.ITEMS.filter(function (t) { return t.id.indexOf(tag) === 0; });
    var q = root.TourTrack.pick(state, bank);
    ui.trivia = { tag: all ? "all" : tag, home: all ? "stage" : "subjects", card: null, empty: !q };
    if (q) {
      root.TourTrack.mark(state, q.id);
      ui.trivia.card = cardFor(q);
    }
    ui.screen = "trivia";
  }

  function triviaHTML(ui) {
    if (!ui.trivia) return "<p>Escolhe uma pausa.</p>";
    var home = ui.trivia.home || "subjects";
    var title = ui.trivia.tag === "all" ? "Aquecimento" : "Curiosidade";
    if (ui.trivia.empty || !ui.trivia.card) {
      return '<section class="screen card light"><h2>Pausa feita</h2><p>Nesta sessão já saíram todas as perguntas deste baralho. Não as repito.</p><button class="btn" data-act="go" data-screen="' + home + '">Voltar</button></section>';
    }
    return '<section class="screen"><p class="kicker">' + (ui.trivia.tag === "all" ? "Aquecimento · sem nota" : "Pausa · sem nota") + "</p><h2>" + title + "</h2>" + mcqHTML(ui.trivia.card, "trivia-pick") + "</section>";
  }

  function handle(act, el, state, ui) {
    root.__stateSeen = state.seen;
    if (act === "open-concept") { openConcept(state, ui, el.getAttribute("data-id")); return true; }
    if (act === "open-topic") { openTopic(state, ui, el.getAttribute("data-id")); return true; }
    if (act === "trivia") { openTrivia(state, ui, el.getAttribute("data-tag")); return true; }
    if (act === "stage-next" && ui.lesson) {
      if (ui.lesson.model && !ui.lesson.model.ok && ui.lesson.stage !== "discover" && ui.lesson.stage !== "translate") return true;
      var concept = root.TourPath.byId(ui.lesson.id);
      if (ui.lesson.model && ui.lesson.model.ok) {
        ensureMastery(state, concept.id).correct = (ensureMastery(state, concept.id).correct || 0) + 1;
        state.fans += 6;
      }
      advanceMath(state, ui);
      return true;
    }
    if (act === "explain" && ui.lesson) {
      var c = conceptById(ui.lesson.id);
      var i = ui.lesson.explain || 0;
      ui.lesson.explainNote = c.explains[i % c.explains.length];
      ui.lesson.explain = i + 1;
      return true;
    }
    if (ui.lesson && ui.lesson.model && !ui.lesson.model.ok) {
      var data = {};
      ["piece", "zone", "r", "c", "i", "v", "n", "x", "y", "len", "mat", "ri"].forEach(function (k) {
        if (el.getAttribute("data-" + k) != null) data[k] = el.getAttribute("data-" + k);
      });
      var res = root.TourLabs.act(ui.lesson.model, act, data);
      if (res && res.done) ui.lesson.model.note = res.message;
      if (act === "select-piece" || act === "drop-zone" || act === "slot" || act === "cell" || act === "slice" || act === "coin" || act === "coin-clear" || act === "tape" || act === "tape-reset" || act === "side" || act === "side-reset" || act === "up" || act === "down" || act === "guess-inc" || act === "guess-dec" || act === "remove-pair" || act === "place-root" || act === "layer" || act === "py-next" || act === "feed" || act === "money-choice" || act === "prob" || act === "mean" || act === "ratio" || act === "coord" || act === "count-blocks" || act === "py-side" || act === "guess-ok" || act === "count-tiles" || act === "rod-add" || act === "rod-off" || act === "rod-mat") return true;
    }
    if (act === "understand-pick" && ui.lesson && ui.lesson.card && !ui.lesson.card.good) {
      var chosen = ui.lesson.card.options[Number(el.getAttribute("data-i"))];
      if (chosen === ui.lesson.card.answer) {
        ui.lesson.card.good = true;
        ui.lesson.card.feedback = ui.lesson.card.why;
      } else ui.lesson.card.feedback = "Ainda não. Olha para o que os objetos fizeram, não para o nome da regra.";
      return true;
    }
    if (act === "topic-sort" && ui.topic) {
      var topic = root.TourSubjects.byId(ui.topic.id);
      if (root.TourTrack.ever(state, topic.id + "-sort")) {
        nextSubjectQuestion(state, ui, topic);
        return true;
      }
      var sortItem = {
        id: topic.id + "-sort",
        prompt: topic.sort.prompt,
        zones: topic.sort.zones,
        pieces: topic.sort.pieces
      };
      root.TourTrack.mark(state, sortItem.id);
      ui.topic.model = root.TourLabs.open({ id: topic.id, lab: "sort" }, sortItem);
      ui.topic.stage = "sort";
      return true;
    }
    if (ui.topic && ui.topic.model && ui.topic.stage === "sort" && !ui.topic.model.ok) {
      var data2 = { piece: el.getAttribute("data-piece"), zone: el.getAttribute("data-zone") };
      root.TourLabs.act(ui.topic.model, act, data2);
      if (act === "select-piece" || act === "drop-zone") return true;
    }
    if (act === "topic-ask" && ui.topic) {
      nextSubjectQuestion(state, ui, root.TourSubjects.byId(ui.topic.id));
      return true;
    }
    if (act === "topic-pick" && ui.topic && ui.topic.card && !ui.topic.card.good) {
      var pick = ui.topic.card.options[Number(el.getAttribute("data-i"))];
      if (!ui.topic.card.counted) { ui.topic.asked += 1; ui.topic.card.counted = true; }
      if (pick === ui.topic.card.answer) {
        ui.topic.card.good = true;
        ui.topic.card.feedback = ui.topic.card.why;
        if (!ui.topic.card.scored) { ui.topic.correct += 1; ui.topic.card.scored = true; state.fans += 4; }
      } else ui.topic.card.feedback = "Quase. " + ui.topic.card.why;
      return true;
    }
    if (act === "mcq-next" && ui.topic && ui.topic.card && ui.topic.card.good) {
      if (ui.topic.asked >= 4) ui.topic.stage = "translate";
      else nextSubjectQuestion(state, ui, root.TourSubjects.byId(ui.topic.id));
      return true;
    }
    if (act === "mcq-next" && ui.trivia && ui.trivia.card && ui.trivia.card.good) {
      openTrivia(state, ui, ui.trivia.tag);
      return true;
    }
    if (act === "topic-finish" && ui.topic) {
      var key = "topic:" + ui.topic.id;
      var m = ensureMastery(state, key);
      if (ui.topic.correct >= 3) {
        m.mastered = true;
        m.reviewAt = Date.now() + 4 * 86400000;
        ui.toast = "Tema guardado. Da próxima vez as perguntas são outras.";
      } else {
        m.stage = "ask";
        ui.toast = "Ficou a meio. Quando voltares, não repito as que já viste.";
      }
      ui.screen = "subjects";
      return true;
    }
    if (act === "trivia-pick" && ui.trivia && ui.trivia.card && !ui.trivia.card.good) {
      var choice = ui.trivia.card.options[Number(el.getAttribute("data-i"))];
      if (choice === ui.trivia.card.answer) {
        ui.trivia.card.good = true;
        ui.trivia.card.feedback = "Certo. Fonte: estável, conferida.";
      } else ui.trivia.card.feedback = "Não era essa. A resposta fica à vista quando acertas. Podes tentar outra vez nesta, sem eu trocar a pergunta.";
      return true;
    }
    return false;
  }

  function momBits(state) {
    var mastered = root.TourPath.CONCEPTS.filter(function (c) { return state.mastery[c.id] && state.mastery[c.id].mastered; });
    var due = root.TourPath.CONCEPTS.filter(function (c) { return root.TourPath.statusOf(state, c) === "rever"; });
    var developing = root.TourPath.CONCEPTS.filter(function (c) {
      var m = state.mastery[c.id];
      return m && !m.mastered;
    });
    return "<h3>WhyLab</h3><p>Conceitos de matemática dominados: " + mastered.length + " de " + root.TourPath.CONCEPTS.length +
      ". A caminho: " + developing.length + ". Para lembrar: " + due.length +
      ". Situações já vistas neste aparelho: " + Object.keys(state.seen || {}).length + ".</p>" + paceHTML(state);
  }

  root.TourLesson = {
    mapHTML: mapHTML,
    lessonHTML: lessonHTML,
    topicHTML: topicHTML,
    subjectsHTML: subjectsHTML,
    triviaHTML: triviaHTML,
    handle: handle,
    momBits: momBits,
    paceHTML: paceHTML,
    openConcept: openConcept
  };
})(typeof window !== "undefined" ? window : globalThis);
