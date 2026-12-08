/* 3.º ano · Aprendizagens Essenciais de Matemática */
(function () {
  "use strict";
  var C = window.TourCurr;

  C.add(3, [
    /* ---------------- NÚMEROS ---------------- */
    { id: "n3-numeros", d: "N", t: "Números até 10 000: ler, comparar e ordenar",
      learn: ["Cada algarismo vale conforme o lugar onde está: <b>milhares, centenas, dezenas, unidades</b>. Em 4 352 há 4 milhares, 3 centenas, 5 dezenas e 2 unidades.",
        "Para comparar dois números, olha primeiro para o lugar maior. Se forem iguais, passa ao seguinte. O sinal &lt; quer dizer “menor do que” e &gt; “maior do que”."],
      gen: function (h, tier) {
        var max = [999, 9999, 9999][tier];
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var a = h.ri(100, max), b = h.ri(100, max);
          if (tier >= 1 && Math.random() < 0.6) { b = a + h.pick([-1, 1]) * h.pick([10, 100, 1000, 9]); if (b < 100) b = a + 10; }
          if (a === b) b = a + 1;
          var ans = a < b ? "&lt;" : "&gt;";
          return h.mc(ans, [ans === "&lt;" ? "&gt;" : "&lt;", "="], { ask: "Qual é o sinal certo? " + h.fmt(a) + " ? " + h.fmt(b),
            hint: "Compara primeiro os milhares, depois as centenas, as dezenas e por fim as unidades.",
            steps: ["Olha para o algarismo do lugar maior em cada número.", "O primeiro lugar onde são diferentes decide.", h.fmt(a) + " " + ans + " " + h.fmt(b) + "."] });
        }
        if (mode === 1) {
          var n = h.ri(1000, 9999), place = h.pick([["milhares", 1000], ["centenas", 100], ["dezenas", 10]]);
          var digit = Math.floor(n / place[1]) % 10;
          return { ask: "Quantas <b>" + place[0] + "</b> soltas tem o número " + h.fmt(n) + "? (o algarismo das " + place[0] + ")", answer: digit,
            hint: "Lê o número da direita para a esquerda: unidades, dezenas, centenas, milhares.",
            steps: ["Unidades: " + (n % 10) + ", dezenas: " + (Math.floor(n / 10) % 10) + ", centenas: " + (Math.floor(n / 100) % 10) + ", milhares: " + Math.floor(n / 1000) + ".", "O algarismo das " + place[0] + " é " + digit + "."] };
        }
        var nums = [h.ri(1000, 9999), h.ri(1000, 9999), h.ri(1000, 9999), h.ri(1000, 9999)];
        if (tier === 0) nums = nums.map(function (x) { return Math.round(x / 100) * 100; });
        var sorted = nums.slice().sort(function (x, y) { return x - y; });
        var big = Math.random() < 0.5;
        var ans2 = big ? sorted[3] : sorted[0];
        return h.mc(h.fmt(ans2), nums.filter(function (x) { return x !== ans2; }).map(function (v) { return h.fmt(v); }), {
          ask: "Qual é o " + (big ? "maior" : "menor") + " número?", hint: "Compara os milhares de todos. Se houver empate, compara as centenas.",
          steps: ["Por ordem crescente: " + sorted.map(function (v) { return h.fmt(v); }).join(" &lt; ") + ".", "O " + (big ? "maior" : "menor") + " é " + h.fmt(ans2) + "."] });
      } },

    { id: "n3-arredondar", d: "N", t: "Decompor e arredondar números", base: ["n3-numeros"],
      learn: ["Decompor é partir o número pelos lugares: 3 708 = 3 000 + 700 + 8.",
        "Arredondar à centena é escolher a centena mais perto. Olha para o algarismo logo à direita: se for 5 ou mais, sobe; se for menos de 5, fica.",
        "Exemplo: 4 362 arredondado à centena é 4 400, porque o 6 das dezenas é 5 ou mais."],
      gen: function (h, tier) {
        if (h.ri(0, 2) === 0) {
          var t1 = h.ri(1, 9), c = h.ri(0, 9), d = h.ri(0, 9), u = h.ri(0, 9);
          var n = t1 * 1000 + c * 100 + d * 10 + u;
          var parts = [t1 * 1000, c * 100, d * 10, u].filter(function (x) { return x; });
          var miss = h.pick(parts);
          var shown = parts.map(function (x) { return x === miss ? "?" : h.fmt(x); }).join(" + ");
          return { ask: h.fmt(n) + " = " + shown + ". Quanto vale o ?", answer: miss, hint: "Cada parte é um algarismo vezes o valor do seu lugar.",
            steps: ["Decompõe: " + parts.map(function (v) { return h.fmt(v); }).join(" + ") + ".", "A parte que falta é " + h.fmt(miss) + "."] };
        }
        var to = h.pick(tier === 0 ? [10, 100] : [10, 100, 1000]);
        var n2 = h.ri(1000, 9999);
        if (tier === 2 && Math.random() < 0.5) n2 = Math.floor(n2 / to) * to + to / 2;
        var r = Math.round(n2 / to) * to;
        var name = { 10: "dezena", 100: "centena", 1000: "milhar" }[to];
        return { ask: "Arredonda " + h.fmt(n2) + (to === 1000 ? " ao " : " à ") + name + ".", answer: r, hint: "Olha para o algarismo logo à direita " + (to === 1000 ? "do " : "da ") + name + ". 5 ou mais sobe.",
          steps: ["As duas opções são " + h.fmt(Math.floor(n2 / to) * to) + " e " + h.fmt(Math.floor(n2 / to) * to + to) + ".", "O algarismo à direita é " + (Math.floor(n2 / (to / 10)) % 10) + ".", "Fica " + h.fmt(r) + "."] };
      } },

    { id: "n3-tabuadas", d: "N", t: "Tabuadas do 6, 7, 8 e 9 e ×10, ×100, ×1000",
      learn: ["As tabuadas do 6, 7, 8 e 9 ficam fáceis com truques: 6 × 7 é 5 × 7 mais um 7; 9 × 8 é 10 × 8 menos um 8.",
        "Multiplicar por 10 acrescenta um zero, por 100 dois zeros e por 1000 três: 34 × 100 = 3 400.",
        "A divisão é o contrário: se 7 × 8 = 56, então 56 ÷ 8 = 7."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 2);
        if (mode === 0) {
          var a = h.pick([6, 7, 8, 9]), b = h.ri(tier === 0 ? 1 : 3, 10);
          return { ask: a + " × " + b + " = ?", answer: a * b, hint: "Pensa em 5 × " + b + " = " + (5 * b) + " e junta mais " + (a - 5) + " vezes " + b + ".",
            steps: ["5 × " + b + " = " + 5 * b + ".", (a - 5) + " × " + b + " = " + (a - 5) * b + ".", "Total: " + a * b + "."] };
        }
        if (mode === 1) {
          var n = h.ri(2, tier === 0 ? 9 : 99), m = h.pick([10, 100, 1000]);
          if (Math.random() < 0.5 || tier === 0) return { ask: n + " × " + h.fmt(m) + " = ?", answer: n * m, hint: "Acrescenta tantos zeros quantos tem o " + m + ".", steps: [h.fmt(m) + " tem " + (String(m).length - 1) + (m === 10 ? " zero." : " zeros."), "Fica " + h.fmt(n * m) + "."] };
          return { ask: h.fmt(n * m) + " ÷ " + h.fmt(m) + " = ?", answer: n, hint: "Dividir por " + m + " tira " + (String(m).length - 1) + " zeros.", steps: ["Tira " + (String(m).length - 1) + " zeros a " + h.fmt(n * m) + ".", "Fica " + n + "."] };
        }
        var a2 = h.pick([6, 7, 8, 9]), b2 = h.ri(2, 10);
        return { ask: (a2 * b2) + " ÷ " + a2 + " = ?", answer: b2, hint: a2 + " vezes quanto dá " + a2 * b2 + "?", steps: [a2 + " × " + b2 + " = " + a2 * b2 + ".", "Logo " + a2 * b2 + " ÷ " + a2 + " = " + b2 + "."] };
      } },

    { id: "n3-adsub", d: "N", t: "Adição e subtração (algoritmo até 4 algarismos)", base: ["n3-numeros"],
      learn: ["No algoritmo, alinha as unidades por baixo das unidades, as dezenas por baixo das dezenas, e assim por diante.",
        "Na adição, quando uma coluna passa de 9, <b>vai um</b> para a coluna seguinte. Na subtração, se o de cima for menor, <b>pede emprestado</b> uma dezena (ou centena) ao lado.",
        "Antes de fazer a conta, estima: 2 980 + 1 030 é perto de 3 000 + 1 000 = 4 000."],
      gen: function (h, tier) {
        var max = [999, 4999, 9999][tier];
        var a = h.ri(100, max), b = h.ri(100, max);
        if (Math.random() < 0.5) {
          if (a + b > 9999) b = 9999 - a;
          var story = Math.random() < 0.4 && tier > 0;
          return { ask: story ? "Na primeira noite foram " + h.fmt(a) + " pessoas ao concerto e na segunda " + h.fmt(b) + ". Quantas foram ao todo?" : h.fmt(a) + " + " + h.fmt(b) + " = ?", answer: a + b,
            hint: "Soma coluna a coluna, das unidades para a esquerda. Se passar de 9, vai um.",
            steps: ["Estima: perto de " + h.fmt(Math.round(a / 100) * 100) + " + " + h.fmt(Math.round(b / 100) * 100) + ".", "Unidades, dezenas, centenas, milhares, com o “vai um”.", "Resultado: " + h.fmt(a + b) + "."] };
        }
        if (a < b) { var t = a; a = b; b = t; }
        var story2 = Math.random() < 0.4 && tier > 0;
        return { ask: story2 ? "Havia " + h.fmt(a) + " bilhetes. Venderam-se " + h.fmt(b) + ". Quantos sobram?" : h.fmt(a) + " − " + h.fmt(b) + " = ?", answer: a - b,
          hint: "Subtrai coluna a coluna. Se o algarismo de cima for menor, pede emprestado ao lado.",
          steps: ["Alinha as colunas.", "Subtrai das unidades para a esquerda, com empréstimos.", "Resultado: " + h.fmt(a - b) + ".", "Confirma: " + h.fmt(a - b) + " + " + h.fmt(b) + " = " + h.fmt(a) + "."] };
      } },

    { id: "n3-multdiv", d: "N", t: "Problemas de multiplicação e divisão", base: ["n3-tabuadas"],
      learn: ["Multiplicar serve para grupos iguais: 6 caixas com 8 lápis são 6 × 8 = 48 lápis.",
        "Também serve para <b>combinações</b>: com 3 t-shirts e 4 calças, há 3 × 4 = 12 maneiras de vestir.",
        "Dividir é repartir em partes iguais, ou ver quantos grupos cabem: 42 ÷ 7 = 6."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var a = h.ri(3, 9), b = h.ri(3, tier === 2 ? 25 : 9);
          var thing = h.pick([["caixas", "lápis", "Quantos"], ["filas", "cadeiras", "Quantas"], ["pacotes", "autocolantes", "Quantos"]]);
          return { ask: "Há " + a + " " + thing[0] + " com " + b + " " + thing[1] + " cada. " + thing[2] + " " + thing[1] + " há ao todo?", answer: a * b, hint: "São " + a + " grupos iguais de " + b + ".", steps: [a + " grupos de " + b + " é " + a + " × " + b + ".", a + " × " + b + " = " + a * b + "."] };
        }
        if (mode === 1) {
          var p = h.ri(2, 5), q = h.ri(2, 6), r = tier === 2 ? h.ri(2, 3) : 1;
          var ask = "A Charisse tem " + p + " t-shirts e " + q + " saias" + (r > 1 ? " e " + r + " pares de ténis" : "") + ". De quantas maneiras diferentes se pode vestir?";
          return { ask: ask, answer: p * q * r, hint: "Para cada t-shirt, há " + q + " saias possíveis.", steps: ["Cada t-shirt combina com cada saia: " + p + " × " + q + " = " + p * q + "." + (r > 1 ? " E cada uma dessas com " + r + " ténis: " + p * q + " × " + r + " = " + p * q * r + "." : "")] };
        }
        var per = h.ri(3, 9), groups = h.ri(3, 9), total = per * groups;
        if (tier >= 1 && Math.random() < 0.5) return { ask: total + " cromos são repartidos igualmente por " + groups + " amigos. Quantos recebe cada um?", answer: per, hint: groups + " vezes quanto dá " + total + "?", steps: [total + " ÷ " + groups + " = " + per + ", porque " + groups + " × " + per + " = " + total + "."] };
        return { ask: "Há " + total + " ovos. Cada caixa leva " + per + ". Quantas caixas se enchem?", answer: groups, hint: "Quantas vezes cabe o " + per + " em " + total + "?", steps: [total + " ÷ " + per + " = " + groups + "."] };
      } },

    { id: "n3-calcmental", d: "N", t: "Cálculo mental e estimativas", base: ["n3-adsub"],
      learn: ["Para somar de cabeça, usa números redondos: 398 + 250 é 400 + 250 − 2 = 648 (compensação).",
        "Para multiplicar, parte o número: 6 × 23 = 6 × 20 + 6 × 3 = 120 + 18 = 138.",
        "Estimar é dar um valor aproximado para saber se o resultado faz sentido."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var a = h.ri(1, 9) * 100 - h.ri(1, 3), b = h.ri(1, 9) * 10 + (tier ? h.ri(1, 9) * 100 : 0);
          return { ask: "Calcula de cabeça: " + a + " + " + b, answer: a + b, hint: a + " está quase em " + (a + (100 - a % 100)) + ".", steps: [a + " = " + (a + (100 - a % 100)) + " − " + (100 - a % 100) + ".", (a + (100 - a % 100)) + " + " + b + " = " + (a + (100 - a % 100) + b) + ".", "Tira " + (100 - a % 100) + ": " + (a + b) + "."] };
        }
        if (mode === 1) {
          var m = h.ri(3, 9), n = h.ri(12, tier === 0 ? 19 : 49);
          return { ask: "Calcula de cabeça: " + m + " × " + n, answer: m * n, hint: "Parte o " + n + " em " + (n - n % 10) + " + " + n % 10 + ".", steps: [m + " × " + (n - n % 10) + " = " + m * (n - n % 10) + ".", m + " × " + n % 10 + " = " + m * (n % 10) + ".", "Soma: " + m * n + "."] };
        }
        var x = h.ri(110, 990), y = h.ri(110, 990), s = x + y, est = Math.round(x / 100) * 100 + Math.round(y / 100) * 100;
        return h.mc(h.fmt(est), [h.fmt(est + 200), h.fmt(Math.max(100, est - 200)), h.fmt(est + 1000)], { ask: "Qual é a melhor estimativa para " + x + " + " + y + "?", hint: "Arredonda cada parcela à centena.", steps: [x + " ≈ " + Math.round(x / 100) * 100 + " e " + y + " ≈ " + Math.round(y / 100) * 100 + ".", "Estimativa: " + est + " (o valor exato é " + s + ")."] });
      } },

    { id: "n3-fracoes", d: "N", t: "Frações: parte de um todo", base: ["n3-multdiv"],
      learn: ["Uma fração diz em quantas partes <b>iguais</b> se dividiu o todo (o <b>denominador</b>, em baixo) e quantas se tomaram (o <b>numerador</b>, em cima).",
        "Se uma pizza tem 4 fatias iguais e comes 3, comeste 3/4. Com o mesmo denominador, é maior a fração com mais partes: 3/8 &lt; 5/8.",
        "Para achar 1/3 de 12, divide 12 em 3 partes iguais: 4."],
      fig: function (h) { return h.pie(3, 4); },
      gen: function (h, tier) {
        var mode = h.ri(0, 3);
        if (mode === 0) {
          var d = h.pick([2, 3, 4, 5, 6, 8]), n = h.ri(1, d - 1);
          var fig = Math.random() < 0.5 ? h.pie(n, d) : h.barFrac(n, d);
          return { kind: "frac", answer: [n, d], svg: fig, ask: "Que fração da figura está pintada?", hint: "Conta todas as partes (em baixo) e as pintadas (em cima).", steps: ["Há " + d + " partes iguais.", n + " estão pintadas.", "Fração: " + n + "/" + d + "."] };
        }
        if (mode === 1) {
          var d2 = h.pick([4, 5, 6, 8, 10]), a = h.ri(1, d2 - 1), b = h.ri(1, d2 - 1);
          if (a === b) b = a === 1 ? 2 : a - 1;
          var ans = a > b ? a + "/" + d2 : b + "/" + d2;
          return h.mc(ans, [a > b ? b + "/" + d2 : a + "/" + d2], { ask: "Qual é maior: " + a + "/" + d2 + " ou " + b + "/" + d2 + "?", hint: "As partes têm o mesmo tamanho. Ganha quem tem mais partes.", steps: ["O denominador é igual: " + d2 + " partes.", "Mais partes é maior: " + ans + "."] });
        }
        if (mode === 2) {
          var den = h.pick([2, 3, 4]), per = h.ri(2, tier ? 9 : 5), total = den * per, num = tier >= 2 && den > 2 ? h.ri(2, den - 1) : 1;
          return { ask: "Quanto é " + num + "/" + den + " de " + total + "?", answer: num * per, hint: "Primeiro divide " + total + " em " + den + " partes iguais.", steps: [total + " ÷ " + den + " = " + per + ".", (num > 1 ? num + " partes: " + num + " × " + per + " = " + num * per : "Uma parte é " + per) + "."] };
        }
        var pairs = [["metade", "1/2", ["2/4", "4/8"]], ["um quarto", "1/4", ["2/8"]], ["um terço", "1/3", ["2/6"]]];
        var p = h.pick(pairs);
        var right = h.pick(p[2]);
        var wrong = { "1/2": ["1/4", "2/3", "3/4"], "1/4": ["1/2", "2/4", "1/3"], "1/3": ["1/2", "3/6", "2/3"] }[p[1]];
        return h.mc(right, wrong, { ask: "Qual destas frações é igual a " + p[0] + " (" + p[1] + ")?", hint: "Desenha a mesma barra cortada em mais partes.", steps: ["Cortar cada parte ao meio duplica o número de partes e as pintadas.", p[1] + " = " + right + "."] });
      } },

    /* ---------------- ÁLGEBRA ---------------- */
    { id: "a3-sequencias", d: "A", t: "Sequências de repetição e de crescimento",
      learn: ["Numa sequência de <b>repetição</b>, um grupo repete-se sempre: 🔴🔵🔵 🔴🔵🔵… O grupo tem 3 elementos, por isso o 9.º é o último do grupo.",
        "Numa sequência de <b>crescimento</b>, cada termo muda sempre da mesma maneira: 4, 7, 10, 13… sobe 3 de cada vez."],
      gen: function (h, tier) {
        if (Math.random() < 0.45) {
          var sets = [["🔴", "🔵"], ["🔴", "🔵", "🔵"], ["⭐", "🎵", "🎵", "⭐"], ["🔺", "⬛", "⚪"]];
          var g = h.pick(sets), len = g.length, pos = tier === 0 ? h.ri(len + 1, 2 * len + 2) : h.ri(10, tier === 2 ? 50 : 20);
          var shown = [];
          for (var i = 0; i < len * 2; i++) shown.push(g[i % len]);
          var ans = g[(pos - 1) % len];
          var uniq = g.filter(function (v, i2) { return g.indexOf(v) === i2; });
          return h.mc(ans, uniq.filter(function (x) { return x !== ans; }), { ask: "A sequência repete-se: " + shown.join(" ") + " … Qual é o " + pos + ".º elemento?", hint: "O grupo que se repete tem " + len + " elementos. Vê o resto da divisão de " + pos + " por " + len + ".",
            steps: ["O grupo é " + g.join(" ") + " (" + len + " elementos).", pos + " ÷ " + len + " dá resto " + (pos % len) + ".", "Resto " + (pos % len) + (pos % len === 0 ? " é o último do grupo" : " é o " + (pos % len) + ".º do grupo") + ": " + ans + "."] });
        }
        var start = h.ri(1, 12), step = h.ri(2, tier === 0 ? 5 : 9);
        var seq = [start, start + step, start + 2 * step, start + 3 * step];
        var k = tier === 2 ? h.ri(8, 12) : 5;
        var ans2 = start + (k - 1) * step;
        return { ask: "Continua a sequência: " + seq.join(", ") + ", … Qual é o " + k + ".º termo?", answer: ans2, hint: "Vê quanto sobe de um termo para o seguinte.",
          steps: ["Sobe " + step + " de cada vez.", "Do 1.º ao " + k + ".º há " + (k - 1) + " saltos de " + step + ".", start + " + " + (k - 1) + " × " + step + " = " + ans2 + "."] };
      } },

    { id: "a3-igualdades", d: "A", t: "Igualdades e expressões", base: ["n3-tabuadas"],
      learn: ["Uma igualdade é verdadeira quando os dois lados valem o mesmo: 6 × 7 = 6 × 5 + 6 × 2.",
        "Muitas vezes nem é preciso calcular: 25 + 38 e 38 + 25 são iguais porque a ordem não muda a soma.",
        "Par + par dá par, ímpar + ímpar dá par, par + ímpar dá ímpar."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var a = h.ri(3, 9), b = h.ri(4, 9), c = h.ri(1, b - 1);
          return { ask: a + " × " + b + " = " + a + " × " + c + " + " + a + " × ?", answer: b - c, hint: b + " é " + c + " mais quanto?", steps: [b + " = " + c + " + " + (b - c) + ".", "Então " + a + " × " + b + " = " + a + " × " + c + " + " + a + " × " + (b - c) + "."] };
        }
        if (mode === 1) {
          var x = h.ri(11, 99), y = h.ri(11, 99), d = h.ri(1, 9);
          var forms = [
            [x + " + " + y + " e " + y + " + " + x, "São iguais"],
            [x + " + " + y + " e " + x + " + " + (y + d), "A segunda é maior"],
            [x + " − " + d + " e " + x + " − " + (d + 2), "A primeira é maior"]
          ];
          var f = h.pick(forms);
          return h.mc(f[1], ["São iguais", "A primeira é maior", "A segunda é maior"], { ask: "Sem calcular, compara: " + f[0] + ".", hint: "Vê o que muda de uma expressão para a outra.", steps: ["Compara as partes que são diferentes.", f[1] + "."] });
        }
        var p = h.ri(10, 99), q = h.ri(10, 99);
        var par = (p + q) % 2 === 0 ? "Par" : "Ímpar";
        return h.mc(par, [par === "Par" ? "Ímpar" : "Par"], { ask: "Sem fazer a conta, " + p + " + " + q + " dá um número par ou ímpar?", hint: "Olha só para os algarismos das unidades: " + (p % 10) + " e " + (q % 10) + ".", steps: [p + " é " + (p % 2 ? "ímpar" : "par") + " e " + q + " é " + (q % 2 ? "ímpar" : "par") + ".", "Por isso a soma é " + par.toLowerCase() + "."] });
      } },

    /* ---------------- DADOS ---------------- */
    { id: "d3-dados", d: "D", t: "Tabelas de frequência, moda, mínimo e máximo",
      learn: ["Numa <b>tabela de frequências</b> conta-se quantas vezes aparece cada resposta.",
        "A <b>moda</b> é o valor que aparece mais vezes. O <b>mínimo</b> é o menor valor e o <b>máximo</b> o maior.",
        "No gráfico de <b>caule e folhas</b>, o caule são as dezenas e as folhas as unidades: 3 | 2 5 quer dizer 32 e 35."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        var names = ["Pop", "Rock", "Rap", "Fado"];
        if (mode === 0) {
          var vals = names.map(function () { return h.ri(2, 12); });
          var mx = Math.max.apply(null, vals);
          if (vals.filter(function (v) { return v === mx; }).length > 1) vals[0] = mx + 1;
          mx = Math.max.apply(null, vals);
          var moda = names[vals.indexOf(mx)];
          return h.mc(moda, names.filter(function (n) { return n !== moda; }), { svg: h.bars(names.map(function (n, i) { return { l: n, v: vals[i] }; })), ask: "Votação da música preferida da turma. Qual é a moda?", hint: "A moda é a barra mais alta.", steps: ["Procura o valor com mais votos.", moda + " tem " + mx + " votos: é a moda."] });
        }
        var data = [];
        for (var i = 0; i < (tier ? 9 : 6); i++) data.push(h.ri(20, 59));
        if (mode === 1) {
          var ask = h.pick(["mínimo", "máximo"]);
          var ans = ask === "mínimo" ? Math.min.apply(null, data) : Math.max.apply(null, data);
          var sorted = data.slice().sort(function (a, b) { return a - b; });
          var stems = {};
          sorted.forEach(function (v) { var s = Math.floor(v / 10); (stems[s] = stems[s] || []).push(v % 10); });
          var plot = Object.keys(stems).map(function (s) { return s + " | " + stems[s].join(" "); }).join("<br>");
          return { ask: "Alturas de saltos, em centímetros, num caule e folhas:<br><span class=\"mono\">" + plot + "</span><br>Qual é o " + ask + "?", answer: ans, unit: "cm", hint: "Caule = dezenas, folha = unidades. O " + ask + " está no " + (ask === "mínimo" ? "início" : "fim") + ".", steps: ["Lê os valores: " + sorted.join(", ") + ".", "O " + ask + " é " + ans + "."] };
        }
        var seen = [], counts = {};
        for (var k = 0; k < 10; k++) { var v = h.pick(["🍎", "🍌", "🍓", "🍐"]); seen.push(v); counts[v] = (counts[v] || 0) + 1; }
        var fruit = h.pick(Object.keys(counts));
        return { ask: "Fruta preferida de 10 alunos: " + seen.join(" ") + ". Quantos escolheram " + fruit + "? (frequência absoluta)", answer: counts[fruit], hint: "Conta só os " + fruit + ".", steps: ["Contando os " + fruit + ": " + counts[fruit] + "."] };
      } },

    { id: "d3-prob", d: "D", t: "Impossível, possível ou certo",
      learn: ["Um acontecimento é <b>certo</b> se acontece sempre, <b>impossível</b> se nunca pode acontecer, e <b>possível</b> se pode ou não acontecer.",
        "Num saco só com berlindes azuis, tirar um azul é certo e tirar um vermelho é impossível."],
      gen: function (h) {
        var bag = h.pick([
          { d: "um saco com 5 berlindes azuis", items: [["tirar um berlinde azul", "Certo"], ["tirar um berlinde vermelho", "Impossível"]] },
          { d: "um saco com 3 berlindes azuis e 2 vermelhos", items: [["tirar um berlinde azul", "Possível"], ["tirar um berlinde verde", "Impossível"], ["tirar um berlinde azul ou vermelho", "Certo"]] },
          { d: "um dado normal com faces de 1 a 6", items: [["sair o 7", "Impossível"], ["sair um número menor que 7", "Certo"], ["sair o 4", "Possível"], ["sair um número par", "Possível"]] },
          { d: "o calendário", items: [["amanhã ser segunda-feira", "Possível"], ["um mês ter 40 dias", "Impossível"], ["depois de domingo vir segunda-feira", "Certo"]] }
        ]);
        var it = h.pick(bag.items);
        return h.mc(it[1], ["Certo", "Possível", "Impossível"], { ask: "Com " + bag.d + ": " + it[0] + " é…", hint: "Pergunta-te: pode acontecer? Acontece sempre?", steps: ["Pensa em todos os resultados possíveis.", "Este acontecimento é " + it[1].toLowerCase() + "."] });
      } },

    /* ---------------- GEOMETRIA E MEDIDA ---------------- */
    { id: "g3-orientacao", d: "G", t: "Coordenadas em mapas e quartos de volta",
      learn: ["Num mapa com quadrícula, a posição diz-se com uma letra (coluna) e um número (linha), por exemplo C3.",
        "Um <b>quarto de volta</b> à direita muda a direção: Norte → Este → Sul → Oeste → Norte."],
      gen: function (h, tier) {
        if (Math.random() < 0.55) {
          var x = h.ri(0, 5), y = h.ri(0, 5);
          var label = "ABCDEF"[x] + y;
          var wrong = ["ABCDEF"[y] + x, "ABCDEF"[(x + 1) % 6] + y, "ABCDEF"[x] + ((y + 1) % 6)];
          return h.mc(label, wrong, { svg: h.plane([{ x: x, y: y, l: "★" }], { letters: true, max: 5 }), ask: "Em que quadrícula está a estrela?", hint: "Primeiro a letra de baixo (coluna), depois o número ao lado (linha).", steps: ["Desce da estrela até às letras: " + "ABCDEF"[x] + ".", "Vai da estrela até aos números: " + y + ".", "Posição: " + label + "."] });
        }
        var dirs = ["Norte", "Este", "Sul", "Oeste"];
        var s = h.ri(0, 3), turns = h.ri(1, tier === 0 ? 1 : 3), side = h.pick(["direita", "esquerda"]);
        var end = side === "direita" ? (s + turns) % 4 : (s - turns + 8) % 4;
        return h.mc(dirs[end], dirs.filter(function (d) { return d !== dirs[end]; }), { ask: "Estás virada para " + dirs[s] + ". Dás " + (turns === 1 ? "um quarto de volta" : turns + " quartos de volta") + " para a " + side + ". Para onde ficas virada?", hint: "À direita: Norte → Este → Sul → Oeste.", steps: ["Cada quarto de volta muda uma direção.", "Ficas virada para " + dirs[end] + "."] });
      } },

    { id: "g3-solidos", d: "G", t: "Prismas e pirâmides: faces, vértices e arestas",
      learn: ["Um <b>prisma</b> tem duas bases iguais e faces laterais retangulares. Uma <b>pirâmide</b> tem uma base e faces triangulares que se juntam num vértice.",
        "O cubo é um prisma especial (todas as faces quadradas).",
        "Num prisma com base de n lados: faces = n + 2, vértices = 2n, arestas = 3n. Numa pirâmide: faces = n + 1, vértices = n + 1, arestas = 2n."],
      gen: function (h, tier) {
        var solids = [["cubo", 6, 8, 12], ["prisma triangular", 5, 6, 9], ["pirâmide quadrangular", 5, 5, 8], ["pirâmide triangular", 4, 4, 6], ["prisma pentagonal", 7, 10, 15], ["pirâmide hexagonal", 7, 7, 12]];
        var s = h.pick(tier === 0 ? solids.slice(0, 4) : solids);
        var what = h.ri(0, 2), names = ["faces", "vértices", "arestas"];
        if (tier === 0 && Math.random() < 0.4) {
          var desc = h.pick([["Tem 6 faces, todas quadrados iguais.", "Cubo"], ["Tem uma base quadrada e 4 faces triangulares.", "Pirâmide"], ["Tem duas bases triangulares iguais e 3 faces retangulares.", "Prisma"]]);
          return h.mc(desc[1], ["Cubo", "Pirâmide", "Prisma", "Cilindro"], { ask: "Que sólido é? " + desc[0], hint: "Pirâmide: faces triangulares a juntar num ponto. Prisma: duas bases iguais.", steps: [desc[1] + "."] });
        }
        return { ask: (what === 1 ? "Quantos " : "Quantas ") + names[what] + " tem " + (s[0].indexOf("pirâmide") === 0 ? "a " : "o ") + s[0] + "?", answer: s[1 + what], hint: "Conta em cima, em baixo e à volta. Base com n lados ajuda.", steps: [(s[0].indexOf("pirâmide") === 0 ? "A " : "O ") + s[0] + " tem " + s[1] + " faces, " + s[2] + " vértices e " + s[3] + " arestas."] };
      } },

    { id: "g3-poligonos", d: "G", t: "Polígonos e ângulos",
      learn: ["Um <b>polígono</b> é uma figura plana fechada com lados retos. É <b>regular</b> se tem todos os lados e todos os ângulos iguais.",
        "Ângulos: <b>reto</b> (canto de uma folha), <b>agudo</b> (menor que o reto), <b>obtuso</b> (maior que o reto e menor que o raso), <b>raso</b> (meia volta, uma linha reta) e <b>giro</b> (volta inteira)."],
      gen: function (h, tier) {
        if (Math.random() < 0.55) {
          var opts = [[h.ri(20, 75), "Agudo"], [90, "Reto"], [h.ri(105, 165), "Obtuso"], [180, "Raso"]];
          if (tier >= 1) opts.push([360, "Giro"]);
          var o = h.pick(opts);
          return h.mc(o[1], ["Agudo", "Reto", "Obtuso", "Raso", "Giro"].filter(function (x) { return x !== o[1]; }).slice(0, 3), { svg: h.angle(o[0]), ask: "Que tipo de ângulo é este?", hint: "Compara com o canto de uma folha (ângulo reto).", steps: ["Compara a abertura com um ângulo reto.", "É um ângulo " + o[1].toLowerCase() + "."] });
        }
        var p = h.pick([[3, "triângulo"], [4, "quadrilátero"], [5, "pentágono"], [6, "hexágono"], [8, "octógono"]]);
        if (Math.random() < 0.5) return h.mc(p[1], ["triângulo", "quadrilátero", "pentágono", "hexágono", "octógono"].filter(function (x) { return x !== p[1]; }), { ask: "Como se chama um polígono com " + p[0] + " lados?", hint: "Penta = 5, hexa = 6, octo = 8.", steps: [p[0] + " lados: " + p[1] + "."] });
        var r = h.pick([["Um quadrado", "Sim"], ["Um retângulo que não é quadrado", "Não"], ["Um triângulo com os 3 lados iguais", "Sim"], ["Um losango que não é quadrado", "Não"]]);
        return h.mc(r[1], [r[1] === "Sim" ? "Não" : "Sim"], { ask: r[0] + " é um polígono regular?", hint: "Regular: lados todos iguais E ângulos todos iguais.", steps: [r[1] === "Sim" ? "Tem lados e ângulos todos iguais." : "Falha uma das condições (lados ou ângulos iguais).", "Resposta: " + r[1] + "."] });
      } },

    { id: "g3-reflexao", d: "G", t: "Reflexão e figuras congruentes",
      learn: ["Na <b>reflexão</b> por um eixo, cada ponto fica do outro lado do eixo, à mesma distância, como num espelho.",
        "Deslizar, rodar ou voltar uma figura não muda a sua forma nem o tamanho: as figuras ficam <b>congruentes</b>."],
      gen: function (h, tier) {
        var ax = 3, x = h.ri(0, 2), y = h.ri(0, 5);
        var img = 2 * ax - x;
        if (Math.random() < 0.6 || tier === 0) {
          return { svg: h.plane([{ x: x, y: y, l: "P" }], { max: 6, segs: [[ax, 0, ax, 6, "#2bb3a3"]] }), ask: "O ponto P é refletido na linha verde (x = 3). Qual é o número da coluna da imagem de P?", answer: img, hint: "P está a " + (ax - x) + " colunas do eixo. A imagem fica à mesma distância do outro lado.", steps: ["Distância de P ao eixo: " + (ax - x) + ".", "Do outro lado: 3 + " + (ax - x) + " = " + img + "."] };
        }
        var c = h.pick([["Deslizar uma figura", "Sim"], ["Rodar uma figura", "Sim"], ["Ampliar uma figura para o dobro", "Não"], ["Refletir uma figura num espelho", "Sim"]]);
        return h.mc(c[1], [c[1] === "Sim" ? "Não" : "Sim"], { ask: c[0] + " dá uma figura congruente (mesma forma e tamanho)?", hint: "Congruente quer dizer: dá para sobrepor sem esticar.", steps: [c[1] === "Sim" ? "A forma e o tamanho mantêm-se." : "O tamanho muda.", c[1] + "."] });
      } },

    { id: "g3-comprimento", d: "G", t: "Comprimento: km, m, cm e mm",
      learn: ["1 km = 1 000 m. 1 m = 100 cm. 1 cm = 10 mm.",
        "Para passar para uma unidade mais pequena, multiplica. Para uma maior, divide: 3 m = 300 cm; 450 cm = 4,5 m."],
      gen: function (h, tier) {
        var convs = [["m", "cm", 100], ["cm", "mm", 10], ["km", "m", 1000], ["m", "mm", 1000]];
        var cv = h.pick(convs);
        if (Math.random() < 0.6) {
          var n = h.ri(2, tier === 0 ? 9 : 40);
          if (tier === 2 && Math.random() < 0.5) return { ask: h.fmt(n * cv[2]) + " " + cv[1] + " são quantos " + cv[0] + "?", answer: n, unit: cv[0], hint: "1 " + cv[0] + " = " + h.fmt(cv[2]) + " " + cv[1] + ". Divide.", steps: [h.fmt(n * cv[2]) + " ÷ " + h.fmt(cv[2]) + " = " + n + "."] };
          return { ask: n + " " + cv[0] + " são quantos " + cv[1] + "?", answer: n * cv[2], unit: cv[1], hint: "1 " + cv[0] + " = " + h.fmt(cv[2]) + " " + cv[1] + ".", steps: [n + " × " + h.fmt(cv[2]) + " = " + h.fmt(n * cv[2]) + "."] };
        }
        var a = h.ri(120, 480), b = h.ri(60, 300);
        return { ask: "A fita azul mede " + a + " cm e a vermelha " + b + " cm. Juntas, quantos metros medem? (usa vírgula se precisares)", answer: (a + b) / 100, unit: "m", hint: "Soma em centímetros e depois divide por 100.", steps: [a + " + " + b + " = " + (a + b) + " cm.", (a + b) + " cm = " + h.fmt((a + b) / 100) + " m."] };
      } },

    { id: "g3-area", d: "G", t: "Perímetro e área por contagem", base: ["n3-multdiv"],
      learn: ["O <b>perímetro</b> é o comprimento da volta à figura. A <b>área</b> é quanto espaço ocupa por dentro, contada em quadradinhos.",
        "Um retângulo de 5 por 3 quadradinhos tem área 15 e perímetro 5 + 3 + 5 + 3 = 16."],
      fig: function (h) { return h.gridRect(5, 3); },
      gen: function (h, tier) {
        if (Math.random() < 0.35 && tier > 0) {
          var shapes = [[[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]]];
          var s = h.pick(shapes);
          var per = 0;
          s.forEach(function (p) { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { if (!s.some(function (q) { return q[0] === p[0] + d[0] && q[1] === p[1] + d[1]; })) per++; }); });
          var askP = Math.random() < 0.5;
          return { svg: h.cells(s), ask: "Este pentaminó é feito de quadrados de 1 cm. Qual é " + (askP ? "o seu perímetro (cm)" : "a sua área (cm²)") + "?", answer: askP ? per : 5, unit: askP ? "cm" : "cm²", hint: askP ? "Conta os lados dos quadradinhos que estão na volta." : "Conta os quadradinhos.", steps: [askP ? "Contando os lados da volta: " + per + " cm." : "São 5 quadradinhos: 5 cm²."] };
        }
        var w = h.ri(2, 8), ht = h.ri(2, 6);
        var askArea = Math.random() < 0.5;
        return { svg: h.gridRect(w, ht), ask: "Cada quadradinho tem 1 cm de lado. Qual é " + (askArea ? "a área (cm²)" : "o perímetro (cm)") + " do retângulo?", answer: askArea ? w * ht : 2 * (w + ht), unit: askArea ? "cm²" : "cm",
          hint: askArea ? "Conta uma fila e repete pelas filas: " + w + " × " + ht + "." : "Soma os 4 lados: " + w + " + " + ht + " + " + w + " + " + ht + ".",
          steps: askArea ? [ht + " filas de " + w + " quadradinhos.", w + " × " + ht + " = " + w * ht + " cm²."] : ["Lados: " + w + ", " + ht + ", " + w + ", " + ht + ".", "Soma: " + 2 * (w + ht) + " cm."] };
      } },

    { id: "g3-massa", d: "G", t: "Massa: quilogramas e gramas",
      learn: ["1 kg = 1 000 g. Meio quilo são 500 g, um quarto de quilo são 250 g e um oitavo são 125 g.",
        "Um pacote de manteiga tem 250 g; um pacote de açúcar tem 1 kg."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var n = h.ri(1, 9);
          return Math.random() < 0.5 ? { ask: n + " kg são quantos gramas?", answer: n * 1000, unit: "g", hint: "1 kg = 1 000 g.", steps: [n + " × 1 000 = " + h.fmt(n * 1000) + " g."] }
            : { ask: h.fmt(n * 1000) + " g são quantos quilogramas?", answer: n, unit: "kg", hint: "Divide por 1 000.", steps: [h.fmt(n * 1000) + " ÷ 1 000 = " + n + " kg."] };
        }
        if (mode === 1) {
          var items = [["um pacote de manteiga", "250 g"], ["um pacote de açúcar", "1 kg"], ["uma maçã", "150 g"], ["uma criança de 8 anos", "25 kg"]];
          var it = h.pick(items);
          return h.mc(it[1], items.map(function (x) { return x[1]; }).filter(function (x) { return x !== it[1]; }), { ask: "Qual é a massa mais provável de " + it[0] + "?", hint: "Pensa no que consegues levantar com uma mão.", steps: [it[0] + ": cerca de " + it[1] + "."] });
        }
        var packs = h.pick([[250, 4], [125, 8], [500, 2], [250, 2], [125, 4]]);
        var k = tier ? h.ri(2, 3) : 1;
        return { ask: "Quantos pacotes de " + packs[0] + " g são precisos para " + (k === 1 ? packs[0] * packs[1] / 1000 + " kg" : h.fmt(k * packs[0] * packs[1]) + " g") + "?", answer: packs[1] * k, hint: "1 kg = 1 000 g. Quantas vezes cabe " + packs[0] + " g?", steps: [h.fmt(k * packs[0] * packs[1]) + " ÷ " + packs[0] + " = " + packs[1] * k + "."] };
      } },

    { id: "g3-tempo", d: "G", t: "Horas, minutos e durações",
      learn: ["1 hora = 60 minutos. 1 minuto = 60 segundos.",
        "No relógio de ponteiros, o ponteiro pequeno marca as horas e o grande os minutos. Cada número no ponteiro grande vale 5 minutos.",
        "Para calcular durações, conta primeiro até à hora certa e depois o resto."],
      gen: function (h, tier) {
        if (Math.random() < 0.5) {
          var hh = h.ri(1, 12), mm = h.pick(tier === 0 ? [0, 15, 30, 45] : [5, 10, 20, 25, 35, 40, 50, 55, 0, 15, 30, 45]);
          var right = hh + ":" + (mm < 10 ? "0" : "") + mm;
          var w1 = (hh % 12 + 1) + ":" + (mm < 10 ? "0" : "") + mm, w2 = hh + ":" + ((60 - mm) % 60 < 10 ? "0" : "") + (60 - mm) % 60, w3 = (mm / 5 || 12) + ":" + (hh * 5 % 60 < 10 ? "0" : "") + hh * 5 % 60;
          return h.mc(right, [w1, w2, w3], { svg: h.clock(hh, mm), ask: "Que horas marca o relógio?", hint: "O ponteiro grande (rosa) dá os minutos: cada número vale 5.", steps: ["Ponteiro pequeno: " + hh + " horas.", "Ponteiro grande no " + (mm / 5 || 12) + ": " + mm + " minutos.", right + "."] });
        }
        var sh = h.ri(8, 17), sm = h.pick([0, 15, 30, 45]), dur = h.pick(tier === 0 ? [30, 45, 60, 90] : [35, 50, 75, 95, 105, 130]);
        var endM = sh * 60 + sm + dur;
        var asw = Math.floor(endM / 60) + ":" + (endM % 60 < 10 ? "0" : "") + endM % 60;
        if (tier >= 1 && Math.random() < 0.5) return { ask: "O ensaio começou às " + sh + ":" + (sm < 10 ? "0" : "") + sm + " e acabou às " + asw + ". Quantos minutos durou?", answer: dur, unit: "min", hint: "Conta até à hora certa e depois o resto.", steps: ["Da hora de início à de fim vão " + dur + " minutos."] };
        return h.mc(asw, [Math.floor((endM + 10) / 60) + ":" + ((endM + 10) % 60 < 10 ? "0" : "") + (endM + 10) % 60, (Math.floor(endM / 60) + 1) + ":" + (endM % 60 < 10 ? "0" : "") + endM % 60, Math.floor((endM - 15) / 60) + ":" + ((endM - 15) % 60 < 10 ? "0" : "") + (endM - 15) % 60], { ask: "O filme começa às " + sh + ":" + (sm < 10 ? "0" : "") + sm + " e dura " + dur + " minutos. A que horas acaba?", hint: "60 minutos fazem uma hora.", steps: [dur + " min = " + Math.floor(dur / 60) + " h e " + dur % 60 + " min.", "Acaba às " + asw + "."] });
      } },

    { id: "g3-dinheiro", d: "G", t: "Dinheiro: compras, troco e poupança",
      learn: ["Para pagar, junta notas e moedas. O <b>troco</b> é o que o vendedor devolve: o que deste menos o preço.",
        "Poupar é guardar parte do dinheiro. Se guardares 2 € por semana, em 10 semanas tens 20 €."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var a = h.ri(1, 9) + (tier ? h.pick([0, 0.5, 0.2, 0.8]) : 0), b = h.ri(1, 6) + (tier ? h.pick([0, 0.5, 0.3]) : 0);
          return { ask: "Um caderno custa " + h.euro(a) + " e uma caneta " + h.euro(b) + ". Quanto custam juntos?", answer: h.round(a + b, 2), unit: "€", hint: "Soma os euros e depois os cêntimos.", steps: [h.euro(a) + " + " + h.euro(b) + " = " + h.euro(h.round(a + b, 2)) + "."] };
        }
        if (mode === 1) {
          var price = h.ri(3, 18) + (tier ? h.pick([0, 0.5, 0.25, 0.75]) : 0), paid = price <= 10 ? 10 : 20;
          return { ask: "Compras um livro de " + h.euro(price) + " e pagas com uma nota de " + paid + " €. Quanto recebes de troco?", answer: h.round(paid - price, 2), unit: "€", hint: "Troco = o que deste − o preço.", steps: [paid + " − " + h.fmt(price) + " = " + h.euro(h.round(paid - price, 2)) + "."] };
        }
        var per = h.ri(1, 5), goal = per * h.ri(4, 12);
        return { ask: "Queres comprar uns auscultadores de " + goal + " €. Guardas " + per + " € por semana. Quantas semanas tens de poupar?", answer: goal / per, unit: "semanas", hint: "Quantas vezes cabe " + per + " em " + goal + "?", steps: [goal + " ÷ " + per + " = " + goal / per + " semanas."] };
      } }
  ]);
})();
