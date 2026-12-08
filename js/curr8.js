/* 8.º ano · Aprendizagens Essenciais de Matemática */
(function () {
  "use strict";
  var C = window.TourCurr;
  function m(n) { return n < 0 ? "−" + Math.abs(n) : String(n); }
  function sg(n) { return n < 0 ? "(−" + Math.abs(n) + ")" : String(n); }
  function lin(a, b, v) {
    v = v || "x";
    var s = a === 1 ? v : a === -1 ? "−" + v : m(a) + v;
    if (b > 0) s += " + " + b; else if (b < 0) s += " − " + (-b);
    return s;
  }

  C.add(8, [
    /* ---------------- NÚMEROS ---------------- */
    { id: "n8-racionais", d: "N", t: "Multiplicar e dividir racionais; dízimas", base: ["n7-racionais"],
      learn: ["Regra dos sinais na multiplicação e na divisão: sinais <b>iguais</b> dão positivo, sinais <b>diferentes</b> dão negativo. (−3) × (−4) = 12; (−12) ÷ 4 = −3.",
        "Uma fração irredutível dá uma <b>dízima finita</b> se o denominador só tiver os fatores 2 e 5 (3/8 = 0,375). Senão dá uma <b>dízima infinita periódica</b>: 1/3 = 0,333… = 0,(3)."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 0 : 2);
        if (mode === 0) {
          var a = h.ri(-12, 12) || -3, b = h.ri(-9, 9) || 2;
          if (Math.random() < 0.5) return { ask: sg(a) + " × " + sg(b) + " = ?", answer: a * b, hint: "Sinais iguais: positivo. Diferentes: negativo.", steps: [Math.abs(a) + " × " + Math.abs(b) + " = " + Math.abs(a * b) + ".", "Sinal: " + (a * b >= 0 ? "+" : "−") + ". Resultado: " + m(a * b) + "."] };
          return { ask: sg(a * b) + " ÷ " + sg(b) + " = ?", answer: a, hint: "Divide os valores absolutos e aplica a regra dos sinais.", steps: [Math.abs(a * b) + " ÷ " + Math.abs(b) + " = " + Math.abs(a) + ".", "Resultado: " + m(a) + "."] };
        }
        if (mode === 1) {
          var f = h.pick([[3, 8, true], [2, 3, false], [7, 20, true], [5, 6, false], [1, 12, false], [9, 25, true], [4, 7, false], [11, 40, true]]);
          return h.mc(f[2] ? "Dízima finita" : "Dízima infinita periódica", [f[2] ? "Dízima infinita periódica" : "Dízima finita"], { ask: f[0] + "/" + f[1] + " dá uma dízima finita ou infinita periódica?", hint: "Decompõe o denominador " + f[1] + " em fatores primos. Só 2 e 5?", steps: [f[1] + " tem " + (f[2] ? "só fatores 2 e 5" : "outros fatores além de 2 e 5") + ".", f[2] ? "Finita: " + h.fmt(f[0] / f[1]) + "." : "Infinita periódica."] });
        }
        var x = h.ri(-20, 20) / 4, y = h.pick([-0.5, 0.5, -2, 2, 1.5, -1.5]);
        return { ask: "(" + h.fmt(x) + ") × (" + h.fmt(y) + ") = ?", answer: h.round(x * y, 4), hint: "Multiplica sem sinal e depois aplica a regra dos sinais.", steps: ["= " + h.fmt(h.round(x * y, 4)) + "."] };
      } },

    { id: "n8-potencias", d: "N", t: "Potências de expoente inteiro (zero e negativo)", base: ["n6-potencias"],
      learn: ["Qualquer número (diferente de 0) elevado a 0 dá 1: 7<sup>0</sup> = 1.",
        "Expoente negativo quer dizer inverso: 2<sup>−3</sup> = 1/2<sup>3</sup> = 1/8. (2/3)<sup>−2</sup> = (3/2)<sup>2</sup> = 9/4.",
        "As regras de sempre continuam: a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup>; a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup>; (a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup>."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        var b = h.ri(2, 6);
        if (mode === 0) { var e = h.ri(1, 3); return { kind: "frac", answer: [1, Math.pow(b, e)], ask: b + "<sup>−" + e + "</sup> = ? (fração)", hint: "Expoente negativo: inverso.", steps: [b + "<sup>−" + e + "</sup> = 1/" + b + "<sup>" + e + "</sup> = 1/" + Math.pow(b, e) + "."] }; }
        if (mode === 1) { var bb = h.ri(2, 50); return { ask: m(bb) + "<sup>0</sup> = ?", answer: 1, hint: "Qualquer número diferente de zero elevado a 0 dá 1.", steps: ["= 1."] }; }
        if (mode === 2) { var p = h.ri(-5, 6), q = h.ri(-5, 6); return { ask: b + "<sup>" + m(p) + "</sup> × " + b + "<sup>" + m(q) + "</sup> = " + b + "<sup>?</sup>", answer: p + q, hint: "Mesma base: soma os expoentes (com os sinais).", steps: [m(p) + " + " + sg(q) + " = " + m(p + q) + "."] }; }
        var r = h.ri(2, 4), s = h.ri(-3, 4) || 2;
        return { ask: "(" + b + "<sup>" + r + "</sup>)<sup>" + m(s) + "</sup> = " + b + "<sup>?</sup>", answer: r * s, hint: "Potência de potência: multiplica os expoentes.", steps: [r + " × " + sg(s) + " = " + m(r * s) + "."] };
      } },

    { id: "n8-raiz", d: "N", t: "Raiz quadrada e quadrados perfeitos", base: ["n5-potencias"],
      learn: ["A <b>raiz quadrada</b> de 49 é 7, porque 7<sup>2</sup> = 49. Escreve-se √49 = 7.",
        "Quadrados perfeitos até 144: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.",
        "Se o número não é quadrado perfeito, enquadra-se: √50 está entre 7 e 8, porque 49 &lt; 50 &lt; 64."],
      gen: function (h, tier) {
        if (tier === 0 || Math.random() < 0.4) { var r = h.ri(1, 12); return { ask: "√" + r * r + " = ?", answer: r, hint: "Que número vezes ele próprio dá " + r * r + "?", steps: [r + " × " + r + " = " + r * r + ".", "√" + r * r + " = " + r + "."] }; }
        var n = h.ri(3, 15), k = n * n + h.ri(1, 2 * n);
        if (Math.random() < 0.5) return { ask: "√" + k + " está entre que dois inteiros consecutivos? Escreve o menor.", answer: n, hint: "Procura os quadrados perfeitos antes e depois de " + k + ".", steps: [n * n + " &lt; " + k + " &lt; " + (n + 1) * (n + 1) + ".", "Entre " + n + " e " + (n + 1) + "."] };
        var A = h.ri(2, 15);
        return { ask: "Um quadrado tem área " + A * A + " m². Quanto mede o lado?", answer: A, unit: "m", hint: "O lado é a raiz quadrada da área.", steps: ["√" + A * A + " = " + A + " m."] };
      } },

    { id: "n8-notacao", d: "N", t: "Notação científica", base: ["n8-potencias", "n4-x10"],
      learn: ["Em notação científica, um número escreve-se como <b>a × 10<sup>n</sup></b>, com 1 ≤ a &lt; 10 e n inteiro.",
        "300 000 = 3 × 10<sup>5</sup>. 0,0042 = 4,2 × 10<sup>−3</sup>.",
        "Para multiplicar: (2 × 10<sup>3</sup>) × (4 × 10<sup>5</sup>) = 8 × 10<sup>8</sup>."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 0 : 2);
        if (mode === 0) {
          var a = h.pick([1.2, 2.5, 3, 4.7, 6.02, 7.5, 8.1, 9]), n = h.ri(2, 8), neg = tier >= 1 && Math.random() < 0.5;
          var val = neg ? a / Math.pow(10, n) : a * Math.pow(10, n);
          return { ask: (neg ? h.fmt(h.round(val, 12)) : h.fmt(val)) + " = " + h.fmt(a) + " × 10<sup>?</sup>", answer: neg ? -n : n, hint: "Conta quantas casas a vírgula anda até ficar " + h.fmt(a) + ".", steps: ["A vírgula anda " + n + " casas para a " + (neg ? "direita" : "esquerda") + ".", "Expoente: " + m(neg ? -n : n) + "."] };
        }
        if (mode === 1) {
          var x = h.ri(1, 4), y = h.ri(1, 2), p = h.ri(2, 6), q = h.ri(-3, 6);
          var prod = x * y, ex = p + q;
          return { ask: "(" + x + " × 10<sup>" + p + "</sup>) × (" + y + " × 10<sup>" + m(q) + "</sup>) = " + prod + " × 10<sup>?</sup>", answer: ex, hint: "Multiplica " + x + " × " + y + " e soma os expoentes.", steps: [x + " × " + y + " = " + prod + ".", p + " + " + sg(q) + " = " + m(ex) + "."] };
        }
        var e1 = h.ri(2, 8), e2 = e1 + h.pick([-1, 1, 2]), c1 = h.pick([2, 5, 9]), c2 = h.pick([3, 7, 1.5]);
        var v1 = c1 * Math.pow(10, e1), v2 = c2 * Math.pow(10, e2);
        var big = v1 > v2 ? h.fmt(c1) + " × 10<sup>" + e1 + "</sup>" : h.fmt(c2) + " × 10<sup>" + e2 + "</sup>";
        return h.mc(big, [v1 > v2 ? h.fmt(c2) + " × 10<sup>" + e2 + "</sup>" : h.fmt(c1) + " × 10<sup>" + e1 + "</sup>", "São iguais"], { ask: "Qual é maior: " + h.fmt(c1) + " × 10<sup>" + e1 + "</sup> ou " + h.fmt(c2) + " × 10<sup>" + e2 + "</sup>?", hint: "Compara primeiro os expoentes.", steps: [e1 === e2 ? "Expoentes iguais: compara os números." : "O expoente maior manda.", "Maior: " + big + "."] });
      } },

    /* ---------------- ÁLGEBRA ---------------- */
    { id: "a8-afim", d: "A", t: "Função afim: f(x) = ax + b", base: ["a7-funcoes"],
      learn: ["Uma <b>função afim</b> tem expressão f(x) = ax + b. O gráfico é uma reta.",
        "O <b>a</b> é o <b>declive</b>: quanto sobe (ou desce, se for negativo) a reta quando x aumenta 1. O <b>b</b> é a <b>ordenada na origem</b>: onde a reta corta o eixo dos y.",
        "Se b = 0, é <b>linear</b> (proporcionalidade direta). Se a = 0, é <b>constante</b>."],
      gen: function (h, tier) {
        var a = h.pick([-3, -2, -1, 1, 2, 3]), b = h.ri(-3, 4);
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        if (mode === 0) { var x = h.ri(-4, 5); return { ask: "f(x) = " + lin(a, b) + ". Calcula f(" + m(x) + ").", answer: a * x + b, hint: "Substitui x por " + m(x) + ".", steps: [m(a) + " × " + sg(x) + (b >= 0 ? " + " + b : " − " + -b) + " = " + m(a * x + b) + "."] }; }
        if (mode === 1) {
          var ask = h.pick(["declive", "ordenada na origem"]);
          return { ask: "Na função f(x) = " + lin(a, b) + ", qual é " + (ask === "declive" ? "o declive" : "a ordenada na origem") + "?", answer: ask === "declive" ? a : b, hint: "f(x) = ax + b: a é o declive, b é a ordenada na origem.", steps: ["a = " + m(a) + ", b = " + m(b) + "."] };
        }
        if (mode === 2) {
          var x0 = -8, x1 = 8;
          var seg = [x0, a * x0 + b, x1, a * x1 + b];
          return { svg: h.plane([{ x: 0, y: b, l: "" }, { x: 1, y: a + b, l: "" }], { min: -6, max: 6, segs: [seg] }), ask: "Observa a reta. Qual é o declive?", answer: a, hint: "Vê quanto sobe ou desce de x = 0 para x = 1.", steps: ["Em x = 0, y = " + m(b) + ". Em x = 1, y = " + m(a + b) + ".", "Declive: " + m(a + b) + " − " + sg(b) + " = " + m(a) + "."] };
        }
        var c = h.pick([["f(x) = 3x", "Linear"], ["f(x) = 5", "Constante"], ["f(x) = 2x + 1", "Afim (não linear)"], ["f(x) = −x", "Linear"], ["f(x) = −4", "Constante"], ["f(x) = −2x + 3", "Afim (não linear)"]]);
        return h.mc(c[1], ["Linear", "Constante", "Afim (não linear)"].filter(function (z) { return z !== c[1]; }), { ask: "Classifica a função " + c[0] + ".", hint: "b = 0: linear. a = 0: constante.", steps: [c[1] + "."] });
      } },

    { id: "a8-polinomios", d: "A", t: "Monómios e polinómios: valor, soma e produto", base: ["a6-expr2"],
      learn: ["Um <b>monómio</b> é um número a multiplicar por letras: 3x<sup>2</sup>. Um <b>polinómio</b> é uma soma de monómios: 2x<sup>2</sup> − 5x + 1.",
        "Para somar, junta os <b>termos semelhantes</b> (com a mesma parte literal): 3x + 5x = 8x.",
        "Para multiplicar, usa a propriedade distributiva: 2x(x + 3) = 2x<sup>2</sup> + 6x; (x + 2)(x + 3) = x<sup>2</sup> + 5x + 6."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        if (mode === 0) { var a = h.ri(1, 4), b = h.ri(-6, 6), c = h.ri(-5, 5), x = h.ri(-3, 3); return { ask: "Qual é o valor de " + (a === 1 ? "" : a) + "x<sup>2</sup> " + (b >= 0 ? "+ " + b : "− " + -b) + "x " + (c >= 0 ? "+ " + c : "− " + -c) + " para x = " + m(x) + "?", answer: a * x * x + b * x + c, hint: "Substitui x e faz a potência primeiro.", steps: ["x<sup>2</sup> = " + x * x + ".", a + " × " + x * x + " + " + sg(b) + " × " + sg(x) + " + " + sg(c) + " = " + m(a * x * x + b * x + c) + "."] }; }
        if (mode === 1) {
          var p = h.ri(1, 9), q = h.ri(1, 9), r = h.ri(1, 9), s = h.ri(1, 9);
          var right = (p + r) + "x + " + (q + s);
          return h.mc(right, [(p + r) + "x " + (q - s >= 0 ? "+ " + (q - s) : "− " + (s - q)), (p * r) + "x + " + (q + s), (p + q + r + s) + "x"], { ask: "Simplifica: (" + p + "x + " + q + ") + (" + r + "x + " + s + ")", hint: "Junta os x com os x e os números com os números.", steps: [p + "x + " + r + "x = " + (p + r) + "x.", q + " + " + s + " = " + (q + s) + ".", right + "."] });
        }
        if (mode === 2) {
          var k = h.ri(2, 5), u = h.ri(1, 7);
          var r2 = k + "x<sup>2</sup> + " + k * u + "x";
          var ux = u === 1 ? "x" : u + "x";
          return h.mc(r2, [k + "x<sup>2</sup> + " + ux, k + "x + " + k * u, (k + 1) + "x<sup>2</sup> + " + ux], { ask: "Desenvolve: " + k + "x(x + " + u + ")", hint: "Multiplica " + k + "x por cada termo do parêntese.", steps: [k + "x × x = " + k + "x<sup>2</sup>.", k + "x × " + u + " = " + k * u + "x."] });
        }
        var e = h.ri(1, 6), f = h.ri(1, 6);
        var r3 = "x<sup>2</sup> + " + (e + f) + "x + " + e * f;
        return h.mc(r3, ["x<sup>2</sup> + " + e * f + "x + " + (e + f), "x<sup>2</sup> + " + e * f, "2x + " + (e + f)], { ask: "Desenvolve: (x + " + e + ")(x + " + f + ")", hint: "Cada termo do primeiro parêntese multiplica cada termo do segundo.", steps: ["x × x = x<sup>2</sup>; x × " + f + " + " + e + " × x = " + (e + f) + "x; " + e + " × " + f + " = " + e * f + ".", r3 + "."] });
      } },

    { id: "a8-equacoes", d: "A", t: "Equações com parênteses e denominadores", base: ["a7-equacoes"],
      learn: ["Com <b>parênteses</b>, desembaraça primeiro: 3(x − 2) = 12 → 3x − 6 = 12 → 3x = 18 → x = 6.",
        "Com <b>denominadores</b>, multiplica tudo pelo m.m.c. dos denominadores: x/2 + x/3 = 5 → 3x + 2x = 30 → x = 6.",
        "Atenção ao sinal menos antes de um parêntese: −(x − 4) = −x + 4."],
      gen: function (h, tier) {
        var x = h.ri(-6, 10), mode = h.ri(0, tier === 0 ? 0 : 2);
        if (mode === 0) { var a = h.ri(2, 6), b = h.ri(-6, 6) || 2, c = h.ri(-8, 8); return { ask: "Resolve: " + a + "(x " + (b >= 0 ? "+ " + b : "− " + -b) + ") " + (c >= 0 ? "+ " + c : "− " + -c) + " = " + m(a * (x + b) + c), answer: x, hint: "Desembaraça o parêntese: " + a + "x " + (a * b >= 0 ? "+ " : "− ") + Math.abs(a * b) + ".", steps: [a + "x " + (a * b >= 0 ? "+ " : "− ") + Math.abs(a * b) + (c >= 0 ? " + " : " − ") + Math.abs(c) + " = " + m(a * (x + b) + c) + ".", a + "x = " + m(a * x) + ".", "x = " + m(x) + "."] }; }
        if (mode === 1) {
          var d1 = h.pick([2, 3, 4]), d2 = h.pick([3, 4, 5, 6].filter(function (v) { return v !== d1; })), L = h.lcm(d1, d2);
          var xx = L * h.ri(-2, 3) || L;
          var rhs = xx / d1 + xx / d2;
          return { ask: "Resolve: x/" + d1 + " + x/" + d2 + " = " + m(rhs), answer: xx, hint: "Multiplica tudo por " + L + " (m.m.c. de " + d1 + " e " + d2 + ").", steps: ["× " + L + ": " + L / d1 + "x + " + L / d2 + "x = " + m(rhs * L) + ".", (L / d1 + L / d2) + "x = " + m(rhs * L) + ".", "x = " + m(xx) + "."] };
        }
        var k = h.ri(2, 5), e = h.ri(1, 9);
        var rhs2 = 2 * x - (x - e);
        return { ask: "Resolve: 2x − (x − " + e + ") = " + m(rhs2), answer: x, hint: "O menos antes do parêntese troca os sinais: −x + " + e + ".", steps: ["2x − x + " + e + " = " + m(rhs2) + ".", "x = " + m(rhs2) + " − " + e + " = " + m(x) + "."] };
      } },

    { id: "a8-literais", d: "A", t: "Equações literais (fórmulas)", base: ["a8-equacoes"],
      learn: ["Uma equação literal tem várias letras. Resolver “em ordem a” uma letra é isolá-la.",
        "Exemplo: v = d/t, em ordem a d, dá d = v × t. A área A = b × h / 2 em ordem a h dá h = 2A / b."],
      gen: function (h, tier) {
        var f = h.pick([
          ["v = d/t", "d", "d = v × t", ["d = v/t", "d = t/v", "d = v + t"]],
          ["v = d/t", "t", "t = d/v", ["t = d × v", "t = v/d", "t = d − v"]],
          ["A = b × h", "h", "h = A/b", ["h = A × b", "h = b/A", "h = A − b"]],
          ["P = 2c + 2l", "c", "c = (P − 2l)/2", ["c = P − 2l", "c = P/2 − l/2", "c = (P + 2l)/2"]],
          ["A = b × h / 2", "h", "h = 2A/b", ["h = A/(2b)", "h = A × b / 2", "h = 2b/A"]],
          ["y = 3x + 2", "x", "x = (y − 2)/3", ["x = y/3 − 2", "x = (y + 2)/3", "x = 3y − 2"]]
        ]);
        if (tier >= 1 && Math.random() < 0.5) {
          var vv = h.ri(2, 9) * 10, tt = h.ri(2, 5);
          return { ask: "Usando v = d/t: um carro anda a " + vv + " km/h durante " + tt + " h. Que distância percorre?", answer: vv * tt, unit: "km", hint: "Resolve em ordem a d: d = v × t.", steps: ["d = " + vv + " × " + tt + " = " + vv * tt + " km."] };
        }
        return h.mc(f[2], f[3], { ask: "Resolve " + f[0] + " em ordem a " + f[1] + ".", hint: "Faz as operações inversas até " + f[1] + " ficar sozinho.", steps: [f[2] + "."] });
      } },

    { id: "a8-sistemas", d: "A", t: "Sistemas de duas equações", base: ["a8-equacoes", "a8-afim"],
      learn: ["Um <b>sistema</b> são duas equações que têm de ser verdadeiras ao mesmo tempo. A solução é um par (x, y).",
        "<b>Método de substituição</b>: isola uma letra numa equação e substitui na outra. Ex.: x + y = 10 e x − y = 4 → x = 4 + y → (4 + y) + y = 10 → y = 3, x = 7.",
        "Graficamente, a solução é o ponto onde as duas retas se cruzam. Se as retas forem paralelas (mesmo declive), não há solução."],
      gen: function (h, tier) {
        var x = h.ri(-4, 8), y = h.ri(-4, 8);
        if (tier === 2 && Math.random() < 0.3) {
          var c = h.pick([["y = 2x + 1 e y = 2x − 3", "Nenhuma (impossível)"], ["y = x + 4 e y = −x + 2", "Uma (possível e determinado)"], ["y = 3x e 2y = 6x", "Infinitas (indeterminado)"]]);
          return h.mc(c[1], ["Nenhuma (impossível)", "Uma (possível e determinado)", "Infinitas (indeterminado)"].filter(function (z) { return z !== c[1]; }), { ask: "Quantas soluções tem o sistema " + c[0] + "?", hint: "Compara os declives e as ordenadas na origem.", steps: [c[1] + "."] });
        }
        if (tier === 0) {
          var s = x + y, d = x - y;
          return { kind: "pair", answer: [x, y], ask: "Resolve o sistema: x + y = " + m(s) + " e x − y = " + m(d) + ".", hint: "Soma as duas equações: os y desaparecem.", steps: ["Somando: 2x = " + m(s + d) + ", x = " + m(x) + ".", "y = " + m(s) + " − " + sg(x) + " = " + m(y) + "."] };
        }
        var a = h.ri(1, 3), b = h.ri(1, 3), c2 = h.ri(1, 3), d2 = h.ri(-3, -1);
        var e = a * x + b * y, f = c2 * x + d2 * y;
        return { kind: "pair", answer: [x, y], ask: "Resolve o sistema: " + (a === 1 ? "" : a) + "x + " + (b === 1 ? "" : b) + "y = " + m(e) + " e " + (c2 === 1 ? "" : c2) + "x − " + (d2 === -1 ? "" : -d2) + "y = " + m(f) + ".", hint: "Isola x (ou y) numa das equações e substitui na outra.", steps: ["Por substituição chega-se a x = " + m(x) + ".", "Substituindo, y = " + m(y) + ".", "Confirma: " + a + " × " + sg(x) + " + " + b + " × " + sg(y) + " = " + m(e) + "."] };
      } },

    /* ---------------- DADOS ---------------- */
    { id: "d8-quartis", d: "D", t: "Quartis e diagrama de extremos e quartis", base: ["d7-medidas"],
      learn: ["Os <b>quartis</b> dividem os dados ordenados em 4 partes com o mesmo número de dados. O Q2 é a <b>mediana</b>; o Q1 é a mediana da metade de baixo e o Q3 a mediana da metade de cima.",
        "A <b>amplitude interquartil</b> é Q3 − Q1: mostra onde estão os 50% do meio.",
        "No <b>diagrama de extremos e quartis</b> (caixa de bigodes), a caixa vai de Q1 a Q3 e os bigodes até ao mínimo e ao máximo.",
        "A mediana e a amplitude interquartil quase não mudam com valores atípicos; a média e a amplitude mudam muito."],
      gen: function (h, tier) {
        var n = h.pick([7, 8, 9, 11]), vals = [];
        for (var i = 0; i < n; i++) vals.push(h.ri(2, 30));
        var s = vals.slice().sort(function (a, b) { return a - b; });
        function med(arr) { var k = arr.length; return k % 2 ? arr[(k - 1) / 2] : (arr[k / 2 - 1] + arr[k / 2]) / 2; }
        var lower = s.slice(0, Math.floor(n / 2)), upper = s.slice(Math.ceil(n / 2));
        var q1 = med(lower), q2 = med(s), q3 = med(upper);
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        if (mode === 0) return { ask: "Dados ordenados: " + s.join(", ") + ". Qual é o Q2 (mediana)?", answer: q2, hint: "É o valor do meio.", steps: ["Q2 = " + h.fmt(q2) + "."] };
        if (mode === 1) return { ask: "Dados ordenados: " + s.join(", ") + ". Qual é o Q1?", answer: q1, hint: "É a mediana da metade de baixo: " + lower.join(", ") + ".", steps: ["Metade de baixo: " + lower.join(", ") + ".", "Q1 = " + h.fmt(q1) + "."] };
        if (mode === 2) return { ask: "Dados ordenados: " + s.join(", ") + ". Qual é a amplitude interquartil?", answer: q3 - q1, hint: "Q3 − Q1.", steps: ["Q1 = " + h.fmt(q1) + ", Q3 = " + h.fmt(q3) + ".", "Q3 − Q1 = " + h.fmt(q3 - q1) + "."] };
        return h.mc("A mediana", ["A média", "A amplitude"], { ask: "Junta-se um valor atípico muito grande aos dados. Qual destas medidas é a mais resistente (muda menos)?", hint: "Qual depende só da ordem, e não do tamanho dos valores?", steps: ["A mediana depende só da posição.", "É a mais resistente."] });
      } },

    { id: "d8-prob", d: "D", t: "Probabilidade: espaço amostral, tabelas e regra de Laplace", base: ["d7-prob"],
      learn: ["Numa <b>experiência aleatória</b>, o <b>espaço amostral</b> é o conjunto de todos os resultados possíveis.",
        "<b>Regra de Laplace</b>: se os resultados são equiprováveis, P(A) = casos favoráveis ÷ casos possíveis.",
        "Com dois dados, uma <b>tabela de dupla entrada</b> mostra os 36 resultados possíveis. P(soma 7) = 6/36 = 1/6.",
        "A soma das probabilidades de todos os resultados é 1."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        if (mode === 0) { var k = h.ri(2, 12); var fav = 6 - Math.abs(7 - k); var g = h.gcd(fav, 36); return { kind: "frac", answer: [fav / g, 36 / g], ask: "Lançam-se dois dados e somam-se os pontos. Qual é a probabilidade de a soma ser " + k + "?", hint: "Há 36 resultados. Conta os pares que somam " + k + ".", steps: ["Pares que somam " + k + ": " + fav + ".", "P = " + fav + "/36" + (g > 1 ? " = " + fav / g + "/" + 36 / g : "") + "."] }; }
        if (mode === 1) { var c = h.pick([["uma moeda e um dado", 12], ["duas moedas", 4], ["dois dados", 36], ["três moedas", 8]]); return { ask: "Quantos elementos tem o espaço amostral de lançar " + c[0] + "?", answer: c[1], hint: "Multiplica o número de resultados de cada um.", steps: ["= " + c[1] + "."] }; }
        if (mode === 2) {
          var p = h.pick([[0.2, 0.35], [0.1, 0.45], [0.25, 0.25], [0.3, 0.3]]);
          return { ask: "Uma roleta tem três cores. P(azul) = " + h.fmt(p[0]) + " e P(vermelho) = " + h.fmt(p[1]) + ". Qual é P(verde)?", answer: h.round(1 - p[0] - p[1], 4), hint: "As probabilidades somam 1.", steps: ["1 − " + h.fmt(p[0]) + " − " + h.fmt(p[1]) + " = " + h.fmt(h.round(1 - p[0] - p[1], 4)) + "."] };
        }
        var tot = h.pick([100, 200, 500]), fv = h.ri(1, 9) * tot / 20;
        return { ask: "Numa simulação com " + tot + " lançamentos de um pionés, caiu de bico para cima " + fv + " vezes. Qual é a probabilidade estimada (em decimal)?", answer: fv / tot, hint: "Probabilidade frequencista = frequência relativa.", steps: [fv + " ÷ " + tot + " = " + h.fmt(fv / tot) + "."] };
      } },

    /* ---------------- GEOMETRIA ---------------- */
    { id: "g8-pitagoras", d: "G", t: "Teorema de Pitágoras", base: ["n8-raiz", "g5-triangulos"],
      learn: ["Num triângulo <b>retângulo</b>, o lado oposto ao ângulo reto é a <b>hipotenusa</b> (o maior). Os outros são os <b>catetos</b>.",
        "<b>Teorema de Pitágoras</b>: hipotenusa<sup>2</sup> = cateto<sup>2</sup> + cateto<sup>2</sup>. Com catetos 3 e 4: h<sup>2</sup> = 9 + 16 = 25, h = 5.",
        "Também serve ao contrário: se a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>, o triângulo é retângulo."],
      fig: function (h) { return h.triangle(4, 3, 5, ["4", "3", "5"]); },
      gen: function (h, tier) {
        var t = h.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20], [20, 21, 29]]);
        var mode = h.ri(0, tier === 0 ? 0 : 2);
        if (mode === 0) return { svg: h.triangle(t[0], t[1], t[2], [t[0] + " cm", t[1] + " cm", "?"]), ask: "Os catetos medem " + t[0] + " cm e " + t[1] + " cm. Quanto mede a hipotenusa?", answer: t[2], unit: "cm", hint: "h<sup>2</sup> = " + t[0] + "<sup>2</sup> + " + t[1] + "<sup>2</sup>.", steps: [t[0] * t[0] + " + " + t[1] * t[1] + " = " + t[2] * t[2] + ".", "h = √" + t[2] * t[2] + " = " + t[2] + " cm."] };
        if (mode === 1) return { svg: h.triangle(t[0], t[1], t[2], [t[0] + " cm", "?", t[2] + " cm"]), ask: "A hipotenusa mede " + t[2] + " cm e um cateto " + t[0] + " cm. Quanto mede o outro cateto?", answer: t[1], unit: "cm", hint: "cateto<sup>2</sup> = hipotenusa<sup>2</sup> − outro cateto<sup>2</sup>.", steps: [t[2] * t[2] + " − " + t[0] * t[0] + " = " + t[1] * t[1] + ".", "√" + t[1] * t[1] + " = " + t[1] + " cm."] };
        var ok = Math.random() < 0.5, c = ok ? t[2] : t[2] + 1;
        return h.mc(ok ? "Sim" : "Não", [ok ? "Não" : "Sim"], { ask: "Um triângulo tem lados " + t[0] + ", " + t[1] + " e " + c + " cm. É retângulo?", hint: "Vê se " + t[0] + "<sup>2</sup> + " + t[1] + "<sup>2</sup> = " + c + "<sup>2</sup>.", steps: [t[0] * t[0] + " + " + t[1] * t[1] + " = " + (t[0] * t[0] + t[1] * t[1]) + " e " + c + "<sup>2</sup> = " + c * c + ".", ok ? "Iguais: é retângulo." : "Diferentes: não é retângulo."] });
      } },

    { id: "g8-area-solidos", d: "G", t: "Área da superfície de sólidos", base: ["g5-areas", "g6-circulo"],
      learn: ["A área da superfície é a soma das áreas de todas as faces (pensa na planificação).",
        "Cubo de aresta a: 6a<sup>2</sup>. Paralelepípedo: 2(cl + ca + la).",
        "Cilindro: 2 círculos + um retângulo enrolado: 2πr<sup>2</sup> + 2πr × h.",
        "Pirâmide quadrangular regular: base + 4 triângulos."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        if (mode === 0) { var a = h.ri(2, 10); return { ask: "Qual é a área da superfície de um cubo com " + a + " cm de aresta?", answer: 6 * a * a, unit: "cm²", hint: "6 faces quadradas iguais.", steps: ["Uma face: " + a * a + " cm².", "6 × " + a * a + " = " + 6 * a * a + " cm²."] }; }
        if (mode === 1) { var c = h.ri(2, 9), l = h.ri(2, 8), al = h.ri(2, 8); var A = 2 * (c * l + c * al + l * al); return { ask: "Qual é a área da superfície de uma caixa com " + c + " × " + l + " × " + al + " cm?", answer: A, unit: "cm²", hint: "Há 3 pares de faces iguais.", steps: ["2 × (" + c * l + " + " + c * al + " + " + l * al + ") = " + A + " cm²."] }; }
        if (mode === 2) { var r = h.ri(1, 5), hh = h.ri(2, 10); var S = h.round(2 * 3.14 * r * r + 2 * 3.14 * r * hh, 2); return { ask: "Qual é a área da superfície de um cilindro com raio " + r + " cm e altura " + hh + " cm? (π ≈ 3,14)", answer: S, unit: "cm²", tol: 0.011, hint: "2 bases (π r<sup>2</sup>) + lateral (2π r × h).", steps: ["Bases: 2 × 3,14 × " + r * r + " = " + h.fmt(h.round(2 * 3.14 * r * r, 2)) + ".", "Lateral: 2 × 3,14 × " + r + " × " + hh + " = " + h.fmt(h.round(2 * 3.14 * r * hh, 2)) + ".", "Total: " + h.fmt(S) + " cm²."] }; }
        var b = h.ri(2, 10) * 2, ap = h.ri(3, 12);
        return { ask: "Uma pirâmide quadrangular regular tem base com " + b + " cm de lado e cada face triangular tem altura " + ap + " cm. Qual é a área da superfície?", answer: b * b + 4 * b * ap / 2, unit: "cm²", hint: "Base + 4 triângulos (base × altura ÷ 2).", steps: ["Base: " + b * b + ".", "Triângulos: 4 × " + b + " × " + ap + " ÷ 2 = " + 2 * b * ap + ".", "Total: " + (b * b + 2 * b * ap) + " cm²."] };
      } },

    { id: "g8-volumes", d: "G", t: "Volume de prismas, pirâmides, cones e esferas", base: ["g6-volumes"],
      learn: ["Prisma e cilindro: V = área da base × altura.",
        "Pirâmide e cone: V = <b>área da base × altura ÷ 3</b> (um terço do prisma ou cilindro com a mesma base e altura).",
        "Esfera: V = 4/3 × π × r<sup>3</sup>."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        if (mode === 0) { var Ab = h.ri(4, 30), hh = h.ri(2, 10); return { ask: "Um prisma tem base com " + Ab + " cm² de área e altura " + hh + " cm. Qual é o volume?", answer: Ab * hh, unit: "cm³", hint: "Área da base × altura.", steps: [Ab + " × " + hh + " = " + Ab * hh + " cm³."] }; }
        if (mode === 1) { var l = h.ri(2, 9), a = h.ri(1, 4) * 3; return { ask: "Uma pirâmide quadrangular tem base com " + l + " cm de lado e altura " + a + " cm. Qual é o volume?", answer: l * l * a / 3, unit: "cm³", hint: "Área da base × altura ÷ 3.", steps: ["Base: " + l * l + " cm².", l * l + " × " + a + " ÷ 3 = " + l * l * a / 3 + " cm³."] }; }
        if (mode === 2) { var r = h.ri(1, 6), ch = h.ri(1, 4) * 3; return { ask: "Um cone tem raio " + r + " cm e altura " + ch + " cm. Qual é o volume? (π ≈ 3,14)", answer: h.round(3.14 * r * r * ch / 3, 2), unit: "cm³", tol: 0.011, hint: "π r<sup>2</sup> × altura ÷ 3.", steps: ["3,14 × " + r * r + " × " + ch + " ÷ 3 = " + h.fmt(h.round(3.14 * r * r * ch / 3, 2)) + " cm³."] }; }
        var rr = h.pick([3, 6, 9]);
        return { ask: "Qual é o volume de uma esfera com " + rr + " cm de raio? (π ≈ 3,14)", answer: h.round(4 / 3 * 3.14 * rr * rr * rr, 2), unit: "cm³", tol: 0.011, hint: "4/3 × π × r<sup>3</sup>.", steps: ["r<sup>3</sup> = " + rr * rr * rr + ".", "4/3 × 3,14 × " + rr * rr * rr + " = " + h.fmt(h.round(4 / 3 * 3.14 * rr * rr * rr, 2)) + " cm³."] };
      } },

    { id: "g8-poliedros", d: "G", t: "Poliedros regulares e relação de Euler", base: ["g5-poliedros"],
      learn: ["Num poliedro <b>regular</b>, todas as faces são polígonos regulares iguais e em cada vértice juntam-se o mesmo número de faces. Só existem 5: tetraedro, cubo, octaedro, dodecaedro e icosaedro.",
        "<b>Relação de Euler</b>: Faces + Vértices = Arestas + 2. O cubo: 6 + 8 = 12 + 2."],
      gen: function (h, tier) {
        var p = h.pick([["tetraedro", 4, 4, 6], ["cubo", 6, 8, 12], ["octaedro", 8, 6, 12], ["dodecaedro", 12, 20, 30], ["icosaedro", 20, 12, 30], ["prisma pentagonal", 7, 10, 15], ["pirâmide hexagonal", 7, 7, 12]]);
        if (Math.random() < 0.6) {
          var miss = h.ri(0, 2), nm = ["faces", "vértices", "arestas"];
          var known = [0, 1, 2].filter(function (i) { return i !== miss; }).map(function (i) { return p[i + 1] + " " + nm[i]; }).join(" e ");
          return { ask: "Um poliedro (" + p[0] + ") tem " + known + ". Usando a relação de Euler, " + (miss === 1 ? "quantos " : "quantas ") + nm[miss] + " tem?", answer: p[miss + 1], hint: "F + V = A + 2.", steps: ["F + V = A + 2.", nm[miss] + ": " + p[miss + 1] + "."] };
        }
        var q = h.pick([["Quantos poliedros regulares existem?", "5", ["4", "6", "Infinitos"]], ["Que faces tem o icosaedro?", "Triângulos equiláteros", ["Quadrados", "Pentágonos regulares", "Hexágonos regulares"]], ["Que faces tem o dodecaedro?", "Pentágonos regulares", ["Triângulos equiláteros", "Quadrados", "Hexágonos regulares"]], ["Um prisma hexagonal é um poliedro regular?", "Não", ["Sim"]]]);
        return h.mc(q[1], q[2], { ask: q[0], hint: "Os 5: tetraedro, cubo, octaedro, dodecaedro, icosaedro.", steps: [q[1] + "."] });
      } },

    { id: "g8-translacao", d: "G", t: "Translações, vetores e simetrias", base: ["g6-rotacao"],
      learn: ["Uma <b>translação</b> desloca todos os pontos da mesma maneira, segundo um <b>vetor</b>. O vetor (3, −2) anda 3 para a direita e 2 para baixo.",
        "Fazer uma translação e depois outra é o mesmo que fazer uma só, com a soma dos vetores: (3, −2) + (1, 4) = (4, 2).",
        "A <b>reflexão deslizante</b> é uma reflexão seguida de uma translação paralela ao eixo (como pegadas na areia)."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 0 : 2);
        var x = h.ri(-4, 4), y = h.ri(-4, 4), u = h.ri(-4, 4) || 2, v = h.ri(-4, 4);
        if (mode === 0) return { kind: "pair", labels: ["x", "y"], answer: [x + u, y + v], svg: h.plane([{ x: x, y: y, l: "P" }], { min: -8, max: 8 }), ask: "Aplica ao ponto P(" + m(x) + ", " + m(y) + ") a translação de vetor (" + m(u) + ", " + m(v) + "). Quais são as coordenadas da imagem?", hint: "Soma o vetor às coordenadas.", steps: ["x: " + m(x) + " + " + sg(u) + " = " + m(x + u) + ".", "y: " + m(y) + " + " + sg(v) + " = " + m(y + v) + "."] };
        if (mode === 1) { var p = h.ri(-4, 4), q = h.ri(-4, 4); return { kind: "pair", labels: ["x", "y"], answer: [u + p, v + q], ask: "Soma os vetores (" + m(u) + ", " + m(v) + ") + (" + m(p) + ", " + m(q) + ").", hint: "Soma as primeiras coordenadas e as segundas.", steps: ["(" + m(u) + " + " + sg(p) + ", " + m(v) + " + " + sg(q) + ") = (" + m(u + p) + ", " + m(v + q) + ")."] }; }
        var c = h.pick([["As pegadas de alguém a andar na areia", "Reflexão deslizante"], ["Um friso de azulejos todos iguais lado a lado", "Translação"], ["As pás de uma ventoinha", "Rotação"], ["Uma borboleta de asas abertas", "Reflexão"]]);
        return h.mc(c[1], ["Translação", "Rotação", "Reflexão", "Reflexão deslizante"].filter(function (z) { return z !== c[1]; }), { ask: c[0] + ": que simetria se vê melhor?", hint: "Desliza? Roda? Espelha? Espelha e desliza?", steps: [c[1] + "."] });
      } }
  ]);
})();
