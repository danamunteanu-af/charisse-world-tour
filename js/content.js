/* Starter steps for 8.º ano follow the DGE Aprendizagens Essenciais
   (PDFs em www.dge.mec.pt, textos de 8.º ano consultados para este jogo).
   Questions are original. No copyrighted lyrics, scripts or images.
   Sources:
   AE de julho de 2018, em vigor em 2026/27 (não os rascunhos 8_*.pdf da consulta de 2026):
     https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/portugues_3c_8a_ff.pdf
     https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/ingles_3c_8a_ff.pdf
     https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/ciencias_naturais_3c_8a_ff.pdf
     https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/fisico-quimica_3c_8a_ff.pdf
     https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/historia_3c_8a_ff.pdf
     https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/8_geografia.pdf
   Matemática (3.º, 5.º, 6.º, 7.º, 8.º e 4.º): Aprendizagens Essenciais
   homologadas pelo Despacho n.º 8209/2021. */
(function (root) {
  "use strict";

  var SUBJECTS = [
    { id: "pt", nome: "Português", curto: "Entrevistas, poemas e frases", cor: "#ff8fab" },
    { id: "en", nome: "Inglês", curto: "B1.1 · o teu inglês de palco", cor: "#8eb6ff" },
    { id: "cn", nome: "Ciências Naturais", curto: "A Terra com vida", cor: "#3ddc97" },
    { id: "fq", nome: "Físico-Química", curto: "Reações, som e luz", cor: "#ffd166" },
    { id: "hi", nome: "História", curto: "Do mundo largo ao século XIX", cor: "#f4a261" },
    { id: "ge", nome: "Geografia", curto: "Pessoas, cidades e rotas", cor: "#7ddea2" }
  ];

  function q(question, choices, a, hint, why) {
    return { q: question, choices: choices, a: a, hint: hint, why: why };
  }

  var STEPS = [
    {
      id: "pt-fato", subject: "pt", title: "Facto ou opinião",
      ae: "Oralidade e Leitura: distinguir facto de opinião.",
      frame: "Entrevista de bastidores",
      questions: [
        q("«O concerto começa às 21 h.» Isto é sobretudo…", ["um facto", "uma opinião", "uma rima", "uma didascália"], 0, "Dá para verificar no horário, sem dizer se é bom ou mau.", "A hora é uma informação que se pode confirmar. Isso é um facto."),
        q("«Este casaco fica muito melhor do que o outro.» Isto é…", ["uma opinião", "um facto histórico", "uma citação obrigatória", "um número"], 0, "«Melhor» depende de quem olha.", "É um juízo de gosto. Duas pessoas podem não concordar, e ambas estão a opinar."),
        q("«A sala tem 200 lugares e, para mim, é a mais bonita da digressão.» Qual parte é opinião?", ["«é a mais bonita»", "«tem 200 lugares»", "as duas partes são factos", "nenhuma das partes"], 0, "Separa o que se conta do que se sente.", "200 lugares verifica-se. «A mais bonita» é o ponto de vista de quem fala.")
      ]
    },
    {
      id: "pt-ideia", subject: "pt", title: "A ideia do diário",
      ae: "Leitura: diário; identificar o tema e as ideias principais.",
      frame: "Diário de camarim",
      lead: "Terça. Ensaiei o refrão três vezes. A voz falhou na nota alta, por isso marquei mais dez minutos só para essa frase. Saí cansada e contente.",
      questions: [
        q("Qual é a ideia principal deste diário?", ["O ensaio serviu para trabalhar uma frase difícil.", "O concerto foi cancelado.", "A sala não tinha lugares.", "Ela não voltou a cantar."], 0, "Olha para o que ocupa o texto todo, não para um pormenor só.", "O texto conta um ensaio focado na nota que falhava."),
        q("Este texto aproxima-se mais de que género?", ["diário", "texto dramático", "anúncio de loja", "mapa"], 0, "Repara na data e em quem escreve sobre o seu dia.", "A entrada com o dia da semana e a vida de quem escreve é própria do diário."),
        q("«Saí cansada e contente» mostra sobretudo…", ["o estado de quem escreve", "a lotação da sala", "uma regra de gramática", "o preço do bilhete"], 0, "Cansada e contente são sentimentos.", "É a reação pessoal no fecho do diário.")
      ]
    },
    {
      id: "pt-poema", subject: "pt", title: "Versos no foco",
      ae: "Educação literária: estrofe, rima e antítese.",
      frame: "Poema original da tour",
      lead: "A luz desce devagar\ne pinta o chão de mel.\nO meu sapato a brilhar\nprocura o tom fiel.\n\nNo peito, medo e vontade:\num puxa, o outro empurra.",
      questions: [
        q("A primeira estrofe tem quantos versos?", ["4", "2", "6", "1"], 0, "Cada linha de poema é um verso.", "«devagar / mel / brilhar / fiel» são quatro versos."),
        q("Na primeira estrofe, «devagar» rima com…", ["brilhar", "mel", "peito", "vontade"], 0, "Ouve o fim do primeiro verso e do terceiro.", "devagar / brilhar. mel / fiel é a outra rima."),
        q("«Medo e vontade: um puxa, o outro empurra» aproxima ideias contrárias. Esse recurso chama-se…", ["antítese", "didascália", "oração completiva", "saldo migratório"], 0, "A AE de 8.º pede a antítese: ideias que se opõem no mesmo trecho.", "Medo contra vontade, puxar contra empurrar. Isso é uma antítese.")
      ]
    },
    {
      id: "pt-teatro", subject: "pt", title: "Cena no café",
      ae: "Educação literária: ato, cena, fala e indicações cénicas.",
      frame: "Texto dramático original",
      lead: "ATO I\nCENA 2\n(A luz do café acende-se. CHARISSE entra com o microfone.)\nCHARISSE — Hoje o sofá é plateia.",
      questions: [
        q("«ATO I» organiza o texto como…", ["uma grande parte da peça", "uma nota de rodapé", "um título de canção", "uma conta de somar"], 0, "O ato é o bloco grande. A cena é um momento dentro dele.", "Ato I é a primeira grande parte. A cena 2 cabe lá dentro."),
        q("A frase entre parênteses, sobre a luz e a entrada, é…", ["uma indicação cénica (didascália)", "a fala da personagem", "um verso com rima", "um facto científico"], 0, "Não é dita pela personagem. Diz como a cena se faz.", "As didascálias indicam luz, entradas e gestos."),
        q("«CHARISSE —» antes da frase serve para…", ["marcar quem fala", "fechar o ato", "contar as sílabas", "indicar o preço"], 0, "No teatro, o nome seguido da fala identifica a personagem.", "É a fala de Charisse, não uma indicação de bastidor.")
      ]
    },
    {
      id: "pt-gramatica", subject: "pt", title: "Frases de ensaio",
      ae: "Gramática: conjunções subordinativas, conjuntivo e complemento oblíquo.",
      frame: "Oficina da língua",
      questions: [
        q("«Ensaio para que a voz chegue ao fundo.» A locução «para que» é…", ["conjunção subordinativa final", "um quantificador", "uma didascália", "um advérbio de lugar"], 0, "Pergunta «para quê?» A resposta é a finalidade.", "Final indica o objetivo. «Para que a voz chegue» diz o fim do ensaio."),
        q("«Embora esteja nervosa, entra em palco.» O verbo «esteja» está no…", ["conjuntivo", "infinitivo", "imperativo", "particípio passado"], 0, "Depois de «embora» o modo típico é o conjuntivo.", "«Embora esteja» é concessiva e pede conjuntivo."),
        q("Em «Gosto de palco», o grupo «de palco» funciona como…", ["complemento oblíquo", "vocativo", "estrofe", "sujeito"], 0, "Começa por preposição e completa o sentido de «gostar».", "«Gostar» pede «de». Esse complemento com preposição é o oblíquo.")
      ]
    },
    {
      id: "pt-escrita", subject: "pt", title: "Entrevista e comentário",
      ae: "Escrita: entrevista, comentário e normas de citação.",
      frame: "Oficina de texto",
      questions: [
        q("Uma entrevista serve sobretudo para…", ["recolher o que uma pessoa sabe ou viveu", "substituir todos os factos por rimas", "esconder a fonte", "contar só em voz de narrador invisível"], 0, "Pensa em perguntas e respostas com alguém.", "A entrevista organiza perguntas a uma pessoa e as respostas dela."),
        q("Num comentário, o que não pode faltar?", ["uma posição sobre o assunto, com razões", "apenas uma lista de compras", "a partitura completa", "um mapa mudo"], 0, "Comentar é tomar uma posição, não só repetir o título.", "O comentário defende uma ideia e mostra porquê."),
        q("Quando usas a frase de outra pessoa, o cuidado é…", ["dizer quem a disse", "apagar o nome para ficar mais curto", "mudar o sentido sem avisar", "pôr a frase em rima"], 0, "Citar é usar palavras alheias com crédito.", "As normas do trabalho intelectual pedem a identificação da fonte.")
      ]
    },

    {
      id: "en-school", subject: "en", title: "School and free time",
      ae: "Inglês B1.1: atividades escolares e de lazer.",
      frame: "Backstage chat",
      questions: [
        q("After school I usually ___ with my friends.", ["listen to music", "listens to music", "listening music", "listened yesterday always"], 0, "Com «I», no presente simples, o verbo não leva -s.", "«I listen». O -s fica para he/she/it."),
        q("Which sentence is about free time?", ["I hang out at the café on Saturdays.", "Open your book on page 4.", "The bell rings at eight.", "Maths starts at nine."], 0, "Lazer é o tempo fora das obrigações.", "«Hang out» é estar com pessoas no tempo livre."),
        q("There ___ a rehearsal on Friday.", ["is", "are", "be", "am"], 0, "«A rehearsal» é uma coisa só.", "Singular: there is. Plural seria there are.")
      ]
    },
    {
      id: "en-rotina", subject: "en", title: "Habits and routines",
      ae: "Inglês B1.1: hábitos e rotinas.",
      frame: "Morning call",
      questions: [
        q("She ___ her hair every morning.", ["brushes", "brush", "brushing", "are brush"], 0, "She, todos os dias: presente simples com -s.", "He/she/it acrescenta -es em brush: brushes."),
        q("Choose the correct sentence.", ["She always arrives early.", "She arrives always early.", "Always she arrive early.", "She arrive always early."], 0, "«Always» fica entre o sujeito e o verbo, neste caso.", "Frequência: sujeito + always + verbo."),
        q("I ___ never late for rehearsal.", ["am", "is", "are", "be"], 0, "Com «I», o verbo to be no presente é am.", "I am / you are / she is.")
      ]
    },
    {
      id: "en-comida", subject: "en", title: "Food on tour",
      ae: "Inglês B1.1: alimentação e hábitos saudáveis.",
      frame: "Catering",
      questions: [
        q("How ___ water do you drink on show day?", ["much", "many", "tall", "long books"], 0, "Water não se conta às unidades. É «much».", "Much para o que não se conta uma a uma. Many para apples, tickets…"),
        q("We ___ eat more fruit before the show.", ["should", "shouldn't to", "are eat", "have eating"], 0, "Um conselho: should + verbo na forma base.", "Should não leva «to» aqui: should eat."),
        q("For lasting energy, fruit is ___ than a big bag of sweets.", ["healthier", "more healthyer", "healthyer", "the more healthy than"], 0, "Adjetivos curtos como healthy fazem o comparativo com -ier.", "healthy → healthier. Não se junta «more» e «-er».")
      ]
    },
    {
      id: "en-futuro", subject: "en", title: "Plans for the tour",
      ae: "Inglês B1.1: planos para o futuro.",
      frame: "Next city",
      questions: [
        q("Next summer I ___ my cousins.", ["am going to visit", "visit yesterday", "visited tomorrow", "going visit"], 0, "Um plano já decidido: be going to.", "I am going to visit. O «am» concorda com I."),
        q("Which sentence is a future plan?", ["I am going to learn the chorus.", "I played the chorus yesterday.", "I am on stage right now.", "I learned it last year."], 0, "Procura «going to» ou uma marca de futuro.", "Yesterday e last year são passado. Right now é agora."),
        q("Tomorrow we ___ a new song together.", ["are going to sing", "sang", "singed", "was sing"], 0, "Tomorrow pede futuro.", "We are going to sing. Sang é passado de sing.")
      ]
    },
    {
      id: "en-ambiente", subject: "en", title: "A lighter planet",
      ae: "Inglês B1.1: ambiente, soluções e false friends.",
      frame: "Green room",
      questions: [
        q("To cut waste, we can ___ plastic bottles.", ["recycle", "throw into the river", "burn in the garden", "buy more and hide"], 0, "A AE pede problemas ambientais e uma solução possível.", "Reciclar é uma solução. As outras pioram o problema."),
        q("In this sentence — «I actually like rehearsals» — «actually» means…", ["na verdade", "atualmente", "de propósito", "às vezes"], 0, "False friend: actually não é atualmente.", "Actually = na verdade. Atualmente é currently."),
        q("The Statue of Liberty is in…", ["New York", "Lisbon", "London", "Madrid"], 0, "É um lugar famoso de um país de língua inglesa.", "A estátua está em Nova Iorque, nos Estados Unidos.")
      ]
    },
    {
      id: "en-moda", subject: "en", title: "Clothes and opinions",
      ae: "Inglês B1.1: moda, estados emocionais e opinião.",
      frame: "Fitting room",
      questions: [
        q("These boots are ___ than the sneakers.", ["more comfortable", "comfortabler", "more comfortabler", "comfortable than more"], 0, "Comfortable é longo: usamos more, não -er.", "more comfortable than."),
        q("I like this jacket ___ it matches the show.", ["because", "although the opposite", "but it matches so no", "never"], 0, "Queres dar a razão. A palavra é because.", "Because introduz o motivo."),
        q("False friend: in English, «parents» means…", ["pais", "parentes", "padrinhos apenas", "colegas de turma"], 0, "Parents parece parentes, mas não é.", "Parents = pai e mãe. Parentes = relatives.")
      ]
    },

    {
      id: "cn-vida", subject: "cn", title: "Uma Terra com vida",
      ae: "Ciências Naturais: condições da Terra para a vida e efeito de estufa.",
      frame: "Diário de planeta",
      questions: [
        q("Qual destas condições ajudou a vida a manter-se na Terra?", ["água no estado líquido", "ausência total de atmosfera", "temperatura sempre acima de 200 °C", "falta completa de energia"], 0, "A vida que conhecemos precisa de água líquida, energia e uma atmosfera.", "Sem água líquida, a vida como a conhecemos não se mantém."),
        q("O efeito de estufa natural serve para…", ["manter a Terra suficientemente quente", "apagar a atmosfera", "impedir toda a luz do Sol", "eliminar o oxigénio"], 0, "Sem este efeito, a Terra seria muito mais fria.", "O efeito de estufa natural retém parte do calor. É diferente do seu aumento excessivo."),
        q("Quando aumentam gases como o dióxido de carbono, o mais esperado é…", ["um reforço do aquecimento", "a atmosfera desaparecer no mesmo dia", "os oceanos congelarem todos", "a geosfera deixar de existir"], 0, "Mais gases com efeito de estufa, mais calor retido.", "O aumento desses gases intensifica o efeito de estufa.")
      ]
    },
    {
      id: "cn-sistemas", subject: "cn", title: "Os subsistemas",
      ae: "Ciências Naturais: sistema Terra e subsistemas.",
      frame: "Mapa do planeta",
      questions: [
        q("Qual é um subsistema da Terra?", ["hidrosfera", "um único átomo de ouro", "a tabuada", "o intervalo da escola"], 0, "Os grandes subsistemas são atmosfera, hidrosfera, geosfera e biosfera.", "A hidrosfera é a água da Terra: oceanos, rios, gelo, vapor."),
        q("A biosfera é…", ["o conjunto dos seres vivos e os lugares onde vivem", "só o núcleo de ferro", "apenas o ar seco", "o vazio sem matéria"], 0, "Bio liga-se à vida.", "Inclui os seres vivos em interação com o meio."),
        q("Os subsistemas terrestres…", ["interagem entre si", "funcionam sempre isolados", "não trocam água nem gases", "existem só nos mapas"], 0, "A vida depende dessas trocas: água, ar, rochas, seres vivos.", "A AE pede as interações entre os subsistemas na manutenção da vida.")
      ]
    },
    {
      id: "cn-celula", subject: "cn", title: "Células em foco",
      ae: "Ciências Naturais: célula procariótica e eucariótica, animal e vegetal.",
      frame: "Lupa de bastidor",
      questions: [
        q("Uma célula procariótica, como a de muitas bactérias…", ["não tem núcleo organizado", "tem sempre cloroplastos e um núcleo", "é exclusiva das plantas com flor", "não tem membrana"], 0, "Procariontes não organizam o material genético num núcleo.", "O núcleo delimitado é típico das células eucarióticas."),
        q("Células animais e células vegetais são…", ["eucarióticas", "sempre procarióticas", "desprovidas de membrana", "iguais em tudo, incluindo a parede"], 0, "As duas têm núcleo. Não são bactérias.", "Animal e vegetal são variantes eucarióticas."),
        q("O que encontras numa célula vegetal e não numa célula animal típica?", ["parede celular e cloroplastos", "membrana celular, e mais nada de diferente", "ausência de qualquer citoplasma", "núcleo só nas bactérias"], 0, "A parede e os cloroplastos são marcas vegetais.", "Os cloroplastos ligam-se à fotossíntese. A parede dá suporte.")
      ]
    },
    {
      id: "cn-eco", subject: "cn", title: "Ecossistema da sala",
      ae: "Ciências Naturais: fatores abióticos, relações bióticas e cadeias tróficas.",
      frame: "Bastidores verdes",
      questions: [
        q("Qual é um fator abiótico?", ["a luz", "um lobo a caçar", "uma alcateia a cooperar", "um parasita"], 0, "Abiótico: sem ser um ser vivo. Luz, água, temperatura, solo.", "A luz é física, não é um organismo."),
        q("A predação é uma relação…", ["interespecífica", "só dentro da mesma espécie, por definição", "abiótica", "um tipo de rocha"], 0, "Interespecífica: entre espécies diferentes.", "Predador e presa são espécies diferentes."),
        q("Numa cadeia alimentar, os produtores são…", ["seres que fabricam o seu alimento, como as plantas", "sempre os decompositores", "apenas os carnívoros de topo", "as rochas da geosfera"], 0, "No início da cadeia estão quem faz fotossíntese.", "As plantas produzem matéria orgânica. Os consumidores alimentam-se de outros seres.")
      ]
    },
    {
      id: "cn-sustentavel", subject: "cn", title: "Cuidar do palco Terra",
      ae: "Ciências Naturais: sustentabilidade, recursos e áreas protegidas.",
      frame: "Briefing verde",
      questions: [
        q("Usar um recurso de forma sustentável significa…", ["usá-lo sem o esgotar para o futuro", "gastá-lo todo o mais depressa possível", "proibir qualquer atividade humana", "confundir prospeção com exploração"], 0, "Sustentável: as gerações seguintes também têm de poder contar com ele.", "Não é «não usar». É usar com limite e cuidado."),
        q("Prospeção e exploração de um recurso geológico distinguem-se porque…", ["prospeção é procurar; exploração é extrair", "são exatamente a mesma etapa", "prospeção já é vender o minério", "exploração é só desenhar o mapa, sem retirar nada"], 0, "Primeiro procura-se. Depois, se houver decisão, extrai-se.", "A AE pede esta distinção."),
        q("Um exemplo de área protegida em Portugal continental é…", ["o Parque Nacional da Peneda-Gerês", "o centro de uma qualquer discoteca", "um parque de estacionamento", "a bilheteira de um teatro"], 0, "Área protegida: território com regras para guardar natureza.", "A Peneda-Gerês é o parque nacional de Portugal continental.")
      ]
    },
    {
      id: "cn-ciclos", subject: "cn", title: "Ciclos que nos ligam",
      ae: "Ciências Naturais: ciclos da água, do carbono e do oxigénio.",
      frame: "Ensaio dos ciclos",
      questions: [
        q("No ciclo da água, a evaporação é…", ["a passagem da água líquida a vapor", "a chuva a cair", "um animal a respirar", "a formação de uma rocha magmática"], 0, "O Sol aquece a água e ela sobe como vapor.", "Depois vêm condensação e precipitação, entre outras etapas."),
        q("Na fotossíntese, as plantas…", ["consomem dióxido de carbono e libertam oxigénio", "só libertam dióxido de carbono, como única troca", "não usam luz", "transformam rochas em água"], 0, "Fotossíntese precisa de luz e de CO₂.", "Este processo renova oxigénio na atmosfera."),
        q("Os decompositores, no ciclo da matéria…", ["devolvem substâncias ao meio", "produzem luz de palco", "são fatores abióticos", "interrompem todos os ciclos para sempre"], 0, "Fungos e muitas bactérias transformam restos.", "Sem eles, a matéria dos seres mortos não regressava ao solo e ao ar.")
      ]
    },

    {
      id: "fq-atomo", subject: "fq", title: "Átomos e corpúsculos",
      ae: "Físico-Química: natureza corpuscular da matéria e constituição do átomo.",
      frame: "Oficina de som e matéria",
      questions: [
        q("Um átomo eletricamente neutro tem…", ["o mesmo número de protões e de eletrões", "só neutrões", "mais eletrões do que protões, sempre", "nenhuma partícula"], 0, "Protões são positivos, eletrões negativos. Neutro significa equilíbrio.", "O número de protões também identifica o elemento."),
        q("Átomos com o mesmo número de protões são…", ["do mesmo elemento químico", "sempre moléculas diferentes", "sempre iões negativos", "de elementos ao acaso"], 0, "O elemento fica definido pelos protões.", "Cada elemento tem um símbolo químico."),
        q("No modelo corpuscular, as partículas de um gás…", ["estão afastadas e movem-se com muita liberdade", "estão presas, quase sem se mexer, como num sólido", "desaparecem", "formam sempre uma rede cristalina quieta"], 0, "Sólido: próximas e a vibrar. Gás: longe e em movimento.", "Por isso um gás ocupa o volume do recipiente.")
      ]
    },
    {
      id: "fq-reacao", subject: "fq", title: "A massa não se perde",
      ae: "Físico-Química: reações químicas e conservação da massa.",
      frame: "Bancada do ensaio",
      questions: [
        q("Numa reação química, os átomos…", ["reorganizam-se e formam substâncias novas", "desaparecem para sempre", "aumentam de número total sem regra", "passam todos a luz"], 0, "Há reagentes e produtos, mas os átomos de cada elemento contam-se.", "O rearranjo explica substâncias novas sem criar átomos do nada."),
        q("A Lei da Conservação da Massa diz que…", ["a massa total dos reagentes é igual à massa total dos produtos", "a massa dos produtos é sempre o dobro", "a massa desaparece em luz, em qualquer reação de 8.º ano", "só os gases têm massa"], 0, "Lavoisier: nada se perde na soma, neste balanço.", "Se um gás sai do copo aberto, parece que a massa desce. No sistema fechado, conserva-se."),
        q("Um ião é…", ["um átomo ou grupo de átomos que perdeu ou ganhou eletrões", "uma molécula sem qualquer carga, por definição", "um tipo de onda sonora", "o nome da luz branca"], 0, "Perder eletrões deixa carga positiva. Ganhar deixa negativa.", "Há iões em muitos rótulos do dia a dia, como o sódio.")
      ]
    },
    {
      id: "fq-tipos", subject: "fq", title: "Chama, pH e precipitado",
      ae: "Físico-Química: combustão, ácidos e bases, precipitação.",
      frame: "Teste de palco",
      questions: [
        q("Uma combustão precisa de combustível e de…", ["comburente, em regra o oxigénio", "apenas silêncio", "um espelho", "ausência total de ar"], 0, "O triângulo do fogo inclui o comburente.", "Sem oxigénio, a chama que conhecemos apaga-se."),
        q("Uma solução com pH 3 é…", ["ácida", "neutra", "básica", "um som agudo"], 0, "pH 7 é neutro. Abaixo disso, ácido. Acima, básico.", "pH 10 seria básico. pH 3 é claramente ácido."),
        q("Uma reação de precipitação produz…", ["um sólido pouco solúvel", "apenas luz de laser", "um gás de efeito de estufa, por definição", "som no vazio"], 0, "O sólido que aparece na solução é o precipitado.", "A AE liga este tipo de reação a conchas, corais ou estalactites.")
      ]
    },
    {
      id: "fq-som", subject: "fq", title: "O som da sala",
      ae: "Físico-Química: produção e propagação do som; altura, intensidade e eco.",
      frame: "Prova de som",
      questions: [
        q("O som precisa de…", ["um meio material para se propagar", "vácuo, senão não anda", "apenas espelhos", "luz obrigatória"], 0, "No vazio do espaço não há ar para vibrar.", "O som é uma onda de pressão num material."),
        q("Se a frequência de um som puro aumenta, a altura…", ["sobe: o som fica mais agudo", "desaparece", "passa a ser só eco", "fica sempre mais grave"], 0, "Altura não é volume. Altura é grave ou agudo.", "Frequência maior, som mais agudo. A intensidade liga-se à amplitude."),
        q("O eco é sobretudo…", ["som refletido que se distingue do original", "som que não encontra nenhum meio", "a decomposição da luz branca", "um ião positivo"], 0, "A reflexão do som, com distância suficiente, devolve o eco.", "A reverberação são reflexões tão próximas que o som se prolonga.")
      ]
    },
    {
      id: "fq-luz", subject: "fq", title: "Luzes do espetáculo",
      ae: "Físico-Química: propagação da luz, reflexão e dispersão.",
      frame: "Mesa de luzes",
      questions: [
        q("Num meio homogéneo, a luz propaga-se…", ["em linha reta", "sempre em espiral fechada", "só dentro de água", "apenas se houver ar"], 0, "Por isso há sombras com contorno.", "A luz também viaja no vácuo, ao contrário do som."),
        q("Na reflexão num espelho plano, o ângulo de incidência…", ["é igual ao ângulo de reflexão", "é sempre o dobro", "é sempre zero", "não existe"], 0, "É a lei da reflexão.", "O raio que chega e o que sai fazem ângulos iguais com a normal."),
        q("A dispersão da luz branca mostra que ela…", ["pode separar-se em várias cores", "é feita só de preto", "não se propaga", "é um som muito agudo"], 0, "Um prisma ou gotas de água separam o espectro.", "O arco-íris é esse efeito nas gotas.")
      ]
    },
    {
      id: "fq-velocidade", subject: "fq", title: "Mais depressa ou mais devagar",
      ae: "Físico-Química: fatores que influenciam a velocidade das reações.",
      frame: "Relógio da reação",
      questions: [
        q("Em muitas reações, subir a temperatura…", ["aumenta a velocidade", "impede qualquer reação para sempre", "transforma a reação em som", "apaga os átomos"], 0, "As partículas chocam com mais energia.", "A temperatura é um dos fatores pedidos na AE."),
        q("Partir um sólido em pedaços mais pequenos…", ["aumenta a superfície de contacto e pode acelerar a reação", "é um catalisador, por definição", "baixa sempre a temperatura a zero", "não tem relação com a velocidade"], 0, "Chama-se estado de divisão.", "Mais superfície, mais contacto com o outro reagente."),
        q("Um catalisador…", ["altera a velocidade e não é consumido como reagente principal", "é o som refletido", "é sempre um ácido forte", "desaparece e é o produto único"], 0, "Está na lista de fatores da AE: concentração, temperatura, divisão e catalisador.", "O catalisador acelera o caminho da reação.")
      ]
    },

    {
      id: "hi-expansao", subject: "hi", title: "A abertura ao mundo",
      ae: "História: motivações da expansão e Tratado de Tordesilhas.",
      frame: "Guarda-roupa de época",
      questions: [
        q("Uma motivação da expansão portuguesa nos séculos XV e XVI foi…", ["chegar a mercados e produtos como as especiarias", "a Revolução Industrial", "a Constituição de 1822", "o caminho de ferro da Regeneração"], 0, "Comércio, fé e o poder do rei estão entre as motivações. A indústria vem séculos depois.", "As especiarias e as rotas comerciais puxaram a expansão."),
        q("O Tratado de Tordesilhas, em 1494…", ["dividiu zonas de navegação entre Portugal e Castela", "acabou com a União Ibérica", "criou a sociedade de ordens no século XVIII", "fundou a primeira fábrica a vapor"], 0, "É um tratado entre os dois reinos ibéricos, no arranque da expansão.", "D. João II ligou a política portuguesa a essa partilha."),
        q("D. João II importa neste capítulo porque…", ["a sua política expansionista se liga à partilha dos espaços", "inventou a máquina a vapor", "escreveu a Carta Constitucional de 1826", "liderou a Restauração de 1640"], 0, "Não o confundas com D. João IV, da Restauração.", "A AE pede a relação entre D. João II e a partilha colonial.")
      ]
    },
    {
      id: "hi-rotas", subject: "hi", title: "Feitorias e pessoas",
      ae: "História: feitorias, Brasil, tráfico de seres humanos e missionação.",
      frame: "Mapa de rotas",
      questions: [
        q("Uma feitoria era…", ["um posto de comércio nas rotas portuguesas", "um parlamento liberal", "uma fábrica do século XIX", "um caminho de ferro"], 0, "Pensa num entreposto, não numa indústria.", "Nas costas de África e da Ásia, a feitoria organizava o comércio."),
        q("A chegada de Pedro Álvares Cabral ao Brasil situa-se em…", ["1500", "1143", "1640", "1820"], 0, "É no início do século XVI, depois da viagem de Vasco da Gama à Índia.", "1500 abre a presença portuguesa naquela parte da América."),
        q("O tráfico de seres humanos na expansão foi…", ["uma violência real: pessoas foram escravizadas", "apenas troca de especiarias, sem pessoas", "um invento do século XX", "uma forma de turismo"], 0, "A AE pede que se reconheça a submissão violenta e a escravização.", "Não foi um pormenor. Foi uma realidade da expansão.")
      ]
    },
    {
      id: "hi-renascimento", subject: "hi", title: "Olhar novo, fé partida",
      ae: "História: Renascimento, estilo manuelino e Reforma.",
      frame: "Galeria do filme",
      questions: [
        q("O Renascimento e o humanismo aproximam-se…", ["da cultura da Antiguidade clássica e do lugar do ser humano", "da máquina a vapor", "do estado novo de 1933", "só da arte rupestre"], 0, "Clássico: Grécia e Roma. Antropocentrismo: o humano no centro.", "Teocentrismo punha Deus no centro. O humanismo desloca o olhar."),
        q("O estilo manuelino caracteriza-se por…", ["juntar várias influências, com motivos ligados ao mar", "ser a arte das fábricas de Manchester", "copiar apenas o barroco do século XVIII", "recusar qualquer decoração"], 0, "É a arte do tempo de D. Manuel I, no auge da expansão.", "Cordas, esferas e elementos naturais misturam-se nessa arquitetura."),
        q("A Reforma protestante e a reação católica…", ["partiram a cristandade ocidental e tiveram intolerância dos dois lados", "aconteceram no Paleolítico", "acabaram com toda a religião na Europa num só dia", "foram uma guerra apenas entre Portugal e o Brasil"], 0, "Lutero abre uma rutura no século XVI. A Inquisição marca a Península.", "A AE pede os princípios que separam protestantismo e catolicismo, e a intolerância associada.")
      ]
    },
    {
      id: "hi-iberica", subject: "hi", title: "Uma coroa, depois outra",
      ae: "História: União Ibérica, Restauração e comércio triangular.",
      frame: "Bastidores do século XVII",
      questions: [
        q("A União Ibérica (1580–1640) resultou…", ["da convergência de interesses dos grupos dominantes dos dois reinos", "da independência dos Estados Unidos", "da Revolução Francesa", "da descoberta do Brasil em 1500"], 0, "Foi uma união de coroas, não o início da expansão.", "Em 1580 o trono português passa aos Filipes."),
        q("A Restauração de 1640 explica-se porque…", ["os interesses portugueses divergiram da política imperial espanhola", "Napoleão invadiu no mesmo dia", "começou a Revolução Industrial", "se assinou Tordesilhas"], 0, "1 de dezembro de 1640, D. João IV.", "A AE liga a Restauração a essa divergência de interesses."),
        q("O comércio triangular ligava sobretudo…", ["Europa, África e América", "apenas Lisboa e Porto", "a Lua e o Sol", "Austrália, Japão e a Islândia, como rota principal portuguesa do século XVI"], 0, "Três pontas: produtos, pessoas escravizadas e mercadorias da América.", "É um conceito da concorrência imperial nos séculos XVII e XVIII.")
      ]
    },
    {
      id: "hi-liberal", subject: "hi", title: "Tronos, leis e um terramoto",
      ae: "História: Antigo Regime, pombalismo e revoluções liberais.",
      frame: "Filme de época",
      questions: [
        q("O terramoto de 1755 e a reconstrução de Lisboa ligam-se a…", ["ação do Marquês de Pombal e ao poder absoluto no urbanismo", "à viagem de Vasco da Gama", "à independência do Brasil em 1500", "à invenção do comboio em Inglaterra no século XII"], 0, "Meados do século XVIII. Lisboa é redesenhada.", "A AE pede o urbanismo pombalino como afirmação do poder."),
        q("Na Revolução Francesa, uma conquista decisiva foi…", ["abolir privilégios feudais e afirmar a cidadania, ainda com limites", "criar as capitanias do Brasil", "assinar Tordesilhas", "fundar a feitoria de Goa"], 0, "1789. Nem toda a gente ficou incluída na cidadania de imediato.", "A AE sublinha a cidadania e também as suas limitações."),
        q("A independência do Brasil, em 1822, acontece…", ["no contexto da revolução liberal portuguesa", "antes das viagens de Vasco da Gama", "durante o tratado de Tordesilhas", "no ano do terramoto de 1755"], 0, "1820 é a revolução liberal em Portugal. 1822 é a independência do Brasil e também a Constituição.", "São processos ligados, não o mesmo acontecimento.")
      ]
    },
    {
      id: "hi-industrial", subject: "hi", title: "Fábricas e vozes novas",
      ae: "História: Revolução Industrial, movimento operário e Regeneração.",
      frame: "Figurinos do século XIX",
      questions: [
        q("A Revolução Industrial arrancou com…", ["máquinas, fábricas e êxodo dos campos, primeiro na Grã-Bretanha", "as naus do século XV", "o estilo manuelino", "a União Ibérica"], 0, "Enclosure, explosão demográfica, maquinofatura: palavras deste capítulo.", "O trabalho passou da oficina familiar para a fábrica."),
        q("As condições duras nas fábricas ajudam a explicar…", ["o movimento operário e as ideias socialistas", "o Tratado de Tordesilhas", "a descoberta do caminho marítimo para a Índia", "a arte do Mosteiro dos Jerónimos"], 0, "Quem trabalha nas máquinas organiza-se para exigir direitos.", "Sindicatos e socialismo nascem neste mundo industrial."),
        q("Em Portugal, a Regeneração ficou conhecida por…", ["obras como estradas e caminhos de ferro", "a expulsão dos Filipes em 1640", "a fundação da nacionalidade em 1143", "as capitanias hereditárias"], 0, "Fontes Pereira de Melo e o fontismo: construir para a economia andar.", "É a segunda metade do século XIX, não a expansão quinhentista.")
      ]
    },

    {
      id: "ge-demo", subject: "ge", title: "Contar pessoas",
      ae: "Geografia: indicadores demográficos.",
      frame: "Mapa da digressão",
      questions: [
        q("A taxa de natalidade indica…", ["nascimentos por cada mil habitantes, num ano", "o preço médio dos bilhetes", "a altura das montanhas", "o número de fábricas apenas"], 0, "É um indicador «por mil», não uma contagem solta.", "Natalidade e mortalidade leem-se em permilagem."),
        q("O crescimento natural obtém-se…", ["subtraindo a taxa de mortalidade à taxa de natalidade", "somando emigração e montanhas", "dividindo a área pela chuva", "contando só as cidades"], 0, "Se nascem mais pessoas do que as que morrem, o crescimento natural é positivo.", "Não inclui ainda as migrações. Isso entra no crescimento efetivo."),
        q("Um recenseamento serve para…", ["conhecer o número e as características da população", "medir a velocidade do som", "definir o pH da água", "substituir os mapas"], 0, "Em Portugal chama-se muitas vezes Censos.", "É a fotografia estatística da população.")
      ]
    },
    {
      id: "ge-onde", subject: "ge", title: "Onde as pessoas ficam",
      ae: "Geografia: distribuição da população, litoralização e densidade.",
      frame: "Sala de mapas",
      questions: [
        q("Em Portugal, a litoralização significa que…", ["mais gente vive junto à costa do que no interior", "toda a população está nas ilhas dos Açores apenas", "ninguém vive em cidades", "a população se distribui de forma perfeitamente igual"], 0, "Litoral é a beira-mar.", "Lisboa, Porto e o litoral algarvio puxam muita população. O interior tem áreas mais vazias."),
        q("Um vazio humano é…", ["uma área com muito poucas pessoas", "uma cidade com mais de um milhão", "um tipo de indústria", "um meio de transporte"], 0, "O contrário de um grande foco populacional.", "Desertos frios, florestas densas ou interiores isolados podem ser vazios humanos."),
        q("A densidade populacional calcula-se…", ["dividindo o número de habitantes pela área", "subtraindo a natalidade à área", "contando apenas os turistas de um dia", "multiplicando rios por estradas"], 0, "Habitantes por quilómetro quadrado.", "Densidade alta não é o mesmo que população absoluta alta: depende da área.")
      ]
    },
    {
      id: "ge-migra", subject: "ge", title: "Quem parte e quem chega",
      ae: "Geografia: migrações, saldo migratório e êxodo rural.",
      frame: "Porta da cidade",
      questions: [
        q("Emigração é…", ["sair do seu país para viver noutro", "nascer", "mudar apenas de cadeira na sala", "a taxa de mortalidade"], 0, "Imigração é a entrada. Emigração é a saída.", "Uma pessoa emigrante para Portugal é imigrante no país de chegada."),
        q("O saldo migratório é positivo quando…", ["entram mais pessoas do que as que saem", "nascem menos bebés", "a área do país aumenta", "chove no interior"], 0, "Imigrantes menos emigrantes.", "Se o resultado é negativo, saem mais do que entram."),
        q("O êxodo rural é…", ["a saída dos campos em direção às cidades", "férias na praia por um dia", "o ciclo da água", "uma reação química"], 0, "Êxodo: saída em massa. Rural: do campo.", "Ajudou as cidades a crescer e envelheceu muitas aldeias.")
      ]
    },
    {
      id: "ge-cidades", subject: "ge", title: "A cidade e as suas funções",
      ae: "Geografia: funções urbanas, áreas funcionais e problemas urbanos.",
      frame: "Planta da cidade",
      questions: [
        q("Uma função urbana pode ser…", ["comercial, habitacional ou cultural", "apenas a cor do mapa", "o nome de um rei do século XV", "a fórmula da água"], 0, "A cidade faz várias coisas: morar, vender, cuidar, ensinar, produzir.", "Numa planta funcional, estas funções aparecem em zonas."),
        q("Um problema urbano frequente é…", ["trânsito, habitação cara ou falta de espaços verdes", "excesso de vazio humano no centro de uma grande praça comercial, por definição", "a ausência total de pessoas", "a taxa de natalidade do século XV"], 0, "Problemas da vida na cidade, não da astronomia.", "Crescem com a urbanização rápida e sem planeamento suficiente."),
        q("A taxa de urbanização indica…", ["a percentagem de população que vive em cidades", "a velocidade do comboio", "o pH da chuva", "o número de rios"], 0, "Urbanização: o peso da população urbana.", "Não confundir com a área da cidade em quilómetros.")
      ]
    },
    {
      id: "ge-economia", subject: "ge", title: "O que o território produz",
      ae: "Geografia: setores de atividade, montado e turismo sustentável.",
      frame: "Economia da rota",
      questions: [
        q("A agricultura, a pesca e a floresta pertencem ao setor…", ["primário", "secundário", "terciário", "quaternário das luzes de palco"], 0, "Primário: recolher da natureza. Secundário: transformar. Terciário: serviços.", "Uma fábrica de sumos já é indústria, setor secundário."),
        q("O montado alentejano é estudado porque…", ["é um sistema de sobreiros e azinheiras com uso mais sustentável", "é uma cordilheira de gelo", "é uma capital europeia", "é um tipo de migração"], 0, "Sobro, pastagem e agricultura convivem no mesmo terreno.", "A AE usa o montado como exemplo de exploração sustentável."),
        q("Turismo sustentável procura…", ["receber visitas sem destruir o lugar nem a vida de quem lá mora", "encher a praia sem qualquer limite", "apagar a cultura local", "substituir os habitantes por hotéis apenas"], 0, "Sustentável junta ambiente, economia e pessoas.", "Não é «turismo zero». É turismo com medida.")
      ]
    },
    {
      id: "ge-transportes", subject: "ge", title: "Perto não é só quilómetros",
      ae: "Geografia: distância absoluta, distância relativa e acessibilidade.",
      frame: "Roteiro da tour",
      questions: [
        q("Distância absoluta é…", ["os quilómetros entre dois lugares", "o preço do bilhete", "o tempo de espera", "o número de fãs"], 0, "Absoluta: medida no mapa, em km.", "A relativa muda com o transporte: tempo e custo."),
        q("Dois sítios a 10 km podem estar «longe» se…", ["o caminho demora muito ou custa muito", "estão desenhados no mesmo mapa", "têm o mesmo nome", "a natalidade é alta"], 0, "Isso é distância relativa.", "Acessibilidade é a facilidade de lá chegar."),
        q("Para atravessar o centro da cidade, muitas vezes faz mais sentido…", ["metro, autocarro ou caminhar, conforme o tempo e o custo", "um avião intercontinental", "um navio de carga", "ignorar o destino"], 0, "Escolhe-se o modo pelo fim da viagem e pelas distâncias.", "A AE pede essa escolha consciente, não um meio único para tudo.")
      ]
    }
  ];

  var PERIODS = [
    { id: 1, nome: "1.º período", alcunha: "Aquecimento", quando: "setembro a dezembro" },
    { id: 2, nome: "2.º período", alcunha: "Refrão", quando: "janeiro a março" },
    { id: 3, nome: "3.º período", alcunha: "Bis final", quando: "abril a junho" }
  ];

  function mathStop(id, period, grade, mode) {
    var info = mode === "confident"
      ? { title: "À-vontade no " + grade + ".º", blurb: "Esta luz acende quando o " + grade + ".º ano fica confortável." }
      : { title: "Contas do " + grade + ".º ano", blurb: "Seis contas certas neste ano, no teu ritmo." };
    return { id: id, kind: "math", period: period, grade: grade, mode: mode, title: info.title, blurb: info.blurb, subject: "math" };
  }

  var STOPS = [
    mathStop("math-go-3", 1, 3, "practice"),
    stepStop("pt-fato", 1),
    stepStop("en-school", 1),
    stepStop("cn-vida", 1),
    mathStop("math-go-4", 1, 4, "practice"),
    stepStop("fq-atomo", 1),
    stepStop("hi-expansao", 1),
    stepStop("ge-demo", 1),
    mathStop("math-ok-3", 1, 3, "confident"),
    stepStop("pt-ideia", 1),
    stepStop("en-rotina", 1),
    stepStop("cn-sistemas", 1),
    mathStop("math-ok-4", 1, 4, "confident"),
    stepStop("fq-reacao", 1),
    stepStop("hi-rotas", 1),
    stepStop("ge-onde", 1),

    mathStop("math-go-5", 2, 5, "practice"),
    stepStop("pt-poema", 2),
    stepStop("en-comida", 2),
    stepStop("cn-celula", 2),
    mathStop("math-go-6", 2, 6, "practice"),
    stepStop("fq-tipos", 2),
    stepStop("hi-renascimento", 2),
    stepStop("ge-migra", 2),
    mathStop("math-ok-5", 2, 5, "confident"),
    stepStop("pt-teatro", 2),
    stepStop("en-futuro", 2),
    stepStop("cn-eco", 2),
    mathStop("math-ok-6", 2, 6, "confident"),
    stepStop("fq-som", 2),
    stepStop("hi-iberica", 2),
    stepStop("ge-cidades", 2),

    mathStop("math-go-7", 3, 7, "practice"),
    stepStop("pt-gramatica", 3),
    stepStop("en-ambiente", 3),
    stepStop("cn-sustentavel", 3),
    mathStop("math-go-8", 3, 8, "practice"),
    stepStop("fq-luz", 3),
    stepStop("hi-liberal", 3),
    stepStop("ge-economia", 3),
    mathStop("math-ok-7", 3, 7, "confident"),
    stepStop("pt-escrita", 3),
    stepStop("en-moda", 3),
    stepStop("cn-ciclos", 3),
    mathStop("math-ok-8", 3, 8, "confident"),
    stepStop("fq-velocidade", 3),
    stepStop("hi-industrial", 3),
    stepStop("ge-transportes", 3)
  ];

  function stepStop(id, period) {
    var step = null;
    for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) step = STEPS[i];
    return {
      id: id,
      kind: "step",
      period: period,
      subject: step.subject,
      title: step.title,
      blurb: step.ae,
      stepId: id
    };
  }

  var LEVELS = [
    "Aquecimento",
    "Som de sala",
    "Primeiro refrão",
    "Luzes quentes",
    "Plateia de pé",
    "Cabeça de cartaz",
    "Arena",
    "Estádio",
    "Digressão",
    "Mundo inteiro",
    "Bis eterno"
  ];

  var SONGS = [
    { id: "luz", title: "Luz de Ribalta", need: 0, bpm: 104, notes: [64, 67, 72, 71, 67, 64, 62, 60], verse: "A luz desce no corredor\ne eu seguro o microfone.\nNão corre o tempo a mais,\ncorre o coração." },
    { id: "sofa", title: "Sofá de Veludo", need: 40, bpm: 96, notes: [60, 64, 67, 64, 69, 67, 65, 62], verse: "Há um sofá demasiado grande\npara uma tarde pequena.\nAs chávenas conhecem\no nome de quem entra." },
    { id: "conta", title: "Conta Certa", need: 90, bpm: 112, notes: [67, 67, 71, 74, 72, 67, 66, 62], verse: "Euro em cima de euro,\nsem pressa e sem medo.\nO troco volta à mão\ncomo quem volta cedo." },
    { id: "familia", title: "Mesa da Família", need: 160, bpm: 100, notes: [62, 65, 69, 65, 62, 67, 65, 62], verse: "Quatro cadeiras tortas\ne uma lista no telemóvel.\nAlguém ri, alguém soma,\no pão parte-se em sol." },
    { id: "ritmo", title: "Compasso Aberto", need: 240, bpm: 120, notes: [69, 72, 76, 74, 72, 69, 67, 64], verse: "O compasso não ralha.\nSe falhas, ele espera.\nA mesa marca o tempo\ne a tabuada acelera." },
    { id: "casaco", title: "Casaco da Meia-Noite", need: 340, bpm: 92, notes: [65, 68, 72, 70, 65, 63, 61, 58], verse: "O casaco cheira a palco\ne a laranja da coxia.\nNo bolso, um bilhete antigo\ne a próxima melodia." },
    { id: "mapa", title: "Mapa até Junho", need: 460, bpm: 108, notes: [60, 64, 67, 72, 67, 64, 67, 72], verse: "Cada luz no mapa\né um passo, não um muro.\nJunho está à vista\nquando o passo é seguro." },
    { id: "bilhete", title: "Bilhete Dourado", need: 600, bpm: 116, notes: [72, 71, 69, 67, 64, 67, 71, 72], verse: "Fila doze, lugar quatro,\nalguém guardou o nome.\nO papel é pequeno.\nA noite é enorme." },
    { id: "dueto", title: "Dueto de Cinco Minutos", need: 780, bpm: 102, notes: [64, 67, 71, 74, 71, 67, 64, 67], verse: "Passas-me a pergunta,\neu passo-te o refrão.\nCinco minutos chegam\npara acender o chão." },
    { id: "plateia", title: "Plateia Inteira", need: 980, bpm: 118, notes: [67, 70, 74, 77, 74, 70, 67, 70], verse: "Não foi de uma vez.\nFoi de contas e de dias.\nA plateia levanta-se\nporque houve companhia." }
  ];

  var HAIR_COLORS = [
    { id: "#1c1c1c", nome: "Preto palco" },
    { id: "#3a2318", nome: "Castanho" },
    { id: "#8a4b2f", nome: "Acobreado" },
    { id: "#c48a3a", nome: "Mel" },
    { id: "#d9c4a0", nome: "Louro suave" },
    { id: "#c44b7a", nome: "Madeixa rosa" }
  ];

  var ITEMS = [
    { id: "waves", slot: "hair", nome: "Ondas de palco", need: 0 },
    { id: "pony", slot: "hair", nome: "Rabo alto", need: 0 },
    { id: "braids", slot: "hair", nome: "Tranças", need: 50 },
    { id: "bob", slot: "hair", nome: "Bob direito", need: 140 },
    { id: "buns", slot: "hair", nome: "Dois coques", need: 260 },
    { id: "tee", slot: "top", nome: "T-shirt da tour", need: 0, color: "#ff4d8d" },
    { id: "hoodie", slot: "top", nome: "Hoodie aconchego", need: 0, color: "#2aa89a" },
    { id: "jacket", slot: "top", nome: "Casaco brilho", need: 80, color: "#c9b6ff" },
    { id: "knit", slot: "top", nome: "Malha creme", need: 150, color: "#f3e6d4" },
    { id: "blazer", slot: "top", nome: "Blazer dourado", need: 280, color: "#e2b657" },
    { id: "jeans", slot: "bottom", nome: "Jeans", need: 0, color: "#355f86" },
    { id: "skirt", slot: "bottom", nome: "Saia plissada", need: 60, color: "#7a3e73" },
    { id: "cargo", slot: "bottom", nome: "Cargo", need: 120, color: "#5c6b4a" },
    { id: "wide", slot: "bottom", nome: "Calças largas", need: 220, color: "#243044" },
    { id: "sneak", slot: "shoes", nome: "Sapatilhas", need: 0, color: "#f4f1ea" },
    { id: "boot", slot: "shoes", nome: "Botas", need: 70, color: "#2b2b2b" },
    { id: "mary", slot: "shoes", nome: "Mary Janes", need: 190, color: "#8e2f4a" },
    { id: "none", slot: "acc", nome: "Sem extra", need: 0 },
    { id: "mic", slot: "acc", nome: "Microfone", need: 0 },
    { id: "hoops", slot: "acc", nome: "Argolas", need: 40 },
    { id: "sun", slot: "acc", nome: "Óculos", need: 110 },
    { id: "cap", slot: "acc", nome: "Boné", need: 170 },
    { id: "star", slot: "acc", nome: "Choker de estrela", need: 320 }
  ];

  var BADGES = [
    { id: "primeira", nome: "Primeira conta", desc: "Fechaste uma conta certa." },
    { id: "cafe", nome: "Café aberto", desc: "Seis contas no Café do Sofá." },
    { id: "ritmo", nome: "No compasso", desc: "Oito acertos na Batalha do Ritmo." },
    { id: "look", nome: "Primeiro look", desc: "Mudaste o visual." },
    { id: "entrevista", nome: "Microfone aberto", desc: "Completaste uma entrevista de bastidores." },
    { id: "serie3", nome: "Três dias", desc: "Três dias seguidos em palco." },
    { id: "serie7", nome: "Semana inteira", desc: "Sete dias de digressão." },
    { id: "fans50", nome: "Cinquenta fãs", desc: "A sala já não está vazia." },
    { id: "fans200", nome: "Duzentos fãs", desc: "Já se ouve o refrão lá atrás." },
    { id: "mapa10", nome: "Dez luzes", desc: "Dez paragens acesas no mapa do ano." },
    { id: "duo", nome: "Dupla de palco", desc: "Jogaste os cinco minutos com a mãe." },
    { id: "g3", nome: "3.º à vontade", desc: "O 3.º ano ficou confortável." },
    { id: "g4", nome: "4.º à vontade", desc: "O 4.º ano ficou confortável." },
    { id: "g5", nome: "5.º à vontade", desc: "O 5.º ano ficou confortável." },
    { id: "g6", nome: "6.º à vontade", desc: "O 6.º ano ficou confortável." },
    { id: "g7", nome: "7.º à vontade", desc: "O 7.º ano ficou confortável." },
    { id: "g8", nome: "8.º à vontade", desc: "O 8.º ano ficou confortável." }
  ];

  function subjectById(id) {
    for (var i = 0; i < SUBJECTS.length; i++) if (SUBJECTS[i].id === id) return SUBJECTS[i];
    return { id: id, nome: id, cor: "#fff", curto: "" };
  }
  function stepById(id) {
    for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return STEPS[i];
    return null;
  }
  function itemById(id) {
    for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i];
    return null;
  }

  root.TourContent = {
    SUBJECTS: SUBJECTS,
    STEPS: STEPS,
    STOPS: STOPS,
    PERIODS: PERIODS,
    LEVELS: LEVELS,
    SONGS: SONGS,
    HAIR_COLORS: HAIR_COLORS,
    ITEMS: ITEMS,
    BADGES: BADGES,
    subjectById: subjectById,
    stepById: stepById,
    itemById: itemById,
    FANS_PER_LEVEL: 100
  };
})(typeof window !== "undefined" ? window : globalThis);
