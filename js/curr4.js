/* 4.º ano · Aprendizagens Essenciais de Matemática */
(function () {
  "use strict";
  var C = window.TourCurr;

  C.add(4, [
    /* ---------------- NÚMEROS ---------------- */
    { id: "n4-numeros", d: "N", t: "Números até 1 000 000", base: ["n3-numeros"],
      learn: ["Depois dos milhares vêm as <b>dezenas de milhar</b>, as <b>centenas de milhar</b> e o <b>milhão</b> (1 000 000).",
        "Em 352 718: 3 centenas de milhar, 5 dezenas de milhar, 2 unidades de milhar, 7 centenas, 1 dezena, 8 unidades.",
        "Para arredondar ao milhar, olha para o algarismo das centenas: 5 ou mais sobe."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var n = h.ri(100000, 999999), pl = h.pick([["centenas de milhar", 100000], ["dezenas de milhar", 10000], ["unidades de milhar", 1000], ["centenas", 100]]);
          var dgt = Math.floor(n / pl[1]) % 10;
          return { ask: "Qual é o algarismo das <b>" + pl[0] + "</b> em " + h.fmt(n) + "?", answer: dgt, hint: "Da direita para a esquerda: U, D, C, UM, DM, CM.", steps: ["Lê os lugares a partir das unidades.", "O algarismo das " + pl[0] + " é " + dgt + "."] };
        }
        if (mode === 1) {
          var m = h.ri(10000, 999999), r = Math.round(m / 1000) * 1000;
          return { ask: "Arredonda " + h.fmt(m) + " ao milhar.", answer: r, hint: "Olha para o algarismo das centenas.", steps: ["Centenas: " + Math.floor(m / 100) % 10 + ".", "Fica " + h.fmt(r) + "."] };
        }
        var a = h.ri(10000, 999999), b = a + h.pick([1, -1]) * h.pick([1000, 10000, 100, 100000]);
        if (b < 10000) b = a + 1000;
        var ans = a < b ? "&lt;" : "&gt;";
        return h.mc(ans, [ans === "&lt;" ? "&gt;" : "&lt;", "="], { ask: "Qual é o sinal certo? " + h.fmt(a) + " ? " + h.fmt(b), hint: "Compara a partir da esquerda, lugar a lugar.", steps: ["O primeiro lugar diferente decide.", h.fmt(a) + " " + ans + " " + h.fmt(b) + "."] });
      } },

    { id: "n4-decimais", d: "N", t: "Números decimais: décimas, centésimas e milésimas", base: ["n3-fracoes"],
      learn: ["1/10 = 0,1 (uma décima), 1/100 = 0,01 (uma centésima), 1/1000 = 0,001 (uma milésima).",
        "Em 3,47 há 3 unidades, 4 décimas e 7 centésimas. Nos euros: 3,47 € são 3 euros e 47 cêntimos.",
        "Para comparar decimais, compara primeiro a parte inteira, depois as décimas, depois as centésimas: 0,5 &gt; 0,48."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var d = h.pick([10, 100, 1000]), n = h.ri(1, d === 10 ? 9 : 99);
          var dec = n / d;
          return { ask: "Escreve " + n + "/" + h.fmt(d) + " em forma de número decimal.", answer: dec, hint: "1/" + h.fmt(d) + " = " + h.fmt(1 / d) + ".", steps: [n + " " + { 10: "décimas", 100: "centésimas", 1000: "milésimas" }[d] + " = " + h.fmt(dec) + "."] };
        }
        if (mode === 1) {
          var xs = [h.ri(1, 9) / 10, h.ri(10, 99) / 100, h.ri(1, 9) / 10 + h.ri(1, 9) / 100, h.ri(1, 99) / 100];
          xs = xs.map(function (x) { return h.round(x + (tier ? h.ri(0, 2) : 0), 2); });
          var big = Math.random() < 0.5, sorted = xs.slice().sort(function (a, b) { return a - b; });
          var ans = big ? sorted[3] : sorted[0];
          if (sorted[0] === sorted[1] || sorted[1] === sorted[2] || sorted[2] === sorted[3]) return { ask: "Quantas centésimas há em " + h.fmt(1.25) + "?", answer: 125, hint: "1 unidade = 100 centésimas.", steps: ["1,25 = 125 centésimas."] };
          return h.mc(h.fmt(ans), xs.filter(function (x) { return x !== ans; }).map(function (x) { return h.fmt(x); }), { ask: "Qual é o " + (big ? "maior" : "menor") + " número?", hint: "Compara a parte inteira, depois as décimas, depois as centésimas. 0,5 = 0,50.", steps: ["Escreve todos com 2 casas decimais.", "Ordem: " + sorted.map(function (x) { return h.fmt(x, 2); }).join(" &lt; ") + ".", "Resposta: " + h.fmt(ans) + "."] });
        }
        var v = h.ri(100, 999) / 100;
        var which = h.pick([["décimas", 1], ["centésimas", 2]]);
        var dg = Math.round(v * Math.pow(10, which[1])) % 10;
        return { ask: "Qual é o algarismo das " + which[0] + " em " + h.fmt(v, 2) + "?", answer: dg, hint: "Logo a seguir à vírgula vêm as décimas, depois as centésimas.", steps: ["Em " + h.fmt(v, 2) + ": décimas " + Math.floor(v * 10) % 10 + ", centésimas " + Math.round(v * 100) % 10 + "."] };
      } },

    { id: "n4-fracoes", d: "N", t: "Comparar frações com o mesmo numerador", base: ["n3-fracoes"],
      learn: ["Quando o numerador é igual, compara o tamanho das partes. Quanto mais partes se corta o todo, mais pequena é cada uma.",
        "Por isso 1/3 &gt; 1/5 e 3/4 &gt; 3/8: com o mesmo número de fatias, ganha quem tem fatias maiores."],
      fig: function (h) { return h.barFrac(1, 3) + h.barFrac(1, 5); },
      gen: function (h, tier) {
        var n = tier === 0 ? 1 : h.ri(1, 4), a = h.ri(n + 1, 10), b = h.ri(n + 1, 10);
        if (a === b) b = a + 2;
        var ans = a < b ? n + "/" + a : n + "/" + b;
        if (Math.random() < 0.3 && tier >= 1) {
          var dens = [h.ri(2, 4), h.ri(5, 7), h.ri(8, 12)], ord = dens.slice().sort(function (x, y) { return y - x; });
          var correct = ord.map(function (d) { return n + "/" + d; }).join(" &lt; ");
          var wrong = dens.slice().sort(function (x, y) { return x - y; }).map(function (d) { return n + "/" + d; }).join(" &lt; ");
          return h.mc(correct, [wrong, [n + "/" + dens[1], n + "/" + dens[0], n + "/" + dens[2]].join(" &lt; ")], { ask: "Qual é a ordem certa, da menor para a maior?", hint: "Mais partes = partes mais pequenas.", steps: ["Com o mesmo numerador, maior denominador dá fração menor.", correct + "."] });
        }
        return h.mc(ans, [a < b ? n + "/" + b : n + "/" + a], { ask: "Qual é maior: " + n + "/" + a + " ou " + n + "/" + b + "?", hint: "Pensa numa pizza cortada em " + a + " e outra em " + b + " fatias.", steps: ["O numerador é igual (" + n + ").", "Ganha a fração com partes maiores, ou seja, o denominador menor: " + ans + "."] });
      } },

    { id: "n4-calcdecimal", d: "N", t: "Adição e subtração com decimais", base: ["n4-decimais", "n3-adsub"],
      learn: ["Para somar ou subtrair decimais, alinha as <b>vírgulas</b> umas por baixo das outras. Se faltar uma casa, acrescenta um zero: 4,5 = 4,50.",
        "Depois faz a conta como com números inteiros e põe a vírgula no mesmo sítio."],
      gen: function (h, tier) {
        var a = h.ri(10, tier === 0 ? 99 : 999) / (tier === 0 ? 10 : 100), b = h.ri(10, tier === 0 ? 99 : 999) / (tier === 2 ? 10 : 100);
        a = h.round(a, 2); b = h.round(b, 2);
        if (Math.random() < 0.5) return { ask: h.fmt(a) + " + " + h.fmt(b) + " = ?", answer: h.round(a + b, 2), hint: "Alinha as vírgulas e acrescenta zeros se for preciso.", steps: [h.fmt(a, 2) + " + " + h.fmt(b, 2) + ".", "Resultado: " + h.fmt(h.round(a + b, 2)) + "."] };
        if (a < b) { var t = a; a = b; b = t; }
        var story = Math.random() < 0.5;
        return { ask: story ? "Tinhas " + h.euro(a) + " e gastaste " + h.euro(b) + ". Quanto te sobrou?" : h.fmt(a) + " − " + h.fmt(b) + " = ?", answer: h.round(a - b, 2), unit: story ? "€" : "", hint: "Alinha as vírgulas. " + h.fmt(a) + " = " + h.fmt(a, 2) + ".", steps: [h.fmt(a, 2) + " − " + h.fmt(b, 2) + ".", "Resultado: " + h.fmt(h.round(a - b, 2)) + "."] };
      } },

    { id: "n4-mult", d: "N", t: "Algoritmo da multiplicação", base: ["n3-tabuadas", "n3-calcmental"],
      learn: ["Para multiplicar 243 × 36: faz 243 × 6 = 1 458, depois 243 × 30 = 7 290, e soma: 8 748.",
        "Também há outros métodos, como o da gelosia (uma grelha) ou o egípcio (duplicar). Todos usam a mesma ideia: partir o número e somar as partes."],
      gen: function (h, tier) {
        var a = h.ri(tier === 0 ? 12 : 100, tier === 0 ? 99 : 999), b = h.ri(tier === 0 ? 2 : 11, tier === 0 ? 9 : tier === 1 ? 29 : 99);
        var story = Math.random() < 0.3;
        return { ask: story ? "Um autocarro leva " + b + " passageiros. Quantas pessoas levam " + a + " autocarros?" : a + " × " + b + " = ?", answer: a * b,
          hint: b >= 10 ? "Faz " + a + " × " + b % 10 + " e " + a + " × " + (b - b % 10) + " e soma." : "Multiplica as unidades, dezenas e centenas de " + a + " por " + b + ".",
          steps: b >= 10 ? [a + " × " + b % 10 + " = " + h.fmt(a * (b % 10)) + ".", a + " × " + (b - b % 10) + " = " + h.fmt(a * (b - b % 10)) + ".", "Soma: " + h.fmt(a * b) + "."] : [a + " × " + b + " = " + h.fmt(a * b) + "."] };
      } },

    { id: "n4-div", d: "N", t: "Algoritmo da divisão e divisão com resto", base: ["n4-mult"],
      learn: ["Na divisão inteira, 29 ÷ 4 dá 7 e sobra 1, porque 4 × 7 = 28 e 29 − 28 = 1. O resto é sempre menor que o divisor.",
        "Nos problemas, pensa no que o resto quer dizer: 29 alunos em carros de 4 lugares precisam de 8 carros, porque o aluno que sobra também tem de ir."],
      gen: function (h, tier) {
        var mode = tier === 0 ? 0 : h.ri(0, 2);
        if (mode === 0) {
          var d = h.ri(2, tier === 0 ? 9 : 25), q = h.ri(tier === 0 ? 3 : 11, tier === 0 ? 12 : 40);
          return { ask: h.fmt(d * q) + " ÷ " + d + " = ?", answer: q, hint: d + " vezes quanto dá " + d * q + "?", steps: ["Divide por partes: quantas vezes cabe " + d + ".", d + " × " + q + " = " + d * q + ", por isso o quociente é " + q + "."] };
        }
        var dv = h.ri(3, 9), qq = h.ri(4, 15), r = h.ri(1, dv - 1), n = dv * qq + r;
        if (mode === 1) return { ask: "Divisão inteira: " + n + " ÷ " + dv + ". Qual é o <b>resto</b>?", answer: r, hint: "Qual é o maior múltiplo de " + dv + " que não passa " + n + "?", steps: [dv + " × " + qq + " = " + dv * qq + ".", n + " − " + dv * qq + " = " + r + "."] };
        var up = Math.random() < 0.5;
        return up ? { ask: n + " alunos vão de visita em carrinhas de " + dv + " lugares. Quantas carrinhas são precisas?", answer: qq + 1, hint: "Os alunos que sobram também precisam de lugar.", steps: [n + " ÷ " + dv + " = " + qq + " e resto " + r + ".", "Os " + r + " que sobram precisam de mais uma carrinha: " + (qq + 1) + "."] }
          : { ask: "Com " + n + " flores fazes ramos de " + dv + ". Quantos ramos completos fazes?", answer: qq, hint: "Só contam os ramos completos.", steps: [n + " ÷ " + dv + " = " + qq + " e resto " + r + ".", "Ramos completos: " + qq + "."] };
      } },

    { id: "n4-x10", d: "N", t: "Multiplicar e dividir por 10, 100 e 1000 com decimais", base: ["n4-decimais"],
      learn: ["Multiplicar por 10, 100 ou 1000 desloca a vírgula 1, 2 ou 3 casas para a <b>direita</b>: 3,45 × 100 = 345.",
        "Dividir desloca a vírgula para a <b>esquerda</b>: 72 ÷ 1000 = 0,072."],
      gen: function (h, tier) {
        var m = h.pick([10, 100, 1000]), x = h.ri(1, 999) / h.pick([1, 10, 100]);
        if (Math.random() < 0.5) return { ask: h.fmt(x) + " × " + h.fmt(m) + " = ?", answer: h.round(x * m, 6), hint: "A vírgula anda " + (String(m).length - 1) + " casas para a direita.", steps: ["×" + h.fmt(m) + ": a vírgula anda " + (String(m).length - 1) + (m === 10 ? " casa" : " casas") + " para a direita.", "Fica " + h.fmt(h.round(x * m, 6)) + "."] };
        return { ask: h.fmt(x) + " ÷ " + h.fmt(m) + " = ?", answer: h.round(x / m, 6), hint: "A vírgula anda " + (String(m).length - 1) + " casas para a esquerda.", steps: ["÷" + h.fmt(m) + ": a vírgula anda " + (String(m).length - 1) + (m === 10 ? " casa" : " casas") + " para a esquerda.", "Fica " + h.fmt(h.round(x / m, 6)) + "."] };
      } },

    /* ---------------- ÁLGEBRA ---------------- */
    { id: "a4-sequencias", d: "A", t: "Sequências: relacionar a posição com o termo", base: ["a3-sequencias"],
      learn: ["Numa sequência de crescimento, em vez de ir termo a termo, podemos ligar a <b>posição</b> ao <b>valor</b>.",
        "Em 5, 8, 11, 14…, sobe 3 de cada vez. O termo na posição n é 3 × n + 2. O 20.º termo é 3 × 20 + 2 = 62."],
      gen: function (h, tier) {
        var s = h.ri(2, 6), b = h.ri(0, 6), seq = [1, 2, 3, 4].map(function (n) { return s * n + b; });
        var k = tier === 0 ? h.ri(6, 8) : h.ri(10, tier === 1 ? 20 : 100);
        if (tier === 2 && Math.random() < 0.4) {
          var val = s * h.ri(20, 60) + b, inside = Math.random() < 0.5 ? val : val + h.ri(1, s - 1);
          var yes = (inside - b) % s === 0;
          return h.mc(yes ? "Sim" : "Não", [yes ? "Não" : "Sim"], { ask: "A sequência " + seq.join(", ") + "… tem o número " + inside + "?", hint: "Os termos são " + s + " × posição + " + b + ". Tira " + b + " e vê se dá múltiplo de " + s + ".", steps: [inside + " − " + b + " = " + (inside - b) + ".", (inside - b) + (yes ? " é" : " não é") + " múltiplo de " + s + ".", yes ? "Sim, está na posição " + (inside - b) / s + "." : "Não pertence."] });
        }
        return { ask: "Sequência: " + seq.join(", ") + ", … Qual é o termo na posição " + k + "?", answer: s * k + b, hint: "Sobe " + s + " de cada vez. O 1.º termo é " + s + " × 1 + " + b + ".", steps: ["Termo = " + s + " × posição + " + b + ".", s + " × " + k + " + " + b + " = " + (s * k + b) + "."] };
      } },

    { id: "a4-expressoes", d: "A", t: "Igualdades com valores desconhecidos", base: ["a3-igualdades"],
      learn: ["Numa igualdade como □ + 7 = 15, o □ é um número escondido. Pensa: o que somado a 7 dá 15? É 8.",
        "Também se pode usar uma letra: a área de um retângulo é A = c × l.",
        "Dividir e multiplicar pelo mesmo número não muda a divisão: 48 ÷ 6 = 96 ÷ 12."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 1 : 2);
        if (mode === 0) {
          var a = h.ri(3, 40), x = h.ri(2, 60);
          var op = h.pick(["+", "−", "×"]);
          if (op === "+") return { ask: "□ + " + a + " = " + (x + a) + ". Quanto vale □?", answer: x, hint: "Faz a conta ao contrário: " + (x + a) + " − " + a + ".", steps: [(x + a) + " − " + a + " = " + x + "."] };
          if (op === "−") return { ask: "□ − " + a + " = " + x + ". Quanto vale □?", answer: x + a, hint: "Ao contrário: " + x + " + " + a + ".", steps: [x + " + " + a + " = " + (x + a) + "."] };
          var m = h.ri(2, 9), y = h.ri(2, 12);
          return { ask: m + " × □ = " + m * y + ". Quanto vale □?", answer: y, hint: m + " vezes quanto dá " + m * y + "?", steps: [m * y + " ÷ " + m + " = " + y + "."] };
        }
        if (mode === 1) {
          var c = h.ri(3, 12), l = h.ri(2, 9);
          return { ask: "A área de um retângulo é A = c × l. Se c = " + c + " cm e l = " + l + " cm, quanto é A?", answer: c * l, unit: "cm²", hint: "Substitui as letras pelos números.", steps: ["A = " + c + " × " + l + " = " + c * l + " cm²."] };
        }
        var d = h.ri(2, 9), q = h.ri(2, 12), k = h.pick([2, 3]);
        return { ask: (d * q) + " ÷ " + d + " = " + (d * q * k) + " ÷ □. Quanto vale □?", answer: d * k, hint: "O dividendo ficou " + k + " vezes maior. O divisor também tem de ficar.", steps: [(d * q * k) + " é " + k + " × " + (d * q) + ".", "O divisor também multiplica por " + k + ": " + d + " × " + k + " = " + d * k + "."] };
      } },

    /* ---------------- DADOS ---------------- */
    { id: "d4-media", d: "D", t: "Média, moda e gráficos de barras duplas", base: ["d3-dados"],
      learn: ["A <b>média</b> é o valor que cada um teria se repartíssemos tudo igualmente: soma todos os valores e divide pelo número de valores.",
        "Médias de 4, 6 e 8: (4 + 6 + 8) ÷ 3 = 6. Um valor muito diferente dos outros puxa a média para o seu lado.",
        "Num gráfico de barras duplas, cada cor é um grupo: assim comparas os dois lado a lado."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) {
          var n = tier === 0 ? 3 : h.ri(4, 5), mean = h.ri(4, 20), vals = [];
          for (var i = 0; i < n - 1; i++) vals.push(mean + h.ri(-4, 4));
          var last = mean * n - vals.reduce(function (a, b) { return a + b; }, 0);
          if (last < 0) { vals = vals.map(function () { return mean; }); last = mean; }
          vals.push(last);
          return { ask: "Golos marcados em cada jogo: " + vals.join(", ") + ". Qual é a média de golos por jogo?", answer: mean, hint: "Soma tudo e divide por " + n + ".", steps: ["Soma: " + vals.join(" + ") + " = " + mean * n + ".", mean * n + " ÷ " + n + " = " + mean + "."] };
        }
        if (mode === 1) {
          var months = ["Jan", "Fev", "Mar", "Abr"], a = months.map(function () { return h.ri(2, 14); }), b = months.map(function () { return h.ri(2, 14); });
          var i2 = h.ri(0, 3);
          if (a[i2] === b[i2]) a[i2] += 2;
          var diff = Math.abs(a[i2] - b[i2]);
          return { svg: h.bars(months.map(function (m, k) { return { l: m, v: a[k], w: b[k] }; }), { legend: "rosa: 4.º A · verde: 4.º B", step: 2, top: 16 }), ask: "Livros lidos por duas turmas. Em " + months[i2] + ", quantos livros a mais leu a turma que leu mais?", answer: diff, hint: "Lê as duas barras de " + months[i2] + " e subtrai.", steps: ["Em " + months[i2] + ": " + a[i2] + " e " + b[i2] + ".", "Diferença: " + diff + "."] };
        }
        var data = [3, 3, 4, 5, 3, 30];
        var c = h.pick([["As idades numa sala: 9, 9, 10, 9, 10, 45 (está lá a professora).", "Moda"], ["As notas de 5 testes: 3, 4, 4, 5, 4.", "Qualquer uma, são parecidas"]]);
        if (c[1] === "Moda") return h.mc("Moda", ["Média"], { ask: c[0] + " Que medida representa melhor a idade típica?", hint: "Um valor muito diferente (45) puxa a média.", steps: ["A média fica puxada pelo 45.", "A moda (9) representa melhor a maioria."] });
        return h.mc("A média sobe", ["A média desce", "A média não muda"], { ask: "Numa lista de valores entre 3 e 5 junta-se o valor 30. O que acontece à média?", hint: "A média reparte tudo igualmente. Entrou um valor grande.", steps: ["Somar um valor muito grande aumenta muito a soma.", "A média sobe."] });
      } },

    { id: "d4-prob", d: "D", t: "Mais ou menos provável", base: ["d3-prob"],
      learn: ["Podemos dizer quão provável é um acontecimento: <b>impossível</b>, <b>pouco provável</b>, <b>igualmente provável</b> (tanto pode como não), <b>provável</b> ou <b>certo</b>.",
        "Num saco com 8 bolas vermelhas e 2 azuis, tirar vermelha é provável e tirar azul é pouco provável."],
      gen: function (h) {
        var r = h.ri(0, 10), b = 10 - r;
        var ans = r === 10 ? "Certo" : r === 0 ? "Impossível" : r === 5 ? "Igualmente provável" : r > 5 ? "Provável" : "Pouco provável";
        if (Math.random() < 0.3) {
          var opts = [["sair cara ao lançar uma moeda", "Igualmente provável"], ["sair 6 num dado", "Pouco provável"], ["sair um número de 1 a 5 num dado", "Provável"]];
          var o = h.pick(opts);
          return h.mc(o[1], ["Impossível", "Pouco provável", "Igualmente provável", "Provável", "Certo"].filter(function (x) { return x !== o[1]; }).slice(0, 3), { ask: "Como é " + o[0] + "?", hint: "Compara os casos que servem com os que não servem.", steps: [o[1] + "."] });
        }
        return h.mc(ans, ["Impossível", "Pouco provável", "Igualmente provável", "Provável", "Certo"].filter(function (x) { return x !== ans; }).slice(0, 3), { ask: "Um saco tem " + r + (r === 1 ? " bola vermelha e " : " bolas vermelhas e ") + b + (b === 1 ? " azul" : " azuis") + ". Tirar uma bola vermelha é…", hint: "Compara " + r + " vermelhas com " + b + " azuis.", steps: [r + " de 10 são vermelhas.", "É " + ans.toLowerCase() + "."] });
      } },

    /* ---------------- GEOMETRIA E MEDIDA ---------------- */
    { id: "g4-planificacoes", d: "G", t: "Planificações de sólidos", base: ["g3-solidos"],
      learn: ["Uma <b>planificação</b> é o sólido “desmontado” e aberto sobre a mesa. Dobrando-a, volta a ser o sólido.",
        "A planificação de um cubo tem 6 quadrados. A de uma pirâmide quadrangular tem um quadrado e 4 triângulos. A de um prisma triangular tem 2 triângulos e 3 retângulos."],
      gen: function (h) {
        var s = h.pick([["6 quadrados iguais", "Cubo"], ["1 quadrado e 4 triângulos", "Pirâmide quadrangular"], ["2 triângulos e 3 retângulos", "Prisma triangular"], ["4 triângulos iguais", "Pirâmide triangular"], ["2 quadrados e 4 retângulos", "Paralelepípedo"], ["2 hexágonos e 6 retângulos", "Prisma hexagonal"]]);
        if (Math.random() < 0.6) return h.mc(s[1], h.shuf(["Cubo", "Pirâmide quadrangular", "Prisma triangular", "Pirâmide triangular", "Paralelepípedo", "Prisma hexagonal"].filter(function (x) { return x !== s[1]; })).slice(0, 3), { ask: "Uma planificação tem " + s[0] + ". Que sólido forma?", hint: "Triângulos que se juntam num ponto: pirâmide. Duas bases iguais: prisma.", steps: [s[0] + " formam " + (s[1].indexOf("Pirâmide") === 0 ? "uma " : "um ") + s[1].toLowerCase() + "."] });
        var c = h.pick([[["Cubo", 6]], [["Pirâmide quadrangular", 5]], [["Prisma triangular", 5]], [["Prisma hexagonal", 8]]])[0];
        return { ask: "Quantos polígonos tem a planificação de " + (c[0].indexOf("Pirâmide") === 0 ? "uma " : "um ") + c[0].toLowerCase() + "?", answer: c[1], hint: "É o mesmo que o número de faces.", steps: ["Cada face é um polígono da planificação: " + c[1] + "."] };
      } },

    { id: "g4-quadrilateros", d: "G", t: "Quadriláteros, retas paralelas e perpendiculares", base: ["g3-poligonos"],
      learn: ["Retas <b>paralelas</b> nunca se cruzam. Retas <b>perpendiculares</b> cruzam-se formando ângulos retos.",
        "Os quadriláteros organizam-se por famílias: o <b>quadrado</b> é um retângulo especial (lados iguais) e também um losango especial (ângulos retos). Retângulos e losangos são paralelogramos (lados opostos paralelos)."],
      gen: function (h) {
        var qs = [["Todo o quadrado é um retângulo?", "Sim"], ["Todo o retângulo é um quadrado?", "Não"], ["Todo o losango é um paralelogramo?", "Sim"], ["Todo o quadrado é um losango?", "Sim"], ["Todo o paralelogramo é um retângulo?", "Não"], ["Um retângulo tem os lados opostos paralelos?", "Sim"],
          ["As duas linhas de um “+” são perpendiculares?", "Sim"], ["Os carris de um comboio são retas perpendiculares?", "Não"]];
        var q = h.pick(qs);
        if (Math.random() < 0.3) return h.mc("Paralelas", ["Perpendiculares", "Nem uma coisa nem outra"], { ask: "Os dois carris de uma linha de comboio são…", hint: "Nunca se cruzam.", steps: ["Nunca se cruzam: são paralelas."] });
        return h.mc(q[1], [q[1] === "Sim" ? "Não" : "Sim"], { ask: q[0], hint: "Quadrado: 4 lados iguais e 4 ângulos retos. Retângulo: 4 ângulos retos. Losango: 4 lados iguais.", steps: [q[1] + "."] });
      } },

    { id: "g4-circulo", d: "G", t: "Círculo e circunferência: raio e diâmetro",
      learn: ["A <b>circunferência</b> é a linha à volta; o <b>círculo</b> é a região toda por dentro.",
        "O <b>raio</b> vai do centro até à circunferência. O <b>diâmetro</b> atravessa de um lado ao outro passando pelo centro: é o dobro do raio (d = 2 × r)."],
      gen: function (h, tier) {
        var r = h.ri(2, tier ? 40 : 15);
        if (Math.random() < 0.5) return { ask: "Uma roda tem " + r + " cm de raio. Quanto mede o diâmetro?", answer: 2 * r, unit: "cm", hint: "O diâmetro é o dobro do raio.", steps: ["d = 2 × " + r + " = " + 2 * r + " cm."] };
        return { ask: "Um prato tem " + 2 * r + " cm de diâmetro. Quanto mede o raio?", answer: r, unit: "cm", hint: "O raio é metade do diâmetro.", steps: [2 * r + " ÷ 2 = " + r + " cm."] };
      } },

    { id: "g4-simetria", d: "G", t: "Simetria de reflexão e de rotação", base: ["g3-reflexao"],
      learn: ["Um <b>eixo de simetria</b> divide a figura em duas metades que são o reflexo uma da outra. Um quadrado tem 4 eixos; um retângulo tem 2.",
        "Uma figura tem <b>simetria de rotação</b> se, ao rodá-la menos de uma volta, fica igual. Um polígono regular de n lados fica igual a cada 360° ÷ n."],
      gen: function (h, tier) {
        var f = h.pick([["um quadrado", 4], ["um retângulo (não quadrado)", 2], ["um triângulo equilátero", 3], ["um hexágono regular", 6], ["um pentágono regular", 5], ["um círculo", "infinitos"]]);
        if (tier === 0 || Math.random() < 0.5) {
          if (f[1] === "infinitos") return h.mc("Infinitos", ["1", "2", "4"], { ask: "Quantos eixos de simetria tem um círculo?", hint: "Qualquer reta pelo centro serve.", steps: ["Todos os diâmetros são eixos: infinitos."] });
          return { ask: "Quantos eixos de simetria tem " + f[0] + "?", answer: f[1], hint: "Imagina dobrar a figura ao meio de várias maneiras.", steps: [f[0] + " tem " + f[1] + " eixos."] };
        }
        var n = h.pick([3, 4, 5, 6, 8]);
        return { ask: "Qual é o menor ângulo de rotação que deixa um polígono regular de " + n + " lados igual?", answer: 360 / n, unit: "°", hint: "Uma volta tem 360°. Divide pelo número de lados.", steps: ["360° ÷ " + n + " = " + 360 / n + "°."] };
      } },

    { id: "g4-capacidade", d: "G", t: "Capacidade: litros, centilitros e mililitros",
      learn: ["1 l = 100 cl = 1 000 ml. Uma lata de sumo tem 33 cl; uma garrafa grande tem 1,5 l.",
        "Para passar de litros para mililitros, multiplica por 1 000. Ao contrário, divide."],
      gen: function (h, tier) {
        var mode = h.ri(0, 2);
        if (mode === 0) { var l = h.ri(1, 9) / (tier ? 2 : 1); return { ask: h.fmt(l) + " l são quantos mililitros?", answer: l * 1000, unit: "ml", hint: "1 l = 1 000 ml.", steps: [h.fmt(l) + " × 1 000 = " + h.fmt(l * 1000) + " ml."] }; }
        if (mode === 1) { var cl = h.ri(1, 30) * 5; return { ask: cl + " cl são quantos mililitros?", answer: cl * 10, unit: "ml", hint: "1 cl = 10 ml.", steps: [cl + " × 10 = " + cl * 10 + " ml."] }; }
        var cup = h.pick([200, 250, 500]), bottle = h.pick([1, 2, 1.5]);
        var n = bottle * 1000 / cup;
        if (n % 1) { cup = 250; bottle = 2; n = 8; }
        return { ask: "Quantos copos de " + cup + " ml se enchem com uma garrafa de " + h.fmt(bottle) + " l?", answer: n, hint: "Passa a garrafa para ml.", steps: [h.fmt(bottle) + " l = " + h.fmt(bottle * 1000) + " ml.", h.fmt(bottle * 1000) + " ÷ " + cup + " = " + n + "."] };
      } },

    { id: "g4-area", d: "G", t: "Área do retângulo e do quadrado (cm² e m²)", base: ["g3-area"],
      learn: ["Um <b>cm²</b> é a área de um quadrado com 1 cm de lado; um <b>m²</b> é um quadrado com 1 m de lado.",
        "Área do retângulo = comprimento × largura. Área do quadrado = lado × lado.",
        "Retângulos com o mesmo perímetro podem ter áreas diferentes: 6 × 2 e 4 × 4 têm ambos perímetro 16, mas áreas 12 e 16."],
      gen: function (h, tier) {
        var mode = h.ri(0, tier === 0 ? 0 : 2);
        if (mode === 0) {
          var c = h.ri(3, 15), l = h.ri(2, 12), sq = Math.random() < 0.3;
          if (sq) l = c;
          var u = h.pick(["cm", "m"]);
          return { ask: "Qual é a área de um " + (sq ? "quadrado com " + c + " " + u + " de lado" : "retângulo com " + c + " " + u + " por " + l + " " + u) + "?", answer: c * l, unit: u + "²", hint: "Área = comprimento × largura.", steps: [c + " × " + l + " = " + c * l + " " + u + "²."] };
        }
        if (mode === 1) {
          var A = h.pick([24, 36, 48, 30, 40, 60]), w = h.pick([2, 3, 4, 5, 6].filter(function (x) { return A % x === 0; }));
          return { ask: "Um retângulo tem área " + A + " m² e largura " + w + " m. Qual é o comprimento?", answer: A / w, unit: "m", hint: "Que número vezes " + w + " dá " + A + "?", steps: [A + " ÷ " + w + " = " + A / w + " m."] };
        }
        var P = h.pick([12, 16, 20, 24]);
        var half = P / 2, best = half / 2;
        return { ask: "Entre todos os retângulos com perímetro " + P + " cm e lados inteiros, qual é a maior área possível?", answer: best * best, unit: "cm²", hint: "Experimenta: comprimento + largura = " + half + ". Qual dá a maior multiplicação?", steps: ["c + l = " + half + ".", "O maior produto é quando são iguais: " + best + " × " + best + " = " + best * best + " cm²."] };
      } },

    { id: "g4-volume", d: "G", t: "Volume: contar cubinhos", base: ["g4-area"],
      learn: ["O <b>volume</b> é o espaço que um sólido ocupa. Podemos medi-lo em cubinhos iguais.",
        "Uma caixa com 4 cubinhos de comprimento, 3 de largura e 2 de altura tem 2 camadas de 4 × 3 = 12, ou seja 24 cubinhos."],
      gen: function (h, tier) {
        var c = h.ri(2, tier ? 6 : 4), l = h.ri(2, tier ? 5 : 3), a = h.ri(2, tier ? 5 : 3);
        if (tier === 2 && Math.random() < 0.4) return { ask: "Uma caixa tem " + c * l * a + " cubinhos ao todo, em " + a + " camadas iguais. Cada camada tem " + c + " cubinhos de comprimento. Quantos cubinhos tem de largura?", answer: l, hint: "Cada camada tem " + c * l * a + " ÷ " + a + " cubinhos.", steps: ["Por camada: " + c * l + ".", c * l + " ÷ " + c + " = " + l + "."] };
        return { ask: "Uma caixa cheia de cubinhos tem " + c + " de comprimento, " + l + " de largura e " + a + " de altura. Quantos cubinhos tem?", answer: c * l * a, hint: "Conta uma camada (" + c + " × " + l + ") e repete pelas camadas.", steps: ["Uma camada: " + c + " × " + l + " = " + c * l + ".", a + " camadas: " + c * l + " × " + a + " = " + c * l * a + "."] };
      } },

    { id: "g4-dinheiro", d: "G", t: "Orçamentos: receitas, despesas e saldo", base: ["g3-dinheiro"],
      learn: ["Num <b>orçamento</b> escreves o dinheiro que entra (<b>receitas</b>) e o que sai (<b>despesas</b>).",
        "<b>Saldo</b> = receitas − despesas. Se for positivo, sobra dinheiro; se for negativo, gastaste mais do que tinhas."],
      gen: function (h, tier) {
        var mesada = h.ri(10, 30), extra = tier ? h.ri(2, 10) : 0, gastos = [h.ri(2, 8), h.ri(1, 6), h.ri(1, 5)];
        var rec = mesada + extra, desp = gastos.reduce(function (a, b) { return a + b; }, 0);
        return { ask: "Este mês recebeste " + mesada + " € de mesada" + (extra ? " e " + extra + " € de prenda" : "") + ". Gastaste " + gastos[0] + " € num livro, " + gastos[1] + " € em lanches e " + gastos[2] + " € numa prenda. Qual é o saldo?", answer: rec - desp, unit: "€", hint: "Saldo = receitas − despesas.", steps: ["Receitas: " + rec + " €.", "Despesas: " + gastos.join(" + ") + " = " + desp + " €.", "Saldo: " + rec + " − " + desp + " = " + (rec - desp) + " €."] };
      } }
  ]);
})();
