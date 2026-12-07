/* 8.º ano, Aprendizagens Essenciais DGE.
   Each topic: a discover line, a sort, and a bank of questions.
   Correct text is `answer`. The screen shuffles the options. */
(function (root) {
  "use strict";
  function Q(id, q, answer, wrongs, why) {
    return { id: id, q: q, answer: answer, choices: [answer].concat(wrongs), why: why };
  }
  function topic(spec) { return spec; }

  var TOPICS = [
    topic({ id: "pt-facto", subject: "pt", title: "Facto ou opinião", ae: "Oralidade e Leitura: distinguir facto de opinião.",
      discover: "No camarim há frases no espelho. Umas dão para verificar. Outras são gosto. Ainda não há a palavra opinião.",
      translate: "Facto verifica-se. Opinião é um juízo: pode haver outro, sem nenhum dos dois ser um número.",
      sort: { prompt: "Separa as frases.", zones: [{ id: "f", label: "Dá para verificar" }, { id: "o", label: "É um juízo" }],
        pieces: [
          { id: "a", label: "O ensaio começa às 18 h.", correct: "f" },
          { id: "b", label: "Este casaco é o mais bonito da tour.", correct: "o" },
          { id: "c", label: "A sala tem 200 lugares.", correct: "f" },
          { id: "d", label: "A canção devia ser mais curta.", correct: "o" }
        ] },
      questions: [
        Q("ptf1", "«A sala tem 200 lugares» é…", "um facto", ["uma opinião", "uma rima", "uma didascália"], "Conta-se e confirma-se."),
        Q("ptf2", "«Este solo é o mais emocionante da noite» é…", "uma opinião", ["um facto", "uma medida", "um mapa"], "«Mais emocionante» depende de quem ouve."),
        Q("ptf3", "Numa frase com as duas coisas, a opinião costuma ter palavras como…", "melhor, bonito, devia", ["às 21 h, 200 lugares", "metro, euro", "ato, cena"], "Juízos e deveres marcam opinião."),
        Q("ptf4", "Um argumento, na oralidade do 8.º ano, precisa de…", "uma ideia e uma prova ou um exemplo", ["só uma rima", "só um número de lugares", "uma didascália"], "AE: identificar argumentos e provas."),
        Q("ptf5", "«Para mim» avisa sobretudo que vem…", "um ponto de vista", ["um horário", "uma conta", "uma citação científica"], "O falante marca a opinião."),
        Q("ptf6", "Sintetizar o que se ouviu é…", "ficar com a ideia central, sem copiar tudo", ["repetir palavra a palavra", "mudar o facto", "apagar a opinião e o facto"], "AE: sintetizar a informação recebida.")
      ] }),
    topic({ id: "pt-diario", subject: "pt", title: "Diário e ideia principal", ae: "Leitura: diário, memórias; tema e ideias principais.",
      discover: "Um diário de camarim tem data e o que aconteceu a quem escreve. A ideia principal é o fio, não um pormenor.",
      translate: "O diário é pessoal e datado. A ideia principal cobre o texto todo.",
      sort: { prompt: "O que cabe num diário pessoal?", zones: [{ id: "s", label: "Cabe" }, { id: "n", label: "É outra coisa" }],
        pieces: [
          { id: "a", label: "Terça. A nota alta falhou e treinei-a.", correct: "s" },
          { id: "b", label: "ATO II, CENA 1", correct: "n" },
          { id: "c", label: "Saí cansada e contente.", correct: "s" },
          { id: "d", label: "Tabela de preços do merch", correct: "n" }
        ] },
      questions: [
        Q("ptd1", "A ideia principal é…", "o que o texto todo está a contar", ["a primeira palavra", "o número de linhas", "a rima"], "Não é um pormenor isolado."),
        Q("ptd2", "Um diário reconhece-se por…", "data e voz de quem viveu o dia", ["atos e cenas", "só legendas de um mapa", "uma equação"], "Género pedido no 8.º ano."),
        Q("ptd3", "«Saí cansada e contente» mostra…", "o estado de quem escreve", ["a lotação", "o preço", "o ato"], "Reação pessoal no fecho."),
        Q("ptd4", "Parafrasear é…", "dizer o mesmo com outras palavras", ["copiar a frase", "inventar o contrário", "pôr em rima obrigatória"], "AE de leitura."),
        Q("ptd5", "Uma inferência é…", "concluir o que o texto sugere sem o dizer direto", ["ler só o título", "contar as sílabas", "mudar o autor"], "AE: fazer inferências."),
        Q("ptd6", "Memórias, neste ano, aproximam-se de…", "relato do que alguém viveu", ["instruções de um jogo", "lista de compras", "tabela de pH"], "Género de leitura do 8.º.")
      ] }),
    topic({ id: "pt-poema", subject: "pt", title: "Verso, rima, antítese", ae: "Educação literária: estrofe, rima e antítese.",
      discover: "Um poema original da tour parte-se em linhas. Ouve-se o fim de cada linha antes de dar nomes.",
      translate: "Verso é a linha. Estrofe é o grupo. Antítese junta ideias contrárias.",
      sort: { prompt: "Onde está o contraste?", zones: [{ id: "a", label: "Há ideias contrárias" }, { id: "b", label: "Não é antítese" }],
        pieces: [
          { id: "a", label: "Medo e vontade: um puxa, o outro empurra.", correct: "a" },
          { id: "b", label: "A luz desce devagar.", correct: "b" },
          { id: "c", label: "Canto baixo por fora e alto por dentro.", correct: "a" },
          { id: "d", label: "O sapato é preto.", correct: "b" }
        ] },
      questions: [
        Q("ptp1", "Um verso é…", "uma linha do poema", ["a página toda", "o título do disco", "o ato"], "Unidade da poesia."),
        Q("ptp2", "Uma estrofe é…", "um grupo de versos", ["uma personagem", "uma nota de euros", "um parágrafo de notícia obrigatório"], "Bloco do poema."),
        Q("ptp3", "Rima é semelhança no…", "fim dos versos", ["meio da primeira palavra", "número de personagens", "preço"], "Ouve-se o final."),
        Q("ptp4", "Antítese é…", "aproximar ideias contrárias", ["repetir o mesmo som só", "uma didascália", "um facto histórico"], "Recurso pedido no 8.º ano."),
        Q("ptp5", "«Baixo» contra «alto» no mesmo passo cria…", "antítese", ["só rima", "só métrica", "uma equação"], "Oposição de sentido."),
        Q("ptp6", "A métrica olha para…", "o ritmo e a medida dos versos", ["o preço do bilhete", "o pH", "a migração"], "Medida do verso.")
      ] }),
    topic({ id: "pt-teatro", subject: "pt", title: "Ato, cena, fala", ae: "Educação literária: texto dramático.",
      discover: "Uma peça manda o que se diz e o que se faz em palco. O parêntesis não é fala.",
      translate: "Ato é a parte grande. Cena é o momento. A fala tem o nome de quem diz. A didascália indica luz, entradas e gestos.",
      sort: { prompt: "Fala ou indicação de palco?", zones: [{ id: "f", label: "Fala" }, { id: "d", label: "Didascália" }],
        pieces: [
          { id: "a", label: "CHARISSE — Hoje o sofá é plateia.", correct: "f" },
          { id: "b", label: "(A luz do café acende-se.)", correct: "d" },
          { id: "c", label: "(Entra com o microfone.)", correct: "d" },
          { id: "d", label: "MÃE — Passa-me o refrão.", correct: "f" }
        ] },
      questions: [
        Q("ptt1", "«ATO I» organiza…", "uma grande parte da peça", ["uma rima", "um desconto", "um piso do hotel"], "O ato contém cenas."),
        Q("ptt2", "A cena é…", "um momento dentro do ato", ["o livro todo", "o genérico de uma série", "a média"], "Unidade mais pequena."),
        Q("ptt3", "O texto entre parêntesis sobre a luz é…", "didascália", ["fala", "antítese", "percentagem"], "Não é dito pela personagem."),
        Q("ptt4", "O nome antes do travessão marca…", "quem fala", ["o preço", "o ato apenas", "a fonte científica"], "Fala da personagem."),
        Q("ptt5", "Indicações cénicas podem dizer…", "entradas, luz e gestos", ["a opinião do público obrigatória", "a tabuada", "o saldo migratório"], "Como se faz a cena."),
        Q("ptt6", "Ler teatro em voz alta, neste ano, serve para…", "ouvir a fala e a indicação", ["apagar as didascálias", "transformar tudo em diário", "medir em metros"], "AE: leitura dramatizada.")
      ] }),
    topic({ id: "pt-escrita", subject: "pt", title: "Entrevista e comentário", ae: "Escrita: entrevista, comentário, citação.",
      discover: "Uma entrevista faz perguntas a uma pessoa. Um comentário toma uma posição. Citar é usar palavras de outra pessoa com o nome dela.",
      translate: "Entrevista: perguntas e respostas. Comentário: posição com razões. Citação: identificar a fonte.",
      sort: { prompt: "Que texto é qual?", zones: [{ id: "e", label: "Entrevista" }, { id: "c", label: "Comentário" }],
        pieces: [
          { id: "a", label: "Pergunta: quando começaste a cantar? Resposta: aos seis.", correct: "e" },
          { id: "b", label: "Este ensaio devia abrir com a canção lenta, porque a sala ainda está a sentar-se.", correct: "c" },
          { id: "c", label: "P: Qual é o teu instrumento? R: O piano.", correct: "e" },
          { id: "d", label: "Discordo do final: a última nota resolve cedo demais.", correct: "c" }
        ] },
      questions: [
        Q("pte1", "Uma entrevista serve para…", "recolher o que uma pessoa sabe ou viveu", ["substituir factos por rimas", "esconder a fonte", "medir a sala"], "Perguntas e respostas."),
        Q("pte2", "Um comentário precisa de…", "uma posição e razões", ["só uma lista de compras", "só didascálias", "só a data"], "AE: comentário."),
        Q("pte3", "Citar outra pessoa exige…", "dizer quem disse", ["apagar o nome", "mudar o sentido", "pôr em rima"], "Normas do trabalho intelectual."),
        Q("pte4", "Um texto de opinião defende…", "um ponto de vista", ["apenas um horário", "uma tabela de dados sem frase", "um mapa mudo"], "AE de leitura e escrita."),
        Q("pte5", "Planificar antes de escrever ajuda a…", "ordenar ideias e parágrafos", ["evitar o destinatário", "apagar a conclusão", "copiar sem ler"], "AE: planificação."),
        Q("pte6", "Coerência quer dizer que…", "as partes do texto não se contradizem", ["há muitas rimas", "não há pontuação", "o texto muda de assunto em cada frase"], "Propriedade do texto.")
      ] }),
    topic({ id: "pt-gram", subject: "pt", title: "Conjunções e funções", ae: "Gramática: conjunções subordinativas, conjuntivo, complemento oblíquo.",
      discover: "Umas palavras colam a frase ao objetivo, à concessão ou ao que se disse. O verbo muda de forma com elas.",
      translate: "«Para que» é finalidade. «Embora» pede conjuntivo. «Gosto de palco»: de palco é complemento oblíquo.",
      sort: { prompt: "Qual é o trabalho da expressão?", zones: [{ id: "f", label: "Finalidade" }, { id: "c", label: "Concessão" }],
        pieces: [
          { id: "a", label: "Ensaio para que a voz chegue ao fundo.", correct: "f" },
          { id: "b", label: "Embora esteja nervosa, entra.", correct: "c" },
          { id: "c", label: "Treina a fim de que o refrão assente.", correct: "f" },
          { id: "d", label: "Ainda que o foco falhe, canta.", correct: "c" }
        ] },
      questions: [
        Q("ptg1", "«Para que» introduz uma oração…", "final", ["comparativa só pelo nome", "um quantificador", "uma didascália"], "Pergunta «para quê?»."),
        Q("ptg2", "«Embora esteja» pede o modo…", "conjuntivo", ["infinitivo obrigatório", "imperativo", "só o particípio"], "Concessiva com conjuntivo."),
        Q("ptg3", "Em «Gosto de palco», «de palco» é…", "complemento oblíquo", ["sujeito", "estrofe", "vocativo"], "Completa «gostar» com preposição."),
        Q("ptg4", "«Disse que o ensaio correu bem» tem uma oração…", "completiva", ["coordenada só de soma", "métrica", "sem verbo"], "O «que» completa o verbo dizer."),
        Q("ptg5", "«Todos» e «muitos» são, na classe pedida no 8.º…", "quantificadores", ["conjunções finais", "didascálias", "preposições apenas"], "AE: quantificador."),
        Q("ptg6", "«Tão cansada que parou» liga uma ideia…", "consecutiva", ["só de lugar", "de preço", "de mapa"], "Tão… que indica consequência.")
      ] }),

    topic({ id: "en-school", subject: "en", title: "School and free time", ae: "Inglês B1.1: atividades escolares e de lazer.",
      discover: "Some sentences are about class. Some are about Saturday. You can hear the difference before you name the tense.",
      translate: "With I, present simple has no -s. Free time uses words like hang out, after school, on Saturdays.",
      sort: { prompt: "Class or free time?", zones: [{ id: "c", label: "School" }, { id: "f", label: "Free time" }],
        pieces: [
          { id: "a", label: "Maths starts at nine.", correct: "c" },
          { id: "b", label: "I hang out at the café on Saturdays.", correct: "f" },
          { id: "c", label: "Open your book.", correct: "c" },
          { id: "d", label: "We listen to music after school.", correct: "f" }
        ] },
      questions: [
        Q("ens1", "After school I usually ___ to music.", "listen", ["listens", "listening yesterday", "listened always now"], "I + present simple."),
        Q("ens2", "There ___ a rehearsal on Friday.", "is", ["are", "am", "be"], "One rehearsal."),
        Q("ens3", "Which sentence is free time?", "I hang out with friends on Saturday.", ["The bell rings at eight.", "Open your book.", "She sits an exam now."], "Hang out is leisure."),
        Q("ens4", "She ___ guitar in the music room.", "plays", ["play", "playing every", "are play"], "She + -s."),
        Q("ens5", "On Saturdays we ___ not at school.", "are", ["is", "am", "be"], "We are."),
        Q("ens6", "A hobby is something you do…", "in your free time, because you like it", ["only in a test", "instead of sleeping forever", "only for a grade"], "Lazer.")
      ] }),
    topic({ id: "en-routine", subject: "en", title: "Routines", ae: "Inglês B1.1: hábitos e rotinas.",
      discover: "Every morning the same actions happen. The word always sits in a usual place.",
      translate: "Habits use present simple. Always goes after the subject: She always arrives early.",
      sort: { prompt: "Habit or one past day?", zones: [{ id: "h", label: "Habit" }, { id: "p", label: "One past day" }],
        pieces: [
          { id: "a", label: "She brushes her hair every morning.", correct: "h" },
          { id: "b", label: "Yesterday I missed the bus.", correct: "p" },
          { id: "c", label: "I never skip rehearsal.", correct: "h" },
          { id: "d", label: "Last night we ordered pizza.", correct: "p" }
        ] },
      questions: [
        Q("enr1", "She ___ her teeth every night.", "brushes", ["brush", "brushing", "are brush"], "He/she/it + -es."),
        Q("enr2", "Choose the natural order.", "She always arrives early.", ["She arrives always early.", "Always she arrive early.", "She arrive always early."], "Always before the main verb."),
        Q("enr3", "I ___ never late.", "am", ["is", "are", "be"], "I am."),
        Q("enr4", "We usually ___ at seven.", "wake up", ["wakes up", "waking", "woke every day now"], "We + base verb."),
        Q("enr5", "Never means the habit happens…", "at no time", ["every hour", "only on Fridays", "twice"], "Frequency."),
        Q("enr6", "Yesterday belongs with…", "past simple", ["always", "every day", "usually"], "One finished time.")
      ] }),
    topic({ id: "en-food", subject: "en", title: "Food on tour", ae: "Inglês B1.1: alimentação.",
      discover: "Water is poured. Apples are counted. English asks the question in two different ways.",
      translate: "Much for what you don't count one by one. Many for apples, tickets, bottles. Should + verb gives advice.",
      sort: { prompt: "Much or many?", zones: [{ id: "m", label: "Much" }, { id: "n", label: "Many" }],
        pieces: [
          { id: "a", label: "water", correct: "m" },
          { id: "b", label: "apples", correct: "n" },
          { id: "c", label: "rice", correct: "m" },
          { id: "d", label: "tickets", correct: "n" }
        ] },
      questions: [
        Q("enf1", "How ___ water do you drink?", "much", ["many", "tall", "long books"], "Water is not counted in units here."),
        Q("enf2", "How ___ apples are in the bowl?", "many", ["much", "high", "very"], "Apples are countable."),
        Q("enf3", "We ___ eat more fruit.", "should", ["shouldn't to", "are eat", "have eating"], "Should + base verb."),
        Q("enf4", "Fruit is ___ than a large bag of sweets if you want energy that lasts.", "healthier", ["more healthyer", "healthyer", "the most than"], "healthy → healthier."),
        Q("enf5", "A little sugar means…", "a small amount", ["ten exact spoons always", "no word for quantity", "many sugars"], "Little + uncountable."),
        Q("enf6", "Advice for a show day can start with…", "You should", ["You should to", "You are eat", "You eating"], "Should eat, rest, drink.")
      ] }),
    topic({ id: "en-future", subject: "en", title: "Plans", ae: "Inglês B1.1: planos para o futuro.",
      discover: "Tomorrow and next summer point forward. Yesterday points back.",
      translate: "A plan already decided often uses am/is/are going to + verb.",
      sort: { prompt: "Future plan or past?", zones: [{ id: "f", label: "Plan" }, { id: "p", label: "Past" }],
        pieces: [
          { id: "a", label: "I am going to learn the chorus.", correct: "f" },
          { id: "b", label: "I played it yesterday.", correct: "p" },
          { id: "c", label: "Next summer we are going to travel.", correct: "f" },
          { id: "d", label: "Last year I visited my cousins.", correct: "p" }
        ] },
      questions: [
        Q("enu1", "Next summer I ___ my cousins.", "am going to visit", ["visit yesterday", "visited tomorrow", "going visit"], "be going to."),
        Q("enu2", "Which one is a plan?", "I am going to learn the chorus.", ["I played it yesterday.", "I am on stage right now.", "I learned it last year."], "Going to marks the plan."),
        Q("enu3", "Tomorrow we ___ together.", "are going to sing", ["sang", "singed", "was sing"], "Tomorrow + going to."),
        Q("enu4", "She is going to ___ a jacket.", "buy", ["bought", "buying yesterday", "buys to"], "Going to + base verb."),
        Q("enu5", "Next month is…", "in the future", ["last year", "yesterday", "already finished"], "Next + time."),
        Q("enu6", "Was going to, said about last week, is…", "a past plan", ["a habit with always", "a plural noun", "a price"], "The plan sat in the past.")
      ] }),
    topic({ id: "en-green", subject: "en", title: "A lighter planet", ae: "Inglês B1.1: ambiente e false friends.",
      discover: "A bottle can be thrown away or used again. One choice leaves less waste.",
      translate: "Recycle is a solution. Actually means na verdade, not atualmente.",
      sort: { prompt: "Helps the planet, or makes waste worse?", zones: [{ id: "h", label: "Helps" }, { id: "w", label: "Worse" }],
        pieces: [
          { id: "a", label: "Recycle the bottles.", correct: "h" },
          { id: "b", label: "Throw plastic in the river.", correct: "w" },
          { id: "c", label: "Carry a bottle you can reuse.", correct: "h" },
          { id: "d", label: "Burn rubbish in the garden.", correct: "w" }
        ] },
      questions: [
        Q("eng1", "To cut waste we can ___ bottles.", "recycle", ["throw into the river", "burn in the garden", "hide under the stage"], "A real solution."),
        Q("eng2", "In «I actually like rehearsals», actually means…", "na verdade", ["atualmente", "de propósito", "às vezes"], "False friend."),
        Q("eng3", "Parents in English means…", "mãe e pai", ["parentes", "padrinhos apenas", "colegas"], "False friend with parentes."),
        Q("eng4", "The Statue of Liberty is in…", "New York", ["Lisbon", "Madrid", "Oslo"], "A known place in an English-speaking country."),
        Q("eng5", "Currently means…", "atualmente", ["na verdade", "pais", "biblioteca"], "The pair of actually."),
        Q("eng6", "A library is…", "a place to borrow books", ["a bookshop, which is a livraria", "a factory", "a kitchen"], "False friend with livraria.")
      ] }),
    topic({ id: "en-fashion", subject: "en", title: "Clothes and opinions", ae: "Inglês B1.1: moda e opinião.",
      discover: "Two jackets. One feels better on the tour. You need a reason, not only a louder voice.",
      translate: "Long adjectives take more: more comfortable. Because gives the reason.",
      sort: { prompt: "Opinion or size fact?", zones: [{ id: "o", label: "Opinion" }, { id: "f", label: "Fact" }],
        pieces: [
          { id: "a", label: "I think this jacket is great.", correct: "o" },
          { id: "b", label: "These boots are size 38.", correct: "f" },
          { id: "c", label: "The colour suits the show.", correct: "o" },
          { id: "d", label: "The coat has four buttons.", correct: "f" }
        ] },
      questions: [
        Q("enm1", "These boots are ___ than the sneakers.", "more comfortable", ["comfortabler", "more comfortabler", "comfortable than more"], "Long adjective."),
        Q("enm2", "I like this jacket ___ it matches the show.", "because", ["although it matches so no reason", "never", "yesterday"], "Because + reason."),
        Q("enm3", "I think… introduces…", "an opinion", ["a shoe size only", "a date of birth only", "a map coordinate"], "Opinion language."),
        Q("enm4", "This scarf is ___ than that one.", "warmer", ["more warmer", "warmest than", "warmingly"], "Warm → warmer."),
        Q("enm5", "Too small means…", "it does not fit", ["it is the perfect size", "it is free", "it is a plan"], "Size problem."),
        Q("enm6", "A reason answers the question…", "why", ["how many metres in a river", "what time is a triangle", "who invented zero, here"], "Why links to because.")
      ] }),

    topic({ id: "cn-vida", subject: "cn", title: "Terra com vida", ae: "CN: condições para a vida.",
      discover: "Antes dos nomes, olha para o que um ser vivo precisa: água que se possa beber no estado líquido, ar, uma temperatura que não coza nem congele tudo, energia.",
      translate: "Água líquida, temperatura adequada e atmosfera são condições da Terra que permitiram a vida.",
      sort: { prompt: "Ajuda a vida que conhecemos, ou torna-a impossível?", zones: [{ id: "s", label: "Ajuda" }, { id: "n", label: "Impede" }],
        pieces: [
          { id: "a", label: "Água líquida", correct: "s" },
          { id: "b", label: "Temperatura sempre acima de 200 °C", correct: "n" },
          { id: "c", label: "Atmosfera", correct: "s" },
          { id: "d", label: "Ausência total de energia", correct: "n" }
        ] },
      questions: [
        Q("cnv1", "Uma condição da vida na Terra é…", "água no estado líquido", ["ausência de atmosfera", "200 °C permanentes", "zero energia"], "AE: condições da Terra."),
        Q("cnv2", "O efeito de estufa natural…", "mantém a Terra suficientemente quente", ["apaga a atmosfera", "impede toda a luz", "elimina o oxigénio"], "Sem ele, o planeta seria muito mais frio."),
        Q("cnv3", "Mais dióxido de carbono na atmosfera tende a…", "reforçar o aquecimento", ["apagar o Sol", "acabar com a geosfera no mesmo dia", "congelar todos os oceanos de certeza imediata"], "Reforço do efeito de estufa."),
        Q("cnv4", "A energia que alimenta quase toda a vida à superfície vem sobretudo…", "do Sol", ["do núcleo de ferro, como comida direta", "das tabuadas", "do vácuo"], "Luz solar."),
        Q("cnv5", "Sem atmosfera, a Terra…", "não protegia a vida como agora", ["ficava igual", "ganhava oceanos novos sozinha", "deixava de ter massa"], "A atmosfera entra nas condições."),
        Q("cnv6", "Temperatura adequada quer dizer…", "nem um gelo eterno nem um forno", ["sempre 500 °C", "sempre −200 °C", "sem qualquer variação possível"], "Intervalo em que a água líquida existe.")
      ] }),
    topic({ id: "cn-sistemas", subject: "cn", title: "Subsistemas", ae: "CN: sistema Terra e subsistemas.",
      discover: "Ar, água, rocha e seres vivos trocam materiais. Nenhum vive fechado.",
      translate: "Atmosfera, hidrosfera, geosfera e biosfera são subsistemas. Interagem.",
      sort: { prompt: "Qual é o subsistema?", zones: [{ id: "h", label: "Hidrosfera" }, { id: "b", label: "Biosfera" }],
        pieces: [
          { id: "a", label: "Oceanos e rios", correct: "h" },
          { id: "b", label: "Florestas e animais", correct: "b" },
          { id: "c", label: "Gelo e vapor de água", correct: "h" },
          { id: "d", label: "Bactérias do solo", correct: "b" }
        ] },
      questions: [
        Q("cns1", "A hidrosfera é…", "a água da Terra", ["só o núcleo de ferro", "só o ar seco", "a tabuada"], "Oceanos, rios, gelo, vapor."),
        Q("cns2", "A biosfera é…", "os seres vivos e os lugares onde vivem", ["apenas o ar", "apenas o granito", "o vazio"], "Vida."),
        Q("cns3", "A atmosfera é…", "a camada de gases", ["o manto rochoso só", "os peixes", "as cidades"], "Ar."),
        Q("cns4", "A geosfera inclui…", "rochas e interior da Terra", ["só as nuvens", "só os pássaros", "só o som"], "Parte sólida."),
        Q("cns5", "Os subsistemas…", "trocam água, gases e materiais", ["estão sempre isolados", "não se tocam", "existem só nos mapas"], "AE: interações."),
        Q("cns6", "O vapor que sai do mar e volta em chuva liga…", "hidrosfera e atmosfera", ["só duas cidades", "tabuada e mapa", "som e luz, como nomes"], "Ciclo visível.")
      ] }),
    topic({ id: "cn-celula", subject: "cn", title: "Células", ae: "CN: célula procariótica e eucariótica.",
      discover: "Há unidades mínimas dos seres vivos. Umas têm o material genético solto. Outras guardam-no num núcleo.",
      translate: "Procariótica: sem núcleo organizado, como muitas bactérias. Eucariótica: com núcleo. Vegetal: parede e cloroplastos. Animal: sem esses dois.",
      sort: { prompt: "Onde vês isto?", zones: [{ id: "p", label: "Célula vegetal" }, { id: "a", label: "Célula animal" }],
        pieces: [
          { id: "a", label: "Cloroplastos", correct: "p" },
          { id: "b", label: "Parede celular", correct: "p" },
          { id: "c", label: "Núcleo, sem cloroplastos", correct: "a" },
          { id: "d", label: "Membrana, sem parede rígida", correct: "a" }
        ] },
      questions: [
        Q("cnc1", "Muitas bactérias são células…", "procarióticas", ["sempre vegetais", "sem membrana", "com cloroplastos de planta"], "Sem núcleo organizado."),
        Q("cnc2", "Células animais e vegetais são…", "eucarióticas", ["procarióticas", "sem membrana", "rochas"], "Têm núcleo."),
        Q("cnc3", "Os cloroplastos servem a…", "fotossíntese", ["só a audição", "a divisão de euros", "o eco"], "Plantas."),
        Q("cnc4", "A parede celular dá…", "suporte à célula vegetal", ["som", "desconto", "núcleo às bactérias"], "Fora da membrana, nas plantas."),
        Q("cnc5", "A unidade básica dos seres vivos é a…", "célula", ["rocha", "nuvem", "cidade"], "AE."),
        Q("cnc6", "O núcleo organizado distingue…", "eucarióticas de procarióticas", ["água de rocha apenas", "metro de euro", "facto de opinião"], "Critério principal aqui.")
      ] }),
    topic({ id: "cn-eco", subject: "cn", title: "Ecossistema e relações", ae: "CN: fatores abióticos, relações bióticas, cadeias.",
      discover: "À volta da escola há luz, água, solo e seres vivos a comer-se ou a ajudar-se.",
      translate: "Abiótico: luz, água, temperatura, solo. Predação é entre espécies. A cadeia começa nos produtores.",
      sort: { prompt: "Ser vivo ou fator do meio?", zones: [{ id: "b", label: "Ser vivo" }, { id: "a", label: "Abiótico" }],
        pieces: [
          { id: "a", label: "Luz", correct: "a" },
          { id: "b", label: "Um lobo", correct: "b" },
          { id: "c", label: "Temperatura", correct: "a" },
          { id: "d", label: "Uma planta", correct: "b" }
        ] },
      questions: [
        Q("cne1", "A luz é um fator…", "abiótico", ["uma predação", "um produtor", "uma célula"], "Não é um organismo."),
        Q("cne2", "A predação é uma relação…", "interespecífica", ["sempre dentro da mesma espécie, por definição", "abiótica", "uma rocha"], "Espécies diferentes."),
        Q("cne3", "Cooperar na mesma espécie é relação…", "intraespecífica", ["abiótica", "só de rochas", "um desconto"], "Dentro da espécie."),
        Q("cne4", "Os produtores numa cadeia são…", "seres que fabricam o seu alimento, como as plantas", ["sempre os decompositores", "só os carnívoros de topo", "as rochas"], "Fotossíntese."),
        Q("cne5", "Os decompositores…", "transformam restos e devolvem substâncias ao meio", ["produzem luz de palco", "são fatores abióticos", "acabam todos os ciclos para sempre"], "Fungos e muitas bactérias."),
        Q("cne6", "Simbiose, no 8.º ano, é uma relação próxima que pode ser…", "mutualismo, parasitismo ou comensalismo", ["só uma rocha", "só uma fração", "só um mapa"], "AE: contacto estreito.")
      ] }),
    topic({ id: "cn-ciclos", subject: "cn", title: "Ciclos", ae: "CN: ciclos da água, do carbono e do oxigénio.",
      discover: "A água sobe, condensa e cai. As plantas e os animais trocam gases. Nada se perde de uma vez.",
      translate: "Evaporação: líquido para vapor. Fotossíntese consome CO₂ e liberta O₂. A respiração liberta CO₂.",
      sort: { prompt: "Que processo é?", zones: [{ id: "f", label: "Fotossíntese" }, { id: "r", label: "Respiração" }],
        pieces: [
          { id: "a", label: "A planta usa luz e CO₂.", correct: "f" },
          { id: "b", label: "O animal liberta CO₂.", correct: "r" },
          { id: "c", label: "Sai oxigénio da folha iluminada.", correct: "f" },
          { id: "d", label: "Há troca de gases também no escuro, nos seres vivos.", correct: "r" }
        ] },
      questions: [
        Q("cnk1", "Evaporação é…", "a passagem da água líquida a vapor", ["a chuva a cair", "um animal a caçar", "uma rocha a partir"], "Ciclo da água."),
        Q("cnk2", "A fotossíntese…", "consome dióxido de carbono e liberta oxigénio", ["só liberta CO₂ como única troca", "não usa luz", "transforma rochas em bilhetes"], "Plantas com luz."),
        Q("cnk3", "A respiração dos seres vivos liberta…", "dióxido de carbono", ["só ouro", "só luz de laser", "azulejos"], "Ciclo do carbono."),
        Q("cnk4", "Condensação no ciclo da água é…", "o vapor a passar a gotas", ["o gelo a virar lava", "a predação", "a média"], "Nuvens."),
        Q("cnk5", "Precipitação é…", "a água a cair, como chuva", ["a fotossíntese", "um precipitado químico, que é outra palavra de FQ", "a rima"], "Não confundir com o precipitado da química."),
        Q("cnk6", "Os ciclos ligam seres vivos e…", "atmosfera, água e solo", ["só a tabuada", "só o teatro", "só o elevador"], "AE.")
      ] }),
    topic({ id: "cn-sust", subject: "cn", title: "Sustentabilidade", ae: "CN: recursos, áreas protegidas, prospeção e exploração.",
      discover: "Usar um recurso não é gastá-lo todo hoje. Procurar não é o mesmo que extrair.",
      translate: "Sustentável: continua a existir para depois. Prospeção procura. Exploração extrai. A Peneda-Gerês é o parque nacional de Portugal continental.",
      sort: { prompt: "Procurar ou extrair?", zones: [{ id: "p", label: "Prospeção" }, { id: "e", label: "Exploração" }],
        pieces: [
          { id: "a", label: "Estudar onde pode haver minério.", correct: "p" },
          { id: "b", label: "Retirar o minério da terra.", correct: "e" },
          { id: "c", label: "Fazer sondagens de pesquisa.", correct: "p" },
          { id: "d", label: "Abrir a mina e produzir.", correct: "e" }
        ] },
      questions: [
        Q("cnu1", "Uso sustentável é…", "usar sem esgotar o recurso para o futuro", ["gastar tudo o mais depressa possível", "proibir qualquer atividade", "confundir procurar com extrair"], "AE."),
        Q("cnu2", "Prospeção é…", "procurar o recurso", ["já vender o minério", "o mesmo que exploração", "uma fração"], "AE distingue as duas."),
        Q("cnu3", "Exploração é…", "extrair e usar o recurso", ["só desenhar o mapa", "não retirar nada, por definição", "medir um verso"], "Depois da decisão."),
        Q("cnu4", "O parque nacional de Portugal continental é…", "a Peneda-Gerês", ["um parque de estacionamento", "a bilheteira", "uma discoteca"], "Área protegida real."),
        Q("cnu5", "Uma área protegida serve para…", "guardar natureza com regras", ["acelerar a extração sem limite", "apagar a biodiversidade", "substituir os rios"], "Conservação."),
        Q("cnu6", "Resíduos bem tratados ajudam…", "a não tratar o planeta como caixote", ["a aumentar lixo no rio", "a acabar com a água", "a ignorar o ciclo"], "AE: gestão de resíduos.")
      ] }),

    topic({ id: "fq-atomo", subject: "fq", title: "Átomos e corpúsculos", ae: "FQ: modelo corpuscular e átomo.",
      discover: "No sólido, as partículas estão perto e tremem no lugar. No gás, estão longe e movem-se à vontade. O átomo neutro não puxa nem empurra no total.",
      translate: "Protões positivos, eletrões negativos, neutrões sem carga. Neutro: protões = eletrões. O mesmo número de protões = o mesmo elemento.",
      sort: { prompt: "Como estão as partículas?", zones: [{ id: "s", label: "Sólido" }, { id: "g", label: "Gás" }],
        pieces: [
          { id: "a", label: "Perto, a vibrar no lugar.", correct: "s" },
          { id: "b", label: "Longe, em movimento livre.", correct: "g" },
          { id: "c", label: "Forma própria, volume próprio.", correct: "s" },
          { id: "d", label: "Ocupa o volume do recipiente.", correct: "g" }
        ] },
      questions: [
        Q("fqa1", "Um átomo neutro tem…", "tantos protões como eletrões", ["só neutrões", "sempre mais eletrões", "nenhuma partícula"], "Cargas equilibradas."),
        Q("fqa2", "O elemento fica definido pelo número de…", "protões", ["estrelas", "versos", "cidades"], "Número atómico."),
        Q("fqa3", "No gás, as partículas…", "estão afastadas e movem-se muito", ["estão presas como num sólido", "desaparecem", "formam sempre um cristal quieto"], "Modelo corpuscular."),
        Q("fqa4", "Os eletrões têm carga…", "negativa", ["positiva", "nula, como os neutrões", "de euro"], "Sinal −."),
        Q("fqa5", "Os neutrões têm carga…", "nula", ["positiva", "negativa", "dupla sempre"], "Não entram na carga do átomo."),
        Q("fqa6", "Um sólido mantém…", "forma e volume", ["só o cheiro", "o estado de gás", "a rima"], "Estado físico.")
      ] }),
    topic({ id: "fq-reacao", subject: "fq", title: "Reação e massa", ae: "FQ: reações e conservação da massa.",
      discover: "Os átomos mudam de parceiros. Não se evaporam da conta. Se um gás foge de um copo aberto, parece que a massa desceu.",
      translate: "Reação: rearranjo de átomos, substâncias novas. Lei da conservação da massa: massa dos reagentes = massa dos produtos, no sistema fechado. Ião: átomo ou grupo que perdeu ou ganhou eletrões.",
      sort: { prompt: "O que acontece aos átomos?", zones: [{ id: "r", label: "Rearranjam-se" }, { id: "n", label: "Não é isso" }],
        pieces: [
          { id: "a", label: "Formam substâncias novas.", correct: "r" },
          { id: "b", label: "O número de cada elemento mantém-se.", correct: "r" },
          { id: "c", label: "Desaparecem para sempre.", correct: "n" },
          { id: "d", label: "Passam todos a som.", correct: "n" }
        ] },
      questions: [
        Q("fqr1", "Numa reação, os átomos…", "reorganizam-se", ["desaparecem", "aumentam sem regra", "viram luz obrigatória"], "Novas substâncias, mesmos átomos."),
        Q("fqr2", "A conservação da massa diz que…", "a massa total se mantém", ["os produtos pesam sempre o dobro", "os gases não têm massa", "a massa vira opinião"], "Lavoisier, sistema fechado."),
        Q("fqr3", "Um ião é…", "um átomo ou grupo que perdeu ou ganhou eletrões", ["uma onda sonora", "uma fração", "luz branca"], "AE."),
        Q("fqr4", "Uma molécula é…", "átomos ligados entre si", ["um piso negativo", "um verso", "um parque natural"], "AE."),
        Q("fqr5", "Se o gás sai do copo aberto…", "a massa que medimos no copo pode descer, mas o gás não deixou de ter massa", ["a lei falha sempre", "os átomos deixam de existir", "o pH vira som"], "O sistema não estava fechado."),
        Q("fqr6", "Reagentes são…", "o que entra na reação", ["o público", "os produtos só", "as didascálias"], "Antes da transformação.")
      ] }),
    topic({ id: "fq-tipos", subject: "fq", title: "Chama, pH, precipitado", ae: "FQ: combustão, ácidos e bases, precipitação.",
      discover: "A chama precisa de combustível e de ar que a alimente. O pH diz se a solução é ácida, neutra ou básica. Às vezes aparece um sólido na solução.",
      translate: "Comburente habitual: oxigénio. pH 7 neutro, abaixo ácido, acima básico. Precipitação: forma-se um sólido pouco solúvel.",
      sort: { prompt: "Ácido ou básico?", zones: [{ id: "a", label: "Ácido" }, { id: "b", label: "Básico" }],
        pieces: [
          { id: "a", label: "pH 3", correct: "a" },
          { id: "b", label: "pH 10", correct: "b" },
          { id: "c", label: "pH 2", correct: "a" },
          { id: "d", label: "pH 12", correct: "b" }
        ] },
      questions: [
        Q("fqt1", "A combustão precisa de combustível e de…", "comburente, em regra oxigénio", ["silêncio", "um espelho", "vácuo total"], "Triângulo do fogo."),
        Q("fqt2", "pH 3 é…", "ácido", ["neutro", "básico", "um som"], "Abaixo de 7."),
        Q("fqt3", "pH 7 é…", "neutro", ["muito ácido", "muito básico", "impossível"], "Referência da escala."),
        Q("fqt4", "pH 10 é…", "básico", ["ácido", "neutro", "um verso"], "Acima de 7."),
        Q("fqt5", "Precipitação produz…", "um sólido pouco solúvel", ["só laser", "só eco", "um ião por definição única"], "AE, também em conchas e estalactites."),
        Q("fqt6", "Sem oxigénio, a chama que conhecemos…", "apaga-se", ["fica mais alta sempre", "vira música", "não muda"], "O comburente falta.")
      ] }),
    topic({ id: "fq-som", subject: "fq", title: "Som", ae: "FQ: propagação do som, altura, intensidade, eco.",
      discover: "Bate na mesa. O som chega pelo material. No vazio não há o que vibrar.",
      translate: "O som precisa de um meio. Frequência maior: mais agudo (altura). Amplitude maior: mais intenso. Eco: reflexão que se distingue.",
      sort: { prompt: "O que muda?", zones: [{ id: "a", label: "Altura (grave/agudo)" }, { id: "i", label: "Intensidade" }],
        pieces: [
          { id: "a", label: "A frequência sobe.", correct: "a" },
          { id: "b", label: "A amplitude sobe.", correct: "i" },
          { id: "c", label: "O som fica mais agudo.", correct: "a" },
          { id: "d", label: "O som fica mais forte.", correct: "i" }
        ] },
      questions: [
        Q("fqs1", "O som precisa de…", "um meio material", ["vácuo, senão não anda", "só espelhos", "luz obrigatória"], "Não há som no vazio."),
        Q("fqs2", "Frequência maior torna o som…", "mais agudo", ["obrigatoriamente eco", "sempre mais grave", "inexistente"], "Altura."),
        Q("fqs3", "Amplitude maior liga-se a som…", "mais intenso", ["mais agudo por definição", "sem meio", "de outra cor"], "Intensidade, não altura."),
        Q("fqs4", "O eco é…", "som refletido que se distingue", ["som no vácuo", "dispersão da luz", "um ião"], "Reflexão."),
        Q("fqs5", "Em geral, o som é mais rápido…", "nos sólidos do que no ar", ["no vácuo", "na opinião", "na rima"], "As partículas estão mais perto."),
        Q("fqs6", "Ultrassons são sons…", "acima do que o ouvido humano nota", ["sempre música", "luz", "pH"], "Por cima de cerca de 20 000 Hz.")
      ] }),
    topic({ id: "fq-luz", subject: "fq", title: "Luz", ae: "FQ: propagação, reflexão, dispersão.",
      discover: "Um foco faz uma sombra com borda. A luz, num meio igual, segue em frente. Um prisma abre as cores.",
      translate: "Propagação retilínea. O ângulo de chegada ao espelho iguala o de saída. A luz branca pode separar-se. A luz viaja no vácuo; o som não.",
      sort: { prompt: "Som ou luz?", zones: [{ id: "s", label: "Som" }, { id: "l", label: "Luz" }],
        pieces: [
          { id: "a", label: "Precisa de um meio material.", correct: "s" },
          { id: "b", label: "Viaja no vácuo.", correct: "l" },
          { id: "c", label: "Faz eco nas paredes.", correct: "s" },
          { id: "d", label: "Faz sombra de borda nítida.", correct: "l" }
        ] },
      questions: [
        Q("fql1", "Num meio homogéneo a luz segue…", "em linha reta", ["sempre em espiral", "só dentro de água", "só se houver ar"], "Sombras."),
        Q("fql2", "No espelho plano, o ângulo de incidência…", "é igual ao de reflexão", ["é sempre o dobro", "é sempre zero", "não existe"], "Lei da reflexão."),
        Q("fql3", "A luz branca pode…", "separar-se em várias cores", ["ser só preto", "não se propagar nunca", "ser um som agudo"], "Dispersão."),
        Q("fql4", "A luz, ao contrário do som…", "propaga-se no vácuo", ["precisa sempre de ar", "não faz sombra", "não reflete"], "Diferença pedida."),
        Q("fql5", "A normal é a linha…", "perpendicular à superfície, para medir os ângulos", ["a média dos fãs", "o verso", "o eixo dos euros"], "Geometria da reflexão."),
        Q("fql6", "Um arco-íris mostra…", "dispersão nas gotas", ["eco", "precipitação química", "um ião"], "Luz branca separada.")
      ] }),
    topic({ id: "fq-vel", subject: "fq", title: "Velocidade da reação", ae: "FQ: fatores que mudam a rapidez.",
      discover: "Um comprimido efervescente em água quente acaba mais depressa do que em água fria. Partido em bocados, também.",
      translate: "Sobem a rapidez, em muitos casos: temperatura, concentração, superfície de contacto e um catalisador.",
      sort: { prompt: "Costuma acelerar a reação?", zones: [{ id: "s", label: "Acelera" }, { id: "n", label: "Não é este fator" }],
        pieces: [
          { id: "a", label: "Subir a temperatura.", correct: "s" },
          { id: "b", label: "Partir o sólido em bocados menores.", correct: "s" },
          { id: "c", label: "Pôr o copo mais longe do microfone.", correct: "n" },
          { id: "d", label: "Juntar um catalisador.", correct: "s" }
        ] },
      questions: [
        Q("fqv1", "Subir a temperatura, em muitas reações…", "aumenta a velocidade", ["impede qualquer reação para sempre", "apaga os átomos", "vira a reação em som"], "Mais energia nos choques."),
        Q("fqv2", "Partir o sólido…", "aumenta a superfície de contacto", ["é sempre um catalisador", "baixa a temperatura a zero", "não tem relação"], "Estado de divisão."),
        Q("fqv3", "Um catalisador…", "altera a velocidade e não é o produto da reação", ["é o eco", "é sempre um ácido forte", "desaparece como único produto"], "AE."),
        Q("fqv4", "Maior concentração dos reagentes pode…", "acelerar a reação", ["apagar a massa", "mudar o pH para verso", "parar a luz"], "Mais partículas a chocar."),
        Q("fqv5", "Velocidade da reação, aqui, é…", "a rapidez com que o reagente desaparece ou o produto aparece", ["o km/h do autocarro", "a altura do som", "o desconto"], "Definição do 8.º."),
        Q("fqv6", "Água fria num efervescente, comparada com água quente, costuma…", "demorar mais", ["acabar sempre primeiro", "não reagir por ser água", "criar um quadrado"], "Temperatura.")
      ] }),

    topic({ id: "hi-exp", subject: "hi", title: "A abertura ao mundo", ae: "História: motivações da expansão e Tordesilhas.",
      discover: "No século XV, Portugal olha para o mar. Há comércio, fé e a coroa. A fábrica a vapor ainda não existe.",
      translate: "Motivações: mercados (especiarias), religião, conhecimento náutico, poder do rei. Tordesilhas, 1494, reparte zonas entre Portugal e Castela. D. João II liga-se a essa política.",
      sort: { prompt: "Cabe na expansão dos séculos XV–XVI?", zones: [{ id: "s", label: "Sim" }, { id: "n", label: "É outro século" }],
        pieces: [
          { id: "a", label: "Busca de especiarias.", correct: "s" },
          { id: "b", label: "Tratado de Tordesilhas.", correct: "s" },
          { id: "c", label: "Máquina a vapor nas fábricas inglesas.", correct: "n" },
          { id: "d", label: "Constituição de 1822.", correct: "n" }
        ] },
      questions: [
        Q("hie1", "Uma motivação económica da expansão foi…", "chegar a mercados e especiarias", ["a Revolução Industrial", "a Constituição de 1822", "o comboio da Regeneração"], "Séculos XV e XVI."),
        Q("hie2", "Tordesilhas, em 1494…", "dividiu zonas entre Portugal e Castela", ["acabou com a União Ibérica", "criou a sociedade de ordens no século XVIII", "fundou a primeira fábrica"], "Tratado."),
        Q("hie3", "D. João II entra neste capítulo porque…", "a política dele se liga à partilha", ["inventou a máquina a vapor", "escreveu a Carta de 1826", "liderou a Restauração de 1640"], "Não é D. João IV."),
        Q("hie4", "Bartolomeu Dias, em 1488, liga-se a…", "dobrar o Cabo da Boa Esperança", ["à independência do Brasil", "ao terramoto de 1755", "à BBC"], "Rota para o Índico."),
        Q("hie5", "Vasco da Gama chega à Índia em…", "1498", ["1822", "1640", "1755"], "Viagem marítima."),
        Q("hie6", "A expansão não foi só comércio: a AE pede também…", "a fé e o poder régio entre as motivações", ["apenas a moda de 2020", "apenas o pH", "apenas a rima"], "Várias motivações.")
      ] }),
    topic({ id: "hi-rotas", subject: "hi", title: "Feitorias e pessoas", ae: "História: feitorias, Brasil, tráfico, missionação.",
      discover: "Um posto na costa guarda mercadoria. Noutra rota, pessoas são tratadas como carga. Isso não é um pormenor neutro.",
      translate: "Feitoria: posto de comércio. Cabral, 1500, Brasil. O tráfico de seres humanos e a escravização foram violência real da expansão. A missionação foi também colonialismo cultural.",
      sort: { prompt: "Que palavra é qual?", zones: [{ id: "f", label: "Feitoria" }, { id: "t", label: "Tráfico de pessoas" }],
        pieces: [
          { id: "a", label: "Posto de comércio na costa.", correct: "f" },
          { id: "b", label: "Pessoas capturadas e vendidas.", correct: "t" },
          { id: "c", label: "Armazém de especiarias.", correct: "f" },
          { id: "d", label: "Escravização.", correct: "t" }
        ] },
      questions: [
        Q("hir1", "Uma feitoria era…", "um posto de comércio", ["um parlamento liberal", "uma fábrica do século XIX", "um comboio"], "Entreposto."),
        Q("hir2", "Cabral chega ao Brasil em…", "1500", ["1143", "1640", "1820"], "Início do século XVI."),
        Q("hir3", "O tráfico de seres humanos na expansão foi…", "violência: pessoas foram escravizadas", ["só troca de pimenta, sem pessoas", "um invento do século XX", "turismo"], "AE, em linguagem direta e não gráfica."),
        Q("hir4", "A missionação, na leitura da AE, foi também…", "uma forma de colonialismo cultural", ["um caminho de ferro", "uma percentagem", "um estado físico"], "Imposição de religião e cultura."),
        Q("hir5", "No Brasil, as capitanias foram uma forma de…", "ocupação e administração do território", ["de escrever sonetos", "de medir o pH", "de fundar a ONU"], "Depois da chegada."),
        Q("hir6", "As rotas intercontinentais punham Portugal no centro de…", "um comércio à escala do oceano", ["a Revolução Industrial inglesa", "a série Friends", "o euro"], "Poder naval.")
      ] }),
    topic({ id: "hi-ren", subject: "hi", title: "Renascimento e Reforma", ae: "História: humanismo, manuelino, Reforma.",
      discover: "Há quem volte a olhar para a arte antiga e para o ser humano. Ao mesmo tempo, a cristandade ocidental parte-se.",
      translate: "Humanismo e Renascimento: inspiração clássica, antropocentrismo. Manuelino: várias influências e motivos do mar. Reforma e reação católica: rutura e intolerância dos dois lados, com Inquisição na Península.",
      sort: { prompt: "Que ideia é?", zones: [{ id: "h", label: "Humanismo" }, { id: "t", label: "Teocentrismo" }],
        pieces: [
          { id: "a", label: "O ser humano no centro do olhar.", correct: "h" },
          { id: "b", label: "Deus como centro de tudo.", correct: "t" },
          { id: "c", label: "Estudo dos autores clássicos.", correct: "h" },
          { id: "d", label: "O mundo explica-se só pela fé, sem esse novo olhar.", correct: "t" }
        ] },
      questions: [
        Q("hin1", "O Renascimento aproxima-se de…", "cultura clássica e do lugar do ser humano", ["da máquina a vapor", "do comboio", "da arte só do século XX"], "Humanismo."),
        Q("hin2", "O manuelino junta…", "várias influências, com motivos do mar", ["fábricas de Manchester", "apenas o barroco do século XVIII", "zero decoração, por definição"], "Tempo de D. Manuel I."),
        Q("hin3", "A Reforma protestante…", "parte a cristandade ocidental no século XVI", ["acontece no Paleolítico", "acaba com toda a religião num dia", "é uma guerra entre Portugal e o Brasil"], "Lutero e a rutura."),
        Q("hin4", "A intolerância religiosa deste período…", "aparece dos dois lados, incluindo a Inquisição na Península", ["não existiu", "foi só um estilo de pintura", "começou em 2001"], "AE."),
        Q("hin5", "Antropocentrismo põe no centro…", "o ser humano", ["só o comboio", "só a tabuada", "só o mar sem pessoas"], "Contraste com o teocentrismo."),
        Q("hin6", "Mecenato é…", "o apoio de ricos e poderosos às artes", ["um imposto do século XX", "um estado físico", "uma fração"], "Renascimento.")
      ] }),
    topic({ id: "hi-ib", subject: "hi", title: "União e Restauração", ae: "História: União Ibérica, Restauração, comércio triangular.",
      discover: "De 1580 a 1640 a coroa portuguesa está com os Filipes. Em 1640 há rutura. Noutro mapa, três continentes ligam-se por comércio e por pessoas escravizadas.",
      translate: "União Ibérica: interesses dos grupos dominantes. Restauração, 1640: esses interesses divergem da política espanhola. Comércio triangular: Europa, África e América.",
      sort: { prompt: "Que data é qual?", zones: [{ id: "u", label: "1580" }, { id: "r", label: "1640" }],
        pieces: [
          { id: "a", label: "Começa a União Ibérica.", correct: "u" },
          { id: "b", label: "Restauração, D. João IV.", correct: "r" },
          { id: "c", label: "Coroa dos Filipes.", correct: "u" },
          { id: "d", label: "Fim da união das coroas.", correct: "r" }
        ] },
      questions: [
        Q("hii1", "A União Ibérica resultou de…", "interesses dos grupos dominantes dos dois reinos", ["da independência dos EUA", "da Revolução Francesa", "da chegada ao Brasil em 1500"], "1580–1640."),
        Q("hii2", "A Restauração de 1640 explica-se por…", "divergência face à política imperial espanhola", ["Napoleão no mesmo dia", "a máquina a vapor", "Tordesilhas"], "D. João IV."),
        Q("hii3", "O comércio triangular ligava…", "Europa, África e América", ["só Lisboa e Porto", "a Lua e o Sol", "três bairros de uma cidade"], "Conceito do período."),
        Q("hii4", "Mare liberum defende…", "mares mais abertos à navegação", ["que o mar é só de um rei, que é o mare clausum", "o caminho de ferro", "o pH"], "Contraste com o mare clausum."),
        Q("hii5", "1640 não é…", "a viagem de Vasco da Gama", ["a Restauração", "o fim da União Ibérica", "o século XVII"], "Não misturar datas."),
        Q("hii6", "Na ponta africana desse comércio havia…", "pessoas escravizadas, não só mercadorias", ["apenas cortiça", "apenas teatro", "apenas gelo"], "AE: tráfico.")
      ] }),
    topic({ id: "hi-1755", subject: "hi", title: "Pombal e o terramoto", ae: "História: Antigo Regime e pombalismo.",
      discover: "Em 1755 Lisboa cai. A reconstrução desenha ruas novas e mostra quem manda.",
      translate: "Antigo Regime: sociedade de ordens e absolutismo. O terramoto e a Baixa pombalina ligam-se ao Marquês de Pombal e ao poder absoluto no urbanismo, com ideias das Luzes.",
      sort: { prompt: "Que época?", zones: [{ id: "a", label: "Século XVIII" }, { id: "b", label: "Século XV" }],
        pieces: [
          { id: "a", label: "Terramoto de Lisboa.", correct: "a" },
          { id: "b", label: "Marquês de Pombal.", correct: "a" },
          { id: "c", label: "Vasco da Gama na Índia.", correct: "b" },
          { id: "d", label: "Tordesilhas.", correct: "b" }
        ] },
      questions: [
        Q("hip1", "O terramoto de Lisboa foi em…", "1755", ["1498", "1640", "1820"], "Data estável."),
        Q("hip2", "A reconstrução da Baixa liga-se a…", "Pombal e ao poder do rei no desenho da cidade", ["a Vasco da Gama", "à série Friends", "ao euro"], "Urbanismo pombalino."),
        Q("hip3", "Sociedade de ordens quer dizer…", "clero, nobreza e povo, com direitos desiguais", ["três partidos de hoje", "três estados físicos", "três amigos"], "Antigo Regime."),
        Q("hip4", "Absolutismo concentra o poder em…", "o rei", ["uma assembleia eleita por todos", "um sindicato", "uma redação de jornal"], "Século XVIII."),
        Q("hip5", "As Luzes valorizam…", "razão e crítica", ["só o teocentrismo medieval", "a máquina a vapor como único tema", "o silêncio"], "Iluminismo."),
        Q("hip6", "Mercantilismo, neste capítulo, liga-se a…", "o Estado a orientar o comércio", ["a fotossíntese", "a rima", "o pH"], "Antigo Regime.")
      ] }),
    topic({ id: "hi-lib", subject: "hi", title: "Revoluções liberais", ae: "História: independência dos EUA, Revolução Francesa, 1820 e Brasil.",
      discover: "Há quem recuse o rei absoluto e os privilégios de nascença. Nem toda a gente entra logo na palavra cidadão.",
      translate: "EUA, 1776. França, 1789: fim de privilégios feudais e cidadania com limites. Portugal, 1820. Constituição, 1822. Brasil independente, 1822, nesse contexto.",
      sort: { prompt: "Que rutura?", zones: [{ id: "f", label: "França, 1789" }, { id: "p", label: "Portugal, 1820" }],
        pieces: [
          { id: "a", label: "Queda dos privilégios feudais.", correct: "f" },
          { id: "b", label: "Revolução liberal portuguesa.", correct: "p" },
          { id: "c", label: "Ideia de cidadão, ainda com exclusões.", correct: "f" },
          { id: "d", label: "Constituição de 1822.", correct: "p" }
        ] },
      questions: [
        Q("hil1", "A independência dos EUA começa, como data simbólica, em…", "1776", ["1492", "1755", "1910"], "AE: primeiro processo deste tipo face a uma metrópole europeia, na formulação escolar."),
        Q("hil2", "Na Revolução Francesa acaba…", "o privilégio feudal, e nasce a ideia de cidadão com limites", ["a viagem à Índia", "Tordesilhas", "o manuelino"], "1789. Nem todos ficaram incluídos."),
        Q("hil3", "A revolução liberal portuguesa é em…", "1820", ["1640", "1385", "1974"], "Século XIX."),
        Q("hil4", "A Constituição portuguesa de 1822 e a independência do Brasil…", "acontecem no mesmo ano, em processos ligados", ["são o mesmo decreto", "são anteriores a Vasco da Gama", "são de 1755"], "1822."),
        Q("hil5", "Carta Constitucional de 1826 é…", "outro texto político, mais tarde do que 1822", ["o Tratado de Tordesilhas", "um álbum", "um mapa de climas"], "Não misturar com a Constituição de 1822."),
        Q("hil6", "Liberalismo, aqui, opõe-se a…", "absolutismo e privilégio de nascimento", ["à água líquida", "à média", "ao verso"], "Ideia política.")
      ] }),
    topic({ id: "hi-ind", subject: "hi", title: "Fábricas e Regeneração", ae: "História: Revolução Industrial, operariado, Regeneração.",
      discover: "O trabalho sai da oficina familiar e entra na fábrica, primeiro na Grã-Bretanha. Em Portugal, mais tarde, há estradas e comboios.",
      translate: "Revolução Industrial: máquinas, êxodo rural, enclosure, maquinofatura. Condições duras e movimento operário. Regeneração: obras públicas, fontismo. A AE liga também o trabalho forçado nas colónias às políticas do século XIX.",
      sort: { prompt: "Inglaterra industrial ou Portugal da Regeneração?", zones: [{ id: "i", label: "Revolução Industrial" }, { id: "r", label: "Regeneração" }],
        pieces: [
          { id: "a", label: "Fábricas e máquinas a vapor.", correct: "i" },
          { id: "b", label: "Êxodo dos campos para a cidade industrial.", correct: "i" },
          { id: "c", label: "Fontes e caminhos de ferro em Portugal.", correct: "r" },
          { id: "d", label: "Obras públicas da segunda metade do século XIX português.", correct: "r" }
        ] },
      questions: [
        Q("hid1", "A Revolução Industrial arranca com…", "máquinas e fábricas, primeiro na Grã-Bretanha", ["as naus do século XV", "o manuelino", "a União Ibérica"], "Séculos XVIII–XIX."),
        Q("hid2", "Êxodo rural é…", "saída dos campos para as cidades", ["férias de um dia", "um ciclo da água", "uma rima"], "Demografia da industrialização."),
        Q("hid3", "As condições das fábricas ajudam a explicar…", "o movimento operário", ["Tordesilhas", "o Cabo da Boa Esperança", "os Jerónimos"], "Sindicatos e ideias socialistas."),
        Q("hid4", "A Regeneração em Portugal ficou ligada a…", "estradas e caminhos de ferro", ["a Restauração de 1640", "1143", "as capitanias"], "Fontismo."),
        Q("hid5", "Maquinofatura é…", "produzir com máquinas, não só à mão", ["escrever à mão um poema", "um tratado de 1494", "um estado físico"], "Contraste com a manufatura antiga."),
        Q("hid6", "Os primeiros movimentos feministas do século XIX ligam-se, na AE, a…", "um mundo industrial que também excluía as mulheres", ["ao estilo manuelino", "a Tordesilhas", "ao terramoto como única causa"], "AE do século XIX.")
      ] }),

    topic({ id: "ge-demo", subject: "ge", title: "Contar pessoas", ae: "Geografia: indicadores demográficos.",
      discover: "Não basta dizer «há muita gente». Há nascimentos, mortes e uma conta por cada mil habitantes.",
      translate: "Natalidade e mortalidade: por mil, num ano. Crescimento natural = natalidade − mortalidade. O recenseamento fotografa a população.",
      sort: { prompt: "Que indicador?", zones: [{ id: "n", label: "Natalidade" }, { id: "m", label: "Mortalidade" }],
        pieces: [
          { id: "a", label: "Nascimentos por mil habitantes.", correct: "n" },
          { id: "b", label: "Mortes por mil habitantes.", correct: "m" },
          { id: "c", label: "Bebés nascidos num ano, à escala.", correct: "n" },
          { id: "d", label: "Óbitos num ano, à escala.", correct: "m" }
        ] },
      questions: [
        Q("ged1", "A taxa de natalidade indica…", "nascimentos por cada mil habitantes, num ano", ["o preço dos bilhetes", "a altura das serras", "o número de fábricas apenas"], "Permilagem."),
        Q("ged2", "Crescimento natural =", "natalidade menos mortalidade", ["emigração mais montanhas", "área a dividir pela chuva", "só as cidades"], "Ainda sem migrações."),
        Q("ged3", "Se a natalidade é maior do que a mortalidade, o crescimento natural é…", "positivo", ["sempre negativo", "zero por definição", "um mapa"], "Mais nascimentos do que mortes."),
        Q("ged4", "Um recenseamento serve para…", "conhecer o número e as características da população", ["medir o som", "definir o pH", "substituir todos os mapas"], "Censos."),
        Q("ged5", "O crescimento efetivo junta o natural e…", "o saldo migratório", ["a rima", "o manuelino", "o pH"], "Entram e saem pessoas."),
        Q("ged6", "Por mil quer dizer…", "em cada grupo de 1000 habitantes", ["em cada euro", "em cada metro", "em cada verso"], "Escala do indicador.")
      ] }),
    topic({ id: "ge-onde", subject: "ge", title: "Onde as pessoas ficam", ae: "Geografia: distribuição, litoralização, densidade.",
      discover: "Em Portugal há mais gente junto ao mar do que em muitos interiores. Um mapa de pontos não é uniforme.",
      translate: "Litoralização: concentração na costa. Vazio humano: quase ninguém. Densidade = habitantes ÷ área.",
      sort: { prompt: "Costa ou vazio?", zones: [{ id: "l", label: "Mais gente" }, { id: "v", label: "Vazio humano" }],
        pieces: [
          { id: "a", label: "Faixa litoral portuguesa.", correct: "l" },
          { id: "b", label: "Deserto muito seco.", correct: "v" },
          { id: "c", label: "Grande cidade costeira.", correct: "l" },
          { id: "d", label: "Região gelada sem povoamento.", correct: "v" }
        ] },
      questions: [
        Q("geo1", "Litoralização em Portugal significa…", "mais gente junto à costa do que no interior", ["toda a gente nos Açores apenas", "ninguém nas cidades", "repartição perfeitamente igual"], "Padrão do país."),
        Q("geo2", "Um vazio humano é…", "uma área com muito poucas pessoas", ["uma cidade de um milhão", "uma fábrica", "um comboio"], "Oposto de um foco populacional."),
        Q("geo3", "Densidade populacional =", "habitantes a dividir pela área", ["natalidade menos área", "só turistas de um dia", "rios vezes estradas"], "Habitantes por km²."),
        Q("geo4", "Densidade alta não é o mesmo que…", "população absoluta alta, porque a área muda o resultado", ["um mapa", "um país", "uma cidade possível"], "Depende da área."),
        Q("geo5", "Um foco populacional é…", "um lugar onde se concentra muita gente", ["um deserto", "um verso", "um átomo"], "Leitura do mapa."),
        Q("geo6", "A escala do mapa muda…", "o pormenor que consegues ver", ["o número real de pessoas", "a natalidade", "o pH"], "AE: mapas de escalas diferentes.")
      ] }),
    topic({ id: "ge-mig", subject: "ge", title: "Migrações", ae: "Geografia: emigração, imigração, saldo, êxodo rural.",
      discover: "Umas pessoas saem do país. Outras entram. O campo também esvazia para a cidade.",
      translate: "Emigração: saída. Imigração: entrada. Saldo migratório = imigrantes − emigrantes. Êxodo rural: campo para cidade.",
      sort: { prompt: "Sair ou entrar?", zones: [{ id: "e", label: "Emigração" }, { id: "i", label: "Imigração" }],
        pieces: [
          { id: "a", label: "Uma pessoa deixa o seu país.", correct: "e" },
          { id: "b", label: "Uma pessoa passa a viver num país novo.", correct: "i" },
          { id: "c", label: "Saída.", correct: "e" },
          { id: "d", label: "Entrada.", correct: "i" }
        ] },
      questions: [
        Q("gem1", "Emigração é…", "sair do país para viver noutro", ["nascer", "mudar de cadeira", "a taxa de mortalidade"], "Saída."),
        Q("gem2", "Quem emigra de Portugal é, no país de chegada…", "imigrante", ["turista de uma hora por definição", "um rio", "um fator abiótico"], "O mesmo movimento, dois nomes."),
        Q("gem3", "Saldo migratório positivo quer dizer…", "entram mais pessoas do que as que saem", ["nascem menos bebés", "a área do país aumenta", "chove"], "Imigrantes − emigrantes."),
        Q("gem4", "Êxodo rural é…", "a saída dos campos para as cidades", ["férias na praia", "o ciclo da água", "uma reação química"], "Campo → cidade."),
        Q("gem5", "Um refugiado foge sobretudo por…", "perigo, guerra ou perseguição", ["férias", "um concerto", "uma saldos de loja"], "Migração forçada. AE: riscos e fluxos."),
        Q("gem6", "Movimento pendular é…", "ir e voltar no mesmo dia, como casa–trabalho", ["mudar de país para sempre", "nascer", "emigrar sem regresso"], "Não é migração definitiva.")
      ] }),
    topic({ id: "ge-cid", subject: "ge", title: "Cidades", ae: "Geografia: funções urbanas, problemas, taxa de urbanização.",
      discover: "Uma cidade não faz só uma coisa. Há sítios para morar, vender, cuidar e produzir. O crescimento também traz trânsito e casas caras.",
      translate: "Funções: habitação, comércio, serviços, indústria, cultura. Planta funcional mostra essas zonas. Taxa de urbanização: percentagem de gente que vive em cidades.",
      sort: { prompt: "Função da cidade?", zones: [{ id: "h", label: "Habitar" }, { id: "c", label: "Comércio" }],
        pieces: [
          { id: "a", label: "Prédios de casas.", correct: "h" },
          { id: "b", label: "Lojas e mercado.", correct: "c" },
          { id: "c", label: "Bairro residencial.", correct: "h" },
          { id: "d", label: "Rua de comércio.", correct: "c" }
        ] },
      questions: [
        Q("gec1", "Uma função urbana pode ser…", "comercial, habitacional ou cultural", ["a cor do mapa apenas", "o nome de um rei", "a fórmula da água"], "A cidade faz várias coisas."),
        Q("gec2", "Um problema urbano frequente é…", "trânsito, casa cara ou falta de verde", ["excesso de vazio no deserto, por definição de cidade", "a ausência total de pessoas", "a natalidade do século XV"], "Crescimento mal planeado."),
        Q("gec3", "Taxa de urbanização é…", "a percentagem de população que vive em cidades", ["a velocidade do comboio", "o pH da chuva", "o número de rios"], "Não é a área em km²."),
        Q("gec4", "Uma planta funcional mostra…", "zonas da cidade segundo o que lá se faz", ["só a altitude", "só a rima", "só o átomo"], "AE."),
        Q("gec5", "Suburbanização é crescimento…", "à volta da cidade central", ["no fundo do oceano", "só em aldeias isoladas sem ligação", "no núcleo de ferro"], "Periferia."),
        Q("gec6", "Qualidade de vida na cidade piora quando…", "faltam casas dignas, transporte ou espaços verdes", ["há um mapa", "há um nome de rua", "há habitantes"], "AE: problemas urbanos.")
      ] }),
    topic({ id: "ge-eco", subject: "ge", title: "Setores e turismo", ae: "Geografia: setores, montado, turismo sustentável.",
      discover: "Há quem cultive, quem transforme e quem sirva. O montado alentejano junta sobreiro, pastagem e agricultura no mesmo terreno.",
      translate: "Primário: natureza (agricultura, pesca, floresta, extração). Secundário: indústria. Terciário: serviços e comércio. Turismo sustentável respeita o lugar e quem lá mora.",
      sort: { prompt: "Que setor?", zones: [{ id: "p", label: "Primário" }, { id: "t", label: "Terciário" }],
        pieces: [
          { id: "a", label: "Pesca.", correct: "p" },
          { id: "b", label: "Um hotel.", correct: "t" },
          { id: "c", label: "Um sobreiral tratado.", correct: "p" },
          { id: "d", label: "Uma loja.", correct: "t" }
        ] },
      questions: [
        Q("gee1", "Agricultura e pesca são setor…", "primário", ["secundário", "terciário", "um género literário"], "Recolher da natureza."),
        Q("gee2", "Uma fábrica de sumos é setor…", "secundário", ["primário", "só terciário", "nenhum"], "Transforma a matéria."),
        Q("gee3", "O montado é estudado porque…", "é um uso mais sustentável do sobreiro e da azinheira, sobretudo no Alentejo", ["é uma cordilheira de gelo", "é uma capital", "é uma migração"], "AE."),
        Q("gee4", "Turismo sustentável procura…", "receber visitas sem destruir o lugar nem a vida local", ["encher sem limite", "apagar a cultura local", "substituir os habitantes"], "Medida."),
        Q("gee5", "Serviços, como saúde e escolas, são setor…", "terciário", ["primário", "secundário apenas", "geosfera"], "Não produzem um objeto como a fábrica."),
        Q("gee6", "Um recurso não renovável…", "não se repõe à escala de uma vida humana", ["chove todos os dias", "é o vento", "é a luz do Sol"], "Contraste com o renovável.")
      ] }),
    topic({ id: "ge-trans", subject: "ge", title: "Perto não é só quilómetros", ae: "Geografia: distância absoluta, relativa e acessibilidade.",
      discover: "Dois sítios a 10 km podem estar longe se o autocarro demora uma hora ou custa muito.",
      translate: "Distância absoluta: quilómetros. Distância relativa: tempo ou custo. Acessibilidade: facilidade de chegar. O modo de transporte escolhe-se pelo fim da viagem.",
      sort: { prompt: "Que distância?", zones: [{ id: "a", label: "Absoluta" }, { id: "r", label: "Relativa" }],
        pieces: [
          { id: "a", label: "12 km no mapa.", correct: "a" },
          { id: "b", label: "40 minutos de autocarro.", correct: "r" },
          { id: "c", label: "3 km em linha.", correct: "a" },
          { id: "d", label: "O bilhete custa 15 €.", correct: "r" }
        ] },
      questions: [
        Q("get1", "Distância absoluta é…", "os quilómetros entre dois lugares", ["o preço do bilhete", "o tempo de espera", "o número de fãs"], "Medida no mapa."),
        Q("get2", "Dois sítios a 10 km podem estar «longe» se…", "o caminho demora muito ou custa muito", ["estão no mesmo mapa", "têm o mesmo nome", "a natalidade é alta"], "Distância relativa."),
        Q("get3", "Acessibilidade é…", "a facilidade de chegar a um lugar", ["a altura da serra apenas", "a rima", "o pH"], "Redes e meios."),
        Q("get4", "Para atravessar o centro, muitas vezes faz sentido…", "metro, autocarro ou caminhar, conforme tempo e custo", ["um avião intercontinental", "um navio de carga", "ignorar o destino"], "AE: escolher o modo."),
        Q("get5", "Uma rede de transportes liga…", "lugares por estradas, carris ou rotas", ["só átomos", "só versos", "só frações"], "Geografia das redes."),
        Q("get6", "Teletrabalho muda a distância relativa porque…", "algumas viagens deixam de ser precisas", ["encurta os quilómetros do mapa", "apaga as cidades", "muda a natalidade por definição"], "AE: telecomunicações.")
      ] })
  ];

  function bySubject(id) {
    return TOPICS.filter(function (t) { return t.subject === id; });
  }
  function byId(id) {
    for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i].id === id) return TOPICS[i];
    return null;
  }

  root.TourSubjects = { TOPICS: TOPICS, bySubject: bySubject, byId: byId };
})(typeof window !== "undefined" ? window : globalThis);
