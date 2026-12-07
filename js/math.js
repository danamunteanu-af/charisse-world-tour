/* Adaptive arithmetic for Charisse's World Tour.
   Grade bands follow DGE Aprendizagens Essenciais (math, Despacho n.º 8209/2021):
   3.º–4.º naturais, dinheiro e decimais; 5.º racionais, percentagens e potências;
   6.º proporção, média e potências; 7.º inteiros e equações do 1.º grau;
   8.º notação científica, Pitágoras, função afim (leve) e probabilidade.
   Practice stays light and random, and only climbs when she is comfortable. */
(function (root) {
  "use strict";

  function ri(rng, a, b) {
    return a + Math.floor(rng() * (b - a + 1));
  }
  function pick(rng, arr) {
    return arr[ri(rng, 0, arr.length - 1)];
  }

  var CAFE = ["sumo de manga", "bolo de limão", "chá", "tosta", "cookie", "chocolate quente", "água com gás", "muffin"];
  var SHOP = ["leite", "pão", "fruta", "iogurtes", "massa", "arroz", "ovos", "queijo"];
  var LOOKS = ["casaco", "calças", "saia", "botas", "t-shirt", "argolas", "cinto", "boné"];

  function euroText(cents) {
    var sign = cents < 0 ? "−" : "";
    var a = Math.abs(Math.round(cents));
    var e = Math.floor(a / 100);
    var c = a % 100;
    if (c === 0) return sign + e + " €";
    return sign + e + "," + String(c).padStart(2, "0") + " €";
  }

  function numText(n) {
    if (typeof n !== "number" || !isFinite(n)) return "";
    var neg = n < 0;
    var rounded = Math.round(Math.abs(n) * 100) / 100;
    var raw = String(rounded);
    var bits = raw.split(".");
    var intPart = bits[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    var dec = bits[1] ? "," + bits[1] : "";
    return (neg ? "−" : "") + intPart + dec;
  }

  function parsePt(s) {
    if (typeof s === "number") return s;
    var t = String(s == null ? "" : s).trim().toLowerCase()
      .replace(/€/g, "").replace(/euros?/g, "").replace(/\s/g, "").replace(/−/g, "-");
    if (!t || t === "-" || t === "," || t === ".") return NaN;
    if (t.indexOf(",") !== -1 && t.indexOf(".") !== -1) t = t.replace(/\./g, "").replace(",", ".");
    else if (t.indexOf(",") !== -1) t = t.replace(",", ".");
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
    var n = Number(t);
    return isFinite(n) ? n : NaN;
  }

  function recompute(p) {
    var o = p.operands || [];
    switch (p.check) {
      case "add": return o[0] + o[1];
      case "sub": return o[0] - o[1];
      case "mul": return o[0] * o[1];
      case "div": return o[0] / o[1];
      case "quot": return Math.floor(o[0] / o[1]);
      case "cents": return o.reduce(function (a, b) { return a + b; }, 0) / 100;
      case "change": return (o[0] - o[1]) / 100;
      case "percent": return (o[0] * o[1]) / 100;
      case "frac": return (o[0] * o[1]) / o[2];
      case "mean": return o.reduce(function (a, b) { return a + b; }, 0) / o.length;
      case "scale": return o[0] * o[1];
      case "power": return Math.pow(o[0], o[1]);
      case "eq": return (o[2] - o[1]) / o[0];
      case "pythag": return Math.sqrt(o[0] * o[0] + o[1] * o[1]);
      case "sci": return o[0] * Math.pow(10, o[1]);
      default: return NaN;
    }
  }

  function finish(spec) {
    var answer = recompute(spec);
    spec.answer = answer;
    if (spec.kind === "choice") {
      var values = spec.choiceValues.slice();
      if (values.indexOf(answer) === -1) values[0] = answer;
      spec.answer = values.indexOf(answer);
      spec.choiceValues = values;
    }
    return spec;
  }

  function base(extra) {
    return Object.assign({
      kind: "number",
      decimals: false,
      choices: null,
      choiceValues: null,
      unit: "",
      seconds: 0,
      scene: [],
      hint: "Vai um passo de cada vez.",
      solution: ""
    }, extra);
  }

  function priceCents(rng, grade, tier) {
    if (grade <= 3 && tier === 0) return ri(rng, 1, 4) * 100;
    if (grade <= 3 && tier === 1) return ri(rng, 1, 8) * 100;
    if (grade <= 4 && tier <= 1) return ri(rng, 2, 18) * 50;
    if (grade <= 5) return ri(rng, 4, 40) * 25;
    return ri(rng, 6, 90) * 25;
  }

  function nicePay(total) {
    var notes = [500, 1000, 2000, 5000, 10000];
    for (var i = 0; i < notes.length; i++) if (notes[i] > total && notes[i] - total >= 50) return notes[i];
    return Math.ceil((total + 100) / 500) * 500;
  }

  function distinct(rng, pool, n) {
    var copy = pool.slice();
    var out = [];
    while (out.length < n && copy.length) {
      var i = ri(rng, 0, copy.length - 1);
      out.push(copy.splice(i, 1)[0]);
    }
    return out;
  }

  function hintAdd(a, b) {
    var rest = ((a % 10) + 10) % 10;
    if (rest === 0) return "Soma as dezenas primeiro. " + a + " já está redondo.";
    return "Parte " + a + " e soma as dezenas antes das unidades.";
  }

  function cafeProblem(grade, tier, rng) {
    var n = grade >= 5 || tier >= 2 ? 3 : 2;
    var names = distinct(rng, CAFE, n);
    var items = names.map(function (name) { return { name: name, cents: priceCents(rng, grade, tier) }; });
    var total = items.reduce(function (a, it) { return a + it.cents; }, 0);
    var scene = items.map(function (it) { return it.name + " · " + euroText(it.cents); });
    if (rng() < 0.5) {
      return finish(base({
        check: "cents",
        operands: items.map(function (it) { return it.cents; }),
        decimals: true,
        unit: "€",
        scene: scene,
        ask: "Quanto é a conta?",
        hint: "Soma um item de cada vez. Euros com euros, cêntimos com cêntimos.",
        solution: scene.join(" + ").replace(/ · /g, " ") + " = " + euroText(total)
      }));
    }
    var paid = nicePay(total);
    scene.push("A cliente paga com " + euroText(paid));
    return finish(base({
      check: "change",
      operands: [paid, total],
      decimals: true,
      unit: "€",
      scene: scene,
      ask: "Quanto troco lhe dás?",
      hint: "Tira o valor da conta ao dinheiro que ela te deu.",
      solution: euroText(paid) + " − " + euroText(total) + " = " + euroText(paid - total)
    }));
  }

  function familyProblem(grade, tier, rng) {
    var mode = ri(rng, 0, grade >= 4 ? 3 : 2);
    if (mode === 0) {
      var names = distinct(rng, SHOP, tier >= 2 ? 3 : 2);
      var items = names.map(function (name) { return { name: name, cents: priceCents(rng, grade, tier) }; });
      var total = items.reduce(function (s, it) { return s + it.cents; }, 0);
      var extra = priceCents(rng, grade, 0);
      var budget = total + extra;
      return finish(base({
        check: "change",
        operands: [budget, total],
        decimals: true,
        unit: "€",
        scene: items.map(function (it) { return it.name + " · " + euroText(it.cents); }).concat(["Orçamento da família · " + euroText(budget)]),
        ask: "Quanto sobra do orçamento?",
        hint: "Soma as compras e tira essa soma ao orçamento.",
        solution: euroText(budget) + " − " + euroText(total) + " = " + euroText(extra)
      }));
    }
    if (mode === 1) {
      var name = pick(rng, SHOP);
      var qty = ri(rng, 2, tier >= 2 || grade >= 5 ? 8 : 5);
      var unit = grade <= 3 && tier === 0 ? ri(rng, 1, 4) * 100 : priceCents(rng, Math.min(grade, 4), tier);
      return finish(base({
        check: "cents",
        operands: [unit * qty],
        decimals: true,
        unit: "€",
        scene: [qty + " × " + name + " a " + euroText(unit)],
        ask: "Quanto custa no total?",
        hint: "É uma multiplicação: " + qty + " vezes " + euroText(unit) + ".",
        solution: qty + " × " + euroText(unit) + " = " + euroText(unit * qty)
      }));
    }
    if (mode === 2) {
      var people = pick(rng, [2, 4, 5]);
      var each = priceCents(rng, grade, tier);
      if (each % 50 !== 0) each = Math.round(each / 50) * 50;
      var all = each * people;
      return finish(base({
        check: "change",
        operands: [all, all - each],
        decimals: true,
        unit: "€",
        scene: ["A conta do jantar é " + euroText(all), people + " pessoas dividem em partes iguais"],
        ask: "Quanto paga cada pessoa?",
        hint: "Reparte " + euroText(all) + " por " + people + ".",
        solution: euroText(all) + " ÷ " + people + " = " + euroText(each)
      }));
    }
    var a = ri(rng, 12, grade >= 6 ? 240 : 80);
    var b = ri(rng, 8, Math.min(a - 1, 60));
    return finish(base({
      check: "sub",
      operands: [a, b],
      scene: ["O mealheiro da família tem " + a + " €", "Saem " + b + " € para os bilhetes"],
      ask: "Com quanto ficam?",
      hint: hintAdd(a, b).replace("Soma", "Tira"),
      solution: a + " − " + b + " = " + (a - b)
    }));
  }

  function ticketsProblem(grade, tier, rng) {
    var mode = ri(rng, 0, 3);
    if (mode === 0) {
      var rows = ri(rng, 3, grade >= 4 ? 18 : 9);
      var seats = ri(rng, 4, grade >= 4 && tier >= 1 ? 16 : 10);
      return finish(base({
        check: "mul",
        operands: [rows, seats],
        scene: [rows + " filas", seats + " lugares em cada fila"],
        ask: "Quantos lugares tem a sala?",
        hint: rows + " × " + seats + ". Podes fazer em partes.",
        solution: rows + " × " + seats + " = " + (rows * seats)
      }));
    }
    if (mode === 1) {
      var cap = ri(rng, 40, grade >= 5 ? 400 : 120);
      var sold = ri(rng, 10, cap - 5);
      return finish(base({
        check: "sub",
        operands: [cap, sold],
        scene: ["Lotação · " + cap + " lugares", "Já vendidos · " + sold],
        ask: "Quantos lugares faltam vender?",
        hint: "Tira os vendidos à lotação.",
        solution: cap + " − " + sold + " = " + (cap - sold)
      }));
    }
    if (mode === 2) {
      var price = grade <= 3 ? ri(rng, 2, 8) : ri(rng, 5, 25);
      var count = ri(rng, 2, grade >= 4 ? 12 : 6);
      return finish(base({
        check: "mul",
        operands: [price, count],
        unit: "€",
        scene: ["Bilhete · " + price + " €", count + " bilhetes para a família"],
        ask: "Quanto pagam no total?",
        hint: count + " vezes " + price + ".",
        solution: price + " × " + count + " = " + (price * count) + " €"
      }));
    }
    var perRow = ri(rng, 4, 12);
    var nRows = ri(rng, 3, 9);
    return finish(base({
      check: "div",
      operands: [perRow * nRows, perRow],
      scene: [perRow * nRows + " lugares", perRow + " lugares por fila"],
      ask: "Quantas filas são?",
      hint: "Quantas vezes " + perRow + " cabe em " + (perRow * nRows) + "?",
      solution: (perRow * nRows) + " ÷ " + perRow + " = " + nRows
    }));
  }

  function atelierProblem(grade, tier, rng) {
    var names = distinct(rng, LOOKS, 3);
    var items = names.map(function (name) { return { name: name, cents: priceCents(rng, grade, tier) }; });
    var total = items.reduce(function (s, it) { return s + it.cents; }, 0);
    if (rng() < 0.55) {
      var spare = priceCents(rng, Math.max(3, grade - 1), 0);
      var budget = total + spare;
      return finish(base({
        check: "change",
        operands: [budget, total],
        decimals: true,
        unit: "€",
        scene: items.map(function (it) { return it.name + " · " + euroText(it.cents); }).concat(["Orçamento do look · " + euroText(budget)]),
        ask: "Quanto sobra para um acessório?",
        hint: "Soma as peças e compara com o orçamento.",
        solution: euroText(budget) + " − " + euroText(total) + " = " + euroText(spare)
      }));
    }
    var qty = ri(rng, 2, 6);
    var unit = items[0].cents;
    return finish(base({
      check: "cents",
      operands: [unit * qty],
      decimals: true,
      unit: "€",
      scene: [qty + " " + items[0].name + "s de ensaio a " + euroText(unit)],
      ask: "Quanto custa o lote?",
      hint: "Multiplica a quantidade pelo preço de uma peça.",
      solution: qty + " × " + euroText(unit) + " = " + euroText(unit * qty)
    }));
  }

  function factorsFor(grade, tier) {
    if (grade <= 3 && tier === 0) return [2, 5, 10];
    if (grade <= 3 && tier === 1) return [2, 3, 4, 5, 10];
    if (grade <= 3) return [2, 3, 4, 5, 6, 7, 8, 9, 10];
    if (grade === 4 && tier <= 1) return [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    return [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  }

  function rhythmProblem(grade, tier, rng) {
    var table = factorsFor(grade, tier);
    var a = pick(rng, table);
    var bMax = grade >= 4 && tier >= 2 ? 12 : 10;
    var b = ri(rng, 2, bMax);
    var seconds = [26, 18, 13, 10][tier] + (grade >= 6 ? -2 : 0);
    if (grade >= 4 && rng() < 0.35) {
      var prod = a * b;
      return finish(base({
        check: "div",
        operands: [prod, a],
        seconds: Math.max(8, seconds),
        scene: ["No tempo"],
        ask: prod + " ÷ " + a,
        hint: "Pensa na tabuada do " + a + ".",
        solution: prod + " ÷ " + a + " = " + b
      }));
    }
    if (grade >= 5 && tier >= 2 && rng() < 0.25) {
      var big = ri(rng, 12, grade >= 7 ? 40 : 25);
      var one = ri(rng, 3, 9);
      return finish(base({
        check: "mul",
        operands: [big, one],
        seconds: Math.max(10, seconds),
        scene: ["No tempo"],
        ask: big + " × " + one,
        hint: "Parte o " + big + " em dezenas e unidades.",
        solution: big + " × " + one + " = " + (big * one)
      }));
    }
    return finish(base({
      check: "mul",
      operands: [a, b],
      seconds: Math.max(8, seconds),
      scene: ["No tempo"],
      ask: a + " × " + b,
      hint: b === 9 ? a + " × 10 menos " + a + "." : "Podes partir o " + b + " em somas que já sabes.",
      solution: a + " × " + b + " = " + (a * b)
    }));
  }

  function choiceAround(answer, rng, make) {
    var values = [answer];
    var guard = 0;
    while (values.length < 4 && guard < 30) {
      guard++;
      var wobble = make(rng, answer);
      if (values.indexOf(wobble) === -1 && isFinite(wobble)) values.push(wobble);
    }
    while (values.length < 4) values.push(answer + values.length + 1);
    var order = [];
    var pool = values.slice();
    while (pool.length) order.push(pool.splice(ri(rng, 0, pool.length - 1), 1)[0]);
    return order;
  }

  function specialProblem(grade, tier, rng, game) {
    if (grade === 5) return grade5(rng, game);
    if (grade === 6) return grade6(rng, game);
    if (grade === 7) return grade7(rng, game);
    if (grade >= 8) return grade8(rng, game);
    return null;
  }

  function grade5(rng, game) {
    var roll = rng();
    if (roll < 0.34) {
      var den = pick(rng, [2, 4, 5, 10]);
      var num = den === 2 ? 1 : pick(rng, [1, den === 4 ? 3 : 1]);
      var k = ri(rng, 2, 12);
      var whole = den * k;
      var noun = game === "atelier" ? "do orçamento" : game === "tickets" ? "dos lugares" : "da conta";
      return finish(base({
        check: "frac",
        operands: [whole, num, den],
        scene: ["Há " + whole + " " + (game === "tickets" ? "lugares" : "euros")],
        ask: "Quanto é " + num + "/" + den + " " + noun + "?",
        hint: "Divide por " + den + " e, se o numerador for maior que 1, multiplica.",
        solution: whole + " ÷ " + den + (num > 1 ? " × " + num : "") + " = " + ((whole * num) / den)
      }));
    }
    if (roll < 0.67) {
      var pct = pick(rng, [10, 20, 25, 50]);
      var baseN = pct === 25 ? ri(rng, 2, 12) * 4 : ri(rng, 2, 20) * (pct === 20 ? 5 : 10);
      if (pct === 10) baseN = ri(rng, 2, 30) * 10;
      return finish(base({
        check: "percent",
        operands: [baseN, pct],
        unit: "€",
        scene: [game === "atelier" ? "Um look custa " + baseN + " €" : "Um lote de bilhetes custa " + baseN + " €", "Desconto de " + pct + " %"],
        ask: "De quantos euros é o desconto?",
        hint: pct + " % é " + (pct / 100) + " do preço. 10 % é a décima parte.",
        solution: pct + " % de " + baseN + " = " + ((baseN * pct) / 100)
      }));
    }
    var baseP = pick(rng, [2, 3, 4, 5, 10]);
    var exp = baseP === 10 ? 2 : pick(rng, [2, 3]);
    if (baseP > 5) exp = 2;
    return finish(base({
      check: "power",
      operands: [baseP, exp],
      scene: ["Potência de palco"],
      ask: baseP + " elevado a " + exp + "?",
      hint: exp + " fatores iguais a " + baseP + ".",
      solution: baseP + "^" + exp + " = " + Math.pow(baseP, exp)
    }));
  }

  function grade6(rng) {
    var roll = rng();
    if (roll < 0.4) {
      var unit = pick(rng, [3, 4, 5, 6, 8]);
      var n1 = pick(rng, [2, 3, 4]);
      var n2 = n1 * pick(rng, [2, 3]);
      return finish(base({
        check: "scale",
        operands: [unit, n2],
        unit: "€",
        scene: [n1 + " bilhetes custam " + (unit * n1) + " €", "O preço é proporcional"],
        ask: "Quanto custam " + n2 + " bilhetes?",
        hint: "Descobre o preço de 1 e multiplica por " + n2 + ".",
        solution: "1 bilhete = " + unit + " €, logo " + n2 + " × " + unit + " = " + (unit * n2) + " €"
      }));
    }
    if (roll < 0.7) {
      var n = 3;
      var mean = ri(rng, 8, 30);
      var a = mean - ri(rng, 1, 4);
      var b = mean + ri(rng, 0, 3);
      var c = n * mean - a - b;
      return finish(base({
        check: "mean",
        operands: [a, b, c],
        scene: ["Fãs novos em 3 concertos: " + a + ", " + b + " e " + c],
        ask: "Qual é a média?",
        hint: "Soma os três números e divide por 3.",
        solution: "(" + a + " + " + b + " + " + c + ") ÷ 3 = " + mean
      }));
    }
    var pbase = pick(rng, [2, 5, 10]);
    var e1 = pick(rng, [2, 3]);
    var e2 = 1;
    return finish(base({
      check: "power",
      operands: [pbase, e1 + e2],
      scene: ["Mesma base: " + pbase + "^" + e1 + " × " + pbase + "^" + e2],
      ask: "Quanto vale o produto?",
      hint: "Multiplicar potências com a mesma base é somar os expoentes: " + e1 + " + " + e2 + ".",
      solution: pbase + "^" + (e1 + e2) + " = " + Math.pow(pbase, e1 + e2)
    }));
  }

  function grade7(rng, game) {
    var roll = rng();
    if (roll < 0.45) {
      var x = ri(rng, -12, 12);
      var y = ri(rng, -9, 15);
      if (x === 0 && y === 0) y = 4;
      var where = game === "cafe" ? "O saldo da caixa" : "O saldo dos fãs";
      return finish(base({
        check: "add",
        operands: [x, y],
        scene: [where + " está em " + numText(x), "Entram " + numText(y)],
        ask: "Qual fica o saldo?",
        hint: x < 0 ? "Se o saldo é negativo, andar para a direita na reta soma." : "Junta os dois números. O sinal do resultado segue o que pesa mais.",
        solution: numText(x) + " + (" + numText(y) + ") = " + numText(x + y)
      }));
    }
    var a = pick(rng, [2, 3, 4, 5]);
    var x0 = ri(rng, 2, 12);
    var b = ri(rng, 1, 9);
    var c = a * x0 + b;
    return finish(base({
      check: "eq",
      operands: [a, b, c],
      scene: ["Equação da tour", a + "x + " + b + " = " + c],
      ask: "Qual é o valor de x?",
      hint: "Tira " + b + " aos dois lados e depois divide por " + a + ".",
      solution: a + "x = " + (c - b) + ", logo x = " + x0
    }));
  }

  function grade8(rng, game) {
    var roll = rng();
    if (roll < 0.28) {
      var triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];
      var t = pick(rng, triples);
      return finish(base({
        check: "pythag",
        operands: [t[0], t[1]],
        unit: "m",
        scene: ["O palco é um retângulo de " + t[0] + " m por " + t[1] + " m"],
        ask: "Quantos metros mede a diagonal?",
        hint: "Pitágoras: a² + b² = c². Soma os quadrados e procura a raiz.",
        solution: t[0] + "² + " + t[1] + "² = " + (t[0] * t[0] + t[1] * t[1]) + ", a diagonal mede " + t[2] + " m"
      }));
    }
    if (roll < 0.52) {
      var coeff = pick(rng, [2, 3, 4, 5, 6]);
      var exp = pick(rng, [2, 3, 4]);
      return finish(base({
        check: "sci",
        operands: [coeff, exp],
        scene: ["Notação científica"],
        ask: "Quanto é " + coeff + " × 10^" + exp + "?",
        hint: "10^" + exp + " é 1 seguido de " + exp + " zeros. Multiplica por " + coeff + ".",
        solution: coeff + " × 10^" + exp + " = " + numText(coeff * Math.pow(10, exp))
      }));
    }
    if (roll < 0.75) {
      var gold = 1;
      var total = pick(rng, [4, 5, 6, 8]);
      var correct = gold + "/" + total;
      var wrongs = ["1/2", "1/3", total + "/" + gold, (total - gold) + "/" + total].filter(function (w) { return w !== correct; });
      var choices = [correct].concat(wrongs.slice(0, 3));
      var order = [];
      var pool = choices.slice();
      while (pool.length) order.push(pool.splice(ri(rng, 0, pool.length - 1), 1)[0]);
      return base({
        kind: "choice",
        check: "choice",
        operands: [gold, total],
        answer: order.indexOf(correct),
        choices: order,
        scene: ["No chapéu das palhetas há " + total + " papéis iguais", gold + (gold === 1 ? " é dourado" : " são dourados")],
        ask: "Qual é a probabilidade de saíres um dourado?",
        hint: "Casos favoráveis a dividir pelos casos possíveis.",
        solution: gold + " em " + total + ", ou seja " + correct
      });
    }
    var slope = pick(rng, [10, 15, 20, 25]);
    var fee = pick(rng, [5, 10, 20]);
    var shows = ri(rng, 2, 6);
    var fans = slope * shows + fee;
    return finish(base({
      check: "scale",
      operands: [slope, shows],
      scene: ["Fãs novos = " + slope + " × concertos + " + fee, "O " + fee + " é um bónus fixo do primeiro cartaz"],
      ask: "Sem contar o bónus fixo, quantos fãs vêm só dos " + shows + " concertos?",
      hint: "A parte que cresce com os concertos é " + slope + " × " + shows + ". O bónus não entra nesta pergunta.",
      solution: slope + " × " + shows + " = " + (slope * shows) + " (o total com bónus seria " + fans + ")"
    }));
  }

  function ensaioProblem(grade, tier, rng) {
    var games = ["cafe", "family", "tickets", "atelier"];
    return nullSpecial(pick(rng, games), grade, tier, rng);
  }

  function nullSpecial(game, grade, tier, rng) {
    if (game === "cafe") return cafeProblem(grade, tier, rng);
    if (game === "family") return familyProblem(grade, tier, rng);
    if (game === "tickets") return ticketsProblem(grade, tier, rng);
    return atelierProblem(grade, tier, rng);
  }

  function nextProblem(opts) {
    var rng = opts.rng || Math.random;
    var grade = Math.max(3, Math.min(8, opts.grade || 3));
    var tier = Math.max(0, Math.min(3, opts.tier | 0));
    var game = opts.game || "ensaio";
    var p = null;
    var chance = 0;
    if (game !== "rhythm" && grade >= 5) chance = grade >= 7 ? 0.4 : 0.32;
    if (chance && rng() < chance) p = specialProblem(grade, tier, rng, game);
    if (!p) {
      if (game === "cafe") p = cafeProblem(grade, tier, rng);
      else if (game === "family") p = familyProblem(grade, tier, rng);
      else if (game === "tickets") p = ticketsProblem(grade, tier, rng);
      else if (game === "atelier") p = atelierProblem(grade, tier, rng);
      else if (game === "rhythm") p = rhythmProblem(grade, tier, rng);
      else p = ensaioProblem(grade, tier, rng);
    }
    p.grade = grade;
    p.tier = tier;
    p.game = game;
    if (p.kind !== "choice" && p.check !== "choice") {
      var again = recompute(p);
      if (Math.abs(again - p.answer) > 1e-6) p.answer = again;
    }
    return p;
  }

  function isCorrect(p, input) {
    if (!p) return false;
    if (p.kind === "choice") return Number(input) === Number(p.answer);
    var n = parsePt(input);
    if (!isFinite(n)) return false;
    var tol = p.decimals ? 0.011 : 1e-6;
    return Math.abs(n - p.answer) <= tol;
  }

  var GAMES = [
    { id: "cafe", nome: "Café do Sofá", tag: "Trocos", vibe: "Um café com um sofá enorme. Os clientes pedem e tu fechas a conta, em euros." },
    { id: "family", nome: "Contas de Família", tag: "Orçamento", vibe: "Uma família barulhenta vai às compras. Tu seguras o orçamento." },
    { id: "tickets", nome: "Bilheteira", tag: "Lotação", vibe: "A sala enche. Filas, lugares e bilhetes passam por ti." },
    { id: "atelier", nome: "Atelier de Looks", tag: "Moda", vibe: "Montas o look do concerto sem estourar o orçamento." },
    { id: "rhythm", nome: "Batalha do Ritmo", tag: "Tabuada", vibe: "Ensaio de verão. A tabuada entra no compasso, e o compasso espera por ti." },
    { id: "ensaio", nome: "Ensaio livre", tag: "Mistura", vibe: "Contas sortidas e leves, no ano em que estás agora." }
  ];

  var GRADE_INFO = {
    3: { nome: "3.º ano", foco: "Somas, subtrações, tabuadas curtas e trocos em euros inteiros." },
    4: { nome: "4.º ano", foco: "Números maiores, multiplicar, dividir e preços com cêntimos." },
    5: { nome: "5.º ano", foco: "Frações de uma quantia, percentagens redondas e potências pequenas." },
    6: { nome: "6.º ano", foco: "Proporções, médias e potências da mesma base." },
    7: { nome: "7.º ano", foco: "Números inteiros no saldo e equações pequeninas com uma letra." },
    8: { nome: "8.º ano", foco: "Notação científica, diagonal do palco, probabilidade e a parte fixa de uma função afim." }
  };

  root.TourMath = {
    nextProblem: nextProblem,
    isCorrect: isCorrect,
    parsePt: parsePt,
    recompute: recompute,
    euroText: euroText,
    numText: numText,
    GAMES: GAMES,
    GRADE_INFO: GRADE_INFO
  };
})(typeof window !== "undefined" ? window : globalThis);
