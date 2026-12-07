/* Dependency map from 2.º to 8.º ano.
   Banks are generated so each prompt has a stable id and a large pool. */
(function (root) {
  "use strict";

  function item(id, extra) {
    extra.id = id;
    return extra;
  }

  var CONCEPTS = [
    { id: "juntar", year: 2, title: "Juntar cestos", lab: "baskets", prereq: [], strand: "Números · adição",
      ae: "2.º–3.º ano: sentido aditivo, juntar quantidades.",
      discover: "No camarim há fruta para a banda. Ainda ninguém falou em contas. Só há cestos e peças de fruta.",
      why: "Juntar é pôr dois grupos no mesmo sítio. O total é o que fica quando já não importa de que cesto veio cada peça.",
      translate: "O sinal + significa juntar. 3 + 4 é o cesto de 3 com o cesto de 4.",
      explains: ["Mostra os dois grupos lado a lado e conta tudo outra vez.", "Imagina que os cestos se despejam para uma mesa só.", "Se mudares uma peça de cesto, o total não muda. Só muda a repartição."] },
    { id: "tirar", year: 2, title: "A loja do merch", lab: "shop", prereq: ["juntar"], strand: "Números · subtração",
      ae: "2.º–3.º ano: retirar uma quantidade.",
      discover: "A banca da digressão tem t-shirts. Cada venda tira peças da prateleira. Ainda não há fórmula.",
      why: "Subtrair é tirar. O que fica é o que não saiu.",
      translate: "O sinal − significa tirar. 8 − 3 é começar com 8 e vender 3.",
      explains: ["Conta o que ficou na prateleira, não o que foi vendido.", "Volta a pôr as vendas no sítio e vê o stock inicial.", "Se venderes mais uma, o que fica desce um."] },
    { id: "filas", year: 3, title: "Lugares em filas", lab: "rows", prereq: ["juntar"], strand: "Números · multiplicação",
      ae: "3.º ano: multiplicação como filas iguais.",
      discover: "A sala do concerto enche por filas, todas com os mesmos lugares. Não começamos pela tabuada.",
      why: "Multiplicar é repetir um grupo. 4 filas de 5 são o 5 somado 4 vezes.",
      translate: "4 × 5 significa 4 grupos de 5.",
      explains: ["Conta uma fila e repete.", "Vira a sala: 5 filas de 4 dão o mesmo total.", "Desenha os lugares e conta um a um para confirmar."] },
    { id: "repartir", year: 3, title: "Passes iguais", lab: "split", prereq: ["filas"], strand: "Números · divisão",
      ae: "3.º ano: divisão exata, repartir em partes iguais.",
      discover: "Há passes de camarim para repartir pela banda, sem ninguém ficar com mais.",
      why: "Dividir é o contrário de fazer grupos iguais. Perguntas quantos cabem em cada parte, ou quantas partes dá.",
      translate: "12 ÷ 3 pergunta: se 3 pessoas recebem o mesmo, quantos passes tem cada uma?",
      explains: ["Dá um a cada pessoa, à vez, até acabarem.", "Pensa na tabuada: 3 vezes o quê chega a 12?", "Se sobrar um passe, a divisão ainda não é exata."] },
    { id: "medir", year: 3, title: "Medir o palco", lab: "measure", prereq: ["juntar"], strand: "Medida",
      ae: "3.º ano: comprimento em centímetros e metros.",
      discover: "A fita do palco está no chão. Ainda não dissemos a palavra perímetro.",
      why: "Medir é comparar com uma unidade repetida. O metro é 100 centímetros porque a unidade maior cabe 100 das pequenas.",
      translate: "1 m = 100 cm. A fita conta quantas unidades cabem no comprimento.",
      explains: ["Conta os palmos da fita, um a um.", "Se a fita é de 10 cm, duas fitas fazem 20 cm.", "Um metro é uma fita de 100 cm esticada."] },
    { id: "formas", year: 3, title: "Formas do cenário", lab: "shapes", prereq: [], strand: "Geometria",
      ae: "3.º ano: figuras planas, lados e vértices.",
      discover: "As peças do cenário são recortes. Vamos contar bordas, sem nomes difíceis primeiro.",
      why: "O nome da figura vem do número de lados retos. Um vértice é onde dois lados se encontram.",
      translate: "Triângulo: 3 lados. Quadrado: 4 lados iguais e 4 ângulos retos.",
      explains: ["Passa o dedo por cada borda e conta.", "Um canto fechado é um vértice.", "Se todos os lados do retângulo não são iguais, não é um quadrado."] },
    { id: "area", year: 4, title: "Azulejos do palco", lab: "tiles", prereq: ["filas", "formas"], strand: "Medida · área",
      ae: "4.º ano: área por contagem de unidades e retângulo.",
      discover: "O chão do palco leva azulejos quadrados. A área é quantos azulejos cabem, não o comprimento da borda.",
      why: "Área conta a superfície. No retângulo, filas de azulejos repetem-se: comprimento vezes largura.",
      translate: "A = c × l, em azulejos. O perímetro é a volta, a área é o chão.",
      explains: ["Conta os azulejos em vez de medir só a fita.", "Uma fila de 6, repetida 4 vezes, são 24.", "A volta do palco pode ser grande e o chão pequeno, ou o contrário."] },
    { id: "decimais", year: 4, title: "Caixa do catering", lab: "checkout", prereq: ["juntar", "tirar"], strand: "Números · decimais",
      ae: "4.º ano: decimais no dinheiro, décimas e centésimas.",
      discover: "O catering cobra euros e cêntimos. Um euro parte-se em 100 cêntimos.",
      why: "O número depois da vírgula é a parte mais pequena que o euro. 0,40 € são 40 cêntimos, não 40 euros.",
      translate: "3,40 significa 3 euros e 40 cêntimos. A vírgula separa as unidades das centésimas.",
      explains: ["Conta primeiro os euros inteiros, depois os cêntimos.", "10 cêntimos são 0,10 €. Dois desses são 0,20 €.", "1,5 € é o mesmo que 1,50 €: meio euro são 50 cêntimos."] },
    { id: "fracoes", year: 4, title: "Pizza da banda", lab: "pizza", prereq: ["repartir"], strand: "Números · frações",
      ae: "4.º–5.º ano: fração como parte de um todo, frações equivalentes.",
      discover: "A pizza do jantar da tour é cortada em fatias iguais. Servir é escolher algumas dessas fatias.",
      why: "O número de baixo diz em quantas partes iguais se cortou. O de cima diz quantas se serviram. Metade pode ter cortes diferentes.",
      translate: "3/8 são 3 fatias de uma pizza em 8. 1/2 = 2/4 = 4/8 porque é a mesma porção do todo.",
      explains: ["Corta mais fino e conta outra vez a mesma metade.", "Se comes todas as fatias, a fração é o todo: 8/8 = 1.", "Fatias desiguais não fazem esta fração."] },
    { id: "percentagem", year: 5, title: "Desconto do casaco", lab: "discount", prereq: ["fracoes", "decimais"], strand: "Números · percentagem",
      ae: "5.º ano: percentagem como parte de 100.",
      discover: "O casaco da tour entra em saldos. O desconto é uma parte do preço, não um número solto.",
      why: "Por cento quer dizer por cada 100. 10% é 10 em cada 100, ou um décimo. 50% é metade.",
      translate: "10% de 40 € = 4 €. O preço novo é 40 − 4.",
      explains: ["Parte o preço em 10 bocados iguais. Um bocado é 10%.", "50% é dobrar a metade.", "25% é metade de metade."] },
    { id: "potencias", year: 5, title: "Blocos no palco", lab: "blocks", prereq: ["filas", "area"], strand: "Números · potências",
      ae: "5.º ano: potência como produto de fatores iguais.",
      discover: "Com blocos iguais constróis um quadrado no chão. O lado repete-se nas duas direções.",
      why: "Elevar ao quadrado é usar o lado como fila e como coluna. Não é multiplicar por 2.",
      translate: "4² = 4 × 4 = 16. O 2 pequenino diz quantas vezes o 4 entra como fator.",
      explains: ["4² não é 4 × 2. São quatro filas de quatro.", "Conta os blocos do quadrado, não só o lado.", "Um cubo repete o lado três vezes: 2³ = 2 × 2 × 2."] },
    { id: "raiz", year: 6, title: "Lado a partir dos azulejos", lab: "root", prereq: ["potencias"], strand: "Números · raiz quadrada",
      ae: "6.º–8.º ano: raiz como lado do quadrado, a partir da área.",
      discover: "Há um monte de azulejos. A pergunta é: que quadrado se consegue construir?",
      why: "A raiz quadrada desfaz o quadrado. Se a área é 16, o lado é o número que multiplicado por si dá 16.",
      translate: "√16 = 4 porque 4² = 16. A raiz pergunta o lado. O quadrado pergunta a área.",
      explains: ["Arruma os azulejos até a figura ficar quadrada e conta um lado.", "Experimenta 3×3=9, pequeno. 5×5=25, grande. 4×4=16, certo.", "Se os azulejos não fecham um quadrado inteiro, a raiz não é um número inteiro."] },
    { id: "proporcao", year: 6, title: "Receita dos sumos", lab: "ratio", prereq: ["filas", "fracoes"], strand: "Álgebra · proporção",
      ae: "6.º ano: proporcionalidade direta.",
      discover: "O bar mistura sempre o mesmo: por cada sumo, os mesmos copos de gelo. Se a banda cresce, a mistura cresce no mesmo ritmo.",
      why: "Há proporcionalidade direta quando duplicar uma quantidade duplica a outra. A razão fica igual.",
      translate: "Se 2 sumos pedem 6 gelos, 1 sumo pede 3. Para 4 sumos: 4 × 3 = 12.",
      explains: ["Descobre primeiro a mistura de uma unidade.", "Se não duplica junto, não é proporção direta.", "A razão 6 para 2 é a mesma que 3 para 1."] },
    { id: "dados", year: 6, title: "Os fãs de três noites", lab: "data", prereq: ["juntar", "repartir"], strand: "Dados",
      ae: "6.º ano: média de um conjunto pequeno.",
      discover: "Três concertos trouxeram montes de fãs diferentes. Queremos um número que represente as três noites sem apagar nenhuma.",
      why: "A média equilibra os montes: o que uma noite teve a mais, outra teve a menos. Somar e repartir pelas noites faz esse equilíbrio.",
      translate: "Média = (20 + 24 + 22) ÷ 3. Não é a noite do meio, é o valor nivelado.",
      explains: ["Empilha fichas e passa fichas da pilha alta para a baixa até ficarem iguais.", "A média pode não ser uma das noites.", "Com três números, somar e dividir por 3 é o nivelar."] },
    { id: "coordenadas", year: 6, title: "Mapa do camarote", lab: "coords", prereq: ["filas"], strand: "Geometria · coordenadas",
      ae: "2.º ciclo: localizar um ponto num quadriculado.",
      discover: "O mapa da sala é uma grelha. Um lugar precisa de dois números: a coluna e a fila.",
      why: "Um número só deixa uma fila inteira de lugares. O segundo número escolhe o lugar nessa fila.",
      translate: "(3, 2) lê-se primeiro o eixo de lado, depois o eixo para cima. A ordem importa.",
      explains: ["Anda primeiro para a direita, depois para cima.", "(3, 2) e (2, 3) são lugares diferentes.", "A origem (0, 0) é o canto onde as duas fitas começam."] },
    { id: "elevador", year: 7, title: "O elevador do hotel", lab: "lift", prereq: ["tirar"], strand: "Números · inteiros",
      ae: "7.º ano: números inteiros em contextos de subir e descer.",
      discover: "O hotel da tour tem pisos por cima da rua e caves por baixo. A rua é o zero.",
      why: "Abaixo de zero continuamos a contar, mas para o outro lado. Descer 1 a partir do 0 chega ao −1.",
      translate: "−2 é duas caves abaixo da rua. 3 + (−5) é estar no 3 e descer 5.",
      explains: ["Desenha a rua no 0 e conta os pisos para baixo.", "Subir é somar. Descer é ir para números menores.", "−3 é mais baixo que −1."] },
    { id: "misterio", year: 7, title: "Caixas iguais", lab: "mystery", prereq: ["juntar", "filas"], strand: "Álgebra · incógnita",
      ae: "7.º ano: usar uma letra para um valor desconhecido.",
      discover: "Duas caixas iguais do merch estão fechadas. Ao lado há 3 autocolantes soltos. Tudo junto faz 11.",
      why: "A letra guarda um número que ainda não vemos. As caixas iguais guardam o mesmo número.",
      translate: "2x + 3 = 11. O x é o que está numa caixa. Tirar os 3 soltos deixa 2x = 8, logo x = 4.",
      explains: ["Tira primeiro o que está à vista.", "Reparte o que sobra pelas caixas iguais.", "Se as caixas fossem diferentes, um só número não chegava."] },
    { id: "balanca", year: 7, title: "A balança", lab: "scale", prereq: ["misterio"], strand: "Álgebra · equações",
      ae: "7.º ano: equação do 1.º grau como equilíbrio.",
      discover: "A balança do atelier está quieta. O que está de um lado pesa o mesmo que o outro lado.",
      why: "Uma equação é uma balança equilibrada. Tirar o mesmo peso dos dois lados não a desequilibra.",
      translate: "x + 2 = 6. Tirar 2 dos dois lados deixa x = 4.",
      explains: ["O que fazes num prato, fazes no outro.", "O número sozinho no fim é o que a caixa pesa.", "Se a balança tomba, os lados deixaram de ser iguais."] },
    { id: "pitagoras", year: 8, title: "O atalho do jardim", lab: "pythag", prereq: ["potencias", "raiz", "formas"], strand: "Geometria · Pitágoras",
      ae: "8.º ano: Teorema de Pitágoras em triângulos retângulos.",
      discover: "O jardim do hotel mede 6 m por 8 m. Dá para ir pela borda ou cortar a direito. Ainda não há fórmula.",
      why: "No triângulo retângulo, os quadrados dos dois lados menores, em área, enchem exatamente o quadrado do lado maior. A raiz devolve o comprimento desse lado.",
      translate: "6² + 8² = 36 + 64 = 100, e √100 = 10. Por isso a diagonal mede 10 m.",
      explains: ["Conta a área dos quadrados, não somes os lados 6 e 8 para achar o atalho.", "Isto falha se o canto não for reto.", "A raiz aparece porque queremos o lado, e o quadrado deu a área."] },
    { id: "funcao", year: 8, title: "A máquina dos fãs", lab: "machine", prereq: ["filas", "juntar"], strand: "Funções",
      ae: "8.º ano: função afim, e a parte fixa que não é proporção direta.",
      discover: "Uma máquina nos bastidores transforma o número de concertos em fãs. Experimenta números antes de ver a regra.",
      why: "Uma função afim faz sempre a mesma coisa: multiplica e depois soma um bónus fixo. Sem o bónus, duplicar os concertos duplicaria os fãs. Com o bónus, isso deixa de ser verdade.",
      translate: "fãs = 2 × concertos + 1, neste ensaio. O +1 é o bónus que não depende dos concertos.",
      explains: ["Faz uma tabela com 1, 2 e 3 e olha para o salto.", "O salto constante é a parte que multiplica.", "Se o resultado de 0 não é 0, há um bónus fixo."] },
    { id: "probabilidade", year: 8, title: "Roda da festa", lab: "carnival", prereq: ["fracoes"], strand: "Probabilidade",
      ae: "8.º ano: probabilidade como casos favoráveis sobre casos possíveis.",
      discover: "Na festa há uma roda com fatias iguais. Antes de girar, já dá para dizer o que é mais fácil.",
      why: "Se as fatias são iguais, cada uma tem a mesma hipótese. A probabilidade é a parte da roda que te interessa.",
      translate: "1 fatia dourada em 4 é 1/4. Não é o que saiu numa vez. É o que a roda permite.",
      explains: ["Uma sorte não muda a roda.", "Mais fatias douradas, mais fácil sair dourado.", "Fatias iguais: conta favoráveis e divide pelo total."] },
    { id: "volume", year: 8, title: "Encher o tanque", lab: "volume", prereq: ["area", "filas"], strand: "Medida · volume",
      ae: "Medida de volume por camadas de cubos, a caminho do 3.º ciclo.",
      discover: "O depósito dos bastidores enche-se com cubos de gelo do mesmo tamanho. Uma camada não é o depósito todo.",
      why: "Volume conta o espaço por dentro. No paralelepípedo, a área da base repete-se em cada camada.",
      translate: "V = comprimento × largura × altura. 4 × 3 × 2 = 24 cubos.",
      explains: ["Conta uma camada e multiplica pelas camadas.", "A altura é quantas camadas, não um lado a mais na base.", "Um depósito alto e fino pode ter o mesmo volume que um baixo e largo."] }
  ];

  function rangePairs(id, a0, a1, b0, b1, filter) {
    var out = [];
    for (var a = a0; a <= a1; a++) {
      for (var b = b0; b <= b1; b++) {
        if (filter && !filter(a, b)) continue;
        out.push(item(id + "-" + a + "-" + b, { a: a, b: b }));
      }
    }
    return out;
  }

  function bank(id) {
    if (id === "juntar") return rangePairs("juntar", 1, 18, 1, 12, function (a, b) { return a + b <= 30 && a !== b; });
    if (id === "tirar") return rangePairs("tirar", 6, 30, 1, 12, function (a, b) { return b < a; });
    if (id === "filas") return rangePairs("filas", 2, 12, 2, 12, function (a, b) { return true; });
    if (id === "repartir") {
      var out = [];
      for (var people = 2; people <= 6; people++) {
        for (var each = 2; each <= 12; each++) {
          out.push(item("repartir-" + (people * each) + "-" + people, { total: people * each, people: people, each: each }));
        }
      }
      return out;
    }
    if (id === "medir") {
      var ms = [];
      for (var cm = 2; cm <= 40; cm++) ms.push(item("medir-" + cm, { cm: cm * 5 }));
      return ms;
    }
    if (id === "formas") {
      var props = [
        ["triângulo do foco", 3], ["fatia de palco", 3], ["bandeirola", 3], ["esquadro", 3], ["plectro", 3], ["vela triangular", 3],
        ["azulejo quadrado", 4], ["ecrã do camarim", 4], ["janela do autocarro", 4], ["losango do cartaz", 4], ["rampa em trapézio", 4], ["lenço dobrado", 4], ["capa quadrada", 4],
        ["distintivo de cinco lados", 5], ["casa desenhada em pentágono", 5], ["medalhão de cinco lados", 5],
        ["favo de mel", 6], ["lápis visto de frente", 6], ["porca de seis lados", 6], ["floco desenhado", 6],
        ["adereço de sete lados", 7], ["vitral de sete lados", 7], ["base de sete lados", 7],
        ["sinal de STOP", 8], ["mesa de oito lados", 8], ["relógio de torre octogonal", 8], ["espelho de oito lados", 8],
        ["vitral de nove lados", 9], ["marca de nove lados", 9],
        ["rosácea de dez lados", 10], ["marca de doze lados no chão", 12]
      ];
      return props.map(function (p, i) { return item("formas-" + i, { sides: p[1], name: p[0] }); });
    }
    if (id === "area") return rangePairs("area", 2, 12, 2, 10, function () { return true; });
    if (id === "decimais") {
      var ds = [];
      var euros = [1, 2, 3, 4, 5];
      var cents = [10, 20, 25, 30, 40, 50, 60, 75];
      for (var i = 0; i < euros.length; i++) {
        for (var j = 0; j < cents.length; j++) {
          ds.push(item("dec-" + euros[i] + "-" + cents[j], { cents: euros[i] * 100 + cents[j] }));
        }
      }
      return ds;
    }
    if (id === "fracoes") {
      var fs = [];
      var dens = [2, 3, 4, 6, 8, 10, 12];
      for (var d = 0; d < dens.length; d++) {
        for (var n = 1; n < dens[d]; n++) {
          fs.push(item("frac-" + n + "-" + dens[d], { num: n, den: dens[d], half: n * 2 === dens[d] }));
        }
      }
      return fs;
    }
    if (id === "percentagem") {
      var ps = [];
      var pcts = [10, 20, 25, 50];
      for (var p = 0; p < pcts.length; p++) {
        for (var base = 2; base <= 16; base++) {
          var price = pcts[p] === 25 ? base * 4 : pcts[p] === 20 ? base * 5 : base * 10;
          if (price > 200) continue;
          ps.push(item("pct-" + pcts[p] + "-" + price, { pct: pcts[p], price: price, off: price * pcts[p] / 100 }));
        }
      }
      return ps;
    }
    if (id === "potencias") {
      var pow = [];
      function pushPow(side, exp) {
        var value = 1;
        for (var e = 0; e < exp; e++) value *= side;
        pow.push(item("pow-" + side + "-" + exp, { side: side, exp: exp, value: value }));
      }
      for (var s2 = 2; s2 <= 16; s2++) pushPow(s2, 2);
      for (var s3 = 2; s3 <= 10; s3++) pushPow(s3, 3);
      for (var s4 = 2; s4 <= 6; s4++) pushPow(s4, 4);
      for (var s5 = 2; s5 <= 4; s5++) pushPow(s5, 5);
      return pow;
    }
    if (id === "raiz") {
      var rs = [];
      for (var r = 1; r <= 30; r++) rs.push(item("root-" + (r * r), { area: r * r, side: r }));
      return rs;
    }
    if (id === "proporcao") {
      var ratios = [];
      for (var u = 2; u <= 8; u++) {
        for (var k = 2; k <= 6; k++) {
          ratios.push(item("ratio-" + u + "-" + k, { unit: u, base: 2, next: k }));
        }
      }
      return ratios;
    }
    if (id === "dados") {
      var data = [];
      for (var mean = 6; mean <= 24; mean++) {
        for (var d1 = 1; d1 <= 4; d1++) {
          var a = mean - d1;
          var b = mean + (d1 === 4 ? 1 : d1);
          var c = mean * 3 - a - b;
          if (a > 0 && c > 0) data.push(item("mean-" + a + "-" + b + "-" + c, { nums: [a, b, c], mean: mean }));
        }
      }
      return data;
    }
    if (id === "coordenadas") {
      var cs = [];
      for (var x = 0; x <= 5; x++) for (var y = 0; y <= 5; y++) cs.push(item("xy-" + x + "-" + y, { x: x, y: y }));
      return cs;
    }
    if (id === "elevador") {
      var ls = [];
      for (var start = -2; start <= 4; start++) {
        for (var delta = -6; delta <= 6; delta++) {
          if (delta === 0) continue;
          var land = start + delta;
          if (land < -3 || land > 5) continue;
          ls.push(item("lift-" + start + "-" + delta, { start: start, delta: delta, land: land }));
        }
      }
      return ls;
    }
    if (id === "misterio" || id === "balanca") {
      var eqs = [];
      for (var boxes = 2; boxes <= 4; boxes++) {
        for (var x = 2; x <= 9; x++) {
          for (var loose = 1; loose <= 8; loose++) {
            eqs.push(item(id + "-" + boxes + "-" + x + "-" + loose, { boxes: boxes, x: x, loose: loose, total: boxes * x + loose }));
          }
        }
      }
      return eqs;
    }
    if (id === "pitagoras") {
      var triples = [];
      for (var pa = 3; pa <= 80; pa++) {
        for (var pb = pa; pb <= 80; pb++) {
          var sumSq = pa * pa + pb * pb;
          var pc = Math.round(Math.sqrt(sumSq));
          if (pc * pc === sumSq && pc <= 100) triples.push([pa, pb, pc]);
        }
      }
      return triples.slice(0, 40).map(function (t) { return item("pyth-" + t[0] + "-" + t[1], { a: t[0], b: t[1], c: t[2] }); });
    }
    if (id === "funcao") {
      var fn = [];
      for (var m = 2; m <= 6; m++) {
        for (var b0 = 0; b0 <= 5; b0++) {
          for (var n0 = 1; n0 <= 6; n0++) {
            fn.push(item("fn-" + m + "-" + b0 + "-" + n0, { m: m, b: b0, n: n0, out: m * n0 + b0 }));
          }
        }
      }
      return fn;
    }
    if (id === "probabilidade") {
      var pr = [];
      for (var parts = 4; parts <= 12; parts++) {
        for (var gold = 1; gold < parts && gold <= 7; gold++) {
          pr.push(item("prob-" + gold + "-" + parts, { gold: gold, parts: parts }));
        }
      }
      return pr;
    }
    if (id === "volume") {
      var vs = [];
      for (var L = 2; L <= 6; L++) for (var W = 2; W <= 5; W++) for (var H = 1; H <= 4; H++) {
        vs.push(item("vol-" + L + "-" + W + "-" + H, { L: L, W: W, H: H, cubes: L * W * H }));
      }
      return vs;
    }
    return [];
  }

  var cache = {};
  function getBank(id) {
    if (!cache[id]) cache[id] = bank(id);
    return cache[id];
  }

  function byId(id) {
    for (var i = 0; i < CONCEPTS.length; i++) if (CONCEPTS[i].id === id) return CONCEPTS[i];
    return null;
  }

  function ready(state, concept) {
    for (var i = 0; i < concept.prereq.length; i++) {
      var m = state.mastery[concept.prereq[i]];
      if (!m || !m.mastered) return false;
    }
    return true;
  }

  function statusOf(state, concept) {
    var m = state.mastery[concept.id];
    if (m && m.mastered && m.reviewAt && m.reviewAt < Date.now()) return "rever";
    if (m && m.mastered) return "dominado";
    if (m && m.stage) return "a caminho";
    if (!ready(state, concept)) return "bloqueado";
    return "pronto";
  }

  root.TourPath = {
    CONCEPTS: CONCEPTS,
    bank: getBank,
    byId: byId,
    ready: ready,
    statusOf: statusOf
  };
})(typeof window !== "undefined" ? window : globalThis);
