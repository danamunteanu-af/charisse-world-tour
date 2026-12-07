/* Subject lessons use the same six stages as maths.
   Banks are generated from checked patterns so each situation has its own id. */
(function (root) {
  "use strict";

  function concept(o) { return o; }
  function combos(list, k, limit) {
    var out = [];
    function rec(start, acc) {
      if (out.length >= limit) return;
      if (acc.length === k) { out.push(acc.slice()); return; }
      for (var i = start; i < list.length; i++) {
        acc.push(list[i]);
        rec(i + 1, acc);
        acc.pop();
      }
    }
    rec(0, []);
    return out;
  }

  var CONCEPTS = [
    concept({ id: "pt-facto", subject: "pt", year: 8, lab: "sort", prereq: [], title: "Facto ou opinião", strand: "Oralidade",
      ae: "Distinguir facto de opinião e reconhecer um argumento.",
      discover: "No camarim há frases coladas no espelho. Umas dão para verificar. Outras são gosto. Ainda não usamos a palavra opinião.",
      why: "Um facto confirma-se. Uma opinião é um juízo: outra pessoa pode pensar o contrário sem nenhum dos dois estar a contar mal.",
      translate: "Facto: verifica-se. Opinião: juízo. Um argumento junta uma ideia a uma prova ou a um exemplo.",
      explains: ["Pergunta: dá para ir confirmar?", "Palavras como melhor, devia e para mim costumam marcar juízo.", "Um número ou uma hora, sozinhos, ainda não são uma opinião."] }),
    concept({ id: "pt-genero", subject: "pt", year: 8, lab: "sort", prereq: ["pt-facto"], title: "Que texto é este?", strand: "Leitura",
      ae: "Diário, entrevista, comentário e texto dramático.",
      discover: "Quatro papéis caíram da pasta. Um tem data e o dia de quem escreve. Outro tem perguntas. Outro defende uma posição. Outro manda a luz.",
      why: "O género vê-se na forma: quem fala, se há perguntas, se há uma posição, se há indicações de palco.",
      translate: "Diário: data e voz pessoal. Entrevista: perguntas e respostas. Comentário: posição com razões. Teatro: falas e didascálias.",
      explains: ["Procura a data e o «eu» para o diário.", "Se há P e R, é entrevista.", "O parêntesis que acende a luz não é uma fala."] }),
    concept({ id: "pt-poema", subject: "pt", year: 8, lab: "order", prereq: ["pt-genero"], title: "Montar a estrofe", strand: "Educação literária",
      ae: "Estrofe, verso, rima e antítese.",
      discover: "Os versos de uma quadra original desarrumaram-se. A rima é o som do fim. Ainda não medimos sílabas.",
      why: "Um verso é uma linha. Uma estrofe é o grupo. A rima emparelha fins. A antítese põe ideias contrárias uma contra a outra.",
      translate: "Verso, estrofe, rima, antítese. A antítese constrói sentido pelo contraste, não pela rima.",
      explains: ["Lê os fins em voz alta.", "Medo contra vontade é contraste, não rima.", "Quatro linhas juntas são uma quadra."] }),
    concept({ id: "pt-teatro", subject: "pt", year: 8, lab: "order", prereq: ["pt-poema"], title: "Montar a cena", strand: "Texto dramático",
      ae: "Ato, cena, fala e indicação cénica.",
      discover: "A cena está em tiras. Uma diz o ato. Outra acende a luz. Outra é a frase da personagem.",
      why: "O ato é a parte grande. A cena é o momento. A didascália diz como se faz. A fala é o que a personagem diz.",
      translate: "Ordem útil: ato, cena, didascália, fala. O parêntesis não se diz em voz de personagem.",
      explains: ["O que está entre parêntesis é para quem encena.", "O nome antes do travessão marca quem fala.", "A cena cabe dentro do ato."] }),
    concept({ id: "pt-escrita", subject: "pt", year: 8, lab: "order", prereq: ["pt-genero"], title: "Pergunta, resposta, posição", strand: "Escrita",
      ae: "Entrevista, comentário e citação.",
      discover: "Vais escrever sobre o ensaio. Primeiro ouves alguém. Depois dizes o que pensas. Se usas a frase dela, fica o nome.",
      why: "A entrevista recolhe. O comentário toma posição com razões. Citar sem nome apaga a outra pessoa.",
      translate: "Entrevista: pergunta e resposta. Comentário: posição + porque. Citação: quem disse.",
      explains: ["Sem «porque», a opinião fica solta.", "A fonte é o nome de quem falou.", "Planificar é ordenar antes de escrever."] }),
    concept({ id: "pt-conj", subject: "pt", year: 8, lab: "sort", prereq: ["pt-escrita"], title: "Mais do que, embora, tão que", strand: "Gramática",
      ae: "AE de 2018: conjunções comparativas, consecutivas e concessivas. Oração completiva. Conjuntivo.",
      discover: "Umas frases comparam. Outras dizem «mesmo assim». Outras dizem o resultado. E há as que contam o que alguém disse.",
      why: "«Mais… do que» e «tão… como» comparam. «Embora» concede e pede conjuntivo. «Tão… que» é a consequência. «Disse que» é a oração completiva.",
      translate: "Comparativa: mais do que, tão como. Concessiva: embora, ainda que. Consecutiva: tão… que. Completiva: que, depois de dizer ou achar.",
      explains: ["Comparar não é dizer o objetivo.", "Embora + esteja, não embora + está.", "Tão cansada que parou: a segunda parte é o resultado."] }),
    concept({ id: "pt-obliquo", subject: "pt", year: 8, lab: "sort", prereq: ["pt-conj"], title: "Acham a canção bonita", strand: "Gramática",
      ae: "AE de 2018: predicativo do complemento direto, oração completiva e quantificador.",
      discover: "«Acham a canção» fica incompleto no juízo. «Bonita» diz como acham a canção. «Dizer» pede o que foi dito.",
      why: "O predicativo do complemento direto qualifica o complemento direto: acham a canção bonita. A oração completiva completa verbos como dizer e achar que. Quantificadores dizem a quantidade: todos, muitos, alguns, nenhum.",
      translate: "bonita, em «acham a canção bonita», é predicativo do complemento direto. Disse que… = oração substantiva completiva. Todos e alguns = quantificadores.",
      explains: ["Bonita não é o complemento direto. A canção é.", "Tira «bonita» e o juízo desaparece.", "Todos não é uma conjunção."] }),
    concept({ id: "pt-varia", subject: "pt", year: 8, lab: "sort", prereq: ["pt-obliquo"], title: "Como se fala, onde se fala", strand: "Variação",
      ae: "Variação social da língua portuguesa.",
      discover: "No palco formal dizes «está». No camarim, com a banda, podes dizer «tá». Nenhuma das duas é um erro de pessoa: muda a situação.",
      why: "A língua varia com o grupo e com a formalidade. O padrão cabe numa entrevista da escola. A forma próxima cabe entre amigos. As duas existem.",
      translate: "Variação social: a mesma língua, usos diferentes conforme quem ouve. Não é «português errado» só por ser informal.",
      explains: ["Pergunta quem está a ouvir.", "Uma entrevista pede a forma mais cuidada.", "«Tá» e «está» referem o mesmo, em situações diferentes."] }),

    concept({ id: "en-aspect", subject: "en", year: 8, lab: "sort", prereq: [], title: "Seen it, or saw it on Friday?", strand: "B1+ / B2 · aspect",
      ae: "Inglês no topo do B1 e no B2: present perfect e past simple em filmes e canções.",
      discover: "Two lines from a conversation after a film. One has a finished day. The other talks about life up to now. You sort them before anyone names the tense.",
      why: "Past simple pins the action to a finished time. Present perfect links it to now: experience, result, or a time that is still open. The time word chooses the form.",
      translate: "I saw it on Friday. I have seen it three times. Since and for often travel with the perfect. Yesterday and last night travel with the past.",
      explains: ["Look for the time word first.", "If you can answer «when exactly?», the past simple is usually waiting.", "Have/has + past participle keeps the door open to now."] }),
    concept({ id: "en-if", subject: "en", year: 8, lab: "order", prereq: ["en-aspect"], title: "If the chorus changed", strand: "B2 · conditionals",
      ae: "Condicionais 1 e 2 em diálogos e letras originais.",
      discover: "A real plan and an imagined plan do not use the same verb. You assemble the sentence before you see the rule.",
      why: "First conditional: a real future possibility, if + present, will + verb. Second: an imagined present, if + past, would + verb. Would does not mean the past here.",
      translate: "If it rains, we will move the encore inside. If I knew the bridge, I would sing it tonight.",
      explains: ["Will belongs to the real future.", "Would belongs to the imagined one.", "The if-clause can come second, but the verb pattern stays."] }),
    concept({ id: "en-passive", subject: "en", year: 8, lab: "order", prereq: ["en-if"], title: "Who did it, in a review", strand: "B2 · passive",
      ae: "Passiva no presente e no passado, em críticas de filmes e canções.",
      discover: "A review cares about the song, not always about the name of the writer. You rebuild the sentence so the song comes first.",
      why: "The passive puts the receiver first: be + past participle. The person can follow with by, or stay unnamed.",
      translate: "She wrote the song. The song was written by her. The chorus is sung in English.",
      explains: ["Find the object of the active sentence. It becomes the subject.", "Was/were + past participle is the past passive.", "By is optional. The sentence can stop before it."] }),
    concept({ id: "en-relative", subject: "en", year: 8, lab: "order", prereq: ["en-passive"], title: "The singer who…", strand: "B2 · relative clauses",
      ae: "Orações relativas com who, which, whose e where.",
      discover: "You want to point at one person in a crowded film. A relative clause sticks the extra information to the noun.",
      why: "Who is for people. Which is for things. Whose shows possession. Where is for places. That can often replace who or which in defining clauses.",
      translate: "The drummer who opened the show is on the left. The city where they filmed it is small. The singer whose jacket is gold wrote the bridge.",
      explains: ["Ask: person, thing, owner, or place?", "Whose is not who's.", "The clause sits right after the noun it describes."] }),
    concept({ id: "en-reported", subject: "en", year: 8, lab: "order", prereq: ["en-relative"], title: "She said the encore was long", strand: "B2 · reported speech",
      ae: "Discurso indireto em relatos de entrevistas.",
      discover: "You tell a friend what the singer said after the show. The words move one step back in time.",
      why: "When the reporting verb is in the past, present often becomes past, and will often becomes would. Pronouns change to match the new speaker.",
      translate: "«I am tired.» → She said she was tired. «We will play it again.» → They said they would play it again.",
      explains: ["Start from the original sentence.", "Am/is/are often become was/were.", "Will often becomes would."] }),
    concept({ id: "en-modals", subject: "en", year: 8, lab: "sort", prereq: ["en-reported"], title: "Must, might, can't", strand: "B2 · deduction",
      ae: "Modais de dedução a partir de uma cena de filme.",
      discover: "The stage is dark and the drum kit is gone. You do not know the fact. You say how sure you are.",
      why: "Must: you are sure it is true. Can't: you are sure it is not. Might: it is possible. These are deductions, not the past of must as obligation.",
      translate: "She must be backstage. She can't be in the front row; I can see every seat. She might sing the old chorus.",
      explains: ["Sure yes: must. Sure no: can't. Not sure: might.", "Can't here means impossible, not only forbidden.", "Look at the evidence in the scene."] }),
    concept({ id: "en-vocab", subject: "en", year: 8, lab: "order", prereq: ["en-modals"], title: "The precise word", strand: "B2 · vocabulary",
      ae: "Vocabulário de filmes, música e opinião: colocações e pares que se confundem.",
      discover: "Two words look like neighbours. Only one fits the sentence about the film or the song. You place the line so it sounds like a real review.",
      why: "Fluency is choosing the word the situation expects: affect/effect, say/tell, borrow/lend, sensible/sensitive, actually/currently.",
      translate: "The film affected her. The effect was silence. She told me the title. She said the title quietly. Actually means in fact. Currently means now.",
      explains: ["Tell needs a person. Say does not.", "Lend is give for a while. Borrow is take for a while.", "Sensitive is about feelings. Sensible is about good judgment."] }),
    concept({ id: "en-review", subject: "en", year: 8, lab: "order", prereq: ["en-vocab"], title: "A short review", strand: "B2 · writing",
      ae: "Escrever uma crítica curta com although, however e so…that.",
      discover: "A review is four moves: what it is, what worked, a contrast, and a last line. You put the moves in an order a reader can follow.",
      why: "Although and however hold a contrast. So… that shows a result. A review without a reason is only a star rating.",
      translate: "Although the ending is abrupt, the songs carry the film. The chorus is so direct that the room sings it.",
      explains: ["Contrast first or second, but keep both sides.", "So + adjective + that + result.", "However usually starts a new sentence."] }),

    concept({ id: "cn-vida", subject: "cn", year: 8, lab: "sort", prereq: [], title: "O que a vida pede", strand: "Terra com vida",
      ae: "Condições da Terra que permitiram a vida.",
      discover: "Antes dos nomes, separa o que um ser vivo consegue usar do que o tornaria impossível.",
      why: "Água líquida, temperatura em que essa água existe, atmosfera e energia sustentam a vida que conhecemos.",
      translate: "Condições: água líquida, temperatura adequada, atmosfera, energia solar à superfície.",
      explains: ["200 °C permanentes não deixam água líquida.", "Sem atmosfera não há o mesmo abrigo.", "A energia da superfície vem sobretudo do Sol."] }),
    concept({ id: "cn-estufa", subject: "cn", year: 8, lab: "order", prereq: ["cn-vida"], title: "O calor que fica", strand: "Efeito de estufa",
      ae: "Relacionar a atmosfera e o efeito de estufa.",
      discover: "O Sol chega. Parte do calor quer sair. A atmosfera segura uma parte. Se os gases aumentam, fica retido mais calor.",
      why: "O efeito de estufa natural mantém a Terra habitável. O aumento de gases como o CO₂ reforça esse aquecimento.",
      translate: "Natural e necessário, primeiro. Reforçado pelos gases, depois. Não é o mesmo que «a atmosfera desaparece».",
      explains: ["Sem o efeito natural, o planeta seria muito mais frio.", "Mais CO₂ não apaga o Sol.", "É um reforço, não um interruptor novo."] }),
    concept({ id: "cn-sub", subject: "cn", year: 8, lab: "sort", prereq: ["cn-estufa"], title: "Ar, água, rocha, vida", strand: "Subsistemas",
      ae: "Subsistemas terrestres e as suas interações.",
      discover: "Quatro grandes peças trocam materiais. Nenhuma trabalha fechada.",
      why: "Atmosfera é o ar. Hidrosfera é a água. Geosfera é a parte rochosa. Biosfera é a vida. O vapor que sai do mar e volta em chuva liga água e ar.",
      translate: "Quatro subsistemas em interação. A biosfera depende dos outros três.",
      explains: ["Bio liga-se a seres vivos.", "Hidro é água, incluindo gelo e vapor.", "Geo é rocha e interior, não a nuvem."] }),
    concept({ id: "cn-celula", subject: "cn", year: 8, lab: "sort", prereq: ["cn-sub"], title: "Montar a célula", strand: "Célula",
      ae: "Células procarióticas e eucarióticas, animais e vegetais.",
      microscope: "Experimenta com o teu microscópio, se o tiveres à mão: uma película de água de um vaso, ou a pele fina de uma cebola, com um adulto por perto. Procura células. Na água às vezes vês microrganismos minúsculos a mexer. No ecrã, as peças mostram o que o olho não separa.",
      discover: "Umas peças só aparecem na célula vegetal. Outras cabem na animal. As bactérias, microrganismos, nem têm núcleo organizado.",
      why: "Procariótica: sem núcleo organizado. Eucariótica: com núcleo. Vegetal: parede e cloroplastos. Animal: sem esses dois.",
      translate: "Núcleo = eucariótica. Cloroplastos e parede = vegetal. Membrana existe nos dois tipos eucarióticos.",
      explains: ["Cloroplasto não é uma peça animal.", "Bactéria não é uma planta só por ser pequena.", "A parede não substitui a membrana."] }),
    concept({ id: "cn-bio", subject: "cn", year: 8, lab: "sort", prereq: ["cn-celula"], title: "Quem come, quem vive junto", strand: "Relações",
      ae: "Relações intra e interespecíficas e fatores abióticos.",
      discover: "No recinto do concerto ao ar livre há luz, um falcão, um carraço e líquenes na árvore. Separa o que é ser vivo do que é meio, e o tipo de encontro.",
      why: "Abiótico não é organismo. Predação e parasitismo são entre espécies. Cooperação na mesma espécie é intraespecífica. Mutualismo beneficia os dois.",
      translate: "Predação, parasitismo, mutualismo, comensalismo, competição. Simbiose é contacto estreito e pode ser mutualismo, parasitismo ou comensalismo.",
      explains: ["Luz e temperatura não caçam.", "O carraço que se alimenta do hospedeiro é parasita.", "O líquen junta alga e fungo com benefício mútuo."] }),
    concept({ id: "cn-cadeia", subject: "cn", year: 8, lab: "order", prereq: ["cn-bio"], title: "Quem produz, quem come", strand: "Cadeias",
      ae: "Cadeias e teias alimentares.",
      discover: "A energia entra pela planta. Depois passa. No fim, os restos voltam ao meio.",
      why: "Produtores fabricam alimento. Consumidores comem. Decompositores devolvem matéria. A seta mostra quem é comido por quem, o caminho da matéria.",
      translate: "Produtor → consumidor → decompositor. A planta não é o fim da cadeia.",
      explains: ["A planta está no início porque produz.", "O decompositor não é um predador de topo.", "Sem produtores a cadeia que conhecemos não arranca."] }),
    concept({ id: "cn-ciclo", subject: "cn", year: 8, lab: "order", prereq: ["cn-cadeia"], title: "A água que volta", strand: "Ciclos",
      ae: "Ciclos da água, do carbono e do oxigénio.",
      discover: "A água do rio não desaparece. Muda de sítio e de estado e pode voltar.",
      why: "Evaporação sobe o vapor. Condensação faz gotas. Precipitação é a queda. A fotossíntese consome CO₂ e liberta O₂. A respiração liberta CO₂.",
      translate: "Água: evaporação, condensação, precipitação. Carbono e oxigénio passam pela fotossíntese e pela respiração.",
      explains: ["Precipitação aqui é chuva, não o sólido da química.", "A folha iluminada liberta oxigénio.", "O vapor não é o fim da história."] }),
    concept({ id: "cn-sust", subject: "cn", year: 8, lab: "sort", prereq: ["cn-ciclo"], title: "Procurar não é extrair", strand: "Sustentabilidade",
      ae: "AE de 2018: recursos, prospeção, exploração, áreas protegidas e resíduos.",
      discover: "Uma equipa estuda o terreno. Outra abre a mina. São momentos diferentes. Usar tudo hoje deixa o depois vazio.",
      why: "Prospeção procura. Exploração extrai. Sustentável é usar sem esgotar. A Peneda-Gerês é o parque nacional de Portugal continental. Os resíduos e a água também se gerem.",
      translate: "Prospeção ≠ exploração. Área protegida: regras para guardar a natureza.",
      explains: ["Estudar não é ainda produzir.", "Sustentável não é «não usar nada».", "Um parque de estacionamento não é uma área protegida."] }),
    concept({ id: "cn-equilibrio", subject: "cn", year: 8, lab: "sort", prereq: ["cn-sust"], title: "Depois do fogo, o que volta", strand: "Equilíbrio",
      ae: "AE de 2018: sucessão ecológica, catástrofes naturais e antrópicas, poluição e invasões.",
      discover: "Uma rocha nua começa do zero. Um terreno queimado ainda tem solo. Um sismo não é a mesma coisa que um derrame.",
      why: "Sucessão primária: não havia solo, os líquenes chegam primeiro. Sucessão secundária: o solo ficou, a vida volta mais depressa. Catástrofe natural: sismo, erupção, cheia. Catástrofe antrópica: poluição, desflorestação, incêndio posto, invasão biológica.",
      translate: "Primária ≠ secundária. Natural ≠ causada por pessoas. Invasão biológica é uma espécie que chega e desequilibra.",
      explains: ["Líquene na rocha nua é o princípio, não o fim.", "O solo que fica acelera o regresso.", "Um incêndio posto não é um sismo."] }),

    concept({ id: "fq-estados", subject: "fq", year: 8, lab: "sort", prereq: [], title: "Perto ou à solta", strand: "Modelo corpuscular",
      ae: "Sólidos, líquidos e gases pelo movimento das partículas.",
      discover: "As mesmas partículas, três jeitos. Umas quase não saem do lugar. Outras escorregam. Outras ocupam a sala toda.",
      why: "No sólido estão próximas e vibram. No líquido estão próximas e mudam de lugar. No gás estão longe e movem-se com muita liberdade. Num gás, temperatura, volume e pressão mudam uns com os outros.",
      translate: "Sólido: forma e volume próprios. Líquido: volume próprio, forma do recipiente. Gás: forma e volume do recipiente.",
      explains: ["Longe e depressa: gás.", "Forma que se aguenta sozinha: sólido.", "O líquido não é um gás só por estar num copo."] }),
    concept({ id: "fq-atomo", subject: "fq", year: 8, lab: "order", prereq: ["fq-estados"], title: "O que torna o átomo neutro", strand: "Átomo",
      ae: "AE de 2018: protões, eletrões, elemento, molécula e ião.",
      discover: "Um átomo calmo não puxa nem empurra no total. Há peças positivas e peças negativas.",
      why: "Protões são positivos. Eletrões são negativos. Neutro significa o mesmo número dos dois. O número de protões diz o elemento.",
      translate: "N.º de protões = elemento. Neutro: protões = eletrões. Neutrões não entram na carga.",
      explains: ["Conta as cargas, não o nome bonito.", "Mais eletrões do que protões: ião negativo.", "O hidrogénio neutro tem 1 e 1."] }),
    concept({ id: "fq-massa", subject: "fq", year: 8, lab: "order", prereq: ["fq-atomo"], title: "A massa não se despede", strand: "Reação",
      ae: "Rearranjo de átomos e conservação da massa.",
      discover: "Os átomos trocam de parceiros. Se o copo está aberto e sai um gás, a balança do copo desce, mas o gás não deixou de existir.",
      why: "Reação é rearranjo. No sistema fechado, a massa dos reagentes iguala a dos produtos.",
      translate: "Reagentes → produtos. Massa total constante se nada escapa. Ião: ganhou ou perdeu eletrões. Molécula: átomos ligados.",
      explains: ["Desaparecer da balança não é desaparecer do mundo.", "Fecha o sistema para ver a lei.", "Os átomos não se criam na reação."] }),
    concept({ id: "fq-ph", subject: "fq", year: 8, lab: "sort", prereq: ["fq-massa"], title: "A escala que vai do 0 ao 14", strand: "Ácido e base",
      ae: "pH, soluções ácidas, neutras e básicas.",
      discover: "Vários copos têm números. O 7 é o meio. Para um lado e para o outro o carácter muda.",
      why: "Abaixo de 7: ácido. 7: neutro. Acima de 7: básico. A escala habitual vai de 0 a 14.",
      translate: "pH 3 ácido. pH 7 neutro. pH 10 básico.",
      explains: ["7 não é «sem pH». É o neutro.", "10 não é mais ácido por ser número maior.", "O indicador muda de cor conforme o lado."] }),
    concept({ id: "fq-som", subject: "fq", year: 8, lab: "sort", prereq: ["fq-ph"], title: "Agudo não é mais alto", strand: "Som",
      ae: "Meio material, altura, intensidade e eco.",
      discover: "No ensaio, uma nota sobe e o volume sobe. São botões diferentes. No vazio, nenhum dos dois viaja.",
      why: "O som precisa de um meio. Frequência: altura, grave ou agudo. Amplitude: intensidade. Eco: reflexão que se distingue.",
      translate: "Mais frequência, mais agudo. Mais amplitude, mais intenso. Ultrassom: acima do ouvido humano, cerca de 20 000 Hz.",
      explains: ["Altura não é volume.", "Sem ar, corda ou água, a vibração não chega como som.", "O eco é o som a voltar, não uma cor."] }),
    concept({ id: "fq-luz", subject: "fq", year: 8, lab: "sort", prereq: ["fq-som"], title: "Sombra, espelho, cores", strand: "Luz",
      ae: "Propagação retilínea, reflexão e dispersão.",
      discover: "O foco faz uma sombra com borda. O espelho devolve o feixe. Um prisma abre as cores. A luz atravessa o vazio. O som não.",
      why: "Em meio homogéneo a luz segue em linha reta. No espelho plano, o ângulo de chegada iguala o de saída. A luz branca pode separar-se.",
      translate: "Reflexão: i = r. Dispersão: várias cores. Vácuo: a luz passa, o som não.",
      explains: ["Sombra nítida vem do caminho reto.", "O espelho não pinta cores novas por si.", "Não peças ao som para atravessar o vazio."] }),
    concept({ id: "fq-vel", subject: "fq", year: 8, lab: "sort", prereq: ["fq-luz"], title: "Mais depressa ou na mesma", strand: "Velocidade",
      ae: "Temperatura, concentração, superfície e catalisador.",
      discover: "Um efervescente em água quente acaba mais cedo. Partido em bocados, também. O microfone da sala não entra nesta conta.",
      why: "Temperatura, concentração, estado de divisão e catalisador mudam a rapidez com que o reagente desaparece ou o produto aparece.",
      translate: "Velocidade da reação não é km/h. É a rapidez da transformação química.",
      explains: ["Pedaços menores: mais superfície.", "Catalisador acelera e não é o produto.", "Afastar o copo do microfone não é um fator químico."] }),
    concept({ id: "fq-precip", subject: "fq", year: 8, lab: "sort", prereq: ["fq-vel"], title: "Quando aparece um sólido", strand: "Precipitação",
      ae: "Reações de precipitação e exemplos reais.",
      discover: "Duas soluções límpidas juntam-se e aparece um sólido no fundo. Noutro sítio, a chuva cai. Não é o mesmo fenómeno.",
      why: "Precipitação química forma um sólido pouco solúvel. A chuva é precipitação no ciclo da água. Estalactites, conchas e corais ligam-se, na AE, a sólidos que se formam.",
      translate: "Precipitado: sólido pouco solúvel que aparece na solução. Não é o eco nem o pH.",
      explains: ["Límpido + límpido pode dar sólido.", "Chuva não é um precipitado químico.", "Pouco solúvel quer dizer que não fica todo dissolvido."] }),

    concept({ id: "hi-linha", subject: "hi", year: 8, lab: "order", prereq: [], title: "Pôr os séculos em fila", strand: "Linha do tempo",
      ae: "Do século XV ao XIX, na ordem em que aconteceram.",
      discover: "As datas estão soltas. Antes de explicar causas, a fila do tempo tem de estar certa. O comboio não aparece antes da nau.",
      why: "A ordem impede misturar a expansão, a união das coroas, o terramoto, o liberalismo e a fábrica.",
      translate: "1494 Tordesilhas. 1498 Índia. 1500 Brasil. 1580 União. 1640 Restauração. 1755 terramoto. 1776 EUA. 1789 França. 1820 Portugal. 1822 Constituição e Brasil.",
      explains: ["Século XV é 1401–1500.", "1640 não é a viagem de Gama.", "A fábrica é depois da nau."] }),
    concept({ id: "hi-motivos", subject: "hi", year: 8, lab: "sort", prereq: ["hi-linha"], title: "Porque é que o mar se abriu", strand: "Expansão",
      ae: "Motivações da expansão e Tordesilhas.",
      discover: "Há desejos do século XV e objetos do século XIX na mesma mesa. Separa o que podia mover uma nau.",
      why: "Comércio de especiarias, fé, saber náutico e poder do rei cabem na expansão. A máquina a vapor e a Constituição de 1822 não.",
      translate: "Tordesilhas, 1494, Portugal e Castela. D. João II liga-se a essa partilha. D. João IV é 1640.",
      explains: ["Especiaria é motivo económico.", "Vapor é industrial.", "Não troques os Joões."] }),
    concept({ id: "hi-pessoas", subject: "hi", year: 8, lab: "sort", prereq: ["hi-motivos"], title: "Feitoria não é pessoa", strand: "Rotas",
      ae: "Feitorias, Brasil, tráfico e missionação.",
      discover: "Um posto guarda mercadoria. Noutra rota, pessoas são capturadas e vendidas. São factos diferentes e o segundo é violência.",
      why: "Feitoria: posto de comércio. 1500: Cabral no Brasil. O tráfico de seres humanos e a escravização foram reais. A missionação foi também colonialismo cultural.",
      translate: "Feitoria ≠ pessoa escravizada. Missionação: impor religião e cultura.",
      explains: ["Posto de comércio não é uma fábrica.", "1500 não é 1822.", "Não suavizes o tráfico até o fazer desaparecer."] }),
    concept({ id: "hi-renas", subject: "hi", year: 8, lab: "sort", prereq: ["hi-pessoas"], title: "Olhar novo, fé partida", strand: "Renascimento e Reforma",
      ae: "Humanismo, manuelino, Reforma e intolerância.",
      discover: "Umas frases põem o ser humano no centro. Outras põem só Deus. Ao lado, o mar entra na pedra dos edifícios.",
      why: "Humanismo: clássicos e antropocentrismo. Manuelino: várias influências e motivos marítimos. A Reforma parte a cristandade no século XVI, com intolerância dos dois lados.",
      translate: "Antropocentrismo ≠ teocentrismo. Mecenato: apoio às artes. Inquisição: intolerância na Península.",
      explains: ["Clássico é Grécia e Roma, não a fábrica.", "Manuelino não é barroco do século XVIII.", "Intolerância não foi de um lado só."] }),
    concept({ id: "hi-ib", subject: "hi", year: 8, lab: "order", prereq: ["hi-renas"], title: "Duas coroas, depois a rutura", strand: "Séculos XVII e XVIII",
      ae: "União Ibérica, Restauração, comércio triangular, 1755.",
      discover: "Primeiro as coroas juntam-se. Décadas depois separam-se. No meio, três continentes ligados por comércio e por pessoas.",
      why: "1580: União, interesses dos grupos dominantes. 1640: Restauração, D. João IV. Comércio triangular: Europa, África, América. 1755: terramoto e reconstrução pombalina.",
      translate: "Mare clausum fecha o mar a um poder. Mare liberum abre-o. Absolutismo: o rei concentra o poder. Sociedade de ordens: direitos desiguais.",
      explains: ["1580 antes de 1640.", "1755 é Lisboa, não a Índia de Gama.", "Triangular tem três pontas, e numa delas há pessoas."] }),
    concept({ id: "hi-lib", subject: "hi", year: 8, lab: "order", prereq: ["hi-ib"], title: "Cidadão, com limites", strand: "Liberalismo",
      ae: "EUA, França, 1820, 1822.",
      discover: "Três ruturas querem menos privilégio de nascimento. Nem toda a gente entra logo na palavra cidadão.",
      why: "1776 EUA. 1789 França: fim de privilégios feudais e cidadania com exclusões. 1820 revolução liberal portuguesa. 1822 Constituição e independência do Brasil.",
      translate: "Liberalismo opõe-se ao absolutismo. Carta de 1826 não é a Constituição de 1822.",
      explains: ["1789 não é a viagem à Índia.", "1820 e 1822 são próximos e não são o mesmo texto.", "Cidadania, neste arranque, não incluiu toda a gente."] }),
    concept({ id: "hi-ind", subject: "hi", year: 8, lab: "sort", prereq: ["hi-lib"], title: "Fábrica e carris", strand: "Século XIX",
      ae: "Revolução Industrial, operariado, Regeneração.",
      discover: "Num lado, máquinas e gente a sair do campo. No outro, estradas e comboios em Portugal, mais tarde.",
      why: "A indústria arranca na Grã-Bretanha: máquinas, enclosure, êxodo rural, maquinofatura. As condições duras ligam-se ao movimento operário. A Regeneração portuguesa é fontismo: obras públicas.",
      translate: "Êxodo rural: campo → cidade. Regeneração ≠ Restauração de 1640.",
      explains: ["Vapor não é nau.", "Fontes Pereira de Melo não é D. João IV.", "Operário e sindicato nascem deste mundo, não do manuelino."] }),

    concept({ id: "ge-nat", subject: "ge", year: 8, lab: "order", prereq: [], title: "Nascimentos menos mortes", strand: "Indicadores",
      ae: "Natalidade, mortalidade e crescimento natural.",
      discover: "Dois números por mil. Ainda não há fórmula escrita. A pergunta é qual se tira a qual.",
      why: "Crescimento natural = natalidade − mortalidade. Positivo se nascem mais do que morrem. Ainda não inclui quem entra ou sai do país.",
      translate: "‰ significa por mil habitantes num ano. O recenseamento é a contagem da população.",
      explains: ["Não somes os dois para o crescimento natural.", "Migração é outra conta.", "Por mil não é por cento."] }),
    concept({ id: "ge-dens", subject: "ge", year: 8, lab: "order", prereq: ["ge-nat"], title: "Gente a dividir pelo chão", strand: "Densidade",
      ae: "Densidade populacional e leitura de mapas.",
      discover: "Um país pequeno pode parecer cheio. Um país enorme pode ter pouca gente por quilómetro.",
      why: "Densidade = habitantes ÷ área. População absoluta alta não chega para dizer que a densidade é alta.",
      translate: "Habitantes por km². A escala do mapa muda o pormenor, não o número real de pessoas.",
      explains: ["Divide-se, não se soma.", "Área grande baixa a densidade se a gente for a mesma.", "Escala não muda a natalidade."] }),
    concept({ id: "ge-mig", subject: "ge", year: 8, lab: "order", prereq: ["ge-dens"], title: "Quem entra menos quem sai", strand: "Migrações",
      ae: "Emigração, imigração, saldo migratório, êxodo rural.",
      discover: "Umas pessoas deixam o país. Outras chegam. O saldo é a diferença, não a soma.",
      why: "Emigração é saída. Imigração é entrada. Saldo = imigrantes − emigrantes. Êxodo rural é campo para cidade. Pendular é ir e voltar no dia.",
      translate: "A mesma pessoa é emigrante no país que deixa e imigrante no país onde chega.",
      explains: ["Saída e entrada não são o mesmo nome.", "Refugiado foge de perigo, não vai a um concerto.", "Pendular não é mudar de país para sempre."] }),
    concept({ id: "ge-onde", subject: "ge", year: 8, lab: "sort", prereq: ["ge-mig"], title: "Costa e vazio", strand: "Distribuição",
      ae: "Litoralização, vazios humanos, focos populacionais.",
      discover: "O mapa de Portugal não tem pontos iguais. A costa pesa. Há sítios quase sem ninguém.",
      why: "Litoralização: mais gente na costa do que no interior. Vazio humano: muito pouca gente. Foco: concentração.",
      translate: "Densidade e mapa leem-se juntos. Litoral não significa «só ilhas».",
      explains: ["Costa é o foco, neste país.", "Deserto ou gelo podem ser vazios.", "Um milhão de pessoas não é um vazio."] }),
    concept({ id: "ge-cid", subject: "ge", year: 8, lab: "sort", prereq: ["ge-onde"], title: "O que a cidade faz", strand: "Cidades",
      ae: "Funções urbanas, problemas e taxa de urbanização.",
      discover: "Uma cidade não é só casas. Há lojas, escolas, fábricas e também trânsito e renda alta.",
      why: "Funções: habitação, comércio, serviços, indústria, cultura. Taxa de urbanização: percentagem de gente em cidades. Problemas: trânsito, habitação, falta de verde.",
      translate: "Planta funcional: zonas segundo o uso. Suburbanização: crescimento à volta do centro.",
      explains: ["Morar e vender são funções diferentes.", "Urbanização não é a área em km².", "Casa cara é um problema, não uma função."] }),
    concept({ id: "ge-set", subject: "ge", year: 8, lab: "sort", prereq: ["ge-cid"], title: "Cultivar, transformar, servir", strand: "Setores",
      ae: "Setores de atividade, montado e turismo sustentável.",
      discover: "Há quem tire da terra ou do mar, quem transforme, quem sirva. O montado junta sobreiro, pastagem e agricultura.",
      why: "Primário: natureza. Secundário: indústria. Terciário: serviços. Montado: uso mais sustentável no Alentejo. Turismo sustentável não esgota o lugar.",
      translate: "Fábrica de sumos já é secundário. Hotel é terciário. Pesca é primário.",
      explains: ["Transformar não é o mesmo que apanhar.", "Sustentável não é turismo sem limite.", "Serviço não produz o objeto como a fábrica."] }),
    concept({ id: "ge-dist", subject: "ge", year: 8, lab: "sort", prereq: ["ge-set"], title: "Perto em quilómetros, longe em horas", strand: "Transportes",
      ae: "AE de 2018: distância absoluta, distância relativa, acessibilidade e escolha do transporte.",
      discover: "Dois sítios a 10 km. O autocarro demora uma hora e custa caro. No mapa parecem perto.",
      why: "Absoluta: quilómetros. Relativa: tempo ou custo. Acessibilidade: facilidade de chegar. O modo escolhe-se pelo fim da viagem.",
      translate: "10 km não decidem sozinhos. Metro, a pé ou avião dependem da distância e do objetivo.",
      explains: ["Preço é relativo.", "Quilómetros são absolutos.", "Teletrabalho pode tornar uma viagem desnecessária, sem encurtar o mapa."] }),
    concept({ id: "ge-idade", subject: "ge", year: 8, lab: "sort", prereq: ["ge-dist"], title: "Quem envelhece, quem chega", strand: "Estrutura",
      ae: "AE de 2018: envelhecimento, rejuvenescimento, esperança de vida, refugiados e movimento pendular.",
      discover: "Uma população pode ter muitos avós ou muitos bebés. Há quem saia de manhã e volte à noite. Há quem fuja de uma guerra.",
      why: "Envelhecimento: mais gente idosa, a esperança de vida sobe. Rejuvenescimento: a base da pirâmide alarga-se. Movimento pendular: ir e voltar no mesmo dia. Refugiado: sai por perseguição ou guerra, não é o mesmo que emigrar por trabalho.",
      translate: "Esperança de vida é a média de anos. Pendular não muda o país de residência. Refugiado não é turista.",
      explains: ["Muitos bebés rejuvenescem a pirâmide.", "Ir ao trabalho e voltar não é emigração.", "Refugiado é uma proteção, não um setor de atividade."] })
  ];

  function sortItem(id, prompt, zones, pieces, easy) {
    return { id: id, easy: !!easy, prompt: prompt, zones: zones, pieces: pieces };
  }
  function orderItem(id, prompt, pieces, order, easy) {
    return { id: id, easy: !!easy, prompt: prompt, pieces: pieces, order: order };
  }

  var FACTS = [
    "O ensaio começa às 18 h.", "A sala tem 400 lugares.", "O comboio parte às 9 h.", "Lisboa fica na costa.",
    "O parque da Peneda-Gerês existe.", "A água ferve a 100 °C ao nível do mar.", "O álbum tem 12 faixas.", "A banda são 4 pessoas."
  ];
  var OPINIONS = [
    "Este casaco é o mais bonito.", "A canção devia ser mais curta.", "O solo é o mais emocionante.", "Para mim, o fim chega cedo.",
    "A sala é a mais gira da tour.", "Este filme é melhor do que o outro.", "A voz devia estar mais alta.", "O refrão é o melhor momento."
  ];
  var DIARY = ["Terça. Treinei a nota alta.", "Saí cansada e contente.", "Hoje o foco falhou e eu continuei."];
  var INTERVIEW = ["P: Quando começaste? R: Aos seis.", "Pergunta e resposta sobre o instrumento.", "P: O que mudou? R: A confiança."];
  var COMMENT = ["O ensaio devia abrir devagar, porque a sala ainda se senta.", "Discordo do fim: resolve cedo demais.", "A luz fria ajuda, porque separa o palco da plateia."];
  var DRAMA = ["(A luz acende-se.)", "CHARISSE — Hoje o sofá é plateia.", "ATO I / CENA 2"];

  var EXP = [
    "I have seen this film three times.", "She has lived here since 2020.", "Have you ever sung on a real stage?",
    "We have already learned the chorus.", "I have just finished the review.", "They have never played that city."
  ];
  var PAST = [
    "I saw it on Friday.", "She lived here in 2019.", "Did you sing at last night's show?",
    "We learned the chorus yesterday.", "I finished the review at midnight.", "They played that city in June."
  ];
  var IF1 = [
    ["If it rains", "we will move the encore inside"],
    ["If she arrives early", "we will soundcheck"],
    ["If the train is late", "we will start with the slow song"],
    ["If you come", "I will save you a seat"]
  ];
  var IF2 = [
    ["If I knew the bridge", "I would sing it tonight"],
    ["If we had a bigger room", "we would add strings"],
    ["If she were here", "she would fix the harmony"],
    ["If I spoke Japanese", "I would read the credits"]
  ];

  function bank(id) {
    var out = [];
    var i, j, k, n = 0;
    if (id === "pt-facto") {
      var fc = combos(FACTS, 2, 40);
      var oc = combos(OPINIONS, 2, 40);
      for (i = 0; i < fc.length; i++) for (j = 0; j < oc.length && out.length < 220; j++) {
        var pieces = [];
        fc[i].forEach(function (t, ix) { pieces.push({ id: "f" + ix, label: t, correct: "f" }); });
        oc[j].forEach(function (t, ix) { pieces.push({ id: "o" + ix, label: t, correct: "o" }); });
        out.push(sortItem("ptf-" + i + "-" + j, "Separa o que se verifica do que é juízo.", [{ id: "f", label: "Dá para verificar" }, { id: "o", label: "É um juízo" }], pieces, i + j === 0));
      }
      return out;
    }
    if (id === "pt-genero") {
      var pools = { d: DIARY, e: INTERVIEW, c: COMMENT, t: DRAMA };
      var keys = ["d", "e", "c", "t"];
      var labels = { d: "Diário", e: "Entrevista", c: "Comentário", t: "Teatro" };
      for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) for (k = 0; k < 3; k++) for (var m = 0; m < 3; m++) {
        out.push(sortItem("ptg-" + i + j + k + m, "Que género é cada papel?", keys.map(function (key) { return { id: key, label: labels[key] }; }), [
          { id: "d", label: pools.d[i], correct: "d" },
          { id: "e", label: pools.e[j], correct: "e" },
          { id: "c", label: pools.c[k], correct: "c" },
          { id: "t", label: pools.t[m], correct: "t" }
        ], i + j + k + m === 0));
      }
      return out;
    }
    if (id === "pt-poema") {
      var quads = [
        ["A luz desce devagar", "e pinta o chão de mel.", "O sapato a brilhar", "procura o tom fiel."],
        ["Medo puxa para trás,", "vontade empurra à frente.", "Um pede mais compasso,", "o outro não se aguenta."],
        ["O microfone espera", "no meio do salão.", "A voz ainda não era,", "já era coração."]
      ];
      quads.forEach(function (q, qi) {
        out.push(orderItem("ptp-" + qi, "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", q.map(function (line, ix) { return { id: "v" + ix, label: line }; }), ["v0", "v1", "v2", "v3"], qi === 0));
      });
      var contrasts = [
        ["Canto baixo por fora", "e alto por dentro."],
        ["O foco está frio", "e o peito está quente."],
        ["Saio tarde do palco", "e chego cedo a mim."]
      ];
      contrasts.forEach(function (q, qi) {
        out.push(orderItem("ptc-" + qi, "Põe o contraste nesta ordem: o lado de fora, depois o de dentro.", q.map(function (line, ix) { return { id: "v" + ix, label: line }; }), ["v0", "v1"], false));
      });
      return out;
    }
    if (id === "pt-teatro") {
      var scenes = [
        ["ATO I", "CENA 2", "(A luz do café acende-se.)", "CHARISSE — Hoje o sofá é plateia."],
        ["ATO II", "CENA 1", "(Entra com o microfone.)", "MÃE — Passa-me o refrão."],
        ["ATO I", "CENA 4", "(A banda fica em silêncio.)", "CHARISSE — Ainda não é o bis."]
      ];
      scenes.forEach(function (s, si) {
        out.push(orderItem("ptt-" + si, "Monta a cena: parte grande, momento, indicação, fala.", s.map(function (line, ix) { return { id: "s" + ix, label: line }; }), ["s0", "s1", "s2", "s3"], si === 0));
      });
      return out;
    }
    if (id === "pt-escrita") {
      var qs = ["Quando começaste a cantar?", "Que instrumento te segura?", "O que mudou neste ano?"];
      var as = ["Aos seis, num recital da escola.", "O piano, mesmo em digressão.", "Passei a confiar na nota alta."];
      var cs = ["Vale a pena ouvir porque a história explica a voz.", "O instrumento importa porque segura a canção.", "A mudança vê-se porque o refrão já não treme."];
      for (i = 0; i < qs.length; i++) for (j = 0; j < as.length; j++) for (k = 0; k < cs.length; k++) {
        out.push(orderItem("pte-" + i + "-" + j + "-" + k, "Ordena: pergunta, resposta, comentário com razão.", [
          { id: "q", label: qs[i] }, { id: "a", label: as[j] }, { id: "c", label: cs[k] }
        ], ["q", "a", "c"], i + j + k === 0));
      }
      return out;
    }
    if (id === "pt-conj") {
      var finals = ["A nota é mais alta do que o coro.", "Canta tão alto como o piano.", "O ensaio foi menos longo do que o concerto."];
      var conc = ["Embora esteja nervosa, entra.", "Ainda que o foco falhe, canta.", "Mesmo que a sala esteja fria, fica."];
      var cons = ["Ficou tão cansada que parou.", "A nota foi tão alta que a sala se calou.", "Havia tanto fumo que não se via o fundo."];
      var comp = ["Disse que o ensaio correu bem.", "Acho que o bis é cedo.", "Contou que a voz voltou."];
      for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) for (k = 0; k < 3; k++) for (var c4 = 0; c4 < 3; c4++) {
        out.push(sortItem("ptj-" + i + j + k + c4, "Que relação é esta?", [
          { id: "f", label: "Comparação" }, { id: "c", label: "Concessão" }, { id: "q", label: "Consequência" }, { id: "p", label: "O que foi dito" }
        ], [
          { id: "f", label: finals[i], correct: "f" },
          { id: "c", label: conc[j], correct: "c" },
          { id: "q", label: cons[k], correct: "q" },
          { id: "p", label: comp[c4], correct: "p" }
        ], i + j + k + c4 === 0));
      }
      return out;
    }
    if (id === "pt-obliquo") {
      var obl = ["Acham a canção bonita.", "Consideram o refrão curto.", "Encontraram a sala vazia.", "Elegeram-na representante."];
      var complet = ["Disse que vinha.", "Penso que chega.", "Contou que cantou.", "Acho que fica."];
      var quant = ["Todos os fãs.", "Muitos refrões.", "Alguns lugares.", "Poucas luzes."];
      var other = ["O microfone espera.", "A sala tem 200 lugares.", "CHARISSE entra.", "A luz acende-se."];
      for (i = 0; i < 4; i++) {
        out.push(sortItem("pto-" + i, "Onde está o predicativo do complemento direto, a completiva e o quantificador?", [
          { id: "o", label: "Predicativo do complemento direto" }, { id: "c", label: "O que foi dito ou pensado" }, { id: "q", label: "Quantidade" }, { id: "n", label: "Nenhum destes" }
        ], [
          { id: "o", label: obl[i], correct: "o" },
          { id: "c", label: complet[i], correct: "c" },
          { id: "q", label: quant[i], correct: "q" },
          { id: "n", label: other[i], correct: "n" }
        ], i === 0));
      }
      return out;
    }
    if (id === "pt-varia") {
      var informal = ["Tá fixe.", "Bora ensaiar.", "Gostaste do refrão?", "A voz tá boa."];
      var formal = ["Está bem.", "Vamos ensaiar.", "Gostou do refrão?", "A voz está boa."];
      for (i = 0; i < 4; i++) {
        out.push(sortItem("ptv-" + i, "Camarim com amigos, ou entrevista na escola?", [
          { id: "i", label: "Entre amigos" }, { id: "f", label: "Situação formal" }
        ], [
          { id: "i", label: informal[i], correct: "i" },
          { id: "f", label: formal[i], correct: "f" }
        ], i === 0));
      }
      return out;
    }
    if (id === "en-aspect") {
      var e1 = combos(EXP, 2, 30);
      var e2 = combos(PAST, 2, 30);
      for (i = 0; i < e1.length; i++) for (j = 0; j < e2.length && out.length < 240; j++) {
        var pcs = [];
        e1[i].forEach(function (t, ix) { pcs.push({ id: "e" + ix, label: t, correct: "e" }); });
        e2[j].forEach(function (t, ix) { pcs.push({ id: "p" + ix, label: t, correct: "p" }); });
        out.push(sortItem("ena-" + i + "-" + j, "Sort: open to now, or pinned to a finished time?", [{ id: "e", label: "Up to now" }, { id: "p", label: "Finished time" }], pcs, i + j === 0));
      }
      return out;
    }
    if (id === "en-if") {
      IF1.forEach(function (p, ix) {
        out.push(orderItem("en1-" + ix, "Real future. Put the condition first, then the result.", [{ id: "a", label: p[0] }, { id: "b", label: p[1] }], ["a", "b"], ix === 0));
      });
      IF2.forEach(function (p, ix) {
        out.push(orderItem("en2-" + ix, "Imagined present. Condition first. Would is not the past here.", [{ id: "a", label: p[0] }, { id: "b", label: p[1] }], ["a", "b"], false));
      });
      return out;
    }
    if (id === "en-passive") {
      var pass = [
        ["The song", "was written", "by her"],
        ["The film", "was shot", "in Lisbon"],
        ["The chorus", "is sung", "in English"],
        ["The review", "was published", "on Friday"],
        ["The lights", "were fixed", "before the show"]
      ];
      pass.forEach(function (p, ix) {
        out.push(orderItem("enp-" + ix, "Put the receiver first. That is the passive.", p.map(function (w, i) { return { id: "w" + i, label: w }; }), ["w0", "w1", "w2"], ix === 0));
      });
      return out;
    }
    if (id === "en-relative") {
      var rel = [
        ["the drummer", "who", "opened the show"],
        ["the city", "where", "they filmed it"],
        ["the singer", "whose", "jacket is gold"],
        ["the song", "which", "closed the night"],
        ["the room", "where", "we rehearsed"]
      ];
      rel.forEach(function (p, ix) {
        out.push(orderItem("enr-" + ix, "Stick the extra information to the noun.", p.map(function (w, i) { return { id: "w" + i, label: w }; }), ["w0", "w1", "w2"], ix === 0));
      });
      return out;
    }
    if (id === "en-reported") {
      var rep = [
        ["She said", "she was tired"],
        ["They said", "they would play it again"],
        ["He told me", "he had missed the train"],
        ["She said", "the encore was long"]
      ];
      rep.forEach(function (p, ix) {
        out.push(orderItem("ens-" + ix, "Report it. The telling comes first, then the words moved back.", [{ id: "a", label: p[0] }, { id: "b", label: p[1] }], ["a", "b"], ix === 0));
      });
      return out;
    }
    if (id === "en-modals") {
      var must = ["The lights are out. She must be backstage.", "Everyone is cheering. The song must have landed.", "The case is on stage. The guitar must be inside."];
      var cant = ["She can't be in the front row; every seat is empty.", "It can't be midnight; the sun is up.", "He can't be the drummer; he is holding a violin."];
      var might = ["She might sing the old chorus.", "They might add a string part.", "The train might be late."];
      for (i = 0; i < 3; i++) {
        out.push(sortItem("enm-" + i, "How sure is the speaker?", [
          { id: "u", label: "Sure it is true" }, { id: "n", label: "Sure it is not" }, { id: "y", label: "Only possible" }
        ], [
          { id: "u", label: must[i], correct: "u" },
          { id: "n", label: cant[i], correct: "n" },
          { id: "y", label: might[i], correct: "y" }
        ], i === 0));
      }
      return out;
    }
    if (id === "en-vocab") {
      var lines = [
        ["The ending affected her.", "The effect was silence."],
        ["She told me the title.", "She said the title quietly."],
        ["Can I borrow your tuner?", "I can lend you mine."],
        ["Actually, the bridge is new.", "She is currently on tour."],
        ["Be sensible with the budget.", "The scene is too sensitive."]
      ];
      lines.forEach(function (p, ix) {
        out.push(orderItem("env-" + ix, "Put the precise line first, then its pair. Read them as a review, not as a swap.", [
          { id: "a", label: p[0] }, { id: "b", label: p[1] }
        ], ["a", "b"], ix === 0));
      });
      return out;
    }
    if (id === "en-review") {
      var reviews = [
        ["It is a short film about a first tour.", "The songs carry the quiet scenes.", "Although the ending is abrupt, I would watch it again."],
        ["The chorus is so direct that the room sings it.", "However, the bridge feels crowded.", "I would still play it on the way home."]
      ];
      reviews.forEach(function (p, ix) {
        out.push(orderItem("enw-" + ix, "Order the review: what it is or the strongest line, then the contrast, then the last thought.", p.map(function (line, i) { return { id: "w" + i, label: line }; }), p.map(function (_, i) { return "w" + i; }), ix === 0));
      });
      return out;
    }
    if (id === "cn-vida") {
      var good = ["Água líquida", "Temperatura em que a água não ferve nem congela sempre", "Atmosfera", "Luz do Sol"];
      var bad = ["200 °C permanentes", "Ausência de atmosfera", "Zero energia", "Vácuo total"];
      for (i = 0; i < 4; i++) {
        out.push(sortItem("cnv-" + i, "O que permite a vida que conhecemos?", [{ id: "s", label: "Permite" }, { id: "n", label: "Torna impossível" }], [
          { id: "s", label: good[i], correct: "s" }, { id: "n", label: bad[i], correct: "n" }
        ], i === 0));
      }
      return out;
    }
    if (id === "cn-estufa") {
      out.push(orderItem("cne-0", "Ordena a história do calor.", [
        { id: "a", label: "A luz do Sol chega" }, { id: "b", label: "Parte do calor quer sair" }, { id: "c", label: "A atmosfera segura uma parte" }, { id: "d", label: "Mais CO₂ segura ainda mais" }
      ], ["a", "b", "c", "d"], true));
      return out;
    }
    if (id === "cn-sub") {
      var subs = [
        ["Oceanos e rios", "h"], ["Gelo e vapor", "h"], ["O ar à volta da Terra", "a"], ["Rochas e interior", "g"], ["Florestas e animais", "b"], ["Bactérias do solo", "b"]
      ];
      for (i = 0; i < subs.length; i += 2) {
        out.push(sortItem("cns-" + i, "Em que subsistema cabe?", [
          { id: "h", label: "Hidrosfera" }, { id: "a", label: "Atmosfera" }, { id: "g", label: "Geosfera" }, { id: "b", label: "Biosfera" }
        ], [
          { id: "p0", label: subs[i][0], correct: subs[i][1] },
          { id: "p1", label: subs[i + 1][0], correct: subs[i + 1][1] }
        ], i === 0));
      }
      return out;
    }
    if (id === "cn-celula") {
      var cells = [
        ["Cloroplastos", "v"], ["Parede celular", "v"], ["Núcleo sem cloroplastos", "a"], ["Membrana sem parede rígida", "a"]
      ];
      for (i = 0; i < 2; i++) {
        out.push(sortItem("cnc-" + i, "Vegetal ou animal?", [{ id: "v", label: "Vegetal" }, { id: "a", label: "Animal" }], [
          { id: "a", label: cells[i][0], correct: cells[i][1] },
          { id: "b", label: cells[i + 2][0], correct: cells[i + 2][1] }
        ], i === 0));
      }
      return out;
    }
    if (id === "cn-bio") {
      var rel = [
        ["Um falcão apanha um rato", "p"], ["Um carraço alimenta-se de um cão", "s"], ["O líquen junta alga e fungo", "m"], ["A rémora viaja no tubarão sem o prejudicar", "c"],
        ["Dois leões disputam a mesma presa", "k"], ["Lobos caçam juntos", "i"], ["A luz do sol no recinto", "ab"], ["A temperatura do ar", "ab"]
      ];
      for (i = 0; i < rel.length; i += 2) {
        out.push(sortItem("cnb-" + i, "Que encontro é este?", [
          { id: "p", label: "Predação" }, { id: "s", label: "Parasitismo" }, { id: "m", label: "Mutualismo" }, { id: "c", label: "Comensalismo" },
          { id: "k", label: "Competição" }, { id: "i", label: "Cooperação na mesma espécie" }, { id: "ab", label: "Fator abiótico" }
        ], [
          { id: "a", label: rel[i][0], correct: rel[i][1] },
          { id: "b", label: rel[Math.min(i + 1, rel.length - 1)][0], correct: rel[Math.min(i + 1, rel.length - 1)][1] }
        ], i === 0));
      }
      return out;
    }
    if (id === "cn-cadeia") {
      var producers = ["Erva", "Alga", "Folha", "Plâncton", "Musgo"];
      var herbs = ["Gafanhoto", "Lagarta", "Coelho", "Zooplâncton", "Caracol"];
      var carns = ["Pássaro", "Raposa", "Peixe grande", "Chapim", "Cobra"];
      var decs = ["Fungo", "Bactéria", "Minhoca decompositora"];
      producers.forEach(function (p, ip) {
        herbs.forEach(function (h, ih) {
          carns.forEach(function (c, ic) {
            decs.forEach(function (d, idd) {
              if (out.length >= 250) return;
              out.push(orderItem("cnk-" + ip + "-" + ih + "-" + ic + "-" + idd, "Do produtor até quem devolve a matéria ao meio.", [
                { id: "c0", label: p }, { id: "c1", label: h }, { id: "c2", label: c }, { id: "c3", label: d }
              ], ["c0", "c1", "c2", "c3"], ip + ih + ic + idd === 0));
            });
          });
        });
      });
      return out;
    }
    if (id === "cn-ciclo") {
      out.push(orderItem("cnw-0", "Ordena a água.", [
        { id: "a", label: "A água líquida evapora" }, { id: "b", label: "O vapor condensa" }, { id: "c", label: "A água cai" }
      ], ["a", "b", "c"], true));
      out.push(orderItem("cnw-1", "Ordena os gases na folha iluminada e depois no animal.", [
        { id: "a", label: "A planta usa CO₂ com luz" }, { id: "b", label: "Liberta oxigénio" }, { id: "c", label: "O animal usa oxigénio" }, { id: "d", label: "Liberta CO₂" }
      ], ["a", "b", "c", "d"], false));
      return out;
    }
    if (id === "cn-sust") {
      var prosp = ["Estudar onde pode haver minério", "Fazer uma sondagem de pesquisa", "Ler mapas geológicos"];
      var expl = ["Abrir a mina", "Retirar o minério", "Produzir a partir do jazigo"];
      for (i = 0; i < 3; i++) {
        out.push(sortItem("cnu-" + i, "Procurar ou extrair?", [{ id: "p", label: "Prospeção" }, { id: "e", label: "Exploração" }], [
          { id: "p", label: prosp[i], correct: "p" }, { id: "e", label: expl[i], correct: "e" }
        ], i === 0));
      }
      return out;
    }
    if (id === "fq-estados") {
      var solid = ["Perto, a vibrar no lugar", "Forma própria"];
      var liquid = ["Próximas, a escorregar", "Volume próprio, forma do copo"];
      var gas = ["Longe e em movimento livre", "Ocupa a sala toda"];
      for (i = 0; i < 2; i++) {
        out.push(sortItem("fqs-" + i, "Sólido, líquido ou gás?", [
          { id: "s", label: "Sólido" }, { id: "l", label: "Líquido" }, { id: "g", label: "Gás" }
        ], [
          { id: "s", label: solid[i], correct: "s" },
          { id: "l", label: liquid[i], correct: "l" },
          { id: "g", label: gas[i], correct: "g" }
        ], i === 0));
      }
      return out;
    }
    if (id === "fq-atomo") {
      var atoms = [["Hidrogénio", 1], ["Carbono", 6], ["Oxigénio", 8], ["Sódio", 11]];
      atoms.forEach(function (a, ix) {
        out.push(orderItem("fqa-" + a[1], "Átomo neutro de " + a[0] + ". Ordena: elemento, protões, eletrões iguais.", [
          { id: "e", label: a[0] }, { id: "p", label: a[1] + " protões" }, { id: "el", label: a[1] + " eletrões" }
        ], ["e", "p", "el"], ix === 0));
      });
      return out;
    }
    if (id === "fq-massa") {
      out.push(orderItem("fqm-0", "Ordena o que acontece num copo fechado.", [
        { id: "a", label: "Há reagentes" }, { id: "b", label: "Os átomos rearranjam-se" }, { id: "c", label: "Aparecem produtos" }, { id: "d", label: "A massa total mantém-se" }
      ], ["a", "b", "c", "d"], true));
      return out;
    }
    if (id === "fq-ph") {
      var acids = [0, 1, 2, 3, 4, 5, 6];
      var bases = [8, 9, 10, 11, 12, 13, 14];
      for (i = 0; i < acids.length; i++) for (j = 0; j < bases.length; j++) {
        out.push(sortItem("fqp-" + acids[i] + "-" + bases[j], "Onde fica cada pH?", [{ id: "a", label: "Ácido" }, { id: "n", label: "Neutro" }, { id: "b", label: "Básico" }], [
          { id: "a", label: "pH " + acids[i], correct: "a" },
          { id: "n", label: "pH 7", correct: "n" },
          { id: "b", label: "pH " + bases[j], correct: "b" }
        ], i + j === 0));
      }
      return out;
    }
    if (id === "fq-som") {
      var heights = ["A frequência sobe.", "A nota fica mais aguda.", "O som fica mais grave porque a frequência desce.", "Há mais ciclos por segundo.", "A altura muda, não o volume.", "Um apito mais fino."];
      var louds = ["A amplitude sobe.", "O som fica mais forte.", "Baixam o volume.", "A intensidade muda.", "O altifalante empurra mais.", "A onda fica mais alta, no gráfico."];
      var echos = ["O som volta de uma parede distante.", "Ouves a frase outra vez no vale.", "A reflexão chega separada.", "Uma sala dura devolve o som.", "O eco precisa de distância.", "Bates palmas e elas voltam."];
      for (i = 0; i < 6; i++) for (j = 0; j < 6; j++) for (k = 0; k < 4; k++) {
        out.push(sortItem("fqso-" + i + "-" + j + "-" + k, "Altura, intensidade ou eco?", [
          { id: "h", label: "Altura" }, { id: "i", label: "Intensidade" }, { id: "e", label: "Eco" }
        ], [
          { id: "h", label: heights[i], correct: "h" },
          { id: "i", label: louds[j], correct: "i" },
          { id: "e", label: echos[k], correct: "e" }
        ], i + j + k === 0));
      }
      return out;
    }
    if (id === "fq-luz") {
      out.push(sortItem("fql-0", "Som ou luz?", [{ id: "s", label: "Som" }, { id: "l", label: "Luz" }], [
        { id: "s", label: "Precisa de um meio material.", correct: "s" },
        { id: "l", label: "Viaja no vácuo.", correct: "l" },
        { id: "e", label: "Faz uma sombra de borda nítida.", correct: "l" },
        { id: "o", label: "Faz eco.", correct: "s" }
      ], true));
      return out;
    }
    if (id === "fq-vel") {
      out.push(sortItem("fqv-0", "Isto muda a rapidez da reação?", [{ id: "s", label: "Sim" }, { id: "n", label: "Não é fator químico" }], [
        { id: "t", label: "Subir a temperatura.", correct: "s" },
        { id: "p", label: "Partir o sólido.", correct: "s" },
        { id: "c", label: "Juntar um catalisador.", correct: "s" },
        { id: "m", label: "Afastar o copo do microfone.", correct: "n" }
      ], true));
      return out;
    }
    if (id === "fq-precip") {
      out.push(sortItem("fqr-0", "Sólido na solução, ou chuva?", [{ id: "q", label: "Precipitado químico" }, { id: "c", label: "Chuva" }], [
        { id: "a", label: "Duas soluções límpidas e aparece um sólido.", correct: "q" },
        { id: "b", label: "A água cai das nuvens.", correct: "c" },
        { id: "d", label: "Forma-se um sólido pouco solúvel.", correct: "q" }
      ], true));
      return out;
    }
    if (id === "hi-linha") {
      var events = [
        ["1492", "Colombo chega à América"],
        ["1494", "Tordesilhas"],
        ["1498", "Vasco da Gama na Índia"],
        ["1500", "Cabral no Brasil"],
        ["1580", "Começa a União Ibérica"],
        ["1640", "Restauração"],
        ["1755", "Terramoto de Lisboa"],
        ["1776", "Independência dos EUA"],
        ["1789", "Revolução Francesa"],
        ["1820", "Revolução liberal portuguesa"],
        ["1822", "Constituição e independência do Brasil"]
      ];
      var sets = combos(events, 4, 330);
      sets.forEach(function (set, ix) {
        var ordered = set.slice().sort(function (a, b) { return Number(a[0]) - Number(b[0]); });
        out.push(orderItem("hil-" + ix, "Põe estes acontecimentos na ordem do tempo.", ordered.map(function (ev, i) {
          return { id: "e" + events.indexOf(ev), label: ev[0] + " · " + ev[1] };
        }).sort(function (a, b) { return a.id < b.id ? -1 : 1; }).map(function (p, i, arr) {
          return p;
        }), ordered.map(function (ev) { return "e" + events.indexOf(ev); }), ix === 0));
      });
      return out;
    }
    if (id === "hi-motivos") {
      var yes = ["Busca de especiarias", "Tratado de Tordesilhas", "Poder do rei no arranque das viagens", "Saber náutico do século XV"];
      var no = ["Máquina a vapor", "Constituição de 1822", "Caminho de ferro da Regeneração", "Série de televisão"];
      for (i = 0; i < 4; i++) out.push(sortItem("him-" + i, "Cabe na expansão dos séculos XV e XVI?", [{ id: "s", label: "Sim" }, { id: "n", label: "É de outro tempo" }], [
        { id: "s", label: yes[i], correct: "s" }, { id: "n", label: no[i], correct: "n" }
      ], i === 0));
      return out;
    }
    if (id === "hi-pessoas") {
      out.push(sortItem("hip-0", "Posto de comércio ou pessoas escravizadas?", [{ id: "f", label: "Feitoria" }, { id: "t", label: "Tráfico de pessoas" }], [
        { id: "f", label: "Posto que guarda especiarias.", correct: "f" },
        { id: "t", label: "Pessoas capturadas e vendidas.", correct: "t" }
      ], true));
      return out;
    }
    if (id === "hi-renas") {
      out.push(sortItem("hir-0", "Que ideia é?", [{ id: "h", label: "Humanismo" }, { id: "t", label: "Teocentrismo" }, { id: "m", label: "Manuelino" }], [
        { id: "h", label: "O ser humano no centro do olhar.", correct: "h" },
        { id: "t", label: "Deus como único centro.", correct: "t" },
        { id: "m", label: "Pedra com cordas e temas do mar.", correct: "m" }
      ], true));
      return out;
    }
    if (id === "hi-ib") {
      out.push(orderItem("hii-0", "Ordena.", [
        { id: "a", label: "1580 · União Ibérica" }, { id: "b", label: "1640 · Restauração" }, { id: "c", label: "1755 · Terramoto" }
      ], ["a", "b", "c"], true));
      return out;
    }
    if (id === "hi-lib") {
      out.push(orderItem("hilib-0", "Ordena as ruturas.", [
        { id: "a", label: "1776 · EUA" }, { id: "b", label: "1789 · França" }, { id: "c", label: "1820 · Portugal" }, { id: "d", label: "1822 · Constituição e Brasil" }
      ], ["a", "b", "c", "d"], true));
      return out;
    }
    if (id === "hi-ind") {
      out.push(sortItem("hid-0", "Indústria britânica ou Regeneração portuguesa?", [{ id: "i", label: "Revolução Industrial" }, { id: "r", label: "Regeneração" }], [
        { id: "i", label: "Máquinas e fábricas.", correct: "i" },
        { id: "r", label: "Estradas e caminhos de ferro em Portugal.", correct: "r" },
        { id: "e", label: "Êxodo dos campos industriais.", correct: "i" }
      ], true));
      return out;
    }
    if (id === "ge-nat") {
      for (var b = 8; b <= 24; b++) for (var d = 4; d < b && d <= 18; d++) {
        var g = b - d;
        out.push(orderItem("gen-" + b + "-" + d, "Ordena a conta do crescimento natural. O resultado é " + g + " por mil.", [
          { id: "n", label: "natalidade " + b + "‰" }, { id: "m", label: "−" }, { id: "d", label: "mortalidade " + d + "‰" }
        ], ["n", "m", "d"], b <= 12 && d >= 6));
      }
      return out;
    }
    if (id === "ge-dens") {
      for (var people = 2; people <= 20; people++) for (var area = 2; area <= 10; area++) {
        if (people % area !== 0) continue;
        out.push(orderItem("ged-" + people + "-" + area, "Densidade: habitantes a dividir pela área. " + people + " mil habitantes, " + area + " mil km². Ordena a conta.", [
          { id: "p", label: people + " mil hab." }, { id: "s", label: "÷" }, { id: "a", label: area + " mil km²" }
        ], ["p", "s", "a"], people <= 8));
      }
      return out;
    }
    if (id === "ge-mig") {
      for (var inn = 2; inn <= 20; inn++) for (var outN = 1; outN < inn && outN <= 15; outN++) {
        out.push(orderItem("gem-" + inn + "-" + outN, "Saldo migratório: quem entra menos quem sai. Ordena.", [
          { id: "i", label: inn + " imigrantes" }, { id: "m", label: "−" }, { id: "e", label: outN + " emigrantes" }
        ], ["i", "m", "e"], inn <= 6));
      }
      return out;
    }
    if (id === "ge-onde") {
      out.push(sortItem("geo-0", "Mais gente, ou vazio?", [{ id: "l", label: "Mais gente" }, { id: "v", label: "Vazio humano" }], [
        { id: "l", label: "Faixa litoral portuguesa.", correct: "l" },
        { id: "v", label: "Deserto muito seco.", correct: "v" },
        { id: "c", label: "Grande cidade costeira.", correct: "l" },
        { id: "g", label: "Região gelada sem povoamento.", correct: "v" }
      ], true));
      return out;
    }
    if (id === "ge-cid") {
      out.push(sortItem("gec-0", "Que função?", [{ id: "h", label: "Habitar" }, { id: "c", label: "Comércio" }, { id: "p", label: "Problema" }], [
        { id: "h", label: "Prédios de casas.", correct: "h" },
        { id: "c", label: "Rua de lojas.", correct: "c" },
        { id: "p", label: "Trânsito parado todos os dias.", correct: "p" },
        { id: "r", label: "Renda que expulsa quem trabalha na cidade.", correct: "p" }
      ], true));
      return out;
    }
    if (id === "ge-set") {
      out.push(sortItem("gee-0", "Que setor?", [{ id: "p", label: "Primário" }, { id: "s", label: "Secundário" }, { id: "t", label: "Terciário" }], [
        { id: "p", label: "Pesca.", correct: "p" },
        { id: "s", label: "Fábrica de sumos.", correct: "s" },
        { id: "t", label: "Hotel.", correct: "t" },
        { id: "m", label: "Montado de sobro.", correct: "p" }
      ], true));
      return out;
    }
    if (id === "ge-dist") {
      out.push(sortItem("get-0", "Absoluta ou relativa?", [{ id: "a", label: "Quilómetros" }, { id: "r", label: "Tempo ou custo" }], [
        { id: "a", label: "12 km no mapa.", correct: "a" },
        { id: "r", label: "40 minutos de autocarro.", correct: "r" },
        { id: "k", label: "3 km em linha.", correct: "a" },
        { id: "c", label: "O bilhete custa 15 €.", correct: "r" }
      ], true));
      return out;
    }
    return out;
  }

  function extra(id) {
    if (id === "cn-estufa") return [
      orderItem("cne-1", "Ordena o que acontece quando os gases aumentam.", [
        { id: "a", label: "Há mais CO₂" }, { id: "b", label: "Fica retido mais calor" }, { id: "c", label: "A temperatura tende a subir" }
      ], ["a", "b", "c"], false),
      orderItem("cne-2", "Ordena o efeito natural, antes do reforço.", [
        { id: "a", label: "O Sol aquece a Terra" }, { id: "b", label: "A atmosfera segura parte do calor" }, { id: "c", label: "O planeta fica habitável" }
      ], ["a", "b", "c"], false)
    ];
    if (id === "cn-ciclo") return [
      orderItem("cnw-2", "Ordena outra vez a água, com outras palavras.", [
        { id: "a", label: "O sol aquece o rio" }, { id: "b", label: "Formam-se nuvens" }, { id: "c", label: "Chove" }
      ], ["a", "b", "c"], false)
    ];
    if (id === "fq-massa") return [
      orderItem("fqm-1", "Ordena um sistema que deixa sair gás.", [
        { id: "a", label: "A reação produz um gás" }, { id: "b", label: "O copo está aberto" }, { id: "c", label: "A balança do copo desce" }, { id: "d", label: "O gás continua a ter massa" }
      ], ["a", "b", "c", "d"], false)
    ];
    if (id === "fq-luz") return [
      orderItem("fql-1", "Ordena o caminho até à sombra.", [
        { id: "a", label: "A luz sai do foco" }, { id: "b", label: "Segue em linha reta" }, { id: "c", label: "Um corpo tapa o caminho" }, { id: "d", label: "Aparece a sombra" }
      ], ["a", "b", "c", "d"], false)
    ];
    if (id === "fq-vel") return [
      orderItem("fqv-1", "Ordena o efervescente mais rápido.", [
        { id: "a", label: "A água está quente" }, { id: "b", label: "O comprimido está em bocados" }, { id: "c", label: "Há mais superfície" }, { id: "d", label: "A reação acaba mais cedo" }
      ], ["a", "b", "c", "d"], false)
    ];
    if (id === "fq-precip") return [
      orderItem("fqr-1", "Ordena o aparecimento do sólido.", [
        { id: "a", label: "Juntas duas soluções" }, { id: "b", label: "Forma-se um sólido pouco solúvel" }, { id: "c", label: "Ele desce no copo" }
      ], ["a", "b", "c"], false)
    ];
    if (id === "hi-ib") return [
      orderItem("hii-1", "Ordena só o século XVII e o terramoto.", [
        { id: "a", label: "1580" }, { id: "b", label: "1640" }, { id: "c", label: "1755" }
      ], ["a", "b", "c"], false)
    ];
    if (id === "hi-lib") return [
      orderItem("hilib-1", "Ordena França, Portugal e o Brasil.", [
        { id: "a", label: "1789" }, { id: "b", label: "1820" }, { id: "c", label: "1822" }
      ], ["a", "b", "c"], false)
    ];
    if (id === "ge-onde") return [
      sortItem("geo-1", "Outro mapa. Onde há mais gente?", [{ id: "l", label: "Mais gente" }, { id: "v", label: "Vazio humano" }], [
        { id: "l", label: "Uma capital costeira.", correct: "l" },
        { id: "v", label: "Um planalto gelado sem vilas.", correct: "v" }
      ], false)
    ];
    if (id === "ge-cid") return [
      sortItem("gec-1", "Função ou problema?", [{ id: "h", label: "Habitar" }, { id: "c", label: "Serviço" }, { id: "p", label: "Problema" }], [
        { id: "h", label: "Um bairro de casas.", correct: "h" },
        { id: "c", label: "Uma escola.", correct: "c" },
        { id: "p", label: "Falta de jardins.", correct: "p" }
      ], false)
    ];
    if (id === "ge-set") return [
      sortItem("gee-1", "Outro setor.", [{ id: "p", label: "Primário" }, { id: "s", label: "Secundário" }, { id: "t", label: "Terciário" }], [
        { id: "p", label: "Cortiça no montado.", correct: "p" },
        { id: "s", label: "Uma fábrica de rolhas.", correct: "s" },
        { id: "t", label: "Um guia turístico.", correct: "t" }
      ], false)
    ];
    if (id === "ge-dist") return [
      sortItem("get-1", "Quilómetros, ou tempo?", [{ id: "a", label: "Absoluta" }, { id: "r", label: "Relativa" }], [
        { id: "a", label: "8 km.", correct: "a" },
        { id: "r", label: "Duas horas por causa do trânsito.", correct: "r" }
      ], false)
    ];
    if (id === "hi-pessoas") return [
      sortItem("hip-1", "Outra separação.", [{ id: "f", label: "Feitoria" }, { id: "t", label: "Tráfico de pessoas" }], [
        { id: "f", label: "Armazém na costa para o comércio.", correct: "f" },
        { id: "t", label: "Escravização de pessoas.", correct: "t" }
      ], false)
    ];
    if (id === "hi-renas") return [
      sortItem("hir-1", "Onde cabe cada frase?", [{ id: "h", label: "Humanismo" }, { id: "m", label: "Manuelino" }], [
        { id: "h", label: "Ler autores da Antiguidade.", correct: "h" },
        { id: "m", label: "Cordas e esferas na pedra.", correct: "m" }
      ], false)
    ];
    if (id === "hi-ind") return [
      sortItem("hid-1", "Século XIX. Onde cabe?", [{ id: "i", label: "Indústria" }, { id: "r", label: "Regeneração" }], [
        { id: "i", label: "Maquinofatura.", correct: "i" },
        { id: "r", label: "Fontismo.", correct: "r" }
      ], false)
    ];
    if (id === "cn-celula") return [
      sortItem("cnc-2", "Onde está o núcleo organizado?", [{ id: "e", label: "Eucariótica" }, { id: "p", label: "Procariótica" }], [
        { id: "e", label: "Célula animal.", correct: "e" },
        { id: "p", label: "Muitas bactérias.", correct: "p" }
      ], false)
    ];
    if (id === "fq-estados") return [
      sortItem("fqs-2", "Mais um estado.", [{ id: "s", label: "Sólido" }, { id: "l", label: "Líquido" }, { id: "g", label: "Gás" }], [
        { id: "s", label: "Um cubo de gelo que mantém a forma.", correct: "s" },
        { id: "l", label: "Água que toma a forma do copo.", correct: "l" },
        { id: "g", label: "Vapor que enche a sala.", correct: "g" }
      ], false)
    ];
    if (id === "en-review") return [
      orderItem("enw-2", "Order another short review.", [
        { id: "w0", label: "It is a concert film." },
        { id: "w1", label: "The last song is so quiet that the room leans in." },
        { id: "w2", label: "However, the cameras miss the drummer." }
      ], ["w0", "w1", "w2"], false)
    ];
    return [];
  }
  function situationKey(item) {
    if (!item || !item.pieces) return "";
    if (item.order) {
      var byId = {};
      item.pieces.forEach(function (p) { byId[p.id] = p.label; });
      return "o:" + item.order.map(function (pid) { return byId[pid] || pid; }).join(">");
    }
    return "s:" + item.pieces.map(function (p) { return p.label + "@" + p.correct; }).sort().join("|");
  }
  function dedupeSituations(list) {
    var seen = {};
    var ids = {};
    var out = [];
    list.forEach(function (item) {
      if (!item || ids[item.id]) return;
      var key = situationKey(item);
      if (key && seen[key]) return;
      if (key) seen[key] = 1;
      ids[item.id] = 1;
      out.push(item);
    });
    return out;
  }
  var cache = {};
  function getBank(id) {
    if (!cache[id]) {
      var list = bank(id).concat(extra(id));
      if (root.TourDeep && root.TourDeep.extra) list = list.concat(root.TourDeep.extra(id) || []);
      list = dedupeSituations(list);
      cache[id] = list;
    }
    return cache[id];
  }
  function byId(id) {
    for (var i = 0; i < CONCEPTS.length; i++) if (CONCEPTS[i].id === id) return CONCEPTS[i];
    return null;
  }

  root.TourDecks = { CONCEPTS: CONCEPTS, bank: getBank, byId: byId };
})(typeof window !== "undefined" ? window : globalThis);
