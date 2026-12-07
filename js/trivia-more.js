/* Extra trivia. Only facts checked against Wikipedia, BBC, Guardian,
   Hollywood Records, Disney bios, Sony, Biography.com or the Television Academy.
   Conflicting details are not included. */
(function (root) {
  "use strict";
  function T(id, q, answer, wrongs) {
    return { id: id, q: q, answer: answer, choices: [answer].concat(wrongs) };
  }
  var more = [];
  function add(tag, n, q, a, w) { more.push(T(tag + n, q, a, w)); }

  var singers = [
    ["lia", "Liamani Segura", "24 de outubro de 2008", "Racine, Wisconsin", "Def Jam", "Sunkissed", "Dear Little Me", "Emmy", "Dorothy em The Wiz", "Pink", "Sage"],
    ["or-", "Olivia Rodrigo", "20 de fevereiro de 2003", "Murrieta, Califórnia", "Geffen", "drivers license", "Sour", "Nini Salazar-Roberts", "Paige em Bizaardvark", "All I Want", "Guts"],
    ["zara", "Zara Larsson", "16 de dezembro de 1997", "Solna, perto de Estocolmo", "Epic, no álbum internacional", "Lush Life", "So Good", "vencedora do Talang em 2008", "Never Forget You, com MNEK", "Symphony, com os Clean Bandit", "Uncover"],
    ["dean", "Olivia Dean", "14 de março de 1999", "Inglaterra", "a carreira britânica dela", "Man I Need", "The Art of Loving", "Messy", "Best New Artist no Grammy de 2026", "quatro Brit Awards em 2026", "Rein Me In, com Sam Fender"],
    ["freya", "Freya Skye", "17 de outubro de 2009", "Inglaterra", "Hollywood Records", "a participação no Junior Eurovision de 2022 pelo Reino Unido", "Zombies 4", "Nova Bright", "Freya Skye Jones, nome completo na biografia", "cantora e atriz inglesa", "o papel de Nova"]
  ];
  singers.forEach(function (s) {
    var tag = s[0], name = s[1];
    add(tag, "d1", "Quando nasceu " + name + "?", s[2], ["1 de janeiro de 2012", "4 de julho de 1990", "31 de dezembro de 2015"]);
    add(tag, "d2", "Onde nasceu ou de onde é " + name + ", segundo as biografias usadas?", s[3], ["Lisboa", "Oslo", "São Paulo"]);
    add(tag, "d3", "Que nome de editora, carreira ou estreia se liga a " + name + "?", s[4], ["uma editora inventada na escola", "o Banco de Portugal", "a NASA"]);
    add(tag, "d4", "Qual destas obras ou marcos é mesmo de " + name + "?", s[5], ["a Constituição de 1822", "o Tratado de Tordesilhas", "o parque da Peneda-Gerês"]);
    add(tag, "d5", "E qual deste segundo marco também é dela?", s[6], ["o elevador de Lisboa como invenção sua", "a série apenas como realizadora", "um manual de química"]);
    add(tag, "d6", "Qual é o papel, o prémio ou o feito indicado?", s[7], ["presidente da câmara", "guarda-redes da seleção", "autora do teorema de Pitágoras"]);
    add(tag, "d7", "Completa o que está documentado sobre " + name + ".", s[8], ["inventou o pH", "desenhou o primeiro mapa de Portugal", "fundou a Marvel em 1939"]);
    add(tag, "d8", "Outro facto estável sobre " + name + ":", s[9], ["nasceu em 1850", "nunca cantou", "é uma personagem de banda desenhada dos anos 40"]);
  });

  var mcu = [
    ["Iron Man", "2008", "Tony Stark", "Robert Downey Jr."],
    ["The Avengers", "2012", "a primeira reunião dos Vingadores no cinema", "Joss Whedon, na realização"],
    ["Black Panther", "2018", "T'Challa", "Chadwick Boseman"],
    ["Avengers: Endgame", "2019", "o fecho da saga do Infinity", "os irmãos Russo, na realização"],
    ["Guardians of the Galaxy", "2014", "Peter Quill", "Chris Pratt"],
    ["Captain Marvel", "2019", "Carol Danvers", "Brie Larson"],
    ["Spider-Man: No Way Home", "2021", "três Peter Parker no mesmo filme", "Tom Holland"],
    ["Black Panther: Wakanda Forever", "2022", "o filme depois da morte de Boseman", "Letitia Wright como Shuri"],
    ["Doctor Strange", "2016", "Stephen Strange", "Benedict Cumberbatch"],
    ["Thor: Ragnarok", "2017", "Thor", "Chris Hemsworth"],
    ["Captain America: The Winter Soldier", "2014", "Bucky Barnes como Soldado do Inverno", "Sebastian Stan"],
    ["Shang-Chi and the Legend of the Ten Rings", "2021", "Shang-Chi", "Simu Liu"],
    ["Guardians of the Galaxy Vol. 3", "2023", "o terceiro filme dos Guardiões", "James Gunn, que também realizou o primeiro"]
  ];
  mcu.forEach(function (row, i) {
    add("mv-", "f" + i, "Em que ano estreou " + row[0] + " no MCU?", row[1], ["1994", "1977", "1955"]);
    add("mv-", "c" + i, row[0] + " liga-se, no ecrã, a…", row[2], ["Bruce Wayne", "Clark Kent", "uma personagem só de Friends"]);
    add("mv-", "a" + i, "Quem é a cara mais associada a " + row[0] + "?", row[3], ["Jennifer Aniston", "Ed O'Neill", "Zara Larsson, como protagonista desse filme"]);
  });

  var comics = [
    ["Spider-Man", "1962", "Stan Lee e Steve Ditko", "Peter Parker"],
    ["Fantastic Four", "1961", "Stan Lee e Jack Kirby", "a primeira família da Marvel nessa era"],
    ["Hulk", "1962", "Stan Lee e Jack Kirby", "Bruce Banner"],
    ["Thor", "1962", "Stan Lee, Larry Lieber e Jack Kirby", "o deus do trovão da Marvel"],
    ["Iron Man", "1963", "Stan Lee, Larry Lieber, Jack Kirby e Steve Ditko", "Tony Stark"],
    ["X-Men", "1963", "Stan Lee e Jack Kirby", "a escola de Charles Xavier"],
    ["The Avengers", "1963", "Stan Lee e Jack Kirby", "a equipa, não um só herói"],
    ["Black Panther", "1966", "Stan Lee e Jack Kirby", "T'Challa, rei de Wakanda"],
    ["Daredevil", "1964", "Stan Lee e Bill Everett", "Matt Murdock"],
    ["Doctor Strange", "1963", "Stan Lee e Steve Ditko", "Stephen Strange"]
  ];
  comics.forEach(function (row, i) {
    add("mv-", "k" + i, "Em que ano estreou " + row[0] + " nos comics?", row[1], ["2008", "1994", "2018"]);
    add("mv-", "w" + i, "Quem criou " + row[0] + " nos comics?", row[2], ["David Crane e Marta Kauffman", "Steven Levitan sozinho", "Walt Disney sozinho"]);
    add("mv-", "n" + i, row[0] + " é, no essencial,…", row[3], ["um café em Nova Iorque", "uma sitcom da ABC", "um concurso sueco"]);
  });
  add("mv-", "cap", "O nome civil do Captain America é…", "Steve Rogers", ["Tony Stark", "Peter Parker", "Bruce Banner"]);
  add("mv-", "bucky", "Bucky Barnes é…", "o amigo de infância de Steve Rogers", ["o tio do Spider-Man", "o rei de Wakanda", "o dono do Central Perk"]);
  add("mv-", "widow", "Natasha Romanoff é…", "Black Widow", ["Captain Marvel", "Shuri", "Gamora"]);
  add("mv-", "hawk", "Clint Barton é…", "Hawkeye", ["Star-Lord", "Loki", "Thor"]);
  add("mv-", "wanda", "Wanda Maximoff é conhecida como…", "Scarlet Witch", ["Black Widow", "Captain Marvel", "Valkyrie"]);
  add("mv-", "vision", "No MCU, Vision é interpretado por…", "Paul Bettany", ["Chris Evans", "Mark Ruffalo", "Tom Holland"]);
  add("mv-", "grootteam", "Groot entra nos filmes com os…", "Guardiões da Galáxia", ["Vingadores originais de 1963, como fundador", "X-Men de 1963", "Fantastic Four"]);
  add("mv-", "quill", "Star-Lord chama-se…", "Peter Quill", ["Peter Parker", "Peter Gregory", "Phil Dunphy"]);
  add("mv-", "gamora", "Gamora, no primeiro Guardiões, é interpretada por…", "Zoe Saldaña", ["Scarlett Johansson", "Brie Larson", "Elizabeth Olsen"]);
  add("mv-", "rocket", "A voz de Rocket nos filmes dos Guardiões é de…", "Bradley Cooper", ["Vin Diesel", "Dave Bautista", "Chris Pratt"]);
  add("mv-", "diesel", "A voz de Groot nos filmes é de…", "Vin Diesel", ["Bradley Cooper", "Dave Bautista", "Stan Lee"]);
  add("mv-", "feige", "Kevin Feige é…", "o presidente da Marvel Studios, a cara de produção do MCU", ["o criador de Friends", "o baterista dos Rembrandts", "o desenhador único do Batman"]);
  add("mv-", "vibranium", "O metal associado a Wakanda chama-se…", "vibranium", ["adamantium, que é o do Wolverine", "kryptonite", "ouro"]);
  add("mv-", "boseman", "Chadwick Boseman morreu em…", "2020", ["2008", "1994", "2012"]);
  add("mv-", "shuri", "Shuri é…", "a irmã de T'Challa", ["a mãe do Thor", "a tia May", "a Phoebe"]);
  add("mv-", "may", "A tia do Peter Parker chama-se…", "May", ["MJ, que é outra pessoa", "Peggy", "Gloria"]);
  add("mv-", "jj", "J. Jonah Jameson dirige…", "o Daily Bugle", ["o Daily Planet, que é o do Superman", "a S.H.I.E.L.D. como diretor único nos comics de 1962", "o Central Perk"]);
  add("mv-", "logan", "Wolverine chama-se…", "Logan", ["Scott Summers, que é o Cyclops", "Charles Xavier", "Erik Lehnsherr, que é o Magneto"]);
  add("mv-", "xavier", "Professor X chama-se…", "Charles Xavier", ["Erik Lehnsherr", "Logan", "Hank Pym"]);
  add("mv-", "magneto", "Magneto chama-se…", "Erik Lehnsherr", ["Charles Xavier", "Tony Stark", "Nick Fury"]);
  add("mv-", "wade", "Deadpool chama-se…", "Wade Wilson", ["Wade Winston", "Frank Castle", "Matt Murdock"]);
  add("mv-", "castle", "O Justiceiro chama-se…", "Frank Castle", ["Frank Miller, que é um autor", "Frank Drebin", "Phil Coulson"]);
  add("mv-", "coulson", "Phil Coulson, no MCU, liga-se a…", "S.H.I.E.L.D.", ["ao Daily Bugle", "aos X-Men de 1963 como fundador", "ao Central Perk"]);
  add("mv-", "hydra", "A Hydra, no MCU, é…", "uma organização infiltrada, inimiga da S.H.I.E.L.D.", ["o país de Wakanda", "a escola de Xavier", "uma sitcom"]);
  add("mv-", "peggy", "Peggy Carter liga-se a…", "Steve Rogers", ["Peter Parker", "Thor", "Groot"]);
  add("mv-", "sam", "Sam Wilson chega a ser…", "Captain America, depois de Falcon", ["Iron Man", "Hulk", "Loki"]);
  add("mv-", "yelena", "Yelena Belova, no MCU, é irmã de…", "Natasha, na família das Viúvas", ["Shuri", "Gamora", "May"]);
  add("mv-", "kate", "Kate Bishop treina como…", "Hawkeye", ["Thor", "Hulk", "Rocket"]);
  add("mv-", "norman", "Norman Osborn é…", "o Green Goblin", ["o Doctor Octopus", "o Kingpin", "o Mandarim dos comics clássicos apenas como outro nome"]);
  add("mv-", "otto", "Otto Octavius é…", "Doctor Octopus", ["Green Goblin", "Venom", "Lizard"]);
  add("mv-", "eddie", "Eddie Brock liga-se a…", "Venom", ["Carnage como único nome", "Sandman", "Mysterio"]);
  add("mv-", "mj", "Mary Jane Watson é…", "MJ, próxima do Peter Parker", ["a tia May", "a Peggy Carter", "a Black Widow"]);
  add("mv-", "miles", "Miles Morales é…", "outro Spider-Man, mais novo do que o Peter clássico", ["o primeiro Spider-Man de 1962", "o Batman", "o Robin"]);
  add("mv-", "kamala", "Kamala Khan é…", "Ms. Marvel", ["Captain Marvel, que é a Carol", "She-Hulk", "Squirrel Girl"]);
  add("mv-", "carol", "Carol Danvers é…", "Captain Marvel", ["Ms. Marvel de Kamala", "Scarlet Witch", "Valkyrie"]);
  add("mv-", "val", "No Ragnarok, Valkyrie é interpretada por…", "Tessa Thompson", ["Natalie Portman, que é a Jane", "Cate Blanchett, que é a Hela", "Zoe Saldaña"]);
  add("mv-", "hela", "Hela, em Thor: Ragnarok, é…", "a deusa da morte, irmã do Thor nessa história", ["a mãe da Shuri", "a Loki disfarçada o filme todo", "a Jane Foster"]);
  add("mv-", "jane", "Jane Foster, nos filmes do Thor, é interpretada por…", "Natalie Portman", ["Tessa Thompson", "Cate Blanchett", "Brie Larson"]);
  add("mv-", "loki", "Loki, no MCU, é irmão adotivo de…", "Thor", ["Steve Rogers", "Tony Stark", "Peter Quill"]);
  add("mv-", "cameo", "Stan Lee, além de argumentista, fazia…", "pequenas aparições nos filmes da Marvel", ["o papel principal de Iron Man", "a realização de Endgame", "a voz de Groot"]);
  add("mv-", "timely", "Antes de se chamar Marvel, a editora dos anos 30 e 40 chamou-se…", "Timely Comics", ["DC Comics", "Image", "Dark Horse"]);
  add("mv-", "cap41", "Captain America estreou nos comics em…", "1941", ["1962", "2008", "2011"]);
  add("mv-", "power", "A frase associada ao Spider-Man diz que um grande poder…", "traz uma grande responsabilidade", ["traz um grande desconto", ["traz um café", "traz um elevador"][0], "não muda nada"]);

  var friendsCast = [
    ["Rachel Green", "Jennifer Aniston", "trabalha na moda, entre a Bloomingdale's e a Ralph Lauren"],
    ["Monica Geller", "Courteney Cox", "é chef"],
    ["Phoebe Buffay", "Lisa Kudrow", "canta Smelly Cat"],
    ["Joey Tribbiani", "Matt LeBlanc", "faz de Dr. Drake Ramoray"],
    ["Chandler Bing", "Matthew Perry", "é o do sarcasmo e, durante muito tempo, do escritório de dados"],
    ["Ross Geller", "David Schwimmer", "é paleontólogo"]
  ];
  friendsCast.forEach(function (row, i) {
    add("fr-", "w" + i, "Quem interpreta " + row[0] + "?", row[1], ["Sofía Vergara", "Ed O'Neill", "Julie Bowen"]);
    add("fr-", "j" + i, row[0] + ", na série,…", row[2], ["é o dono do Central Perk", "é realizador da NBC", "vive em Lisboa"]);
  });
  add("fr-", "company", "A produtora com o nome dos três criadores é…", "Bright/Kauffman/Crane Productions", ["Marvel Studios", "BBC Films", "Paramount só, sem a Warner"]);
  add("fr-", "theme", "O genérico I'll Be There for You é dos…", "Rembrandts", ["Beatles", "Queen", "Clean Bandit"]);
  add("fr-", "pilot", "O primeiro episódio passou a…", "22 de setembro de 1994", ["6 de maio de 2004", "23 de setembro de 2009", "8 de abril de 2020"]);
  add("fr-", "end", "O último episódio, The Last One, passou a…", "6 de maio de 2004", ["22 de setembro de 1994", "1 de fevereiro de 1996", "15 de janeiro de 1998"]);
  add("fr-", "eps", "Quantos episódios tem Friends, sem contar o especial à parte?", "236", ["150", "100", "250"]);
  add("fr-", "city", "Os seis vivem em…", "Manhattan, Nova Iorque", ["Los Angeles", "Londres", "Chicago"]);
  add("fr-", "burbank", "A série foi filmada em…", "Warner Bros. Studios, em Burbank", ["numa rua real de Greenwich Village o tempo todo", "em Lisboa", "em Estocolmo"]);
  add("fr-", "titles", "Antes de se chamar Friends, a ideia teve os títulos…", "Insomnia Cafe, Six of One e Friends Like Us", ["Central Perk, apenas", "Modern Family", "The One with the Names"]);
  add("fr-", "bright", "Kevin S. Bright entra como…", "produtor executivo, com Crane e Kauffman", ["o actor do Gunther", "o autor de Smelly Cat", "o dono da NBC"]);
  add("fr-", "emmy", "Friends ganhou o Emmy de melhor série de comédia em…", "2002", ["1994", "2010", "2020"]);
  add("fr-", "aniston", "Jennifer Aniston e Lisa Kudrow são…", "as duas do elenco principal que ganharam Emmy de representação", ["as realizadoras", "as autoras do genérico", "as irmãs da Monica"]);
  add("fr-", "reunion", "Friends: The Reunion é de…", "2021", ["2004", "1994", "2011"]);
  add("fr-", "joeyspin", "A série derivada com o Joey chama-se…", "Joey", ["Joey Doesn’t Share", "How You Doin'", "Drake"]);
  add("fr-", "blackout", "The One with the Blackout é de…", "3 de novembro de 1994", ["6 de maio de 2004", "1 de fevereiro de 1996", "15 de janeiro de 1998"]);
  add("fr-", "prom", "The One with the Prom Video passou a…", "1 de fevereiro de 1996", ["22 de setembro de 1994", "11 de fevereiro de 1999", "14 de dezembro de 2000"]);
  add("fr-", "embryos", "The One with the Embryos passou a…", "15 de janeiro de 1998", ["3 de novembro de 1994", "6 de maio de 2004", "16 de dezembro de 1999"]);
  add("fr-", "finds", "The One Where Everybody Finds Out passou a…", "11 de fevereiro de 1999", ["1 de fevereiro de 1996", "14 de dezembro de 2000", "22 de setembro de 1994"]);
  add("fr-", "armadillo", "The One with the Holiday Armadillo passou a…", "14 de dezembro de 2000", ["16 de dezembro de 1999", "15 de janeiro de 1998", "6 de maio de 2004"]);
  add("fr-", "routine", "The One with the Routine passou a…", "16 de dezembro de 1999", ["14 de dezembro de 2000", "1 de fevereiro de 1996", "3 de novembro de 1994"]);
  add("fr-", "geller", "O apelido do Ross e da Monica é…", "Geller", ["Green", "Bing", "Tribbiani"]);
  add("fr-", "ursula", "Phoebe tem uma irmã gémea chamada…", "Ursula", ["Janice", "Carol", "Emily"]);
  add("fr-", "carol", "A primeira mulher do Ross, mãe do Ben, chama-se…", "Carol", ["Emily", "Rachel", "Janice"]);
  add("fr-", "susan", "Carol fica com…", "Susan", ["Monica", "Phoebe", "Rachel"]);
  add("fr-", "ben", "Ben é filho de…", "Ross e Carol", ["Chandler e Monica", "Joey e Rachel", "Gunther"]);
  add("fr-", "emma", "Emma é filha de…", "Ross e Rachel", ["Chandler e Monica", "Joey e Phoebe", "Jack e Judy"]);
  add("fr-", "gunther", "Gunther trabalha no…", "Central Perk", ["Moondance Diner apenas", "museu do Ross", "apartamento da Monica como porteiro"]);
  add("fr-", "stairs", "No episódio do «Pivot!», o sofá não sobe porque…", "as escadas são estreitas demais", ["o café está fechado", "o Ross é paleontólogo", "a Monica está em Londres"]);
  add("fr-", "lobster", "«He's her lobster» é uma frase sobre…", "Ross e Rachel", ["Joey e a comida", "Chandler e o escritório", "Phoebe e o gato"]);
  add("fr-", "break", "«We were on a break» é a defesa do…", "Ross", ["Joey", "Gunther", "Richard"]);
  add("fr-", "how", "«How you doin'?» é do…", "Joey", ["Chandler", "Ross", "Gunther"]);
  add("fr-", "smelly", "Smelly Cat é da…", "Phoebe", ["Rachel", "Monica", "Janice"]);
  add("fr-", "janice", "A frase da Janice é…", "Oh. My. God.", ["Pivot", "We were on a break", "I am Groot"]);
  add("fr-", "ugly", "Ugly Naked Guy é…", "o vizinho que eles espiam", ["o chefe da Rachel", "o macaco do Ross", "o dono do café"]);
  add("fr-", "marcel", "Marcel é…", "o macaco do Ross", ["o gato da Phoebe", "o pato do Joey", "o cão do Chandler"]);
  add("fr-", "london", "Chandler e Monica casam em…", "Londres", ["Las Vegas, que é o sítio de outra quase-cena", "Paris", "Nova Jérsia apenas"]);
  add("fr-", "chef", "Monica é…", "chef", ["paleontóloga", "atriz de novela", "massagista"]);
  add("fr-", "nbc", "Friends passou na…", "NBC", ["ABC", "HBO", "BBC"]);

  var mf = [
    ["Jay Pritchett", "Ed O'Neill"],
    ["Gloria Pritchett", "Sofía Vergara"],
    ["Claire Dunphy", "Julie Bowen"],
    ["Phil Dunphy", "Ty Burrell"],
    ["Mitchell Pritchett", "Jesse Tyler Ferguson"],
    ["Cameron Tucker", "Eric Stonestreet"],
    ["Haley Dunphy", "Sarah Hyland"],
    ["Alex Dunphy", "Ariel Winter"],
    ["Luke Dunphy", "Nolan Gould"],
    ["Manny Delgado", "Rico Rodriguez"]
  ];
  mf.forEach(function (row, i) {
    add("mf-", "c" + i, "Quem interpreta " + row[0] + "?", row[1], ["Jennifer Aniston", "Courteney Cox", "Lisa Kudrow"]);
  });
  add("mf-", "start", "Modern Family estreou a…", "23 de setembro de 2009", ["22 de setembro de 1994", "8 de abril de 2020", "6 de maio de 2004"]);
  add("mf-", "end", "O último episódio passou a…", "8 de abril de 2020", ["23 de setembro de 2009", "6 de maio de 2004", "25 de agosto de 2014"]);
  add("mf-", "seasons", "Quantas temporadas teve?", "11", ["10", "8", "15"]);
  add("mf-", "eps", "Quantos episódios teve?", "250", ["236", "100", "180"]);
  add("mf-", "net", "Passou na…", "ABC", ["NBC", "HBO", "CBS"]);
  add("mf-", "format", "O formato é…", "mockumentary, com entrevistas à câmara", ["musical de palco", "noticiário", "animação"]);
  add("mf-", "emmy", "Ganhou o Emmy de melhor série de comédia…", "cinco vezes seguidas, de 2010 a 2014", ["uma vez, em 2002", "nunca", "dez vezes"]);
  add("mf-", "frasier", "Essas cinco vitórias empatam com…", "Frasier", ["Friends", "The Office", "Seinfeld"]);
  add("mf-", "fromfrasier", "Levitan e Lloyd vinham de…", "Frasier", ["Friends", "Cheers apenas, sem o Frasier", "The Simpsons"]);
  add("mf-", "colombia", "A Gloria é de…", "Colômbia", ["México, na versão que às vezes se confunde", "Espanha", "Argentina"]);
  add("mf-", "lily", "Lily é filha adotada de…", "Mitchell e Cameron", ["Phil e Claire", "Jay e Gloria", "Dylan e Haley"]);
  add("mf-", "joe", "Joe é o filho mais novo de…", "Jay e Gloria", ["Phil e Claire", "Mitchell e Cameron", "Manny"]);
  add("mf-", "manny", "Manny é filho da…", "Gloria, de antes do Jay", ["Claire", "Alex", "Lily"]);
  add("mf-", "philjob", "O Phil trabalha como…", "agente imobiliário", ["advogado, que é o Mitchell", "chef", "professor de música, que é uma das coisas do Cam"]);
  add("mf-", "mitchjob", "O Mitchell é…", "advogado", ["agente imobiliário", "dono de closets desde o piloto", "jogador de futebol americano"]);
  add("mf-", "clairejob", "A Claire é filha do…", "Jay", ["Phil", "Cameron", "Manny"]);
  add("mf-", "haley", "Haley, Alex e Luke são filhos de…", "Claire e Phil", ["Jay e Gloria", "Mitchell e Cameron", "Dylan"]);
  add("mf-", "dylan", "Dylan é o namorado recorrente da…", "Haley", ["Alex", "Lily", "Gloria"]);
  add("mf-", "stella", "Stella é…", "a cadela do Jay", ["a gata da Alex", "a pata do Luke", "a vizinha"]);
  add("mf-", "closet", "O negócio do Jay é de…", "armários e closets", ["imobiliário, que é o do Phil", "restaurante", "advocacia"]);
  add("mf-", "pilot", "O piloto foi escrito por…", "Steven Levitan e Christopher Lloyd", ["David Crane e Marta Kauffman", "Matt LeBlanc", "Sofía Vergara"]);
  add("mf-", "stonestreet", "Eric Stonestreet ganhou o Emmy de ator secundário em…", "2010 e outra vez em 2012", ["nunca", "só em 2002", "2020"]);
  add("mf-", "bowen", "Julie Bowen ganhou o Emmy de atriz secundária em…", "2011 e 2012", ["1994", "2004", "nunca"]);
  add("mf-", "burrell", "Ty Burrell ganhou o Emmy de ator secundário em…", "2011 e 2014", ["2009", "2020", "nunca"]);
  add("mf-", "lilyact", "A Lily, já crescida, é interpretada por…", "Aubrey Anderson-Emmons", ["Ariel Winter", "Sarah Hyland", "Sofía Vergara"]);
  add("mf-", "reid", "Reid Ewing interpreta…", "Dylan", ["Manny", "Luke", "Joe"]);
  add("mf-", "mock", "As entrevistas à câmara servem para…", "a família falar direto connosco, como num documentário", ["substituir todos os diálogos", "mostrar o público do estúdio", "cantar o genérico"]);

  var extra = [
    ["mal-full", "O nome completo do Malachi Barton é…", "Malachi Daniel Barton", ["Malachi James Barton", "Malachi Segura", "Daniel Barton"]],
    ["mal-beach", "A cidade onde o Malachi Barton nasceu chama-se…", "Virginia Beach", ["Miami Beach", "Long Beach", "Racine"]],
    ["mal-wraps", "Em Under Wraps ele foi…", "Marshall", ["Victor", "Beast", "Diego"]],
    ["mal-fletch", "Na ficha da Wikipedia, o papel dele em Camp Rock 3 é…", "Fletch", ["Shane", "Nate", "Jason"]],
    ["lia-date", "O dia de nascimento da Liamani Segura é…", "24 de outubro", ["20 de fevereiro", "16 de dezembro", "17 de outubro"]],
    ["lia-defjam", "Sunkissed saiu pela…", "Def Jam", ["Hollywood Records", "Geffen", "Epic"]],
    ["or-temecula", "A Olivia Rodrigo cresceu em…", "Temecula, ao lado de Murrieta", ["Estocolmo", "Londres", "Racine"]],
    ["or-half", "A Wikipedia descreve a Olivia Rodrigo como…", "filipino-americana", ["sueca", "inglesa", "portuguesa"]],
    ["or-deaf", "A Wikipedia regista que ela nasceu…", "com menos audição no ouvido esquerdo", ["sem voz", "sem ouvido direito apenas como rumor de fã", "cega"]],
    ["zara-solna", "Solna fica na área de…", "Estocolmo", ["Oslo", "Helsínquia", "Copenhaga"]],
    ["zara-age", "Em 2008, quando ganhou o Talang, a Zara Larsson tinha…", "10 anos", ["8 anos, número que uma ficha chegou a trocar", "16 anos", "21 anos"]],
    ["zara-uncover", "Uncover, de 2013, foi um êxito sobretudo na…", "Suécia e na Noruega", ["apenas nos Estados Unidos", "apenas em Portugal", "apenas no Japão"]],
    ["dean-messy-year", "Messy saiu em…", "2023", ["2021", "2017", "2008"]],
    ["dean-art-year", "The Art of Loving saiu em…", "2025", ["2023", "2021", "2019"]],
    ["freya-jesc-year", "A Freya Skye foi ao Junior Eurovision em…", "2022", ["2012", "2008", "2026"]],
    ["freya-bucks", "A Wikipedia indica o nascimento dela em…", "Buckinghamshire", ["Solna", "Murrieta", "Virginia Beach"]],
    ["mf-abc", "Modern Family é uma série da…", "ABC", ["NBC", "HBO", "Netflix, como origem"]],
    ["mf-mock2", "O formato mockumentary inclui…", "entrevistas das personagens à câmara", ["um coro grego", "apenas animação", "um narrador invisível o tempo todo"]],
    ["fr-manhattan", "Os seis amigos vivem em…", "Manhattan", ["Brooklyn como única morada", "Queens", "o Bronx"]],
    ["fr-warner", "Friends foi filmada nos estúdios da…", "Warner Bros., em Burbank", ["BBC, em Londres", "Marvel, em Atlanta", "uma rua de Lisboa"]],
    ["mv-capyear", "Captain America estreou nos comics em…", "1941", ["1961", "2008", "2011"]],
    ["mv-ffyear", "Fantastic Four, de Lee e Kirby, estreou em…", "1961", ["1941", "1966", "2008"]],
    ["mv-spidey", "Spider-Man, de Lee e Ditko, estreou em…", "1962", ["1966", "2002", "2017"]],
    ["mv-ironcomics", "Iron Man nos comics é de…", "1963", ["1941", "2008", "1966"]],
    ["mv-bpcomics", "Black Panther nos comics é de…", "1966", ["2018", "1961", "1941"]],
    ["mv-endgame", "Avengers: Endgame estreou em…", "2019", ["2012", "2018", "2008"]],
    ["mv-infinity", "Avengers: Infinity War estreou em…", "2018", ["2012", "2019", "2015"]],
    ["mv-civil", "Captain America: Civil War estreou em…", "2016", ["2011", "2014", "2019"]],
    ["mv-home", "Spider-Man: Homecoming estreou em…", "2017", ["2002", "2021", "2008"]],
    ["mv-far", "Spider-Man: Far From Home estreou em…", "2019", ["2017", "2021", "2002"]],
    ["mv-nwh", "Spider-Man: No Way Home estreou em…", "2021", ["2019", "2017", "2002"]],
    ["mv-ragnarok", "Thor: Ragnarok estreou em…", "2017", ["2011", "2013", "2022"]],
    ["mv-love", "Thor: Love and Thunder estreou em…", "2022", ["2017", "2011", "2019"]],
    ["mv-strange", "Doctor Strange estreou em…", "2016", ["1963, que é o comic", "2022", "2008"]],
    ["mv-mom", "Doctor Strange in the Multiverse of Madness estreou em…", "2022", ["2016", "2021", "2019"]],
    ["mv-widowfilm", "Black Widow, o filme, estreou em…", "2021", ["2010", "2012", "2019"]],
    ["mv-shang", "Shang-Chi estreou em…", "2021", ["2016", "2023", "2008"]],
    ["mv-marvels", "The Marvels estreou em…", "2023", ["2019", "2021", "2016"]],
    ["mv-quantum", "Ant-Man and the Wasp: Quantumania estreou em…", "2023", ["2015", "2018", "2019"]],
    ["mv-ant", "O primeiro Ant-Man estreou em…", "2015", ["2008", "2018", "2023"]],
    ["mv-wasp", "Ant-Man and the Wasp estreou em…", "2018", ["2015", "2023", "2012"]],
    ["mv-ultron", "Avengers: Age of Ultron estreou em…", "2015", ["2012", "2018", "2019"]],
    ["mv-gotg2", "Guardians of the Galaxy Vol. 2 estreou em…", "2017", ["2014", "2023", "2012"]],
    ["mv-gotg3", "Guardians of the Galaxy Vol. 3 estreou em…", "2023", ["2014", "2017", "2019"]],
    ["mv-winter", "Captain America: The Winter Soldier estreou em…", "2014", ["2011", "2016", "2021"]],
    ["mv-first", "Captain America: The First Avenger estreou em…", "2011", ["1941, que é o comic", "2008", "2012"]],
    ["mv-dark", "Thor: The Dark World estreou em…", "2013", ["2011", "2017", "2022"]],
    ["mv-im2", "Iron Man 2 estreou em…", "2010", ["2008", "2013", "2012"]],
    ["mv-im3", "Iron Man 3 estreou em…", "2013", ["2008", "2010", "2012"]],
    ["mv-hulk", "The Incredible Hulk do MCU estreou em…", "2008", ["2012", "1962", "2017"]],
    ["mv-bp2", "Black Panther: Wakanda Forever estreou em…", "2022", ["2018", "2020", "2016"]],
    ["fr-lasttitle", "O último episódio de Friends chama-se…", "The Last One", ["The One with the Blackout", "The Pilot", "The Reunion"]],
    ["fr-lastwriter", "The Last One foi escrito por…", "Marta Kauffman e David Crane", ["James Burrows", "Conan O'Brien", "Matt LeBlanc"]],
    ["fr-lastdir", "The Last One foi realizado por…", "Kevin S. Bright", ["David Crane", "Jennifer Aniston", "James Burrows"]],
    ["mf-finale", "O final de Modern Family foi a…", "8 de abril de 2020", ["23 de setembro de 2009", "25 de agosto de 2014", "6 de maio de 2004"]],
    ["mf-premiere", "A estreia de Modern Family foi a…", "23 de setembro de 2009", ["22 de setembro de 1994", "8 de abril de 2020", "1 de janeiro de 2010"]],
    ["mf-episodes", "Modern Family tem…", "250 episódios", ["236 episódios", "11 episódios", "100 episódios"]],
    ["mf-seasoncount", "Modern Family tem…", "11 temporadas", ["10 temporadas", "8 temporadas", "5 temporadas"]],
    ["or-geffen2", "A Olivia Rodrigo assinou com a Geffen em…", "2020", ["2003", "2015", "2023"]],
    ["or-sour-date", "Sour saiu a…", "21 de maio de 2021", ["8 de janeiro de 2021, que é o single", "2023", "2019"]],
    ["or-dl-date", "drivers license saiu a…", "8 de janeiro de 2021", ["21 de maio de 2021", "20 de fevereiro de 2003", "2019"]],
    ["lia-wiz-age", "A Liamani fez de Dorothy em The Wiz com…", "9 anos", ["2 anos", "16 anos", "21 anos"]],
    ["lia-hsm-year", "Entrou em High School Musical: The Musical: The Series em…", "2022, na terceira temporada", ["2008", "2015", "2026"]],
    ["zara-ten", "Depois do Talang, a Zara Larsson assinou com a Ten Music Group em…", "2012", ["2008", "2017", "2021"]],
    ["zara-ep", "O EP Introducing é de…", "2013", ["2008", "2017", "2021"]],
    ["zara-one", "O álbum 1, na Suécia, é de…", "2014", ["2017", "2008", "2021"]],
    ["dean-reason", "A canção que a levou a assinar, em 2019, chama-se…", "Reason to Stay", ["Man I Need", "Messy", "Dive, que veio depois"]],
    ["freya-label-year", "O anúncio do contrato com a Hollywood Records e com a Disney é de…", "fevereiro de 2024", ["2009", "2012", "2008"]],
    ["mv-norton", "O Bruce Banner de The Incredible Hulk, em 2008, foi…", "Edward Norton", ["Mark Ruffalo, que entrou depois", "Chris Evans", "Paul Bettany"]],
    ["mv-ruffalo", "A partir dos Avengers, o Hulk do MCU é…", "Mark Ruffalo", ["Edward Norton", "Chris Hemsworth", "Lou Ferrigno, só como voz clássica"]],
    ["fr-must", "Friends fez parte da grelha de quinta-feira da NBC conhecida como…", "Must-See TV", ["TGIF", "Must-See Sunday", "Adult Swim"]],
    ["fr-special", "O número 236 não inclui…", "um especial à parte", ["a temporada 10", "o piloto", "o elenco"]],
    ["mf-lily2", "Lily foi adotada por…", "Mitchell e Cameron", ["Phil e Claire", "Jay sozinho", "Manny"]],
    ["mf-joe2", "O filho mais novo do Jay e da Gloria chama-se…", "Joe", ["Luke", "Manny", "Dylan"]],
    ["mf-manny2", "Manny é filho da Gloria…", "de uma relação anterior ao Jay", ["e da Claire", "e da Alex", "adotado pelo Mitchell"]],
    ["or-bday", "O aniversário da Olivia Rodrigo é a…", "20 de fevereiro", ["24 de outubro", "16 de dezembro", "14 de março"]],
    ["mal-bday", "O aniversário do Malachi Barton é a…", "10 de março", ["24 de outubro", "17 de outubro", "20 de fevereiro"]],
    ["dean-bday", "O aniversário da Olivia Dean é a…", "14 de março", ["20 de fevereiro", "16 de dezembro", "17 de outubro"]],
    ["zara-bday", "O aniversário da Zara Larsson é a…", "16 de dezembro", ["14 de março", "20 de fevereiro", "10 de março"]],
    ["freya-bday", "O aniversário da Freya Skye é a…", "17 de outubro", ["24 de outubro", "16 de dezembro", "20 de fevereiro"]],
    ["lia-bday", "O aniversário da Liamani Segura é a…", "24 de outubro", ["17 de outubro", "10 de março", "14 de março"]],
    ["mv-parker", "Peter Parker é…", "Spider-Man", ["Iron Man", "Daredevil", "Hawkeye"]],
    ["mv-rogers", "Steve Rogers é…", "Captain America", ["Winter Soldier, que é o Bucky", "Falcon, que é o Sam", "Ant-Man"]],
    ["mv-stark", "Tony Stark é…", "Iron Man", ["War Machine, que é o Rhodey", "Spider-Man", "Thor"]],
    ["mv-banner", "Bruce Banner é…", "Hulk", ["Hawkeye", "Loki", "Star-Lord"]],
    ["mv-odinson", "Thor Odinson é…", "o deus do trovão da Marvel", ["o rei de Wakanda", "o dono da Stark Industries", "um mutante dos X-Men de 1963"]],
    ["mv-romanoff", "Natasha Romanoff é…", "Black Widow", ["Yelena, que é outra Viúva", "Peggy Carter", "Maria Hill"]],
    ["mv-barton", "Clint Barton é…", "Hawkeye", ["Kate Bishop, que veio depois", "Bucky", "Sam"]],
    ["mv-tchalla", "T'Challa é…", "Black Panther", ["Shuri", "Killmonger", "M'Baku"]],
    ["mv-quill2", "Peter Quill é…", "Star-Lord", ["Peter Parker", "Rocket", "Drax"]],
    ["mv-danvers", "Carol Danvers é…", "Captain Marvel", ["Kamala Khan", "Monica Rambeau, que é outra personagem", "Valkyrie"]],
    ["mv-strange2", "Stephen Strange é…", "Doctor Strange", ["Wong, que é o bibliotecário", "Mordo", "Kaecilius"]],
    ["fr-bing", "O apelido do Chandler é…", "Bing", ["Geller", "Green", "Buffay"]],
    ["fr-green", "O apelido da Rachel é…", "Green", ["Geller", "Bing", "Tribbiani"]],
    ["fr-buffay", "O apelido da Phoebe é…", "Buffay", ["Green", "Geller", "Bing"]],
    ["fr-trib", "O apelido do Joey é…", "Tribbiani", ["Bing", "Geller", "Green"]],
    ["mf-oneill", "Ed O'Neill interpreta…", "Jay Pritchett", ["Phil Dunphy", "Cameron Tucker", "Manny"]],
    ["mf-vergara", "Sofía Vergara interpreta…", "Gloria", ["Claire", "Haley", "Alex"]],
    ["mf-bowen2", "Julie Bowen interpreta…", "Claire Dunphy", ["Gloria", "Alex", "Lily"]],
    ["mf-burrell2", "Ty Burrell interpreta…", "Phil Dunphy", ["Jay", "Mitchell", "Luke"]],
    ["mf-jesse", "Jesse Tyler Ferguson interpreta…", "Mitchell Pritchett", ["Cameron", "Phil", "Dylan"]],
    ["mf-eric", "Eric Stonestreet interpreta…", "Cameron Tucker", ["Mitchell", "Jay", "Manny"]]
  ];
  extra.forEach(function (row) { more.push(T(row[0], row[1], row[2], row[3])); });
  root.TourTrivia.ITEMS = root.TourTrivia.ITEMS.concat(more);
})(typeof window !== "undefined" ? window : globalThis);
