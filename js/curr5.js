/* 5.º ano · Aprendizagens Essenciais de Matemática */
(function () {
  "use strict";
  var C = window.TourCurr;
  function isPrime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }

  C.add(5, [
    /* ---------------- NÚMEROS ---------------- */
    { id: "n5-multiplos", d: "N", t: "Múltiplos e divisores", base: ["n3-tabuadas", "n4-div"],
      learn: ["Os <b>múltiplos</b> de 6 são 0, 6, 12, 18, 24… (a tabuada do 6, sem fim).",
        "Um número é <b>divisor</b> de outro se a divisão der resto zero: 4 é divisor de 20 porque 20 ÷ 4 = 5, resto 0.",
        "Critérios rápidos: divisível por 2 se acaba em par; por 5 se acaba em 0 ou 5; por 10 se acaba em 0; por 3 se a soma dos algarismos for múltiplo de 3."],
      gen: function (h, tier) {
        var mode = h.ri(0, 3);
        if (mode === 0) {
          var n = h.pick([12, 18, 20, 24, 30, 36, 28, 16]);
          var divs = [];
          for (var i = 1; i <= n; i++) if (n % i === 0) divs.push(i);
          return { ask: "Quantos divisores tem o " + n + "?", answer: divs.length, hint: "Procura pares que multiplicados dão " + n + ": 1 × " + n + ", 2 × " + n / 2 + "…", steps: ["Divisores de " + n + ": " + divs.join(", ") + ".", "São " + divs.length + "."] };
        }
        if (mode === 1) {
          var base = h.ri(3, 12), k = h.ri(3, 9);
          var cands = [base * k, base * k + h.ri(1, base - 1), base * (k + 1) - 1, base * k + base + 1];
          return h.mc(String(base * k), cands.slice(1).map(String), { ask: "Qual destes números é múltiplo de " + base + "?", hint: "Experimenta dividir por " + base + ": o resto tem de ser 0.", steps: [base * k + " = " + base + " × " + k + "."] });
        }
        if (mode === 2) {
          var crit = h.pick([[3, h.ri(10, 99) * 3], [3, h.ri(10, 99) * 3 + 1], [2, h.ri(10, 500) * 2], [5, h.ri(10, 200) * 5 + h.pick([0, 2])], [9, h.ri(10, 99) * 9]]);
          var yes = crit[1] % crit[0] === 0;
          var sum = String(crit[1]).split("").reduce(function (a, b) { return a + Number(b); }, 0);
          return h.mc(yes ? "Sim" : "Não", [yes ? "Não" : "Sim"], { ask: crit[1] + " é divisível por " + crit[0] + "?", hint: crit[0] === 3 || crit[0] === 9 ? "Soma os algarismos." : "Olha para o último algarismo.", steps: [crit[0] === 3 || crit[0] === 9 ? "Soma dos algarismos: " + sum + "." : "Último algarismo: " + crit[1] % 10 + ".", yes ? "Sim, é divisível." : "Não é divisível."] });
        }
        var a = h.ri(2, 6), b = h.ri(2, 6);
        return h.mc("Sim", ["Não", "Só às vezes"], { ask: "O " + a * b * 4 + " é múltiplo de " + a * 4 + ". Então também é múltiplo de " + a + "?", hint: "Um múltiplo de um múltiplo de " + a + " também é múltiplo de " + a + ".", steps: [a * b * 4 + " = " + a + " × " + b * 4 + ".", "Sim."] });
      } },

    { id: "n5-primos", d: "N", t: "Números primos", base: ["n5-multiplos"],
      learn: ["Um número <b>primo</b> tem exatamente dois divisores: o 1 e ele próprio. Exemplos: 2, 3, 5, 7, 11, 13.",
        "O 1 não é primo (só tem um divisor). O 2 é o único primo par.",
        "Para ver se um número é primo, tenta dividir por 2, 3, 5, 7…"],
      gen: function (h, tier) {
        var max = tier === 0 ? 30 : 100;
        if (Math.random() < 0.6) {
          var primes = [], comps = [];
          for (var i = 2; i <= max; i++) (isPrime(i) ? primes : comps).push(i);
          var p = h.pick(primes.filter(function (x) { return x > (tier ? 10 : 1); }));
          var tricky = comps.filter(function (x) { return x % 2 === 1; });
          return h.mc(String(p), h.shuf(tricky).slice(0, 3).map(String), { ask: "Qual destes números é primo?", hint: "Experimenta dividir cada um por 3, 5 e 7.", steps: [p + " só se divide por 1 e por " + p + ".", "Os outros têm mais divisores."] });
        }
        var n = h.ri(2, max);
        var pr = isPrime(n), d = 0;
        if (!pr) for (var j = 2; j < n; j++) if (n % j === 0) { d = j; break; }
        return h.mc(pr ? "Sim" : "Não", [pr ? "Não" : "Sim"], { ask: n + " é um número primo?", hint: "Procura um divisor entre 2 e " + (n - 1) + ".", steps: [pr ? "Nenhum número entre 2 e " + (n - 1) + " o divide." : n + " = " + d + " × " + n / d + ".", pr ? "É primo." : "Não é primo."] });
      } },

    { id: "n5-potencias", d: "N", t: "Potências e potências de 10", base: ["n3-tabuadas"],
      learn: ["Uma <b>potência</b> é uma multiplicação de fatores iguais: 2<sup>5</sup> = 2 × 2 × 2 × 2 × 2 = 32. O 2 é a <b>base</b> e o 5 o <b>expoente</b>.",
        "Cuidado: 4<sup>2</sup> não é 4 × 2. É 4 × 4 = 16.",
        "As potências de 10: 10<sup>3</sup> = 1 000 (um 1 com 3 zeros)."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var b = h.ri(2, tier === 0 ? 5 : 10), e = h.ri(2, b <= 3 ? 5 : 3);
          return { ask: "Quanto é " + b + "<sup>" + e + "</sup>?", answer: Math.pow(b, e), hint: "Multiplica o " + b + " por si próprio " + e + " vezes.", steps: [Array(e).fill(b).join(" × ") + " = " + h.fmt(Math.pow(b, e)) + "."] };
        }
        if (mode === 1) {
          var k = h.ri(2, 7);
          return Math.random() < 0.5 ? { ask: "Quanto é 10<sup>" + k + "</sup>?", answer: Math.pow(10, k), hint: "Um 1 com " + k + " zeros.", steps: ["10<sup>" + k + "</sup> = " + h.fmt(Math.pow(10, k)) + "."] }
            : { ask: "Escreve " + h.fmt(Math.pow(10, k)) + " como potência de 10. Qual é o expoente?", answer: k, hint: "Conta os zeros.", steps: ["Tem " + k + " zeros: 10<sup>" + k + "</sup>."] };
        }
        var start = h.ri(2, 5), days = h.ri(2, 4);
        return { ask: "Uma notícia é contada por " + start + " pessoas no 1.º dia, e cada pessoa conta a " + start + " novas no dia seguinte. Quantas pessoas novas a ouvem no dia " + (days + 1) + "?", answer: Math.pow(start, days + 1), hint: "Todos os dias multiplica por " + start + ".", steps: ["Dia 1: " + start + "; cada dia ×" + start + ".", "Dia " + (days + 1) + ": " + start + "<sup>" + (days + 1) + "</sup> = " + Math.pow(start, days + 1) + "."] };
      } },

    { id: "n5-frac-equiv", d: "N", t: "Frações equivalentes e comparar frações e decimais", base: ["n4-fracoes", "n4-decimais"],
      learn: ["Multiplicando (ou dividindo) o numerador e o denominador pelo mesmo número, obténs uma fração <b>equivalente</b>: 2/3 = 4/6 = 8/12.",
        "Para comparar 3/4 e 5/8, escreve com o mesmo denominador: 3/4 = 6/8, e 6/8 &gt; 5/8.",
        "Também podes passar a decimal: 3/4 = 0,75."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var n = h.ri(1, 5), d = h.ri(n + 1, 9), k = h.ri(2, 6);
          var g = h.gcd(n, d); n /= g; d /= g;
          return Math.random() < 0.5 ? { ask: n + "/" + d + " = □/" + d * k + ". Quanto vale □?", answer: n * k, hint: "O denominador foi multiplicado por " + k + ".", steps: [d + " × " + k + " = " + d * k + ".", "Faz o mesmo ao numerador: " + n + " × " + k + " = " + n * k + "."] }
            : { ask: (n * k) + "/" + (d * k) + " = " + n + "/□. Quanto vale □?", answer: d, hint: "O numerador foi dividido por " + k + ".", steps: [n * k + " ÷ " + k + " = " + n + ".", d * k + " ÷ " + k + " = " + d + "."] };
        }
        if (mode === 1) {
          var pairs = [[1, 2, 2, 5], [3, 4, 5, 8], [2, 3, 3, 4], [3, 5, 1, 2], [5, 6, 7, 9], [2, 5, 3, 10], [4, 7, 1, 2]];
          var p = h.pick(pairs);
          var A = p[0] / p[1], B = p[2] / p[3], big = A > B ? p[0] + "/" + p[1] : p[2] + "/" + p[3];
          var L = h.lcm(p[1], p[3]);
          return h.mc(big, [A > B ? p[2] + "/" + p[3] : p[0] + "/" + p[1], "São iguais"], { ask: "Qual é maior: " + p[0] + "/" + p[1] + " ou " + p[2] + "/" + p[3] + "?", hint: "Escreve as duas com denominador " + L + ".", steps: [p[0] + "/" + p[1] + " = " + p[0] * L / p[1] + "/" + L + " e " + p[2] + "/" + p[3] + " = " + p[2] * L / p[3] + "/" + L + ".", "Maior: " + big + "."] });
        }
        var fr = h.pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 10], [7, 10], [1, 8], [3, 8], [9, 20]]);
        return { ask: "Escreve " + fr[0] + "/" + fr[1] + " como número decimal.", answer: fr[0] / fr[1], hint: "Procura uma fração equivalente com denominador 10, 100 ou 1000.", steps: [fr[0] + " ÷ " + fr[1] + " = " + h.fmt(fr[0] / fr[1]) + "."] };
      } },

    { id: "n5-frac-adsub", d: "N", t: "Adição e subtração de frações", base: ["n5-frac-equiv"],
      learn: ["Com o <b>mesmo denominador</b>, soma (ou subtrai) os numeradores: 2/7 + 3/7 = 5/7.",
        "Se um denominador é múltiplo do outro, transforma primeiro: 1/2 + 1/4 = 2/4 + 1/4 = 3/4.",
        "Uma fração imprópria (numerador maior) pode escrever-se como inteiro mais fração: 7/4 = 1 + 3/4."],
      gen: function (h, tier) {
        var d = h.pick([4, 6, 8, 10, 12]), small = h.pick([2, 3, 4, 5, 6].filter(function (x) { return d % x === 0 && x < d; }));
        var k = d / small, a = h.ri(1, small - 1), b = h.ri(1, d - 1);
        if (tier === 0) { var dd = h.ri(5, 12), x = h.ri(1, dd - 2), y = h.ri(1, dd - 1 - x); var add = Math.random() < 0.6; if (!add && x < y) { var t = x; x = y; y = t; }
          return { kind: "frac", answer: [add ? x + y : x - y, dd], ask: x + "/" + dd + " " + (add ? "+" : "−") + " " + y + "/" + dd + " = ?", hint: "O denominador fica igual; faz a conta aos numeradores.", steps: [x + " " + (add ? "+" : "−") + " " + y + " = " + (add ? x + y : x - y) + ".", "Resultado: " + (add ? x + y : x - y) + "/" + dd + "."] }; }
        var plus = Math.random() < 0.6 || a * k <= b;
        var num = plus ? a * k + b : a * k - b;
        if (!plus && num <= 0) { plus = true; num = a * k + b; }
        var g = h.gcd(num, d);
        return { kind: "frac", simplest: tier === 2, answer: [num / g, d / g], ask: a + "/" + small + " " + (plus ? "+" : "−") + " " + b + "/" + d + " = ?" + (tier === 2 ? " (simplifica)" : ""), hint: "Escreve " + a + "/" + small + " com denominador " + d + ".", steps: [a + "/" + small + " = " + a * k + "/" + d + ".", a * k + "/" + d + " " + (plus ? "+" : "−") + " " + b + "/" + d + " = " + num + "/" + d + "." + (g > 1 ? " Simplificando: " + num / g + "/" + d / g + "." : "")] };
      } },

    { id: "n5-fracao-de", d: "N", t: "Multiplicar um número por uma fração", base: ["n5-frac-equiv", "n3-fracoes"],
      learn: ["3 × 2/5 é somar 2/5 três vezes: 6/5.",
        "Uma fração de uma quantidade: 3/4 de 20 = 20 ÷ 4 × 3 = 15. Primeiro divide pelo denominador, depois multiplica pelo numerador."],
      gen: function (h, tier) {
        if (Math.random() < 0.6) {
          var d = h.ri(2, 8), n = h.ri(1, d - 1), q = d * h.ri(2, tier ? 15 : 6);
          var g = h.gcd(n, d); n /= g; d /= g; if (q % d) q = d * 6;
          var thing = h.pick(["dos bilhetes", "dos alunos", "das páginas", "dos euros"]);
          return { ask: "Quanto é " + n + "/" + d + " de " + q + "? (por exemplo, " + n + "/" + d + " " + thing + ")", answer: q / d * n, hint: "Divide " + q + " por " + d + " e multiplica por " + n + ".", steps: [q + " ÷ " + d + " = " + q / d + ".", q / d + " × " + n + " = " + q / d * n + "."] };
        }
        var m = h.ri(2, 6), dn = h.ri(3, 9), nn = h.ri(1, dn - 1);
        return { kind: "frac", answer: [m * nn / h.gcd(m * nn, dn), dn / h.gcd(m * nn, dn)], ask: m + " × " + nn + "/" + dn + " = ? (podes simplificar)", hint: "Multiplica só o numerador: " + m + " × " + nn + ".", steps: [m + " × " + nn + "/" + dn + " = " + m * nn + "/" + dn + "."] };
      } },

    { id: "n5-decimais-op", d: "N", t: "Multiplicar e dividir com decimais", base: ["n4-x10", "n4-mult"],
      learn: ["Multiplicar por 0,1 é o mesmo que dividir por 10; por 0,01 é dividir por 100.",
        "Dividir por 0,1 é o mesmo que multiplicar por 10.",
        "Multiplicar por um número menor que 1 dá um resultado <b>menor</b>: 40 × 0,5 = 20. Dividir por um número menor que 1 dá um resultado <b>maior</b>: 40 ÷ 0,5 = 80."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var x = h.ri(2, 900), m = h.pick([0.1, 0.01, 0.001]);
          return Math.random() < 0.5 ? { ask: x + " × " + h.fmt(m) + " = ?", answer: h.round(x * m, 6), hint: "× " + h.fmt(m) + " é o mesmo que ÷ " + h.fmt(1 / m) + ".", steps: [x + " ÷ " + h.fmt(1 / m) + " = " + h.fmt(h.round(x * m, 6)) + "."] }
            : { ask: x + " ÷ " + h.fmt(m) + " = ?", answer: h.round(x / m, 6), hint: "÷ " + h.fmt(m) + " é o mesmo que × " + h.fmt(1 / m) + ".", steps: [x + " × " + h.fmt(1 / m) + " = " + h.fmt(h.round(x / m, 6)) + "."] };
        }
        if (mode === 1) {
          var a = h.ri(2, 30), b = h.pick([1.5, 2.5, 0.5, 1.2, 0.25, 3.5]);
          return { ask: a + " × " + h.fmt(b) + " = ?", answer: h.round(a * b, 4), hint: "Faz " + a + " × " + h.fmt(b * 100) + " e depois divide por 100.", steps: [a + " × " + h.fmt(b) + " = " + h.fmt(h.round(a * b, 4)) + "."] };
        }
        var n = h.ri(2, 20), v = h.pick([0.5, 0.25, 0.2]);
        return { ask: "Quantos copos de " + h.fmt(v) + " l se enchem com " + n + " l de sumo?", answer: h.round(n / v, 4), hint: "Quantas vezes cabe " + h.fmt(v) + " em " + n + "? Cabem " + h.fmt(1 / v) + " em cada litro.", steps: [n + " ÷ " + h.fmt(v) + " = " + n + " × " + h.fmt(1 / v) + " = " + h.fmt(n / v) + "."] };
      } },

    /* ---------------- ÁLGEBRA ---------------- */
    { id: "a5-sequencias", d: "A", t: "Leis de formação de sequências", base: ["a4-sequencias"],
      learn: ["A <b>lei de formação</b> diz como se obtém qualquer termo a partir da posição n. Em 3, 7, 11, 15…, o termo é 4n − 1.",
        "Também há sequências que multiplicam: 2, 6, 18, 54… multiplica por 3 (sequência geométrica)."],
      gen: function (h, tier) {
        if (Math.random() < 0.6) {
          var s = h.ri(2, 7), b = h.ri(-3, 6), seq = [1, 2, 3, 4].map(function (n) { return s * n + b; });
          if (seq[0] <= 0) { b = 1; seq = [1, 2, 3, 4].map(function (n) { return s * n + b; }); }
          var rule = s + "n" + (b ? (b > 0 ? " + " + b : " − " + (-b)) : "");
          var wrong = [(s + 1) + "n" + (b - 1 ? (b - 1 > 0 ? " + " + (b - 1) : " − " + (1 - b)) : ""), "n + " + s, s + "n + " + (b + s)];
          if (tier === 0) return { ask: "Sequência: " + seq.join(", ") + ", … Qual é o termo de ordem 10?", answer: 10 * s + b, hint: "Sobe " + s + " de cada vez.", steps: ["Termo = " + rule + ".", s + " × 10 " + (b >= 0 ? "+ " + b : "− " + (-b)) + " = " + (10 * s + b) + "."] };
          return h.mc(rule, wrong, { ask: "Qual é a lei de formação de " + seq.join(", ") + ", …?", hint: "Sobe " + s + " de cada vez: a lei começa por " + s + "n. Confirma com n = 1.", steps: ["Diferença constante: " + s + ".", "Para n = 1: " + s + " × 1 " + (b >= 0 ? "+ " + b : "− " + (-b)) + " = " + seq[0] + ".", "Lei: " + rule + "."] });
        }
        var a = h.ri(1, 4), r = h.ri(2, 3), g = [a, a * r, a * r * r, a * r * r * r];
        return { ask: "Sequência: " + g.join(", ") + ", … Qual é o termo seguinte?", answer: a * Math.pow(r, 4), hint: "Vê por quanto se multiplica de um termo para o outro.", steps: ["Multiplica por " + r + ".", g[3] + " × " + r + " = " + a * Math.pow(r, 4) + "."] };
      } },

    { id: "a5-expressoes", d: "A", t: "Expressões com uma letra", base: ["a4-expressoes"],
      learn: ["Uma letra pode representar qualquer número. Em 3n + 2, se n = 5, fica 3 × 5 + 2 = 17.",
        "Expressões diferentes podem ser <b>equivalentes</b>: 2n + n e 3n dão sempre o mesmo valor."],
      gen: function (h, tier) {
        if (Math.random() < 0.55) {
          var a = h.ri(2, 9), b = h.ri(1, 12), n = h.ri(2, tier ? 15 : 8);
          var form = h.pick(["plus", "minus", "times"]);
          if (form === "plus") return { ask: "Qual é o valor de " + a + "n + " + b + " quando n = " + n + "?", answer: a * n + b, hint: a + "n quer dizer " + a + " × n.", steps: [a + " × " + n + " + " + b + " = " + (a * n + b) + "."] };
          if (form === "minus") return { ask: "Qual é o valor de " + a + " × (n − 1) quando n = " + n + "?", answer: a * (n - 1), hint: "Primeiro o parêntese.", steps: ["n − 1 = " + (n - 1) + ".", a + " × " + (n - 1) + " = " + a * (n - 1) + "."] };
          return { ask: "Um bilhete custa n euros. Quanto custam " + a + " bilhetes se n = " + n + "?", answer: a * n, unit: "€", hint: "A expressão é " + a + "n.", steps: [a + " × " + n + " = " + a * n + " €."] };
        }
        var e = h.pick([["2n + n", "3n", ["2n", "n + 3", "2n²"]], ["4n − n", "3n", ["4", "5n", "4n"]], ["n + n + n + n", "4n", ["n + 4", "n⁴", "2n"]], ["5n + 2n", "7n", ["10n", "7", "5n + 2"]]]);
        return h.mc(e[1], e[2], { ask: "Qual expressão é equivalente a " + e[0] + "?", hint: "Experimenta n = 2 nas duas.", steps: [e[0] + " = " + e[1] + ", junta os n."] });
      } },

    /* ---------------- DADOS ---------------- */
    { id: "d5-freq", d: "D", t: "Frequência relativa, mediana e média", base: ["d4-media"],
      learn: ["A <b>frequência relativa</b> é a parte do total: se 6 de 24 alunos escolheram azul, é 6/24 = 1/4 = 25%.",
        "A <b>mediana</b> é o valor do meio quando os dados estão por ordem. Se forem dois no meio, é a média deles.",
        "A <b>média</b> é a soma a dividir pelo número de valores."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var total = h.pick([20, 25, 40, 50, 10]), part = h.ri(1, total - 1);
          var pct = part / total * 100;
          if (pct % 1) { part = total / 5; pct = 20; }
          return { ask: "Numa turma de " + total + " alunos, " + part + " vão a pé para a escola. Qual é a frequência relativa, em percentagem?", answer: pct, unit: "%", hint: "Faz " + part + "/" + total + " e transforma num denominador 100.", steps: [part + "/" + total + " = " + pct + "/100.", "= " + pct + "%."] };
        }
        var n = tier === 0 ? 5 : h.pick([5, 6, 7, 8]), vals = [];
        for (var i = 0; i < n; i++) vals.push(h.ri(1, 20));
        var s = vals.slice().sort(function (a, b) { return a - b; });
        var med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
        if (mode === 1) return { ask: "Dados: " + vals.join(", ") + ". Qual é a mediana?", answer: med, hint: "Põe por ordem e procura o meio.", steps: ["Por ordem: " + s.join(", ") + ".", n % 2 ? "O do meio é " + med + "." : "Os do meio são " + s[n / 2 - 1] + " e " + s[n / 2] + "; a média deles é " + h.fmt(med) + "."] };
        var sum = vals.reduce(function (a, b) { return a + b; }, 0);
        var mean = h.round(sum / n, 2);
        if (Math.abs(sum / n - mean) > 1e-9) { vals[0] += (n - sum % n) % n; sum = vals.reduce(function (a, b) { return a + b; }, 0); mean = sum / n; }
        return { ask: "Dados: " + vals.join(", ") + ". Qual é a média?", answer: mean, hint: "Soma todos e divide por " + n + ".", steps: ["Soma: " + sum + ".", sum + " ÷ " + n + " = " + h.fmt(mean) + "."] };
      } },

    { id: "d5-graficos", d: "D", t: "Gráficos de barras e circulares, e gráficos enganadores", base: ["d5-freq"],
      learn: ["No <b>gráfico circular</b>, cada fatia é uma parte do todo: metade do círculo é 50%, um quarto é 25%.",
        "No gráfico de barras, lê o valor na escala ao lado. Atenção: se a escala não começar no zero, as diferenças parecem maiores do que são. É um gráfico <b>enganador</b>."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var parts = h.pick([[1, 2], [1, 4], [3, 4], [1, 8], [1, 5]]);
          return { svg: h.pie(parts[0], parts[1]), ask: "A parte pintada mostra os alunos que preferem futebol. Que percentagem é?", answer: parts[0] / parts[1] * 100, unit: "%", hint: "Que fração do círculo está pintada?", steps: ["Está pintado " + parts[0] + "/" + parts[1] + ".", parts[0] + "/" + parts[1] + " = " + h.fmt(parts[0] / parts[1] * 100) + "%."] };
        }
        if (mode === 1) {
          var labels = ["Seg", "Ter", "Qua", "Qui"], v = labels.map(function () { return h.ri(2, 10) * 5; });
          var i = h.ri(0, 3);
          return { svg: h.bars(labels.map(function (l, k) { return { l: l, v: v[k] }; }), { top: 50, step: 10 }), ask: "Bilhetes vendidos por dia. Quantos se venderam " + (i === 0 ? "na " : "na ") + ["segunda", "terça", "quarta", "quinta"][i] + "?", answer: v[i], hint: "Segue o topo da barra até à escala. Cada linha vale 10.", steps: ["A barra chega a " + v[i] + "."] };
        }
        var lo = h.ri(90, 95), a = lo + h.ri(1, 3), b = a + h.ri(1, 3);
        return h.mc("Não, a escala começa em " + lo + " e exagera a diferença", ["Sim, a barra B é muito maior", "Sim, é o triplo"], { svg: h.bars([{ l: "A", v: a }, { l: "B", v: b }], { base: lo, top: lo + 10, step: 2 }), ask: "Olhando para o gráfico, a diferença entre A (" + a + ") e B (" + b + ") é grande?", hint: "Vê onde começa a escala vertical.", steps: ["A escala começa em " + lo + ", não em 0.", "A diferença real é só " + (b - a) + "."] });
      } },

    { id: "d5-prob", d: "D", t: "Probabilidade e frequência relativa", base: ["d4-prob"],
      learn: ["A probabilidade diz-se de 0% (impossível) a 100% (certo).",
        "Se repetirmos uma experiência muitas vezes, a <b>frequência relativa</b> dá uma boa estimativa: se em 200 lançamentos de uma pionés saiu “bico para cima” 120 vezes, a probabilidade estimada é 120/200 = 60%."],
      gen: function (h, tier) {
        var total = h.pick([50, 100, 200, 400]), k = h.ri(1, 9) * total / 10;
        if (Math.random() < 0.5) return { ask: "Lançou-se uma tampinha " + total + " vezes e caiu de pé " + k + " vezes. Qual é a probabilidade estimada de cair de pé, em percentagem?", answer: k / total * 100, unit: "%", hint: "Frequência relativa = " + k + "/" + total + ".", steps: [k + "/" + total + " = " + h.fmt(k / total) + " = " + h.fmt(k / total * 100) + "%."] };
        var p = h.pick([0, 25, 50, 75, 100]);
        var txt = { 0: "Impossível", 25: "Pouco provável", 50: "Igualmente provável", 75: "Provável", 100: "Certo" }[p];
        return h.mc(txt, ["Impossível", "Pouco provável", "Igualmente provável", "Provável", "Certo"].filter(function (x) { return x !== txt; }).slice(0, 3), { ask: "Um acontecimento tem probabilidade " + p + "%. Como se descreve?", hint: "0% nunca, 100% sempre, 50% metade das vezes.", steps: [p + "% é " + txt.toLowerCase() + "."] });
      } },

    /* ---------------- GEOMETRIA ---------------- */
    { id: "g5-angulos", d: "G", t: "Retas, amplitude de ângulos, complementares e suplementares", base: ["g3-poligonos", "g4-quadrilateros"],
      learn: ["Mede-se a amplitude de um ângulo em <b>graus</b> (°) com o transferidor. O ângulo reto tem 90° e o raso 180°.",
        "Agudo: menos de 90°. Obtuso: entre 90° e 180°.",
        "Dois ângulos são <b>complementares</b> se somam 90°, e <b>suplementares</b> se somam 180°.",
        "Duas retas no plano são paralelas (nunca se cruzam) ou concorrentes (cruzam-se). Se se cruzam em ângulo reto, são perpendiculares."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) { var a = h.ri(10, 80); return { svg: tier === 0 ? h.angle(a) : "", ask: "Qual é o complementar de um ângulo de " + a + "°?", answer: 90 - a, unit: "°", hint: "Complementares somam 90°.", steps: ["90 − " + a + " = " + (90 - a) + "°."] }; }
        if (mode === 1) { var b = h.ri(20, 170); return { ask: "Qual é o suplementar de um ângulo de " + b + "°?", answer: 180 - b, unit: "°", hint: "Suplementares somam 180°.", steps: ["180 − " + b + " = " + (180 - b) + "°."] }; }
        var c = h.pick([h.ri(10, 85), 90, h.ri(95, 175), 180]);
        var cls = c < 90 ? "Agudo" : c === 90 ? "Reto" : c < 180 ? "Obtuso" : "Raso";
        return h.mc(cls, ["Agudo", "Reto", "Obtuso", "Raso"].filter(function (x) { return x !== cls; }), { svg: h.angle(c), ask: "Um ângulo tem " + c + "°. Como se classifica?", hint: "Compara com 90° e 180°.", steps: [c + "° é " + cls.toLowerCase() + "."] });
      } },

    { id: "g5-triangulos", d: "G", t: "Classificar e construir triângulos", base: ["g5-angulos"],
      learn: ["Quanto aos lados: <b>equilátero</b> (3 lados iguais), <b>isósceles</b> (2 iguais), <b>escaleno</b> (todos diferentes).",
        "Quanto aos ângulos: <b>acutângulo</b> (3 agudos), <b>retângulo</b> (um reto), <b>obtusângulo</b> (um obtuso).",
        "Só se consegue construir um triângulo se cada lado for <b>menor que a soma dos outros dois</b>: com 3, 4 e 10 cm não dá."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var t = h.pick([[5, 5, 5, "Equilátero"], [6, 6, 4, "Isósceles"], [3, 4, 5, "Escaleno"], [7, 5, 7, "Isósceles"], [4, 6, 8, "Escaleno"]]);
          return h.mc(t[3], ["Equilátero", "Isósceles", "Escaleno"].filter(function (x) { return x !== t[3]; }), { ask: "Um triângulo tem lados de " + t[0] + ", " + t[1] + " e " + t[2] + " cm. Quanto aos lados, é…", hint: "Conta quantos lados são iguais.", steps: [t[3] + "."] });
        }
        if (mode === 1) {
          var a = h.ri(2, 9), b = h.ri(2, 9), c = h.pick([a + b - 1, a + b + h.ri(1, 4), Math.abs(a - b) + 1, h.ri(Math.abs(a - b) + 1, a + b - 1)]);
          var ok = c < a + b && a < b + c && b < a + c;
          return h.mc(ok ? "Sim" : "Não", [ok ? "Não" : "Sim"], { ask: "É possível construir um triângulo com lados de " + a + ", " + b + " e " + c + " cm?", hint: "O maior lado tem de ser menor que a soma dos outros dois.", steps: ["Maior lado: " + Math.max(a, b, c) + ". Soma dos outros: " + (a + b + c - Math.max(a, b, c)) + ".", ok ? "É menor: dá." : "Não é menor: não dá."] });
        }
        var ang = h.pick([[60, 60, 60, "Acutângulo"], [90, 45, 45, "Retângulo"], [120, 30, 30, "Obtusângulo"], [90, 60, 30, "Retângulo"], [70, 60, 50, "Acutângulo"], [100, 50, 30, "Obtusângulo"]]);
        if (tier === 2) return h.mc("Não", ["Sim"], { ask: "Um triângulo pode ser retângulo e obtusângulo ao mesmo tempo?", hint: "Um ângulo reto e um obtuso já somam mais de 180°.", steps: ["90° + mais de 90° já passa 180°.", "Não pode."] });
        return h.mc(ang[3], ["Acutângulo", "Retângulo", "Obtusângulo"].filter(function (x) { return x !== ang[3]; }), { ask: "Os ângulos de um triângulo medem " + ang[0] + "°, " + ang[1] + "° e " + ang[2] + "°. Quanto aos ângulos, é…", hint: "Há algum ângulo de 90° ou maior?", steps: [ang[3] + "."] });
      } },

    { id: "g5-areas", d: "G", t: "Área do paralelogramo e do triângulo", base: ["g4-area"],
      learn: ["Um <b>paralelogramo</b> pode cortar-se e recompor-se num retângulo: área = base × altura.",
        "Um <b>triângulo</b> é metade de um paralelogramo: área = base × altura ÷ 2.",
        "A altura é sempre perpendicular à base (faz ângulo reto com ela)."],
      gen: function (h, tier) {
        var b = h.ri(3, 16), a = h.ri(2, 12);
        if (Math.random() < 0.5) {
          if ((b * a) % 2) b += 1;
          return { svg: h.plane([], { max: Math.max(b, a) + 1, polys: [{ pts: [[0, 0], [b, 0], [0, a]] }] }).replace("referencial", "triângulo"), ask: "Um triângulo tem base " + b + " cm e altura " + a + " cm. Qual é a área?", answer: b * a / 2, unit: "cm²", hint: "Área = base × altura ÷ 2.", steps: [b + " × " + a + " = " + b * a + ".", b * a + " ÷ 2 = " + b * a / 2 + " cm²."] };
        }
        if (tier === 2) { var A = b * a; return { ask: "Um paralelogramo tem área " + A + " m² e base " + b + " m. Qual é a altura?", answer: a, unit: "m", hint: "base × altura = área.", steps: [A + " ÷ " + b + " = " + a + " m."] }; }
        return { ask: "Um paralelogramo tem base " + b + " cm e altura " + a + " cm. Qual é a área?", answer: b * a, unit: "cm²", hint: "Recorta e transforma num retângulo: base × altura.", steps: [b + " × " + a + " = " + b * a + " cm²."] };
      } },

    { id: "g5-poliedros", d: "G", t: "Poliedros: faces, vértices, arestas e planificações", base: ["g4-planificacoes"],
      learn: ["Num <b>prisma</b> com base de n lados: n + 2 faces, 2n vértices, 3n arestas.",
        "Numa <b>pirâmide</b> com base de n lados: n + 1 faces, n + 1 vértices, 2n arestas.",
        "No prisma, as duas bases são faces paralelas."],
      gen: function (h, tier) {
        var n = h.ri(3, tier ? 12 : 6), prism = Math.random() < 0.5;
        var what = h.ri(0, 2), names = ["faces", "vértices", "arestas"];
        var vals = prism ? [n + 2, 2 * n, 3 * n] : [n + 1, n + 1, 2 * n];
        var nm = { 3: "triangular", 4: "quadrangular", 5: "pentagonal", 6: "hexagonal", 7: "heptagonal", 8: "octogonal" }[n] || "com base de " + n + " lados";
        return { ask: (what === 1 ? "Quantos " : "Quantas ") + names[what] + " tem " + (prism ? "um prisma " : "uma pirâmide ") + nm + "?", answer: vals[what], hint: prism ? "Prisma: n + 2 faces, 2n vértices, 3n arestas." : "Pirâmide: n + 1 faces, n + 1 vértices, 2n arestas.", steps: ["A base tem " + n + " lados.", names[what] + ": " + vals[what] + "."] };
      } }
  ]);
})();
