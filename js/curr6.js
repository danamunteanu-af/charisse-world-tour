/* 6.º ano · Aprendizagens Essenciais de Matemática */
(function () {
  "use strict";
  var C = window.TourCurr;
  function factor(n) { var f = [], d = 2; while (n > 1) { while (n % d === 0) { f.push(d); n /= d; } d++; } return f; }
  function fr(n, d) { var g = window.TourCurr.H.gcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return [n, d]; }

  C.add(6, [
    /* ---------------- NÚMEROS ---------------- */
    { id: "n6-potencias", d: "N", t: "Regras das potências", base: ["n5-potencias"],
      learn: ["Com a <b>mesma base</b>, para multiplicar somam-se os expoentes: 2<sup>3</sup> × 2<sup>4</sup> = 2<sup>7</sup>. Para dividir, subtraem-se: 5<sup>6</sup> ÷ 5<sup>2</sup> = 5<sup>4</sup>.",
        "Com o <b>mesmo expoente</b>, multiplicam-se as bases: 2<sup>3</sup> × 5<sup>3</sup> = 10<sup>3</sup>.",
        "O algarismo das unidades das potências repete-se: 2, 4, 8, 6, 2, 4, 8, 6…"],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        var b = h.ri(2, 9), m = h.ri(2, 9), n = h.ri(2, 9);
        if (mode === 0) return { ask: b + "<sup>" + m + "</sup> × " + b + "<sup>" + n + "</sup> = " + b + "<sup>?</sup>", answer: m + n, hint: "Mesma base: somam-se os expoentes.", steps: [m + " + " + n + " = " + (m + n) + "."] };
        if (mode === 1) { var big = m + n; return { ask: b + "<sup>" + big + "</sup> ÷ " + b + "<sup>" + n + "</sup> = " + b + "<sup>?</sup>", answer: m, hint: "Mesma base: subtraem-se os expoentes.", steps: [big + " − " + n + " = " + m + "."] }; }
        if (mode === 2) { var c = h.ri(2, 5), e = h.ri(2, 5); return { ask: b + "<sup>" + e + "</sup> × " + c + "<sup>" + e + "</sup> = ?<sup>" + e + "</sup>", answer: b * c, hint: "Mesmo expoente: multiplicam-se as bases.", steps: [b + " × " + c + " = " + b * c + "."] }; }
        var base = h.pick([2, 3, 7, 8]), cyc = { 2: [2, 4, 8, 6], 3: [3, 9, 7, 1], 7: [7, 9, 3, 1], 8: [8, 4, 2, 6] }[base], ex = h.ri(10, 60);
        return { ask: "Qual é o algarismo das unidades de " + base + "<sup>" + ex + "</sup>?", answer: cyc[(ex - 1) % 4], hint: "As unidades repetem-se de 4 em 4: " + cyc.join(", ") + "…", steps: ["Ciclo: " + cyc.join(", ") + ".", ex + " ÷ 4 dá resto " + ex % 4 + ".", "Unidades: " + cyc[(ex - 1) % 4] + "."] };
      } },

    { id: "n6-mmc-mdc", d: "N", t: "Fatores primos, m.m.c. e m.d.c.", base: ["n5-primos"],
      learn: ["Todo o número maior que 1 se escreve, de uma só maneira, como produto de primos: 60 = 2 × 2 × 3 × 5 = 2<sup>2</sup> × 3 × 5.",
        "O <b>máximo divisor comum</b> (m.d.c.) é o maior número que divide os dois: m.d.c.(12, 18) = 6.",
        "O <b>mínimo múltiplo comum</b> (m.m.c.) é o menor múltiplo comum, sem ser 0: m.m.c.(4, 6) = 12.",
        "Problemas de “dividir em grupos iguais o maior possível” usam o m.d.c.; de “quando voltam a coincidir” usam o m.m.c."],
      gen: function (h, tier) {
        var mode = h.ri(0, 3);
        if (mode === 0) {
          var n = h.pick([12, 18, 20, 24, 28, 30, 36, 40, 45, 48, 60, 72, 84, 90]);
          var f = factor(n), big = f[f.length - 1];
          return { ask: "Decompõe " + n + " em fatores primos. Qual é o maior fator primo?", answer: big, hint: "Divide por 2 enquanto der, depois por 3, depois por 5…", steps: [n + " = " + f.join(" × ") + ".", "O maior é " + big + "."] };
        }
        var a = h.pick([4, 6, 8, 9, 10, 12, 14, 15, 16, 18]), b = h.pick([6, 8, 9, 10, 12, 15, 20, 24]);
        if (a === b) b = a + 2;
        if (mode === 1) return { ask: "Calcula m.d.c.(" + a + ", " + b + ").", answer: h.gcd(a, b), hint: "Lista os divisores dos dois e escolhe o maior comum.", steps: ["m.d.c.(" + a + ", " + b + ") = " + h.gcd(a, b) + "."] };
        if (mode === 2) return { ask: "Calcula m.m.c.(" + a + ", " + b + ").", answer: h.lcm(a, b), hint: "Lista os múltiplos do maior até encontrares um que seja múltiplo do outro.", steps: ["Múltiplos de " + Math.max(a, b) + ": " + [1, 2, 3, 4].map(function (k) { return k * Math.max(a, b); }).join(", ") + "…", "m.m.c. = " + h.lcm(a, b) + "."] };
        if (Math.random() < 0.5) {
          var x = h.pick([4, 5, 6, 8, 10, 12, 15]), y = h.pick([6, 9, 10, 12, 15, 20]);
          if (x === y) y += 3;
          return { ask: "Um autocarro passa de " + x + " em " + x + " minutos e outro de " + y + " em " + y + " minutos. Saíram juntos agora. Daqui a quantos minutos voltam a sair juntos?", answer: h.lcm(x, y), unit: "min", hint: "Procura o primeiro múltiplo comum: m.m.c.", steps: ["m.m.c.(" + x + ", " + y + ") = " + h.lcm(x, y) + " min."] };
        }
        var p = h.pick([24, 36, 48, 60, 72]), q = h.pick([18, 30, 40, 42, 54]);
        return { ask: "Há " + p + " rebuçados e " + q + " chocolates. Queres fazer sacos todos iguais, com tudo, o maior número de sacos possível. Quantos sacos fazes?", answer: h.gcd(p, q), hint: "O número de sacos tem de dividir " + p + " e " + q + ": m.d.c.", steps: ["m.d.c.(" + p + ", " + q + ") = " + h.gcd(p, q) + " sacos."] };
      } },

    { id: "n6-frac-irred", d: "N", t: "Frações irredutíveis", base: ["n5-frac-equiv", "n6-mmc-mdc"],
      learn: ["Uma fração é <b>irredutível</b> quando não se pode simplificar mais: o numerador e o denominador só têm o 1 como divisor comum.",
        "Para simplificar de uma vez, divide os dois pelo m.d.c.: 18/24 → m.d.c. = 6 → 3/4."],
      gen: function (h, tier) {
        var n = h.ri(1, 9), d = h.ri(n + 1, 12), k = h.ri(2, tier ? 12 : 5);
        var f = fr(n, d);
        return { kind: "frac", simplest: true, answer: f, ask: "Escreve " + n * k + "/" + d * k + " na forma de fração irredutível.", hint: "Divide em cima e em baixo pelo m.d.c.(" + n * k + ", " + d * k + ").", steps: ["m.d.c. = " + h.gcd(n * k, d * k) + ".", n * k + " ÷ " + h.gcd(n * k, d * k) + " = " + f[0] + " e " + d * k + " ÷ " + h.gcd(n * k, d * k) + " = " + f[1] + ".", "Fica " + f[0] + "/" + f[1] + "."] };
      } },

    { id: "n6-frac-ops", d: "N", t: "As quatro operações com frações", base: ["n5-frac-adsub", "n6-frac-irred"],
      learn: ["<b>Somar/subtrair</b>: põe tudo com o mesmo denominador (usa o m.m.c.). 1/4 + 1/6 = 3/12 + 2/12 = 5/12.",
        "<b>Multiplicar</b>: numerador × numerador e denominador × denominador. 2/3 × 3/5 = 6/15 = 2/5.",
        "<b>Dividir</b>: multiplica pelo <b>inverso</b> da segunda. 3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2.",
        "Potência de uma fração: (2/3)<sup>2</sup> = 4/9."],
      gen: function (h, tier) {
        function rnd() { var d = h.ri(2, 9), n = h.ri(1, d - 1); return fr(n, d); }
        var a = rnd(), b = rnd();
        while (b[0] === a[0] && b[1] === a[1]) b = rnd();
        var op = h.pick(tier === 0 ? ["×", "+"] : ["+", "−", "×", "÷", "^"]);
        var res, steps;
        if (op === "+" || op === "−") {
          var L = h.lcm(a[1], b[1]), x = a[0] * L / a[1], y = b[0] * L / b[1];
          if (op === "−" && x < y) { var t = a; a = b; b = t; var t2 = x; x = y; y = t2; }
          res = fr(op === "+" ? x + y : x - y, L);
          steps = ["m.m.c.(" + a[1] + ", " + b[1] + ") = " + L + ".", a[0] + "/" + a[1] + " = " + x + "/" + L + " e " + b[0] + "/" + b[1] + " = " + y + "/" + L + ".", (op === "+" ? x + y : x - y) + "/" + L + " = " + res[0] + "/" + res[1] + "."];
        } else if (op === "×") { res = fr(a[0] * b[0], a[1] * b[1]); steps = ["(" + a[0] + " × " + b[0] + ")/(" + a[1] + " × " + b[1] + ") = " + a[0] * b[0] + "/" + a[1] * b[1] + ".", "Simplifica: " + res[0] + "/" + res[1] + "."]; }
        else if (op === "÷") { res = fr(a[0] * b[1], a[1] * b[0]); steps = ["O inverso de " + b[0] + "/" + b[1] + " é " + b[1] + "/" + b[0] + ".", a[0] + "/" + a[1] + " × " + b[1] + "/" + b[0] + " = " + a[0] * b[1] + "/" + a[1] * b[0] + ".", "Simplifica: " + res[0] + "/" + res[1] + "."]; }
        else { var e = h.ri(2, 3); a = fr(h.ri(1, 3), h.ri(2, 5)); res = fr(Math.pow(a[0], e), Math.pow(a[1], e)); return { kind: "frac", simplest: true, answer: res, ask: "(" + a[0] + "/" + a[1] + ")<sup>" + e + "</sup> = ?", hint: "Eleva o numerador e o denominador.", steps: [a[0] + "<sup>" + e + "</sup> = " + Math.pow(a[0], e) + " e " + a[1] + "<sup>" + e + "</sup> = " + Math.pow(a[1], e) + ".", "Resultado: " + res[0] + "/" + res[1] + "."] }; }
        return { kind: "frac", simplest: true, answer: res, ask: a[0] + "/" + a[1] + " " + op + " " + b[0] + "/" + b[1] + " = ? (fração irredutível)", hint: { "+": "Mesmo denominador primeiro.", "−": "Mesmo denominador primeiro.", "×": "Multiplica em cima e em baixo.", "÷": "Multiplica pelo inverso da segunda fração." }[op], steps: steps };
      } },

    { id: "n6-expressoes", d: "N", t: "Expressões numéricas e prioridade das operações", base: ["n6-frac-ops", "n5-potencias"],
      learn: ["A ordem é: 1) <b>parênteses</b>; 2) <b>potências</b>; 3) <b>multiplicações e divisões</b>, da esquerda para a direita; 4) <b>adições e subtrações</b>, da esquerda para a direita.",
        "Exemplo: 3 + 4 × 2<sup>2</sup> = 3 + 4 × 4 = 3 + 16 = 19."],
      gen: function (h, tier) {
        var a = h.ri(2, 9), b = h.ri(2, 9), c = h.ri(2, 6), d = h.ri(2, 4);
        var forms = [
          [a + " + " + b + " × " + c, a + b * c, [b + " × " + c + " = " + b * c + ".", a + " + " + b * c + " = " + (a + b * c) + "."]],
          ["(" + a + " + " + b + ") × " + c, (a + b) * c, ["Parênteses: " + (a + b) + ".", (a + b) + " × " + c + " = " + (a + b) * c + "."]],
          [a * c + " ÷ " + c + " + " + b, a + b, [a * c + " ÷ " + c + " = " + a + ".", a + " + " + b + " = " + (a + b) + "."]],
          [a + " + " + c + "<sup>" + d + "</sup>", a + Math.pow(c, d), ["Potência: " + c + "<sup>" + d + "</sup> = " + Math.pow(c, d) + ".", a + " + " + Math.pow(c, d) + " = " + (a + Math.pow(c, d)) + "."]],
          ["2 × (" + a + " + " + b + ")<sup>2</sup> − " + c, 2 * Math.pow(a + b, 2) - c, ["Parênteses: " + (a + b) + ".", "Potência: " + Math.pow(a + b, 2) + ".", "2 × " + Math.pow(a + b, 2) + " = " + 2 * Math.pow(a + b, 2) + ".", "− " + c + " = " + (2 * Math.pow(a + b, 2) - c) + "."]],
          [(a * b * c) + " ÷ " + a + " ÷ " + b, c, ["Da esquerda para a direita: " + a * b * c + " ÷ " + a + " = " + b * c + ".", b * c + " ÷ " + b + " = " + c + "."]]
        ];
        var f = h.pick(tier === 0 ? forms.slice(0, 3) : tier === 1 ? forms.slice(0, 4).concat([forms[5]]) : forms);
        return { ask: "Calcula: " + f[0], answer: f[1], hint: "Parênteses, depois potências, depois × e ÷, por fim + e −.", steps: f[2] };
      } },

    /* ---------------- ÁLGEBRA ---------------- */
    { id: "a6-sequencias", d: "A", t: "Sequências crescentes e decrescentes", base: ["a5-sequencias"],
      learn: ["Uma sequência pode descer: 50, 46, 42, 38… desce 4 de cada vez. A lei é 54 − 4n.",
        "Para saber se um número pertence à sequência, vê se existe uma posição n inteira que o dá."],
      gen: function (h, tier) {
        var s = h.ri(2, 9), start = s * h.ri(8, 15) + h.ri(0, s - 1), seq = [0, 1, 2, 3].map(function (k) { return start - k * s; });
        var k = tier === 0 ? 6 : h.ri(7, 12);
        if (tier === 2 && Math.random() < 0.5) {
          var m = h.ri(4, 10), test = Math.random() < 0.5 ? start - (m - 1) * s : start - (m - 1) * s + h.ri(1, s - 1);
          var yes = (start - test) % s === 0 && test <= start;
          return h.mc(yes ? "Sim" : "Não", [yes ? "Não" : "Sim"], { ask: "A sequência " + seq.join(", ") + ", … contém o número " + test + "?", hint: "A diferença entre " + start + " e " + test + " tem de ser múltiplo de " + s + ".", steps: [start + " − " + test + " = " + (start - test) + ".", yes ? "É múltiplo de " + s + ": sim." : "Não é múltiplo de " + s + ": não."] });
        }
        return { ask: "Sequência: " + seq.join(", ") + ", … Qual é o " + k + ".º termo?", answer: start - (k - 1) * s, hint: "Desce " + s + " de cada vez.", steps: ["Do 1.º ao " + k + ".º são " + (k - 1) + " descidas de " + s + ".", start + " − " + (k - 1) * s + " = " + h.fmt(start - (k - 1) * s) + "."] };
      } },

    { id: "a6-expr2", d: "A", t: "Expressões com duas letras", base: ["a5-expressoes"],
      learn: ["Podemos usar duas letras: o perímetro de um retângulo é 2c + 2l.",
        "Traduzir: “o dobro de x mais o triplo de y” escreve-se 2x + 3y.",
        "Para calcular o valor, substitui cada letra pelo seu número."],
      gen: function (h, tier) {
        if (Math.random() < 0.6) {
          var x = h.ri(1, 9), y = h.ri(1, 9), a = h.ri(2, 5), b = h.ri(2, 5);
          var f = h.pick([[a + "x + " + b + "y", a * x + b * y], [a + "x − y", a * x - y], ["x × y + " + a, x * y + a], ["2(x + y)", 2 * (x + y)]]);
          return { ask: "Qual é o valor de " + f[0] + " quando x = " + x + " e y = " + y + "?", answer: f[1], hint: "Troca x por " + x + " e y por " + y + ".", steps: ["Substituindo: " + f[0].replace(/x/g, "(" + x + ")").replace(/y/g, "(" + y + ")") + ".", "= " + f[1] + "."] };
        }
        var t = h.pick([["o dobro de x mais o triplo de y", "2x + 3y", ["2x + y", "x + 3y", "5xy"]], ["a soma de x com y, a multiplicar por 4", "4(x + y)", ["4x + y", "x + 4y", "x + y + 4"]], ["metade de x menos y", "x/2 − y", ["2x − y", "x − y/2", "(x − y)/2"]], ["o produto de x por y", "xy", ["x + y", "2xy", "x/y"]]]);
        return h.mc(t[1], t[2], { ask: "Como se escreve “" + t[0] + "”?", hint: "Lê devagar: qual é a operação principal?", steps: [t[1] + "."] });
      } },

    { id: "a6-proporcionalidade", d: "A", t: "Proporcionalidade direta, razão e percentagem", base: ["n5-fracao-de", "n5-decimais-op"],
      learn: ["Duas grandezas são <b>diretamente proporcionais</b> se, quando uma duplica, a outra também duplica. O quociente entre elas é sempre o mesmo: a <b>constante de proporcionalidade</b>.",
        "Se 3 bilhetes custam 12 €, cada um custa 4 € (constante 4), e 7 bilhetes custam 28 €.",
        "Percentagem é uma razão com 100: 30% de 80 = 30/100 × 80 = 24."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        if (mode === 0) {
          var unit = h.ri(2, 12), n1 = h.ri(2, 6), n2 = h.ri(3, 12);
          var thing = h.pick([["bilhetes", "€"], ["kg de laranjas", "€"], ["horas de trabalho", "€"]]);
          return { ask: n1 + " " + thing[0] + " custam " + unit * n1 + " " + thing[1] + ". Quanto custam " + n2 + " " + thing[0] + "?", answer: unit * n2, unit: thing[1], hint: "Descobre quanto custa 1 primeiro.", steps: [unit * n1 + " ÷ " + n1 + " = " + unit + " por unidade.", unit + " × " + n2 + " = " + unit * n2 + "."] };
        }
        if (mode === 1) {
          var p = h.pick([10, 20, 25, 30, 40, 50, 75, 15, 5]), base = h.pick([40, 60, 80, 120, 200, 20]);
          return { ask: "Quanto é " + p + "% de " + base + "?", answer: h.round(p * base / 100, 4), hint: p + "% = " + p + "/100.", steps: [p + "/100 × " + base + " = " + h.fmt(p * base / 100) + "."] };
        }
        if (mode === 2) {
          var k = h.ri(2, 6), xs = [1, 2, 3, 4].map(function (v) { return v * h.ri(1, 3); });
          var ok = Math.random() < 0.5, ys = xs.map(function (v, i) { return ok ? v * k : v * k + (i === 2 ? 1 : 0); });
          return h.mc(ok ? "Sim, constante " + k : "Não", [ok ? "Não" : "Sim, constante " + k, "Sim, constante " + (k + 1)], { ask: "Na tabela x: " + xs.join(", ") + " → y: " + ys.join(", ") + ". As grandezas são diretamente proporcionais?", hint: "Divide cada y pelo seu x. Dá sempre o mesmo?", steps: ["Quocientes y/x: " + xs.map(function (v, i) { return h.fmt(h.round(ys[i] / v, 2)); }).join(", ") + ".", ok ? "Sempre " + k + ": proporcionais." : "Não são todos iguais: não são proporcionais."] });
        }
        var r1 = h.ri(1, 4), r2 = h.ri(2, 5), mult = h.ri(2, 8);
        if (r1 === r2) r2 += 1;
        return { ask: "Numa receita, a razão entre farinha e açúcar é " + r1 + " : " + r2 + ". Se usares " + r1 * mult + " chávenas de farinha, quantas de açúcar precisas?", answer: r2 * mult, hint: "A farinha foi multiplicada por " + mult + ".", steps: [r1 * mult + " ÷ " + r1 + " = " + mult + ".", r2 + " × " + mult + " = " + r2 * mult + "."] };
      } },

    /* ---------------- DADOS ---------------- */
    { id: "d6-classes", d: "D", t: "Dados em classes, histogramas e classe modal", base: ["d5-freq"],
      learn: ["Dados contínuos (alturas, tempos) agrupam-se em <b>classes</b> de igual amplitude, como [140, 150[, [150, 160[… O “[” quer dizer que inclui, o “[” virado ao contrário que não inclui.",
        "O <b>histograma</b> mostra a frequência de cada classe com barras juntas.",
        "A <b>classe modal</b> é a que tem maior frequência."],
      gen: function (h, tier) {
        var start = h.pick([130, 140, 150]), w = 10, cls = [0, 1, 2, 3].map(function (i) { return "[" + (start + i * w) + ", " + (start + (i + 1) * w) + "["; });
        var fq = cls.map(function () { return h.ri(1, 9); });
        var mx = Math.max.apply(null, fq);
        if (fq.filter(function (v) { return v === mx; }).length > 1) { fq[h.ri(0, 3)] = mx + 1; mx += 1; }
        var mode = h.ri(0, 2);
        var fig = h.bars(cls.map(function (c, i) { return { l: "[" + (start + i * w), v: fq[i] }; }), { top: 10, step: 2, legend: "cada barra: classe de 10 cm" });
        if (mode === 0) return h.mc(cls[fq.indexOf(mx)], cls.filter(function (c, i) { return i !== fq.indexOf(mx); }), { svg: fig, ask: "Alturas dos alunos (cm). Qual é a classe modal?", hint: "É a classe com a barra mais alta.", steps: ["A barra mais alta é " + cls[fq.indexOf(mx)] + " com " + mx + " alunos."] });
        var total = fq.reduce(function (a, b) { return a + b; }, 0);
        if (mode === 1) return { svg: fig, ask: "Alturas dos alunos (cm). Quantos alunos foram medidos ao todo?", answer: total, hint: "Soma as frequências de todas as classes.", steps: [fq.join(" + ") + " = " + total + "."] };
        var lim = h.ri(1, 3);
        var below = fq.slice(0, lim).reduce(function (a, b) { return a + b; }, 0);
        return { svg: fig, ask: "Alturas dos alunos (cm). Quantos alunos medem menos de " + (start + lim * w) + " cm? (frequência acumulada)", answer: below, hint: "Soma as classes até " + (start + lim * w) + ".", steps: ["Classes abaixo de " + (start + lim * w) + ": " + fq.slice(0, lim).join(" + ") + " = " + below + "."] };
      } },

    { id: "d6-prob", d: "D", t: "Probabilidade em acontecimentos equiprováveis", base: ["d5-prob"],
      learn: ["Quando todos os resultados têm a mesma possibilidade (são <b>equiprováveis</b>), a probabilidade é: casos favoráveis ÷ casos possíveis.",
        "Num dado normal, P(sair par) = 3/6 = 1/2."],
      gen: function (h, tier) {
        var ev = h.pick([["sair um número par num dado", 3, 6], ["sair um número maior que 4 num dado", 2, 6], ["sair o 6 num dado", 1, 6], ["sair um múltiplo de 3 num dado", 2, 6], ["sair cara numa moeda", 1, 2]]);
        if (Math.random() < 0.5) {
          var r = h.ri(2, 7), b = h.ri(2, 7), g = h.pick([0, 2, 3, 4]), col = h.pick([["vermelha", r], ["azul", b]]);
          var tot = r + b + g;
          var f = [col[1] / h.gcd(col[1], tot), tot / h.gcd(col[1], tot)];
          return { kind: "frac", answer: f, ask: "Um saco tem " + r + " bolas vermelhas, " + b + " azuis" + (g ? " e " + g + " verdes" : "") + ". Tiras uma ao acaso. Qual é a probabilidade de ser " + col[0] + "? (fração)", hint: "Casos favoráveis ÷ casos possíveis.", steps: ["Favoráveis: " + col[1] + ". Possíveis: " + tot + ".", "P = " + col[1] + "/" + tot + (f[1] !== tot ? " = " + f[0] + "/" + f[1] : "") + "."] };
        }
        var f2 = [ev[1] / h.gcd(ev[1], ev[2]), ev[2] / h.gcd(ev[1], ev[2])];
        return { kind: "frac", answer: f2, ask: "Qual é a probabilidade de " + ev[0] + "? (fração)", hint: "Conta os casos que servem e todos os casos possíveis.", steps: ["Favoráveis: " + ev[1] + ". Possíveis: " + ev[2] + ".", "P = " + ev[1] + "/" + ev[2] + "."] };
      } },

    /* ---------------- GEOMETRIA ---------------- */
    { id: "g6-poligonos", d: "G", t: "Ângulos de triângulos e polígonos", base: ["g5-triangulos"],
      learn: ["A soma dos ângulos internos de um triângulo é sempre <b>180°</b>.",
        "Num polígono convexo com n lados, a soma dos ângulos internos é (n − 2) × 180°. Num polígono regular, cada ângulo interno é essa soma ÷ n.",
        "Um polígono é <b>côncavo</b> se tem algum ângulo interno maior que 180° (uma “reentrância”); senão é <b>convexo</b>."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 0 : 2);
        if (mode === 0) { var a = h.ri(20, 100), b = h.ri(20, 150 - a); return { ask: "Num triângulo, dois ângulos medem " + a + "° e " + b + "°. Quanto mede o terceiro?", answer: 180 - a - b, unit: "°", hint: "Os três somam 180°.", steps: ["180 − " + a + " − " + b + " = " + (180 - a - b) + "°."] }; }
        var n = h.pick([4, 5, 6, 8, 10, 12]);
        var nm = { 4: "quadrilátero", 5: "pentágono", 6: "hexágono", 8: "octógono", 10: "decágono", 12: "dodecágono" }[n];
        if (mode === 1) return { ask: "Qual é a soma dos ângulos internos de um " + nm + "?", answer: (n - 2) * 180, unit: "°", hint: "(n − 2) × 180°, com n = " + n + ".", steps: ["(" + n + " − 2) × 180 = " + (n - 2) * 180 + "°."] };
        return { ask: "Quanto mede cada ângulo interno de um " + nm + " regular?", answer: (n - 2) * 180 / n, unit: "°", hint: "Soma = (n − 2) × 180°; depois divide por " + n + ".", steps: ["Soma: " + (n - 2) * 180 + "°.", (n - 2) * 180 + " ÷ " + n + " = " + (n - 2) * 180 / n + "°."] };
      } },

    { id: "g6-circulo", d: "G", t: "Perímetro e área do círculo", base: ["g4-circulo"],
      learn: ["O perímetro de um círculo é proporcional ao diâmetro: P = π × d, com π ≈ 3,14.",
        "A área do círculo é A = π × r × r = π × r<sup>2</sup>.",
        "Usa π ≈ 3,14 e arredonda às centésimas."],
      gen: function (h, tier) {
        var r = h.ri(1, tier ? 15 : 10);
        if (Math.random() < 0.5) return { ask: "Qual é o perímetro de um círculo com " + 2 * r + " cm de diâmetro? (usa π ≈ 3,14)", answer: h.round(3.14 * 2 * r, 2), unit: "cm", tol: 0.011, hint: "P = π × d.", steps: ["P = 3,14 × " + 2 * r + " = " + h.fmt(h.round(3.14 * 2 * r, 2)) + " cm."] };
        return { ask: "Qual é a área de um círculo com " + r + " cm de raio? (usa π ≈ 3,14)", answer: h.round(3.14 * r * r, 2), unit: "cm²", tol: 0.011, hint: "A = π × r<sup>2</sup>.", steps: ["r<sup>2</sup> = " + r * r + ".", "A = 3,14 × " + r * r + " = " + h.fmt(h.round(3.14 * r * r, 2)) + " cm²."] };
      } },

    { id: "g6-volumes", d: "G", t: "Volume do paralelepípedo, do cubo e do cilindro", base: ["g4-volume", "g6-circulo"],
      learn: ["Volume do paralelepípedo = comprimento × largura × altura. Do cubo = aresta<sup>3</sup>.",
        "Volume do cilindro = área da base × altura = π × r<sup>2</sup> × h.",
        "1 dm³ = 1 litro e 1 cm³ = 1 ml. 1 m³ = 1 000 litros."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        if (mode === 0) { var c = h.ri(2, 12), l = h.ri(2, 10), a = h.ri(2, 10); return { ask: "Qual é o volume de uma caixa com " + c + " cm × " + l + " cm × " + a + " cm?", answer: c * l * a, unit: "cm³", hint: "Multiplica as três medidas.", steps: [c + " × " + l + " × " + a + " = " + c * l * a + " cm³."] }; }
        if (mode === 1) { var e = h.ri(2, 10); return { ask: "Qual é o volume de um cubo com " + e + " cm de aresta?", answer: e * e * e, unit: "cm³", hint: "Aresta × aresta × aresta.", steps: [e + "<sup>3</sup> = " + e * e * e + " cm³."] }; }
        if (mode === 2) { var r = h.ri(1, 6), hh = h.ri(2, 12); return { ask: "Qual é o volume de um cilindro com raio " + r + " cm e altura " + hh + " cm? (π ≈ 3,14)", answer: h.round(3.14 * r * r * hh, 2), unit: "cm³", tol: 0.011, hint: "Área da base (π × r<sup>2</sup>) × altura.", steps: ["Base: 3,14 × " + r * r + " = " + h.fmt(h.round(3.14 * r * r, 2)) + " cm².", "× " + hh + " = " + h.fmt(h.round(3.14 * r * r * hh, 2)) + " cm³."] }; }
        var L = h.ri(2, 6) * 10, W = h.ri(2, 5) * 10, Hh = h.ri(2, 5) * 10;
        return { ask: "Um aquário mede " + L + " cm × " + W + " cm × " + Hh + " cm. Quantos litros leva cheio?", answer: L * W * Hh / 1000, unit: "l", hint: "Calcula em cm³ e lembra-te: 1 000 cm³ = 1 litro.", steps: [L + " × " + W + " × " + Hh + " = " + h.fmt(L * W * Hh) + " cm³.", "÷ 1 000 = " + h.fmt(L * W * Hh / 1000) + " litros."] };
      } },

    { id: "g6-rotacao", d: "G", t: "Rotações e rosáceas", base: ["g4-simetria"],
      learn: ["Numa <b>rotação</b>, cada ponto roda à volta de um centro, sempre com o mesmo ângulo.",
        "Rodar 90° no sentido contrário ao dos ponteiros do relógio, à volta da origem, leva o ponto (x, y) para (−y, x). Rodar 180° leva (x, y) para (−x, −y).",
        "Uma <b>rosácea</b> com n “pétalas” iguais fica igual se a rodares 360° ÷ n."],
      gen: function (h, tier) {
        if (Math.random() < 0.45) { var n = h.pick([3, 4, 5, 6, 8, 10, 12]); return { ask: "Uma rosácea tem " + n + " pétalas iguais. Qual é o menor ângulo de rotação que a deixa igual?", answer: 360 / n, unit: "°", hint: "Divide a volta inteira pelas pétalas.", steps: ["360 ÷ " + n + " = " + 360 / n + "°."] }; }
        var x = h.ri(1, 4), y = h.ri(1, 4), deg = tier === 0 ? 180 : h.pick([90, 180]);
        var img = deg === 180 ? [-x, -y] : [-y, x];
        var right = "(" + img[0] + ", " + img[1] + ")";
        var wrongs = ["(" + y + ", " + -x + ")", "(" + -x + ", " + y + ")", "(" + x + ", " + -y + ")", "(" + -y + ", " + -x + ")"].filter(function (w) { return w !== right; });
        return h.mc(right.replace(/-/g, "−"), wrongs.map(function (w) { return w.replace(/-/g, "−"); }), { svg: h.plane([{ x: x, y: y, l: "P" }], { min: -5, max: 5 }), ask: "Roda o ponto P(" + x + ", " + y + ") " + deg + "° à volta da origem, no sentido contrário ao dos ponteiros do relógio. Onde fica?", hint: deg === 180 ? "Rodar 180°: os dois sinais trocam." : "Rodar 90°: (x, y) passa a (−y, x).", steps: [deg === 180 ? "(x, y) → (−x, −y)." : "(x, y) → (−y, x).", "P fica em " + right.replace(/-/g, "−") + "."] });
      } }
  ]);
})();
