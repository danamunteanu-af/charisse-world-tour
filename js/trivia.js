/* Trivia checked in December 2026.
   Skipped: follower counts, chart runs, ages phrased as "is now N",
   Liamani's parents' origins (Disney bio and Wikipedia disagree),
   Freya's town (Wikipedia: Buckinghamshire; one press bio said Southampton),
   Olivia Rodrigo's third-album title (a 2026 biography said it was upcoming; not used). */
(function (root) {
  "use strict";
  function T(id, q, answer, wrongs, source) {
    return { id: id, q: q, answer: answer, choices: [answer].concat(wrongs), source: source };
  }
  var ITEMS = [
    T("lia-born", "Onde nasceu a Liamani Segura?", "Racine, Wisconsin", ["Lisboa", "Londres", "São Paulo"], "Wikipedia; IMDb"),
    T("lia-born-when", "Em que ano nasceu a Liamani Segura?", "2008", ["2003", "2012", "1999"], "Wikipedia; IMDb, 24 de outubro de 2008"),
    T("lia-jobs", "A Liamani trabalha como…", "cantora e atriz", ["só guionista", "só realizadora", "só bailarina clássica"], "Wikipedia; Apple TV"),
    T("lia-label", "A que editora saiu o single Sunkissed, em 2024?", "Def Jam", ["Hollywood Records", "Motown apenas como grupo dos anos 60", "uma editora inventada da escola"], "Wikipedia"),
    T("lia-single", "Qual é o single de estreia da Liamani, de 2024?", "Sunkissed", ["drivers license", "Lush Life", "Vampire"], "Wikipedia"),
    T("lia-ep", "Que projeto de 2025 junta canções tiradas dos diários dela?", "Dear Little Me", ["Sour", "Guts", "So Good"], "Spotify, página da artista"),
    T("lia-hsm", "Que personagem fez em High School Musical: The Musical: The Series?", "Emmy", ["Nini", "Gina", "Ashlyn"], "Wikipedia; IMDb"),
    T("lia-wiz", "Aos 9 anos foi Dorothy em que musical de verão?", "The Wiz", ["Hamilton", "Wicked", "Cats"], "Wikipedia"),
    T("lia-self", "Como aprendeu a cantar, segundo o que ela própria conta?", "Sozinha, a ver vídeos, sem aulas de canto em criança", ["Num conservatório desde os 3 anos", "Só em playback", "Num coro de ópera"], "Wikipedia, citando a própria"),
    T("lia-anthem", "Que hino cantou em jogos dos Milwaukee Brewers e no Indy 500?", "The Star-Spangled Banner", ["God Save the King", "A Portuguesa", "Ode to Joy"], "Wikipedia"),
    T("lia-pink", "Em Descendants: Wicked Wonderland o papel anunciado dela é…", "Pink", ["Red", "Uma", "Mal"], "Wikipedia; bio Disney; Spotify"),
    T("lia-sage", "Em Camp Rock 3 o papel anunciado dela é…", "Sage", ["Mitchie", "Caitlyn", "Ella"], "Wikipedia; Spotify"),

    T("mal-born", "Onde nasceu o Malachi Barton?", "Virginia Beach, Virginia", ["Racine", "Londres", "Madrid"], "Wikipedia; TMDB"),
    T("mal-year", "Em que ano nasceu o Malachi Barton?", "2007", ["2008", "2003", "2010"], "Wikipedia, 10 de março de 2007"),
    T("mal-name", "O nome completo dele é…", "Malachi Daniel Barton", ["Malachi James Barton", "Michael Barton", "Malachi Segura"], "Wikipedia"),
    T("mal-beast", "Em Stuck in the Middle ele foi…", "Beast Diaz", ["Victor", "Colby", "Diego adulto"], "Wikipedia"),
    T("mal-victor", "Em Zombies 4: Dawn of the Vampires ele é…", "Victor", ["Zed", "Bucky", "Nova"], "Wikipedia; nola.com"),
    T("mal-valley", "Em The Villains of Valley View ele foi…", "Colby Madden", ["Beast Diaz", "Fletch", "Jake Dawson"], "Wikipedia"),
    T("mal-dora", "No filme Dora and the Lost City of Gold ele fez…", "o Diego em criança", ["o mapa", "Swiper", "o pai da Dora"], "Wikipedia"),
    T("mal-parents", "A mãe e o pai indicados na biografia são…", "Felicia Barton e Loren Barton", ["Joanna e Anthony Segura", "Agnetha e Anders Larsson", "Jennifer e Chris Rodrigo"], "Wikipedia"),

    T("freya-born", "A Freya Skye nasceu em que país?", "Inglaterra", ["Suécia", "Estados Unidos", "Portugal"], "Wikipedia; Hollywood Records"),
    T("freya-year", "Em que ano nasceu a Freya Skye?", "2009", ["2003", "1997", "2014"], "Wikipedia, 17 de outubro de 2009"),
    T("freya-jesc", "Em 2022 representou o Reino Unido em que concurso?", "Junior Eurovision", ["Eurovisão sénior, como vencedora", "The Voice USA", "American Idol"], "Wikipedia; Hollywood Records"),
    T("freya-label", "Depois desse concurso assinou com…", "Hollywood Records", ["Def Jam", "Geffen", "Ten Music apenas"], "Hollywood Records; Wikipedia"),
    T("freya-nova", "Em Zombies 4 ela é…", "Nova Bright", ["Victor", "Sage", "Pink"], "Wikipedia; Hollywood Records"),
    T("freya-name", "O apelido completo de nascimento, na biografia, inclui…", "Jones", ["Larsson", "Rodrigo", "Segura"], "Wikipedia: Freya Skye Jones"),

    T("or-born", "Onde nasceu a Olivia Rodrigo?", "Murrieta, Califórnia", ["Estocolmo", "Londres", "Racine"], "Wikipedia; Biography.com"),
    T("or-year", "Em que ano nasceu a Olivia Rodrigo?", "2003", ["2008", "1997", "1999"], "Wikipedia, 20 de fevereiro de 2003"),
    T("or-nini", "Em High School Musical: The Musical: The Series ela foi…", "Nini Salazar-Roberts", ["Emmy", "Gina", "Paige, nesse série"], "Wikipedia; bio Disney"),
    T("or-biza", "Antes disso, na Disney Channel, foi a Paige em…", "Bizaardvark", ["Stuck in the Middle", "Zombies", "Camp Rock"], "Wikipedia; Biography.com"),
    T("or-song", "Que canção escreveu para a personagem Nini?", "All I Want", ["Sunkissed", "Lush Life", "Man I Need"], "Bio Disney; Wikipedia"),
    T("or-single", "O single de estreia na Geffen, em janeiro de 2021, foi…", "drivers license", ["vampire", "good 4 u", "deja vu"], "Wikipedia"),
    T("or-sour", "O álbum de estreia, de maio de 2021, chama-se…", "Sour", ["Guts", "Messy", "So Good"], "Wikipedia; Biography.com"),
    T("or-guts", "O segundo álbum de estúdio, de 2023, chama-se…", "Guts", ["Sour", "The Art of Loving", "Poster Girl"], "Biography.com; Wikipedia"),
    T("or-geffen", "Em 2020 assinou com…", "Geffen Records", ["Def Jam", "Hollywood Records", "Epic"], "Wikipedia"),

    T("zara-born", "Onde nasceu a Zara Larsson?", "Solna, na área de Estocolmo", ["Murrieta", "Londres", "Oslo"], "Wikipedia; Sony Music UK"),
    T("zara-year", "Em que ano nasceu a Zara Larsson?", "1997", ["2003", "2008", "1990"], "Wikipedia, 16 de dezembro de 1997"),
    T("zara-talang", "Que concurso sueco ganhou em 2008, aos 10 anos?", "Talang", ["Idol USA", "Junior Eurovision", "The X Factor UK"], "Wikipedia; The Guardian"),
    T("zara-lush", "Que single de 2015 a levou ao público internacional?", "Lush Life", ["drivers license", "Sunkissed", "Man I Need"], "Wikipedia; Sony Music UK"),
    T("zara-mnek", "Never Forget You é uma colaboração com…", "MNEK", ["Sam Fender", "Clean Bandit, nessa canção", "Dan Nigro"], "Wikipedia"),
    T("zara-album", "Lush Life e Never Forget You entram no álbum internacional…", "So Good", ["Sour", "Messy", "1, que é o álbum sueco anterior"], "Wikipedia; Sony Music UK"),
    T("zara-symphony", "Em que êxito dos Clean Bandit é que a voz dela entra?", "Symphony", ["Rockabye", "Rather Be", "Mozart's House"], "Wikipedia"),

    T("dean-born", "A Olivia Dean é cantora de que país?", "Inglaterra", ["Suécia", "Estados Unidos", "Canadá"], "Wikipedia; BBC"),
    T("dean-year", "Em que ano nasceu a Olivia Dean?", "1999", ["2003", "1997", "2008"], "Wikipedia, 14 de março de 1999"),
    T("dean-messy", "O álbum de estreia, de 2023, chama-se…", "Messy", ["Sour", "So Good", "The Art of Loving"], "Wikipedia"),
    T("dean-art", "O segundo álbum, de 2025, chama-se…", "The Art of Loving", ["Guts", "Poster Girl", "Messy"], "Wikipedia; The Guardian"),
    T("dean-brits", "Nos Brit Awards de 2026 ganhou álbum, artista e ainda…", "melhor pop e a canção Rein Me In, com Sam Fender", ["só melhor artista nova de 2024", "o Talang", "o Junior Eurovision"], "The Guardian; BBC, 28 de fevereiro de 2026"),
    T("dean-grammy", "Em 2026 ganhou o Grammy de…", "Best New Artist", ["Best Music Video apenas", "nenhum Grammy", "Best Opera Recording"], "The Guardian; BBC; Wikipedia"),
    T("dean-single", "Man I Need é um single de…", "The Art of Loving", ["Messy apenas", "Sour", "So Good"], "Wikipedia; BBC"),

    T("mf-years", "Modern Family passou na ABC entre…", "2009 e 2020", ["1994 e 2004", "2016 e 2023", "2001 e 2010"], "conhecimento estável da série; 11 temporadas"),
    T("mf-style", "A série é filmada como se fosse…", "um documentário, com entrevistas à câmara", ["um musical de palco", "um noticiário desportivo", "animação"], "formato mockumentary da série"),
    T("mf-jay", "O pai da família alargada chama-se…", "Jay Pritchett", ["Phil Dunphy", "Mitchell Pritchett", "Cameron Tucker"], "elenco principal"),
    T("mf-phil", "O pai trapalhão da Claire é…", "Phil Dunphy", ["Jay", "Manny", "Luke adulto"], "elenco principal"),
    T("mf-mitchell", "Mitchell e Cameron são…", "um casal com uma filha adotada, a Lily", ["irmãos da Gloria", "os pais da Haley", "vizinhos sem filhos"], "enredo central"),
    T("mf-gloria", "A Gloria é mulher do Jay e mãe do…", "Manny", ["Luke", "Joe apenas, sem o Manny", "Alex"], "enredo central"),
    T("mf-creators", "Os criadores da série são…", "Steven Levitan e Christopher Lloyd", ["David Crane e Marta Kauffman", "Stan Lee e Jack Kirby", "Shonda Rhimes"], "ficha da série"),
    T("mf-kids", "Haley, Alex e Luke são filhos de…", "Claire e Phil", ["Jay e Gloria", "Mitchell e Cameron", "Manny"], "enredo central"),

    T("fr-years", "Friends passou na NBC entre…", "1994 e 2004", ["2009 e 2020", "1984 e 1994", "2001 e 2011"], "10 temporadas, ficha estável"),
    T("fr-cafe", "O café onde se sentam chama-se…", "Central Perk", ["Monk's", "MacLaren's", "Café do Sofá"], "cenário principal"),
    T("fr-creators", "Quem criou Friends?", "David Crane e Marta Kauffman", ["Levitan e Lloyd", "Stan Lee", "Dan Nigro"], "ficha da série"),
    T("fr-six", "Quantos amigos dão nome ao grupo central?", "6", ["4", "5", "8"], "elenco principal"),
    T("fr-ross", "Ross é irmão de…", "Monica", ["Rachel", "Phoebe", "Joey"], "enredo central"),
    T("fr-joey", "A frase de Joey sobre a comida, a mais citada, começa por…", "Joey doesn't share food", ["How you doin' é outra frase, não esta", "We were on a break", "Pivot"], "a frase da comida é distinta de How you doin'"),
    T("fr-pivot", "Pivot! é o grito do Ross a tentar…", "subir um sofá pelas escadas", ["pedir um café", "casar em Londres", "tocar guitarra"], "episódio The One with the Cop"),
    T("fr-phoebe", "A canção cómica da Phoebe chama-se…", "Smelly Cat", ["Smelly Dog", "Central Cat", "I'll Be There for You, que é o genérico"], "episódio da série; o genérico é dos Rembrandts"),

    T("mv-iron", "O primeiro filme do Marvel Cinematic Universe foi…", "Iron Man, em 2008", ["Avengers, em 2012", "Spider-Man, em 2002", "Black Panther, em 2018"], "ordem do MCU"),
    T("mv-avengers", "Os Vingadores originais do cinema de 2012 juntam, entre outros…", "Iron Man, Captain America, Thor, Hulk, Black Widow e Hawkeye", ["só os X-Men", "só o Batman e o Superman", "os Fantastic Four de 2005"], "The Avengers, 2012"),
    T("mv-spider", "Spider-Man foi criado nos comics por…", "Stan Lee e Steve Ditko", ["Bob Kane só", "Walt Disney", "Jack Kirby sozinho, sem o Ditko"], "Marvel Comics, 1962"),
    T("mv-panther", "Black Panther, o rei de Wakanda, apareceu primeiro nos comics em…", "1966", ["2008", "2018", "1938"], "Fantastic Four n.º 52, 1966"),
    T("mv-stan", "Stan Lee foi, durante décadas…", "editor e argumentista da Marvel", ["o realizador de todos os filmes da Disney", "o desenhador único do Batman", "um ator só de teatro"], "história da Marvel Comics"),
    T("mv-wakanda", "Wakanda, a casa do Black Panther, é…", "um país africano fictício", ["uma cidade de Nova Iorque", "um planeta dos Guardiões", "uma escola de magia"], "comics e filme de 2018"),
    T("mv-groot", "Nos Guardiões da Galáxia, a frase habitual do Groot é…", "I am Groot", ["I am Steve", "We are Groot logo no início, sem a frase curta", "Excelsior"], "Guardians of the Galaxy"),
    T("mv-captain", "O primeiro nome civil do Captain America é…", "Steve Rogers", ["Tony Stark", "Bruce Banner", "Peter Parker"], "comics, 1941")
  ];

  root.TourTrivia = {
    ITEMS: ITEMS,
    byTag: function (tag) {
      return ITEMS.filter(function (t) { return t.id.indexOf(tag) === 0; });
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
