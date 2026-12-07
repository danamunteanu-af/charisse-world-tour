/* Manipulatives. Tap a piece, then tap a zone. Drag also drops on pointerup. */
(function (root) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function piece(id, label, zone) { return { id: id, label: label, zone: zone }; }
  function count(model, zone) {
    var n = 0;
    for (var i = 0; i < model.pieces.length; i++) if (model.pieces[i].zone === zone) n++;
    return n;
  }
  function move(model, id, zone) {
    for (var i = 0; i < model.pieces.length; i++) if (model.pieces[i].id === id) model.pieces[i].zone = zone;
    model.selected = null;
  }

  function open(concept, item) {
    var m = { lab: concept.lab, concept: concept.id, qid: item.id, item: item, selected: null, note: "", ok: false, pyStep: 0, spins: [], served: {} };
    if (concept.lab === "baskets") {
      m.goalA = item.a; m.goalB = item.b;
      m.pieces = [];
      for (var i = 0; i < item.a + item.b; i++) m.pieces.push(piece("f" + i, "🍎", "tray"));
      m.prompt = "Põe " + item.a + " num cesto e " + item.b + " no outro. A ordem dos cestos não importa.";
    } else if (concept.lab === "shop") {
      m.start = item.a; m.sell = item.b;
      m.pieces = [];
      for (var s = 0; s < item.a; s++) m.pieces.push(piece("t" + s, "👕", "shelf"));
      m.prompt = "Há " + item.a + " t-shirts. Vende " + item.b + ". O que fica na prateleira é a resposta.";
    } else if (concept.lab === "rows") {
      m.rows = item.a; m.cols = item.b;
      m.grid = [];
      for (var r = 0; r < item.a; r++) {
        var row = [];
        for (var c = 0; c < item.b; c++) row.push(false);
        m.grid.push(row);
      }
      m.prompt = "Enche " + item.a + " filas, com " + item.b + " lugares em cada uma.";
    } else if (concept.lab === "split") {
      m.people = item.people; m.total = item.total;
      m.pieces = [];
      for (var p = 0; p < item.total; p++) m.pieces.push(piece("p" + p, "🎟", "pile"));
      m.prompt = "Reparte " + item.total + " passes por " + item.people + " pessoas, todas com o mesmo número.";
    } else if (concept.lab === "pizza") {
      m.den = item.den; m.num = item.num;
      m.served = {};
      m.prompt = item.half
        ? "Corta em " + item.den + " e serve exatamente metade."
        : "Serve " + item.num + " fatias de uma pizza em " + item.den + ".";
    } else if (concept.lab === "checkout") {
      m.price = item.cents;
      m.paid = 0;
      m.prompt = "O pedido custa " + euro(item.cents) + ". Monta esse valor com moedas e notas.";
    } else if (concept.lab === "discount") {
      m.pct = item.pct; m.price = item.price; m.off = item.off;
      m.choice = null;
      m.prompt = "O casaco custa " + item.price + " €. O saldo é " + item.pct + "%. Qual é o desconto, em euros?";
    } else if (concept.lab === "blocks") {
      m.side = item.side; m.exp = item.exp;
      m.built = false;
      m.prompt = item.exp === 2
        ? "Constrói um quadrado com lado " + item.side + ". Conta os blocos."
        : item.exp === 3
          ? "Um cubo de lado " + item.side + " repete o lado 3 vezes. Quantos blocos?"
          : "O " + item.side + " entra " + item.exp + " vezes como fator. Quantos dá?";
    } else if (concept.lab === "root") {
      m.area = item.area; m.side = item.side;
      m.placed = 0;
      m.prompt = "Tens " + item.area + " azulejos. Constrói um quadrado. Quantos ficam de lado?";
    } else if (concept.lab === "measure") {
      m.cm = item.cm;
      m.cursor = 0;
      m.prompt = "Estica a fita até " + item.cm + " cm. Cada toque avança 5 cm.";
    } else if (concept.lab === "shapes") {
      m.sides = item.sides; m.name = item.name;
      m.taps = 0;
      m.prompt = "Esta peça do cenário é um " + item.name + ". Toca cada lado uma vez e confirma a contagem.";
    } else if (concept.lab === "tiles") {
      m.w = item.a; m.h = item.b;
      m.prompt = "O chão tem " + item.a + " azulejos de largura e " + item.b + " de fundo. Quantos azulejos cabem?";
    } else if (concept.lab === "lift") {
      m.floor = item.start; m.land = item.land; m.delta = item.delta;
      m.prompt = "Estás no piso " + item.start + ". " + (item.delta < 0 ? "Desce " : "Sobe ") + Math.abs(item.delta) + " pisos.";
    } else if (concept.lab === "mystery") {
      m.boxes = item.boxes; m.loose = item.loose; m.total = item.total; m.x = item.x;
      m.guess = 1;
      m.prompt = m.boxes + " caixas iguais mais " + item.loose + " autocolantes soltos fazem " + item.total + ". Quantos autocolantes tem uma caixa?";
    } else if (concept.lab === "scale") {
      m.boxes = 1; m.loose = item.loose; m.total = item.x + item.loose; m.x = item.x;
      m.removed = 0;
      m.prompt = "A balança está quieta: uma caixa mais " + item.loose + " pesos de um lado, " + (item.x + item.loose) + " pesos do outro. Tira o mesmo dos dois lados até sobrar a caixa.";
    } else if (concept.lab === "pythag") {
      m.a = item.a; m.b = item.b; m.c = item.c;
      m.pyStep = 0;
      m.prompt = "O jardim mede " + item.a + " m por " + item.b + " m. Compara a volta dos lados com o atalho.";
    } else if (concept.lab === "machine") {
      m.m = item.m; m.b = item.b; m.ask = item.n;
      m.trials = [];
      m.guess = null;
      m.prompt = "A máquina ainda não mostrou a regra. Experimenta o 1, o 2 e o 3. Depois prevê o " + item.n + ".";
    } else if (concept.lab === "carnival") {
      m.gold = item.gold; m.parts = item.parts;
      m.prompt = "A roda tem " + item.parts + " fatias iguais e " + item.gold + " são douradas. Qual fração é sair dourado, sem girar ainda?";
    } else if (concept.lab === "volume") {
      m.L = item.L; m.W = item.W; m.H = item.H;
      m.layers = 0;
      m.prompt = "A base tem " + item.L + " × " + item.W + " cubos. Há " + item.H + " camadas. Enche uma camada de cada vez.";
    } else if (concept.lab === "data") {
      m.nums = item.nums; m.mean = item.mean;
      m.prompt = "Três noites: " + item.nums.join(", ") + " fãs. Qual é a média, o valor nivelado?";
    } else if (concept.lab === "coords") {
      m.x = item.x; m.y = item.y;
      m.pick = null;
      m.prompt = "O camarote está em (" + item.x + ", " + item.y + "). Primeiro o número de lado, depois o de cima.";
    } else if (concept.lab === "order") {
      m.sequence = item.order.slice();
      m.slots = item.order.map(function () { return null; });
      m.pieces = item.pieces.map(function (p) { return piece(p.id, p.label, "tray"); });
      m.prompt = item.prompt;
    } else if (concept.lab === "sort") {
      m.zones = item.zones;
      m.pieces = item.pieces.map(function (p) { return piece(p.id, p.label, "tray"); });
      m.correct = {};
      item.pieces.forEach(function (p) { m.correct[p.id] = p.correct; });
      m.prompt = item.prompt;
    } else if (concept.lab === "ratio") {
      m.unit = item.unit; m.next = item.next;
      m.prompt = "2 sumos pedem " + (item.unit * 2) + " gelos. Quantos gelos pedem " + item.next + " sumos?";
    }
    if (item.prompt) m.prompt = item.prompt;
    if ((concept.lab === "order" || concept.lab === "sort") && m.pieces && root.TourTrack) {
      m.pieces = root.TourTrack.shuffle(m.pieces);
    }
    return m;
  }

  function euro(cents) {
    var e = Math.floor(cents / 100);
    var c = cents % 100;
    if (!c) return e + " €";
    return e + "," + String(c).padStart(2, "0") + " €";
  }

  function zones(model, list) {
    return list.map(function (z) {
      var bits = model.pieces.filter(function (p) { return p.zone === z.id; });
      return '<div class="zone" data-act="drop-zone" data-zone="' + z.id + '"><b>' + esc(z.label) + '</b><div class="pieces">' +
        bits.map(function (p) {
          return '<button type="button" class="piece' + (model.selected === p.id ? " on" : "") + '" data-act="select-piece" data-piece="' + p.id + '">' + p.label + "</button>";
        }).join("") +
        "</div>" + (bits.length && bits.every(function (p) { return String(p.label).length <= 2; }) ? "<small>" + bits.length + "</small>" : "") + "</div>";
    }).join("");
  }

  function html(model) {
    var lab = model.lab;
    var body = "";
    if (lab === "order") {
      var placed = {};
      model.slots.forEach(function (id) { if (id) placed[id] = 1; });
      var tray = model.pieces.filter(function (p) { return !placed[p.id]; });
      body = '<div class="zones"><div class="zone"><b>Por ordenar</b><div class="pieces">' + tray.map(function (p) {
        return '<button type="button" class="piece' + (model.selected === p.id ? " on" : "") + '" data-act="select-piece" data-piece="' + p.id + '">' + esc(p.label) + "</button>";
      }).join("") + '</div></div></div><div class="slots">' + model.slots.map(function (id, i) {
        var label = "Lugar " + (i + 1);
        if (id) {
          for (var j = 0; j < model.pieces.length; j++) if (model.pieces[j].id === id) label = model.pieces[j].label;
        }
        return '<button type="button" class="zone" data-act="slot" data-i="' + i + '"><small>' + (i + 1) + "</small><br>" + esc(label) + "</button>";
      }).join("") + "</div>";
    } else if (lab === "sort") {
      body = '<div class="zones">' + zones(model, [{ id: "tray", label: "Por classificar" }].concat(model.zones)) + "</div>";
    } else if (lab === "baskets" || lab === "shop") {
      var z = lab === "baskets"
        ? [{ id: "tray", label: "Tabuleiro" }, { id: "L", label: "Cesto A" }, { id: "R", label: "Cesto B" }]
        : [{ id: "shelf", label: "Prateleira" }, { id: "sold", label: "Vendido" }];
      body = '<div class="zones">' + zones(model, z) + "</div>";
    } else if (lab === "split") {
      var people = [{ id: "pile", label: "Monte" }];
      for (var i = 0; i < model.people; i++) people.push({ id: "who" + i, label: "Pessoa " + (i + 1) });
      body = '<div class="zones">' + zones(model, people) + "</div>";
    } else if (lab === "rows" || lab === "tiles") {
      var h = lab === "rows" ? model.rows : model.h;
      var w = lab === "rows" ? model.cols : model.w;
      var cells = "";
      for (var r = 0; r < h; r++) {
        for (var c = 0; c < w; c++) {
          var on = lab === "rows" ? model.grid[r][c] : true;
          cells += '<button type="button" class="cell' + (on ? " on" : "") + '" data-act="cell" data-r="' + r + '" data-c="' + c + '"></button>';
        }
      }
      body = '<div class="grid" style="grid-template-columns:repeat(' + w + ',1fr)">' + cells + "</div>";
      if (lab === "tiles") body += '<button type="button" class="btn" data-act="count-tiles">Já contei os azulejos</button>';
    } else if (lab === "pizza") {
      var n = model.den;
      var paths = "";
      for (var s = 0; s < n; s++) {
        var a0 = (s / n) * Math.PI * 2 - Math.PI / 2;
        var a1 = ((s + 1) / n) * Math.PI * 2 - Math.PI / 2;
        var x0 = 100 + 78 * Math.cos(a0), y0 = 100 + 78 * Math.sin(a0);
        var x1 = 100 + 78 * Math.cos(a1), y1 = 100 + 78 * Math.sin(a1);
        var large = (a1 - a0) > Math.PI ? 1 : 0;
        paths += '<path data-act="slice" data-i="' + s + '" d="M100,100 L' + x0.toFixed(1) + "," + y0.toFixed(1) + " A78,78 0 " + large + " 1 " + x1.toFixed(1) + "," + y1.toFixed(1) + ' Z" fill="' + (model.served[s] ? "#ff4f8b" : "#ffe7c2") + '" stroke="#241018" stroke-width="2"/>';
      }
      var served = Object.keys(model.served).filter(function (k) { return model.served[k]; }).length;
      body = '<svg class="pizza" viewBox="0 0 200 200">' + paths + '</svg><p>Servidas: ' + served + " de " + n + "</p>";
    } else if (lab === "checkout") {
      var coins = [200, 100, 50, 20, 10, 5];
      body = "<p>Na caixa: <b>" + euro(model.paid) + "</b> de " + euro(model.price) + "</p>" +
        '<div class="row">' + coins.map(function (v) {
          return '<button type="button" class="btn ghost" data-act="coin" data-v="' + v + '">' + euro(v) + "</button>";
        }).join("") + '<button type="button" class="btn ghost" data-act="coin-clear">Recomeçar moedas</button></div>';
    } else if (lab === "discount") {
      var opts = [model.off, model.off + model.price / 10, Math.max(1, model.off - 1), model.price];
      var uniq = [];
      opts.forEach(function (v) { if (uniq.indexOf(v) < 0 && v > 0 && v !== model.price) uniq.push(v); });
      while (uniq.length < 4) uniq.push(model.off + uniq.length + 2);
      body = '<div class="bar"><span style="width:' + (100 - model.pct) + '%"></span></div><p>A barra é o preço que fica. O desconto é a parte que sai.</p><div class="choices">' +
        root.TourTrack.shuffle(uniq.slice(0, 4)).map(function (v) {
          return '<button type="button" data-act="money-choice" data-v="' + v + '">' + v + " €</button>";
        }).join("") + "</div>";
    } else if (lab === "blocks") {
      if (model.exp === 2 && model.side <= 10) {
        var cells = "";
        for (var i = 0; i < model.side * model.side; i++) cells += '<i class="cell on"></i>';
        body = '<div class="grid" style="grid-template-columns:repeat(' + model.side + ',1fr)">' + cells + "</div>";
      } else if (model.exp === 3) {
        body = "<p>" + model.side + " × " + model.side + " × " + model.side + " blocos, em camadas.</p>";
      } else {
        body = "<p>" + model.side + " entra " + model.exp + " vezes como fator. Não é multiplicar por " + model.exp + ".</p>";
      }
      body += '<button type="button" class="btn" data-act="count-blocks">Já contei os blocos</button>';
    } else if (lab === "root") {
      body = '<p>Azulejos por colocar: ' + (model.area - model.placed) + '</p><button type="button" class="btn" data-act="place-root">Colocar uma fila do quadrado</button>';
      if (model.placed && model.side <= 12) {
        body += '<div class="grid" style="grid-template-columns:repeat(' + model.side + ',1fr)">' +
          new Array(model.placed).fill('<i class="cell on"></i>').join("") + "</div>";
      } else if (model.placed) {
        body += "<p>Filas colocadas: " + (model.placed / model.side) + " de " + model.side + ".</p>";
      }
    } else if (lab === "measure") {
      body = '<p>Fita: <b>' + model.cursor + " cm</b> / " + model.cm + ' cm</p><button type="button" class="btn" data-act="tape">+5 cm</button> <button type="button" class="btn ghost" data-act="tape-reset">Voltar ao zero</button>';
    } else if (lab === "shapes") {
      body = '<p>Lados tocados: <b>' + model.taps + "</b></p>" +
        '<button type="button" class="btn" data-act="side">Tocar um lado</button> <button type="button" class="btn ghost" data-act="side-reset">Recomeçar</button>';
    } else if (lab === "lift") {
      body = '<p class="ask">' + model.floor + '</p><div class="row"><button type="button" class="btn" data-act="up">Subir</button><button type="button" class="btn" data-act="down">Descer</button></div><p class="fine">0 é a rua. Negativo é cave.</p>';
    } else if (lab === "mystery") {
      body = '<p>' + model.boxes + " caixas + " + model.loose + " soltos = " + model.total + "</p>" +
        '<p>Uma caixa: <b>' + model.guess + '</b></p><div class="row"><button type="button" class="btn ghost" data-act="guess-dec">−</button><button type="button" class="btn ghost" data-act="guess-inc">+</button><button type="button" class="btn" data-act="guess-ok">É este</button></div>';
    } else if (lab === "scale") {
      var right = model.total - model.removed;
      var leftLoose = model.loose - model.removed;
      body = '<div class="zones"><div class="zone"><b>Caixa + pesos</b><p>1 caixa e ' + leftLoose + ' pesos</p></div><div class="zone"><b>Outro prato</b><p>' + right + " pesos</p></div></div>" +
        '<button type="button" class="btn" data-act="remove-pair">Tirar 1 peso de cada lado</button>';
    } else if (lab === "pythag") {
      body = pythagHTML(model);
    } else if (lab === "machine") {
      body = "<p>Experiências: " + (model.trials.map(function (t) { return t.in + " → " + t.out; }).join(" · ") || "ainda nenhuma") + "</p>" +
        '<div class="row">' + [1, 2, 3, model.ask].map(function (n) {
          return '<button type="button" class="btn ghost" data-act="feed" data-n="' + n + '">Meter ' + n + "</button>";
        }).join("") + "</div>";
      if (model.trials.length >= 3) {
        body += '<p>Agora prevê o ' + model.ask + ".</p>";
      }
    } else if (lab === "carnival") {
      var opts = root.TourTrack.shuffle([
        model.gold + "/" + model.parts,
        model.parts + "/" + model.gold,
        "1/" + (model.parts + 1),
        (model.parts - model.gold) + "/" + model.gold
      ]);
      body = '<div class="wheel" style="background:conic-gradient(' + wheelGradient(model) + ')"></div>' +
        '<div class="choices">' + opts.map(function (o) {
          return '<button type="button" data-act="prob" data-v="' + esc(o) + '">' + esc(o) + "</button>";
        }).join("") + "</div>";
    } else if (lab === "volume") {
      body = "<p>Camadas cheias: " + model.layers + " de " + model.H + "</p>" +
        '<button type="button" class="btn" data-act="layer">Deitar uma camada</button>';
    } else if (lab === "data") {
      body = '<div class="bars">' + model.nums.map(function (n) {
        return '<div><i style="height:' + (n * 4) + 'px"></i><small>' + n + "</small></div>";
      }).join("") + "</div>";
      var choices = root.TourTrack.shuffle([model.mean, model.nums[0], model.mean + 2, model.nums[2]]);
      body += '<div class="choices">' + choices.map(function (n) {
        return '<button type="button" data-act="mean" data-v="' + n + '">' + n + "</button>";
      }).join("") + "</div>";
    } else if (lab === "coords") {
      var cells = "";
      for (var y = 5; y >= 0; y--) {
        for (var x = 0; x <= 5; x++) {
          var on = model.pick && model.pick[0] === x && model.pick[1] === y;
          cells += '<button type="button" class="cell' + (on ? " on" : "") + '" data-act="coord" data-x="' + x + '" data-y="' + y + '">' + x + "," + y + "</button>";
        }
      }
      body = '<div class="grid coord" style="grid-template-columns:repeat(6,1fr)">' + cells + "</div>";
    } else if (lab === "ratio") {
      var ice = model.unit * model.next;
      var opts2 = root.TourTrack.shuffle([ice, ice + model.unit, model.unit * 2, ice - model.unit]);
      body = '<div class="choices">' + opts2.map(function (n) {
        return '<button type="button" data-act="ratio" data-v="' + n + '">' + n + " gelos</button>";
      }).join("") + "</div>";
    }
    return '<div class="lab"><p>' + esc(model.prompt) + "</p>" + body + rodHTML(model) + (model.note ? '<div class="hint">' + esc(model.note) + "</div>" : "") + "</div>";
  }

  var RODS = [
    { n: 1, name: "branco", fill: "#f4f0e6", ink: "#241018" },
    { n: 2, name: "vermelho", fill: "#e23b3b", ink: "#fffaf6" },
    { n: 3, name: "verde-claro", fill: "#7dce6a", ink: "#241018" },
    { n: 4, name: "rosa", fill: "#e56aa8", ink: "#241018" },
    { n: 5, name: "amarelo", fill: "#f2d230", ink: "#241018" },
    { n: 6, name: "verde-escuro", fill: "#1f7a45", ink: "#fffaf6" },
    { n: 7, name: "preto", fill: "#1c1c1c", ink: "#fffaf6" },
    { n: 8, name: "castanho", fill: "#8a5a32", ink: "#fffaf6" },
    { n: 9, name: "azul", fill: "#2f6fdb", ink: "#fffaf6" },
    { n: 10, name: "laranja", fill: "#f08a24", ink: "#241018" }
  ];

  function rodKind(id) {
    return {
      juntar: "add", tirar: "sub", filas: "mul", repartir: "div", decimais: "place",
      fraccoes: "frac", proporcao: "ratio", misterio: "eq", balanca: "scale", area: "area"
    }[id] || "";
  }

  function rodTargets(model) {
    var item = model.item || {};
    var kind = rodKind(model.concept);
    if (!kind) return null;
    if (kind === "add") return [
      { id: "A", label: "Comboio A", len: item.a },
      { id: "B", label: "Comboio B", len: item.b }
    ];
    if (kind === "sub") return [{ id: "A", label: "O que fica na prateleira", len: item.a - item.b }];
    if (kind === "mul") return [{ id: "A", label: item.a + " regletas iguais, uma por fila", rods: item.a, each: item.b }];
    if (kind === "div") return [{ id: "A", label: item.people + " partes iguais", rods: item.people, each: item.each }];
    if (kind === "place") {
      var euros = Math.floor(item.cents / 100);
      var tenths = Math.floor((item.cents % 100) / 10);
      var leftover = (item.cents % 100) % 10;
      return [
        { id: "U", label: "Unidades: laranja vale 1 €", rods: euros, each: 10 },
        { id: "D", label: "Décimas: branco vale 0,10 €", rods: tenths, each: 1, note: leftover ? "Ficam " + leftover + " cêntimos, meia décima, sem regleta." : "" }
      ];
    }
    if (kind === "frac") return [{ id: "N", label: item.num + " brancas, a cobrir um todo de " + item.den, rods: item.num, each: 1, whole: item.den }];
    if (kind === "ratio") return [
      { id: "A", label: "Gelos para 2 sumos", len: item.unit * 2 },
      { id: "B", label: "Gelos para " + item.next + " sumos", len: item.unit * item.next }
    ];
    if (kind === "eq") return [
      { id: "T", label: "Tudo junto", len: item.total },
      { id: "X", label: "Uma caixa", len: item.x }
    ];
    if (kind === "scale") return [
      { id: "T", label: "Um prato", len: item.x + item.loose },
      { id: "X", label: "A caixa", len: item.x }
    ];
    if (kind === "area") return [{ id: "A", label: item.b + " filas de comprimento " + item.a, rods: item.b, each: item.a }];
    return null;
  }

  function ensureRods(model) {
    if (!model.rodPlay) return null;
    var targets = rodTargets(model);
    if (!targets) return null;
    if (!model.rod) {
      model.rod = { mat: targets[0].id, trains: {}, matched: false, targets: targets };
      targets.forEach(function (t) { model.rod.trains[t.id] = []; });
    }
    return model.rod;
  }

  function trainSum(train) {
    var s = 0;
    for (var i = 0; i < train.length; i++) s += train[i];
    return s;
  }

  function rodDone(model) {
    var again = " Agora monta o mesmo com as tuas regletas.";
    var id = model.concept;
    if (id === "juntar") return "Certo! Os comboios estão iguais às maçãs." + again;
    if (id === "tirar") return "Certo! O comboio está igual às t-shirts que ficaram." + again;
    if (id === "filas") return "Certo! As regletas estão iguais às filas." + again;
    if (id === "repartir") return "Certo! As partes estão iguais, uma para cada pessoa." + again;
    if (id === "decimais") return "Certo! As regletas batem certo com o preço." + again;
    if (id === "fracoes") return "Certo! As brancas cobrem a fração, certinhas." + again;
    if (id === "proporcao") return "Certo! Os comboios estão iguais aos gelos da receita." + again;
    if (id === "misterio" || id === "balanca") return "Certo! Os comboios batem certo com a conta." + again;
    if (id === "area") return "Certo! As filas de regletas estão iguais ao chão." + again;
    return "Certo! Os comboios batem certo." + again;
  }

  function trainOk(train, target) {
    if (target.rods != null) {
      if (train.length !== target.rods) return false;
      for (var i = 0; i < train.length; i++) if (train[i] !== target.each) return false;
      return true;
    }
    return trainSum(train) === target.len;
  }

  function rodButton(n) {
    var rod = RODS[n - 1];
    var width = 16 + n * 14;
    return '<button type="button" class="rod" data-act="rod-add" data-len="' + n + '" style="width:' + width + 'px;background:' + rod.fill + ";color:" + rod.ink + '">' + n + "</button>";
  }

  function rodHTML(model) {
    var rod = ensureRods(model);
    if (!rod) return "";
    var matched = rod.targets.every(function (t) { return trainOk(rod.trains[t.id], t); });
    rod.matched = matched;
    var whole = "";
    rod.targets.forEach(function (t) {
      if (t.whole && t.whole <= 10) {
        var w = RODS[t.whole - 1];
        whole = '<p class="fine">O todo desta fração é a regleta ' + w.name + " (" + t.whole + ").</p>";
      } else if (t.whole) {
        whole = "<p class=\"fine\">O todo mede " + t.whole + ". Junta regletas até esse comprimento e cobre com brancas.</p>";
      }
    });
    var mats = rod.targets.map(function (t) {
      var train = rod.trains[t.id];
      var chips = train.map(function (n, i) {
        var color = RODS[n - 1];
        return '<button type="button" class="rod" data-act="rod-off" data-mat="' + t.id + '" data-ri="' + i + '" style="width:' + (16 + n * 14) + "px;background:" + color.fill + ";color:" + color.ink + '">' + n + "</button>";
      }).join("");
      var now = t.rods != null ? train.length + " / " + t.rods : trainSum(train) + " / " + t.len;
      return '<div class="rod-mat' + (rod.mat === t.id ? " on" : "") + '"><button type="button" data-act="rod-mat" data-mat="' + t.id + '"><b>' + esc(t.label) + "</b><small>" + now + "</small></button><span class=\"rod-train\">" + (chips || "<i>vazio</i>") + "</span>" +
        (t.note ? "<small>" + esc(t.note) + "</small>" : "") + "</div>";
    }).join("");
    return '<div class="cuisenaire"><p><b>Regletas.</b> Experimenta com as tuas, as Power Strips da Goula. No ecrã as cores são as mesmas.</p>' +
      whole +
      '<div class="rod-palette">' + RODS.map(function (r) { return rodButton(r.n); }).join("") + "</div>" +
      '<p class="fine">Branco 1, vermelho 2, verde-claro 3, rosa 4, amarelo 5, verde-escuro 6, preto 7, castanho 8, azul 9, laranja 10. Toca uma cor e ela entra no comboio escolhido. Toca uma regleta do comboio para a tirar.</p>' +
      '<div class="rod-mats">' + mats + "</div>" +
      (matched
        ? '<div class="good">' + esc(rodDone(model)) + "</div>"
        : "<p>Confere: " + (rod.targets.length > 1 ? "os comboios batem certo?" : "o comboio bate certo?") + "</p>") +
      "</div>";
  }

  function wheelGradient(model) {
    var parts = [];
    var colors = ["#ffc857", "#ff4f8b", "#2ec4b6", "#d4c2ff", "#fff6ee", "#f4a261", "#8eb6ff", "#3ddc97"];
    for (var i = 0; i < model.parts; i++) {
      var a0 = Math.round(i / model.parts * 360);
      var a1 = Math.round((i + 1) / model.parts * 360);
      parts.push((i < model.gold ? "#ffc857" : colors[(i % 6) + 1]) + " " + a0 + "deg " + a1 + "deg");
    }
    return parts.join(",");
  }

  function pythagHTML(model) {
    if (model.pyStep === 0) {
      return "<p>Pela borda são " + model.a + " + " + model.b + " = " + (model.a + model.b) + " m. O atalho corta o canto reto. Ainda não medimos o corte.</p>" +
        '<button type="button" class="btn" data-act="py-next">Quero ver os quadrados dos lados</button>';
    }
    if (model.pyStep === 1) {
      return "<p>Quadrado do lado " + model.a + ": " + (model.a * model.a) + " azulejos. Quadrado do lado " + model.b + ": " + (model.b * model.b) + ".</p>" +
        '<button type="button" class="btn" data-act="py-next">Juntar as duas áreas</button>';
    }
    if (model.pyStep === 2) {
      var cells = "";
      var grid = "";
      if (model.c <= 12) {
        for (var i = 0; i < model.c * model.c; i++) cells += '<i class="cell on"></i>';
        grid = '<div class="grid" style="grid-template-columns:repeat(' + model.c + ',1fr)">' + cells + "</div>";
      }
      return "<p>" + (model.a * model.a) + " + " + (model.b * model.b) + " = " + (model.c * model.c) + " azulejos. Arrumam-se num quadrado.</p>" +
        grid +
        '<button type="button" class="btn" data-act="py-next">Contar o lado deste quadrado novo</button>';
    }
    var opts = root.TourTrack.shuffle([model.c, model.a + model.b, model.c + 1, model.a]);
    return "<p>O quadrado novo tem " + (model.c * model.c) + " azulejos. Quantos metros mede um lado? Esse lado é o atalho.</p>" +
      '<div class="choices">' + opts.map(function (n) {
        return '<button type="button" data-act="py-side" data-v="' + n + '">' + n + " m</button>";
      }).join("") + "</div>";
  }

  function itemLine(model) {
    return model.slots.map(function (id) {
      for (var i = 0; i < model.pieces.length; i++) if (model.pieces[i].id === id) return model.pieces[i].label;
      return "";
    }).join(" · ");
  }
  function success(model, answerText) {
    model.ok = true;
    model.answerText = answerText;
    model.note = "Certo! " + answerText;
    return { done: true, message: model.note };
  }

  function act(model, act, data) {
    data = data || {};
    if (act === "rod-mat" && model.rod) { model.rod.mat = data.mat; return { done: false }; }
    if (act === "rod-add" && model.rod) {
      var len = Number(data.len);
      var train = model.rod.trains[model.rod.mat];
      if (train && len >= 1 && len <= 10 && train.length < 16 && trainSum(train) + len <= 48) train.push(len);
      return { done: false };
    }
    if (act === "rod-off" && model.rod) {
      var offTrain = model.rod.trains[data.mat];
      var rodIndex = Number(data.ri);
      if (offTrain && rodIndex >= 0 && rodIndex < offTrain.length) offTrain.splice(rodIndex, 1);
      return { done: false };
    }
    if (act === "select-piece") { model.selected = data.piece; model.note = "Agora toca no lugar ou na zona."; return { done: false }; }
    if (act === "slot" && model.lab === "order") {
      var idx = Number(data.i);
      if (model.selected) {
        for (var s = 0; s < model.slots.length; s++) if (model.slots[s] === model.selected) model.slots[s] = null;
        var previous = model.slots[idx];
        model.slots[idx] = model.selected;
        model.selected = previous;
      } else if (model.slots[idx]) {
        model.selected = model.slots[idx];
        model.slots[idx] = null;
      }
    }
    if (act === "drop-zone" && model.selected) { move(model, model.selected, data.zone); }
    if (act === "cell" && model.grid) model.grid[data.r][data.c] = !model.grid[data.r][data.c];
    if (act === "slice") model.served[data.i] = !model.served[data.i];
    if (act === "coin") model.paid += Number(data.v);
    if (act === "coin-clear") model.paid = 0;
    if (act === "tape") model.cursor += 5;
    if (act === "tape-reset") model.cursor = 0;
    if (act === "side") model.taps += 1;
    if (act === "side-reset") model.taps = 0;
    if (act === "up") model.floor += 1;
    if (act === "down") model.floor -= 1;
    if (act === "guess-inc") model.guess += 1;
    if (act === "guess-dec") model.guess = Math.max(0, model.guess - 1);
    if (act === "remove-pair") {
      if (model.removed < model.loose) model.removed += 1;
    }
    if (act === "place-root") {
      if (model.placed < model.area) {
        var rowsAtOnce = model.side > 8 ? Math.ceil(model.side / 3) : 1;
        var addTiles = model.side * rowsAtOnce;
        if (model.placed + addTiles > model.area) addTiles = model.area - model.placed;
        model.placed += addTiles;
      }
    }
    if (act === "layer") { if (model.layers < model.H) model.layers += 1; }
    if (act === "py-next") model.pyStep += 1;
    if (act === "feed") {
      var n = Number(data.n);
      var out = model.m * n + model.b;
      model.trials.push({ in: n, out: out });
      model.note = n + " entrou e saiu " + out + ".";
      if (n === model.ask && model.trials.length > 3) return success(model, model.m + " × " + n + " + " + model.b + " = " + out);
      if (n === model.ask && model.trials.filter(function (t) { return t.in !== model.ask; }).length >= 3) {
        return success(model, "A máquina faz " + model.m + " × n + " + model.b + ". Para " + model.ask + " sai " + out + ".");
      }
    }
    if (act === "money-choice" && Number(data.v) === model.off) return success(model, model.pct + "% de " + model.price + " é " + model.off + " €.");
    if (act === "prob" && data.v === model.gold + "/" + model.parts) return success(model, model.gold + " em " + model.parts + " fatias iguais.");
    if (act === "mean" && Number(data.v) === model.mean) return success(model, "(" + model.nums.join(" + ") + ") ÷ " + model.nums.length + " = " + model.mean);
    if (act === "ratio" && Number(data.v) === model.unit * model.next) return success(model, "Cada sumo pede " + model.unit + " gelos.");
    if (act === "coord") {
      model.pick = [Number(data.x), Number(data.y)];
      if (model.pick[0] === model.x && model.pick[1] === model.y) return success(model, "(" + model.x + ", " + model.y + ")");
      model.note = "Ainda não. Lembra: primeiro o de lado.";
    }
    if (act === "count-blocks") {
      var value = 1;
      for (var pe = 0; pe < model.exp; pe++) value *= model.side;
      var mark = model.exp === 2 ? "²" : model.exp === 3 ? "³" : " elevado a " + model.exp;
      return success(model, model.side + mark + " = " + value);
    }
    if (act === "py-side") {
      if (Number(data.v) === model.c) return success(model, model.a + "² + " + model.b + "² = " + (model.c * model.c) + ", lado " + model.c);
      model.note = "Conta os azulejos de uma borda do quadrado novo. Não é a soma " + model.a + " + " + model.b + ".";
    }
    if (act === "guess-ok" && model.guess === model.x) return success(model, model.boxes + " caixas de " + model.x + " mais " + model.loose + " = " + model.total);

    if (model.lab === "order" && model.slots.every(function (id) { return id; })) {
      var same = true;
      for (var oi = 0; oi < model.sequence.length; oi++) if (model.slots[oi] !== model.sequence[oi]) same = false;
      if (same) return success(model, itemLine(model));
      model.note = "A ordem ainda não conta a história. Podes tirar uma peça do lugar e pô-la noutro.";
    }
    if (model.lab === "sort" && count(model, "tray") === 0) {
      var good = true;
      for (var i = 0; i < model.pieces.length; i++) {
        if (model.pieces[i].zone !== model.correct[model.pieces[i].id]) good = false;
      }
      if (good) return success(model, "Cada frase ficou no grupo certo.");
      model.note = "Há uma frase no grupo que não lhe cabe. Podes mudá-la.";
    }
    if (model.lab === "baskets") {
      var L = count(model, "L"), R = count(model, "R");
      if ((L === model.goalA && R === model.goalB) || (L === model.goalB && R === model.goalA)) {
        return success(model, L + " + " + R + " = " + (L + R));
      }
    }
    if (model.lab === "shop" && count(model, "sold") === model.sell && count(model, "shelf") === model.start - model.sell) {
      return success(model, model.start + " − " + model.sell + " = " + (model.start - model.sell));
    }
    if (model.lab === "rows") {
      var filled = 0, fullRows = 0;
      for (var r = 0; r < model.rows; r++) {
        var rowOn = 0;
        for (var c = 0; c < model.cols; c++) if (model.grid[r][c]) { filled++; rowOn++; }
        if (rowOn === model.cols) fullRows++;
      }
      if (fullRows === model.rows && filled === model.rows * model.cols) return success(model, model.rows + " × " + model.cols + " = " + filled);
    }
    if (model.lab === "split" && count(model, "pile") === 0) {
      var each = null, fair = true;
      for (var p = 0; p < model.people; p++) {
        var n = count(model, "who" + p);
        if (each === null) each = n;
        if (n !== each) fair = false;
      }
      if (fair && each === model.total / model.people) return success(model, model.total + " ÷ " + model.people + " = " + each);
      if (!fair) model.note = "Ainda há quem tenha mais passes.";
    }
    if (model.lab === "pizza") {
      var served = 0;
      for (var k in model.served) if (model.served[k]) served++;
      if (served === model.num) return success(model, served + "/" + model.den);
    }
    if (model.lab === "checkout" && model.paid === model.price) return success(model, euro(model.price));
    if (model.lab === "checkout" && model.paid > model.price) model.note = "Passaste do preço. Podes recomeçar as moedas.";
    if (model.lab === "measure" && model.cursor === model.cm) return success(model, model.cm + " cm");
    if (model.lab === "shapes" && model.taps === model.sides) return success(model, model.name + " tem " + model.sides + " lados");
    if (act === "count-tiles") return success(model, model.w + " × " + model.h + " = " + (model.w * model.h) + " azulejos");
    if (model.lab === "lift" && model.floor === model.land) return success(model, "Chegaste ao piso " + model.land);
    if (model.lab === "scale" && model.removed === model.loose && (model.total - model.removed) === model.x) {
      return success(model, "A caixa pesa " + model.x);
    }
    if (model.lab === "root" && model.placed === model.area) return success(model, "O lado mede " + model.side + " porque " + model.side + " × " + model.side + " = " + model.area);
    if (model.lab === "volume" && model.layers === model.H) return success(model, model.L + " × " + model.W + " × " + model.H + " = " + (model.L * model.W * model.H));
    return { done: false };
  }

  root.TourLabs = { open: open, html: html, act: act, euro: euro };
})(typeof window !== "undefined" ? window : globalThis);
