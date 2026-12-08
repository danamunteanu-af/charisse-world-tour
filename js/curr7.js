/* 7.º ano · Aprendizagens Essenciais de Matemática */
(function () {
  "use strict";
  var C = window.TourCurr;
  function sg(n) { return n < 0 ? "(−" + Math.abs(n) + ")" : String(n); }
  function m(n) { return n < 0 ? "−" + Math.abs(n) : String(n); }

  C.add(7, [
    /* ---------------- NÚMEROS ---------------- */
    { id: "n7-inteiros", d: "N", t: "Números inteiros: reta numérica, simétrico e valor absoluto",
      learn: ["Os números <b>negativos</b> ficam à esquerda do zero: temperaturas abaixo de zero, pisos de garagem, dívidas.",
        "O <b>simétrico</b> de 5 é −5 (mesma distância ao zero, do outro lado). O <b>valor absoluto</b> |−5| = 5 é a distância ao zero.",
        "Na reta, quanto mais à direita, maior: −2 &gt; −7."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var a = h.ri(-12, 12), b = h.ri(-12, 12);
          if (a === b) b = a - 3;
          var ans = a < b ? "&lt;" : "&gt;";
          return h.mc(ans, [ans === "&lt;" ? "&gt;" : "&lt;", "="], { ask: "Qual é o sinal certo? " + m(a) + " ? " + m(b), hint: "Na reta numérica, o que está mais à direita é maior.", steps: [m(a) + " " + ans + " " + m(b) + "."] });
        }
        if (mode === 1) { var c = h.ri(-30, 30) || 4; return Math.random() < 0.5 ? { ask: "Qual é o valor absoluto de " + m(c) + "?", answer: Math.abs(c), hint: "É a distância ao zero, sempre positiva.", steps: ["|" + m(c) + "| = " + Math.abs(c) + "."] } : { ask: "Qual é o simétrico de " + m(c) + "?", answer: -c, hint: "Mesma distância ao zero, do outro lado.", steps: ["Simétrico de " + m(c) + " é " + m(-c) + "."] }; }
        var nums = [h.ri(-15, -1), h.ri(-15, 15), h.ri(-15, 15), h.ri(1, 15)];
        nums = nums.filter(function (v, i) { return nums.indexOf(v) === i; });
        while (nums.length < 4) nums.push(nums[nums.length - 1] - 3);
        var sorted = nums.slice().sort(function (x, y) { return x - y; });
        return h.mc(m(sorted[0]), nums.filter(function (x) { return x !== sorted[0]; }).map(m), { svg: tier === 0 ? h.numberLine(-10, 10, [], 2) : "", ask: "Qual é o menor: " + nums.map(m).join(", ") + "?", hint: "O mais à esquerda na reta é o menor. −10 é menor que −2.", steps: ["Por ordem: " + sorted.map(m).join(" &lt; ") + "."] });
      } },

    { id: "n7-inteiros-ops", d: "N", t: "Adição e subtração de números inteiros", base: ["n7-inteiros"],
      learn: ["Somar um negativo é andar para a esquerda: 5 + (−8) = −3.",
        "Subtrair é somar o simétrico: 4 − (−6) = 4 + 6 = 10.",
        "Sinais iguais somam-se e mantêm o sinal: (−3) + (−4) = −7. Sinais diferentes: subtrai os valores absolutos e fica o sinal do maior."],
      gen: function (h, tier) {
        var a = h.ri(-20, 20), b = h.ri(-20, 20) || 3;
        if (Math.random() < 0.3) {
          var t1 = h.ri(-8, 6), d = h.ri(3, 14), up = Math.random() < 0.5;
          return { ask: "Às 6h estavam " + m(t1) + " °C. Até ao meio-dia a temperatura " + (up ? "subiu " : "desceu ") + d + " °C. Que temperatura fazia ao meio-dia?", answer: up ? t1 + d : t1 - d, unit: "°C", hint: up ? "Subir é somar." : "Descer é subtrair.", steps: [m(t1) + (up ? " + " : " − ") + d + " = " + m(up ? t1 + d : t1 - d) + " °C."] };
        }
        if (Math.random() < 0.5) return { ask: sg(a) + " + " + sg(b) + " = ?", answer: a + b, hint: "Começa em " + m(a) + " e anda " + Math.abs(b) + " para a " + (b >= 0 ? "direita" : "esquerda") + ".", steps: [sg(a) + " + " + sg(b) + " = " + m(a + b) + "."] };
        if (tier >= 1 && Math.random() < 0.5) { var c = h.ri(-9, 9); return { ask: sg(a) + " − " + sg(b) + " + " + sg(c) + " = ?", answer: a - b + c, hint: "Subtrair " + sg(b) + " é somar " + sg(-b) + ".", steps: [sg(a) + " + " + sg(-b) + " + " + sg(c) + ".", "= " + m(a - b + c) + "."] }; }
        return { ask: sg(a) + " − " + sg(b) + " = ?", answer: a - b, hint: "Subtrair é somar o simétrico: " + sg(a) + " + " + sg(-b) + ".", steps: [sg(a) + " − " + sg(b) + " = " + sg(a) + " + " + sg(-b) + ".", "= " + m(a - b) + "."] };
      } },

    { id: "n7-racionais", d: "N", t: "Números racionais: ordenar, somar e subtrair", base: ["n7-inteiros-ops", "n6-frac-ops"],
      learn: ["Os <b>racionais</b> incluem os inteiros, as frações e os decimais, positivos e negativos: −1/2, 0,75, −3,2.",
        "Para comparar, podes passar tudo a decimal: −1/4 = −0,25 &gt; −0,3.",
        "Somar e subtrair racionais faz-se como nos inteiros, com o cuidado das frações ou das vírgulas."],
      gen: function (h, tier) {
        var mode = h.ri(0, 1);
        if (mode === 0) {
          var vals = [[-0.5, "−1/2"], [-0.25, "−0,25"], [0.3, "0,3"], [-0.75, "−3/4"], [-1.2, "−1,2"], [0.2, "1/5"], [-0.1, "−0,1"], [1.5, "3/2"]];
          var pick4 = h.shuf(vals).slice(0, 4), big = Math.random() < 0.5;
          var sorted = pick4.slice().sort(function (x, y) { return x[0] - y[0]; });
          var ans = big ? sorted[3] : sorted[0];
          return h.mc(ans[1], pick4.filter(function (v) { return v !== ans; }).map(function (v) { return v[1]; }), { ask: "Qual é o " + (big ? "maior" : "menor") + ": " + pick4.map(function (v) { return v[1]; }).join("; ") + "?", hint: "Passa tudo a decimal e põe na reta.", steps: ["Em decimal: " + pick4.map(function (v) { return h.fmt(v[0]); }).join("; ") + ".", "O " + (big ? "maior" : "menor") + " é " + ans[1] + "."] });
        }
        var a = h.ri(-50, 50) / 10, b = h.ri(-50, 50) / 10;
        var plus = Math.random() < 0.5;
        var res = h.round(plus ? a + b : a - b, 2);
        return { ask: (a < 0 ? "(" + h.fmt(a) + ")" : h.fmt(a)) + (plus ? " + " : " − ") + (b < 0 ? "(" + h.fmt(b) + ")" : h.fmt(b)) + " = ?", answer: res, hint: plus ? "Sinais diferentes: subtrai e fica o sinal do maior em valor absoluto." : "Subtrair é somar o simétrico.", steps: [plus ? "Soma com sinais." : "Troca por " + h.fmt(a) + " + (" + h.fmt(-b) + ").", "= " + h.fmt(res) + "."] };
      } },

    { id: "n7-percentagem", d: "N", t: "Percentagens: descontos e aumentos", base: ["a6-proporcionalidade"],
      learn: ["Para calcular p% de um valor: valor × p ÷ 100.",
        "Um desconto de 20% num casaco de 50 €: desconto = 10 €, preço final = 40 € (ou 50 × 0,80).",
        "Um aumento de 10% em 200 €: 200 × 1,10 = 220 €.",
        "Para descobrir o todo: se 30% são 12, então 1% é 0,4 e 100% é 40."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        var p = h.pick([10, 15, 20, 25, 30, 40, 50]), v = h.pick([20, 40, 60, 80, 120, 150, 200, 250]);
        if (mode === 0) return { ask: "Quanto é " + p + "% de " + v + "?", answer: v * p / 100, hint: "Faz " + v + " × " + p + " ÷ 100.", steps: [v + " × " + p + " ÷ 100 = " + h.fmt(v * p / 100) + "."] };
        if (mode === 1) return { ask: "Um par de ténis custa " + v + " € e tem " + p + "% de desconto. Quanto custa agora?", answer: v - v * p / 100, unit: "€", hint: "Calcula o desconto e tira-o ao preço.", steps: ["Desconto: " + h.fmt(v * p / 100) + " €.", v + " − " + h.fmt(v * p / 100) + " = " + h.fmt(v - v * p / 100) + " €."] };
        if (mode === 2) return { ask: "Um bilhete custava " + v + " € e subiu " + p + "%. Quanto custa agora?", answer: v + v * p / 100, unit: "€", hint: "Calcula o aumento e soma.", steps: ["Aumento: " + h.fmt(v * p / 100) + " €.", v + " + " + h.fmt(v * p / 100) + " = " + h.fmt(v + v * p / 100) + " €."] };
        var part = v * p / 100;
        while (part % 1) { v = h.pick([40, 60, 80, 120, 200, 300]); part = v * p / 100; }
        return { ask: p + "% dos alunos de uma escola são " + h.fmt(part) + " alunos. Quantos alunos tem a escola?", answer: v, hint: "Se " + p + "% são " + h.fmt(part) + ", quanto é 1%?", steps: ["1% = " + h.fmt(part) + " ÷ " + p + " = " + h.fmt(part / p) + ".", "100% = " + h.fmt(v) + "."] };
      } },

    /* ---------------- ÁLGEBRA ---------------- */
    { id: "a7-sequencias", d: "A", t: "Sequências e termo geral", base: ["a6-sequencias"],
      learn: ["O <b>termo geral</b> é uma expressão que dá qualquer termo a partir da ordem n: em 7, 4, 1, −2…, o termo geral é 10 − 3n.",
        "Com o termo geral calculas o 100.º termo sem escrever os 99 anteriores."],
      gen: function (h, tier) {
        var a = h.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), b = h.ri(-8, 10);
        var seq = [1, 2, 3, 4].map(function (n) { return a * n + b; });
        var rule = a + "n" + (b ? (b > 0 ? " + " + b : " − " + (-b)) : "");
        rule = rule.replace(/^-/, "−");
        if (tier === 0) { var k = h.ri(10, 30); return { ask: "O termo geral de uma sequência é " + rule + ". Qual é o termo de ordem " + k + "?", answer: a * k + b, hint: "Substitui n por " + k + ".", steps: [m(a) + " × " + k + (b >= 0 ? " + " : " − ") + Math.abs(b) + " = " + m(a * k + b) + "."] }; }
        if (Math.random() < 0.5) {
          var wr = [(a + 1) + "n" + (b ? (b > 0 ? " + " + b : " − " + (-b)) : ""), a + "n" + (b + a > 0 ? " + " + (b + a) : " − " + -(b + a)), "n" + (seq[0] > 0 ? " + " + seq[0] : " − " + -seq[0])].map(function (s) { return s.replace(/^-/, "−"); });
          return h.mc(rule, wr, { ask: "Qual é o termo geral de " + seq.map(m).join(", ") + ", …?", hint: "A diferença entre termos é " + m(a) + ": começa por " + m(a) + "n. Confirma com n = 1.", steps: ["Diferença: " + m(a) + ".", "n = 1: " + m(a) + " + (" + m(b) + ") = " + m(seq[0]) + ".", "Termo geral: " + rule + "."] });
        }
        var target = a * h.ri(5, 20) + b;
        return { ask: "Na sequência de termo geral " + rule + ", qual é a ordem do termo " + m(target) + "?", answer: (target - b) / a, hint: "Resolve " + rule + " = " + m(target) + ".", steps: [m(a) + "n = " + m(target) + " − " + sg(b) + " = " + m(target - b) + ".", "n = " + (target - b) / a + "."] };
      } },

    { id: "a7-equacoes", d: "A", t: "Equações do 1.º grau", base: ["a5-expressoes", "n7-inteiros-ops"],
      learn: ["Numa equação procuramos o valor da incógnita que torna a igualdade verdadeira. Em 3x + 5 = 20, x = 5.",
        "Resolve com operações inversas, fazendo o mesmo dos dois lados: 3x + 5 = 20 → 3x = 15 → x = 5.",
        "Uma equação pode ser <b>impossível</b> (nenhuma solução, como x + 1 = x + 2) ou <b>indeterminada</b> (qualquer número serve, como 2x = x + x)."],
      gen: function (h, tier) {
        var x = h.ri(-9, 12), a = h.ri(2, 9), b = h.ri(-15, 15);
        if (tier === 0) return { ask: "Resolve: " + a + "x " + (b >= 0 ? "+ " + b : "− " + -b) + " = " + m(a * x + b), answer: x, hint: (b >= 0 ? "Tira " + b : "Soma " + -b) + " aos dois lados e depois divide por " + a + ".", steps: [a + "x = " + m(a * x + b) + (b >= 0 ? " − " + b : " + " + -b) + " = " + m(a * x) + ".", "x = " + m(a * x) + " ÷ " + a + " = " + m(x) + "."] };
        if (tier === 2 && Math.random() < 0.3) {
          var t = h.pick([["x + 3 = x + 5", "Impossível"], ["2x + 4 = 2(x + 2)", "Indeterminada"], ["3x = 12", "Possível determinada"], ["x − 1 = x", "Impossível"], ["5x − x = 4x", "Indeterminada"]]);
          return h.mc(t[1], ["Impossível", "Indeterminada", "Possível determinada"].filter(function (z) { return z !== t[1]; }), { ask: "Classifica a equação " + t[0] + ".", hint: "Simplifica os dois lados. Ficam iguais? Contradizem-se?", steps: [t[1] + "."] });
        }
        var c = h.ri(1, a - 1);
        var right = c * x + (a * x + b - c * x) ;
        var cx = c === 1 ? "x" : c + "x", ax = (a - c) === 1 ? "x" : (a - c) + "x";
        return { ask: "Resolve: " + a + "x " + (b >= 0 ? "+ " + b : "− " + -b) + " = " + cx + " " + ((a - c) * x + b >= 0 ? "+ " + ((a - c) * x + b) : "− " + -((a - c) * x + b)), answer: x, hint: "Passa os termos com x para um lado e os números para o outro.", steps: [a + "x − " + cx + " = " + m((a - c) * x + b) + " − " + sg(b) + ".", ax + " = " + m((a - c) * x) + ".", "x = " + m(x) + "."] };
      } },

    { id: "a7-funcoes", d: "A", t: "Funções e proporcionalidade direta", base: ["a6-proporcionalidade"],
      learn: ["Uma <b>função</b> associa a cada objeto (x) uma única imagem (f(x)). O conjunto dos objetos é o <b>domínio</b>.",
        "Pode ser dada por uma tabela, um gráfico ou uma expressão: f(x) = 3x + 1, então f(2) = 7.",
        "A <b>proporcionalidade direta</b> é uma função f(x) = kx: o gráfico é uma reta que passa pela origem."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) { var a = h.ri(-4, 6) || 2, b = h.ri(-6, 6) || 1, x = h.ri(-5, 6); return { ask: "f(x) = " + m(a) + "x " + (b >= 0 ? "+ " + b : "− " + -b) + ". Quanto é f(" + m(x) + ")?", answer: a * x + b, hint: "Troca x por " + m(x) + ".", steps: [m(a) + " × " + sg(x) + (b >= 0 ? " + " : " − ") + Math.abs(b) + " = " + m(a * x + b) + "."] }; }
        if (mode === 1) {
          var k = h.ri(2, 6), px = h.ri(1, 3);
          return { svg: h.plane([{ x: px, y: k * px, l: "(" + px + ", " + k * px + ")" }], { max: Math.max(6, k * px + 1), segs: [[0, 0, Math.min(6, Math.floor((k * px + 1) / k) + 1), k * Math.min(6, Math.floor((k * px + 1) / k) + 1)]] }), ask: "A reta representa uma proporcionalidade direta f(x) = kx. Qual é a constante k?", answer: k, hint: "A reta passa por (" + px + ", " + k * px + "). Divide y por x.", steps: ["k = " + k * px + " ÷ " + px + " = " + k + "."] };
        }
        var q = h.pick([["{(1, 2), (2, 4), (3, 6)}", "Sim"], ["{(1, 2), (1, 3), (2, 4)}", "Não"], ["{(0, 5), (1, 5), (2, 5)}", "Sim"], ["{(2, 1), (3, 1), (2, 7)}", "Não"]]);
        return h.mc(q[1], [q[1] === "Sim" ? "Não" : "Sim"], { ask: "A correspondência " + q[0] + " é uma função?", hint: "Cada objeto (primeiro número) só pode ter uma imagem.", steps: [q[1] === "Sim" ? "Nenhum objeto se repete com imagens diferentes." : "Há um objeto com duas imagens diferentes.", q[1] + "."] });
      } },

    /* ---------------- DADOS ---------------- */
    { id: "d7-variaveis", d: "D", t: "Variáveis estatísticas, população e amostra",
      learn: ["Uma variável pode ser <b>qualitativa</b> (não é número: cor preferida; nominal ou ordinal, se tiver ordem, como “pouco, médio, muito”) ou <b>quantitativa</b> (é número: <b>discreta</b> se se conta, como irmãos; <b>contínua</b> se se mede, como altura).",
        "A <b>população</b> é o grupo todo que queremos estudar; a <b>amostra</b> é a parte que inquirimos. Uma boa amostra é representativa da população."],
      gen: function (h) {
        if (Math.random() < 0.6) {
          var v = h.pick([["a cor dos olhos", "Qualitativa nominal"], ["o número de irmãos", "Quantitativa discreta"], ["a altura", "Quantitativa contínua"], ["o grau de satisfação (pouco, médio, muito)", "Qualitativa ordinal"], ["o tempo da viagem para a escola", "Quantitativa contínua"], ["o número de livros lidos", "Quantitativa discreta"], ["o desporto preferido", "Qualitativa nominal"]]);
          return h.mc(v[1], ["Qualitativa nominal", "Qualitativa ordinal", "Quantitativa discreta", "Quantitativa contínua"].filter(function (z) { return z !== v[1]; }), { ask: "Classifica a variável: " + v[0] + ".", hint: "É número? Conta-se ou mede-se? Se não é número, tem ordem?", steps: [v[1] + "."] });
        }
        var s = h.pick([["Queremos saber o desporto preferido dos alunos de uma escola e perguntamos a 50 alunos de várias turmas.", "Os alunos da escola", "Os 50 alunos inquiridos"]]);
        var askPop = Math.random() < 0.5;
        return h.mc(askPop ? s[1] : s[2], [askPop ? s[2] : s[1], "Os professores da escola"], { ask: s[0] + " Qual é a " + (askPop ? "população" : "amostra") + "?", hint: "População: todos os que queremos estudar. Amostra: os que inquirimos.", steps: [(askPop ? "População: " + s[1] : "Amostra: " + s[2]) + "."] });
      } },

    { id: "d7-medidas", d: "D", t: "Média, mediana, moda e amplitude", base: ["d5-freq"],
      learn: ["Medidas de <b>localização</b>: média, mediana, moda. Dizem onde estão os dados.",
        "A <b>amplitude</b> é uma medida de <b>dispersão</b>: máximo − mínimo. Diz quão espalhados estão.",
        "Um valor <b>atípico</b> (muito diferente dos outros) mexe muito na média, mas pouco na mediana."],
      gen: function (h, tier) {
        var n = h.ri(5, 8), vals = [];
        for (var i = 0; i < n; i++) vals.push(h.ri(4, 20));
        var s = vals.slice().sort(function (a, b) { return a - b; });
        var mode = h.ri(0, 2);
        if (mode === 0) return { ask: "Dados: " + vals.join(", ") + ". Qual é a amplitude?", answer: s[n - 1] - s[0], hint: "Máximo − mínimo.", steps: ["Máximo " + s[n - 1] + ", mínimo " + s[0] + ".", s[n - 1] + " − " + s[0] + " = " + (s[n - 1] - s[0]) + "."] };
        if (mode === 1) { var med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; return { ask: "Dados: " + vals.join(", ") + ". Qual é a mediana?", answer: med, hint: "Ordena e procura o meio.", steps: ["Ordenados: " + s.join(", ") + ".", "Mediana: " + h.fmt(med) + "."] }; }
        return h.mc("A média", ["A mediana", "Nenhuma das duas"], { ask: "Aos dados " + s.join(", ") + " junta-se o valor 95. Qual das medidas muda mais: a média ou a mediana?", hint: "Um valor muito grande pesa na soma.", steps: ["A soma aumenta muito, logo a média sobe muito.", "A mediana só anda uma posição."] });
      } },

    { id: "d7-prob", d: "D", t: "Probabilidade de acontecimentos compostos", base: ["d6-prob"],
      learn: ["Um acontecimento pode juntar vários resultados. A sua probabilidade é a <b>soma</b> das probabilidades desses resultados.",
        "Num dado: P(sair 1 ou 2) = 1/6 + 1/6 = 2/6 = 1/3."],
      gen: function (h, tier) {
        var opts = [[[2, 4, 6], "sair par"], [[1, 2], "sair 1 ou 2"], [[3, 6], "sair múltiplo de 3"], [[5, 6], "sair maior que 4"], [[2, 3, 5], "sair um número primo"], [[1, 2, 3, 4], "sair menos de 5"]];
        var o = h.pick(opts), k = o[0].length, g = h.gcd(k, 6);
        if (tier >= 1 && Math.random() < 0.4) {
          var w = [h.ri(2, 5), h.ri(2, 5), h.ri(2, 5)], tot = w[0] + w[1] + w[2];
          var g2 = h.gcd(w[0] + w[1], tot);
          return { kind: "frac", answer: [(w[0] + w[1]) / g2, tot / g2], ask: "Uma roleta tem " + w[0] + " setores vermelhos, " + w[1] + " azuis e " + w[2] + " verdes, todos iguais. Qual é a probabilidade de sair vermelho ou azul?", hint: "Soma as probabilidades: " + w[0] + "/" + tot + " + " + w[1] + "/" + tot + ".", steps: [w[0] + "/" + tot + " + " + w[1] + "/" + tot + " = " + (w[0] + w[1]) + "/" + tot + "."] };
        }
        return { kind: "frac", answer: [k / g, 6 / g], ask: "Lança-se um dado normal. Qual é a probabilidade de " + o[1] + "?", hint: "Soma 1/6 por cada resultado que serve.", steps: ["Resultados: " + o[0].join(", ") + ".", k + " × 1/6 = " + k + "/6" + (g > 1 ? " = " + k / g + "/" + 6 / g : "") + "."] };
      } },

    /* ---------------- GEOMETRIA ---------------- */
    { id: "g7-angulos", d: "G", t: "Ângulos: verticalmente opostos, alternos internos, polígonos", base: ["g6-poligonos"],
      learn: ["Ângulos <b>verticalmente opostos</b> (do lado oposto do cruzamento de duas retas) são iguais.",
        "Quando uma reta corta duas paralelas, os ângulos <b>alternos internos</b> são iguais.",
        "A soma dos ângulos <b>externos</b> de qualquer polígono convexo é 360°."],
      gen: function (h, tier) {
        var mode = h.ri(0, 3), a = h.ri(25, 155);
        if (mode === 0) return { ask: "Duas retas cruzam-se. Um dos ângulos mede " + a + "°. Quanto mede o ângulo verticalmente oposto?", answer: a, unit: "°", hint: "Verticalmente opostos são iguais.", steps: ["Mede o mesmo: " + a + "°."] };
        if (mode === 1) return { ask: "Duas retas cruzam-se. Um dos ângulos mede " + a + "°. Quanto mede o ângulo ao lado (adjacente)?", answer: 180 - a, unit: "°", hint: "Os dois juntos fazem um ângulo raso.", steps: ["180 − " + a + " = " + (180 - a) + "°."] };
        if (mode === 2) return { ask: "Uma reta corta duas retas paralelas. Um ângulo alterno interno mede " + a + "°. Quanto mede o outro alterno interno?", answer: a, unit: "°", hint: "Com retas paralelas, alternos internos são iguais.", steps: ["Mede " + a + "°."] };
        var n = h.pick([5, 6, 8, 9, 10, 12]);
        return { ask: "Quanto mede cada ângulo externo de um polígono regular com " + n + " lados?", answer: 360 / n, unit: "°", hint: "Os externos somam sempre 360°.", steps: ["360 ÷ " + n + " = " + 360 / n + "°."] };
      } },

    { id: "g7-quadrilateros", d: "G", t: "Quadriláteros: classificação, diagonais e área do trapézio", base: ["g4-quadrilateros", "g5-areas"],
      learn: ["<b>Trapézio</b>: tem pelo menos um par de lados paralelos. <b>Paralelogramo</b>: dois pares. <b>Papagaio</b>: dois pares de lados consecutivos iguais.",
        "Diagonais: no retângulo são iguais; no losango são perpendiculares; no quadrado são iguais e perpendiculares.",
        "Área do trapézio = (base maior + base menor) × altura ÷ 2."],
      gen: function (h, tier) {
        if (Math.random() < 0.5) { var B = h.ri(6, 16), b = h.ri(2, B - 2), a = h.ri(2, 10); if (((B + b) * a) % 2) a += 1; return { ask: "Um trapézio tem bases de " + B + " cm e " + b + " cm e altura " + a + " cm. Qual é a área?", answer: (B + b) * a / 2, unit: "cm²", hint: "(B + b) × altura ÷ 2.", steps: ["(" + B + " + " + b + ") × " + a + " = " + (B + b) * a + ".", "÷ 2 = " + (B + b) * a / 2 + " cm²."] }; }
        var q = h.pick([["Em que quadrilátero as diagonais são iguais e perpendiculares?", "Quadrado", ["Retângulo", "Losango", "Trapézio"]], ["Em que quadrilátero (não quadrado) as diagonais são perpendiculares e os lados todos iguais?", "Losango", ["Retângulo", "Trapézio", "Papagaio"]], ["Qual tem só um par de lados paralelos?", "Trapézio (não paralelogramo)", ["Retângulo", "Losango", "Quadrado"]], ["Em que paralelogramo as diagonais são iguais mas não perpendiculares?", "Retângulo", ["Losango", "Quadrado", "Papagaio"]]]);
        return h.mc(q[1], q[2], { ask: q[0], hint: "Lembra-te: retângulo → diagonais iguais; losango → perpendiculares.", steps: [q[1] + "."] });
      } },

    { id: "g7-triangulos", d: "G", t: "Congruência de triângulos", base: ["g5-triangulos"],
      learn: ["Dois triângulos são <b>congruentes</b> se têm a mesma forma e o mesmo tamanho.",
        "Critérios: <b>LLL</b> (os três lados iguais), <b>LAL</b> (dois lados e o ângulo entre eles), <b>ALA</b> (um lado e os dois ângulos adjacentes).",
        "Atenção: três ângulos iguais (AAA) não chegam: os triângulos podem ter tamanhos diferentes."],
      gen: function (h) {
        if (Math.random() < 0.6) {
          var x = h.ri(3, 9), y = h.ri(3, 9), z = h.ri(3, 9), A = h.ri(30, 110), B = h.ri(20, 60);
          var opts = [
            ["No triângulo ABC: AB = " + x + " cm, BC = " + y + " cm, AC = " + z + " cm. No triângulo DEF: DE = " + x + " cm, EF = " + y + " cm, DF = " + z + " cm.", "LLL"],
            ["No triângulo ABC: AB = " + x + " cm, BC = " + y + " cm e o ângulo B = " + A + "°. No DEF: DE = " + x + " cm, EF = " + y + " cm e o ângulo E = " + A + "°.", "LAL"],
            ["No triângulo ABC: AB = " + x + " cm, ângulo A = " + A + "° e ângulo B = " + B + "°. No DEF: DE = " + x + " cm, ângulo D = " + A + "° e ângulo E = " + B + "°.", "ALA"],
            ["Os triângulos ABC e DEF têm ângulos de " + A + "°, " + B + "° e " + (180 - A - B) + "°, mas não se sabem os lados.", "Não chega para garantir"]
          ];
          var o = h.pick(opts);
          return h.mc(o[1], ["LLL", "LAL", "ALA", "Não chega para garantir"].filter(function (z2) { return z2 !== o[1]; }), { ask: o[0] + " Que critério garante que são congruentes?", hint: "L = lado, A = ângulo. Vê o que é igual e se o ângulo está entre os lados.", steps: [o[1] + "."] });
        }
        var q = h.pick([["Os três lados de um triângulo são iguais aos três lados de outro.", "LLL"], ["Dois lados e o ângulo formado por eles são iguais nos dois triângulos.", "LAL"], ["Um lado e os dois ângulos que lhe são adjacentes são iguais.", "ALA"], ["Os três ângulos são iguais, mas não sabemos nada dos lados.", "Não chega para garantir"]]);
        return h.mc(q[1], ["LLL", "LAL", "ALA", "Não chega para garantir"].filter(function (z) { return z !== q[1]; }), { ask: q[0] + " Que critério garante a congruência?", hint: "L = lado, A = ângulo. Conta o que é igual e onde está.", steps: [q[1] + "."] });
      } },

    { id: "g7-semelhanca", d: "G", t: "Semelhança, escalas, perímetros e áreas", base: ["a6-proporcionalidade"],
      learn: ["Figuras <b>semelhantes</b> têm a mesma forma: os lados são proporcionais. A <b>razão de semelhança</b> r diz quantas vezes maior é uma do que a outra.",
        "Os perímetros multiplicam por r e as áreas por r<sup>2</sup>: se duplicas os lados, a área fica 4 vezes maior.",
        "Num mapa à escala 1 : 50 000, 1 cm no mapa são 50 000 cm = 500 m na realidade."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 3);
        if (mode === 0) { var a = h.ri(2, 9), r = h.ri(2, 4), b = h.ri(2, 9); return { ask: "Dois triângulos são semelhantes com razão " + r + ". Um lado do pequeno mede " + a + " cm. Quanto mede o lado correspondente do grande?", answer: a * r, unit: "cm", hint: "Multiplica pela razão.", steps: [a + " × " + r + " = " + a * r + " cm."] }; }
        if (mode === 1) { var esc = h.pick([10000, 25000, 50000, 100000]), cm = h.ri(2, 9); return { ask: "Num mapa à escala 1 : " + h.fmt(esc) + ", duas vilas estão a " + cm + " cm. Qual é a distância real em km?", answer: cm * esc / 100000, unit: "km", hint: "1 cm no mapa = " + h.fmt(esc) + " cm reais. 1 km = 100 000 cm.", steps: [cm + " × " + h.fmt(esc) + " = " + h.fmt(cm * esc) + " cm.", "= " + h.fmt(cm * esc / 100000) + " km."] }; }
        if (mode === 2) { var r2 = h.ri(2, 5), P = h.ri(10, 30); return { ask: "Um polígono tem perímetro " + P + " cm. Amplia-se com razão " + r2 + ". Qual é o novo perímetro?", answer: P * r2, unit: "cm", hint: "Os perímetros multiplicam pela razão.", steps: [P + " × " + r2 + " = " + P * r2 + " cm."] }; }
        var r3 = h.ri(2, 4), A = h.ri(3, 15);
        return { ask: "Uma figura tem área " + A + " cm². Amplia-se com razão " + r3 + ". Qual é a nova área?", answer: A * r3 * r3, unit: "cm²", hint: "As áreas multiplicam pelo quadrado da razão.", steps: ["r<sup>2</sup> = " + r3 * r3 + ".", A + " × " + r3 * r3 + " = " + A * r3 * r3 + " cm²."] };
      } }
  ]);
})();
