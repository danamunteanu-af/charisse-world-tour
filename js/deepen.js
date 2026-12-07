/* Extra situations so each thin lesson has a bank of its own.
   Original sentences only. Order items have one fair sequence. */
(function (root) {
  "use strict";

  function sortItem(id, prompt, zones, pieces, easy) {
    return { id: id, easy: !!easy, prompt: prompt, zones: zones, pieces: pieces };
  }
  function orderFrom(id, prompt, lines, easy) {
    return {
      id: id,
      easy: !!easy,
      prompt: prompt,
      pieces: lines.map(function (label, i) { return { id: "w" + i, label: label }; }),
      order: lines.map(function (_, i) { return "w" + i; })
    };
  }
  function rows(prefix, prompt, list) {
    var out = [];
    var seen = {};
    list.forEach(function (lines) {
      var sig = lines.join(">");
      if (seen[sig]) return;
      seen[sig] = 1;
      out.push(orderFrom(prefix + "-" + out.length, prompt, lines, out.length < 6));
    });
    return out;
  }
  function vary(prefix, list) {
    var out = [];
    var seen = {};
    list.forEach(function (row) {
      var sig = row.lines.join(">");
      if (seen[sig]) return;
      seen[sig] = 1;
      out.push(orderFrom(prefix + "-" + out.length, row.prompt, row.lines, out.length < 6));
    });
    return out;
  }
  function mix(prefix, prompt, zones, pools) {
    var keys = zones.map(function (z) { return z.id; });
    var out = [];
    var seen = {};
    var total = 1;
    keys.forEach(function (k) { total *= pools[k].length; });
    for (var t = 0; t < total && out.length < 36; t++) {
      var n = t;
      var pieces = [];
      var parts = [];
      var labels = {};
      var ok = true;
      for (var k = 0; k < keys.length; k++) {
        var arr = pools[keys[k]];
        var sentence = arr[n % arr.length];
        n = Math.floor(n / arr.length);
        if (labels[sentence]) ok = false;
        labels[sentence] = 1;
        parts.push(sentence + "@" + keys[k]);
        pieces.push({ id: "p" + k, label: sentence, correct: keys[k] });
      }
      parts.sort();
      var sig = parts.join("|");
      if (ok && !seen[sig]) {
        seen[sig] = 1;
        out.push(sortItem(prefix + "-" + out.length, prompt, zones, pieces, out.length < 6));
      }
    }
    return out;
  }
  function combos(list, k, limit) {
    var out = [];
    function rec(start, acc) {
      if (out.length >= limit) return;
      if (acc.length === k) { out.push(acc.slice()); return; }
      for (var i = start; i < list.length; i++) {
        acc.push(list[i]);
        rec(i + 1, acc);
        acc.pop();
        if (out.length >= limit) return;
      }
    }
    rec(0, []);
    return out;
  }
  function dated(prefix, prompt, events, k) {
    var sets = combos(events, k, 36);
    return sets.map(function (set, i) {
      var lines = set.map(function (ev) { return ev[0] + " · " + ev[1]; });
      return orderFrom(prefix + "-" + i, prompt, lines, i < 6);
    });
  }

  function extra(id) {
    if (id === "en-passive") return rows("dx-pass", "Passive. Put the receiver first, then be + past participle, then who or where.", [
      ["The song", "was written", "by her"],
      ["The film", "was shot", "in Lisbon"],
      ["The chorus", "is sung", "by the whole room"],
      ["The review", "was published", "on Friday"],
      ["The lights", "were fixed", "before the show"],
      ["The bridge", "was changed", "by the guitarist"],
      ["The tickets", "were sold", "online"],
      ["The drum kit", "was left", "on the bus"],
      ["The poster", "was designed", "by a friend"],
      ["The encore", "is chosen", "by the band"],
      ["The interview", "was recorded", "in the dressing room"],
      ["The harmony", "was added", "in the studio"],
      ["The seats", "were numbered", "by the venue"],
      ["The video", "was edited", "last night"],
      ["The score", "is read", "by the string players"],
      ["The microphone", "was tested", "at noon"],
      ["The jacket", "was mended", "by her mother"],
      ["The set list", "was printed", "twice"],
      ["The chorus", "was rewritten", "after rehearsal"],
      ["The photos", "were taken", "from the balcony"],
      ["The piano", "is tuned", "every Monday"],
      ["The documentary", "was narrated", "by the drummer"],
      ["The contract", "was signed", "in March"],
      ["The delay", "was caused", "by the storm"],
      ["The final scene", "was filmed", "at dawn"],
      ["The lyrics", "were translated", "into Portuguese"],
      ["The award", "was given", "to the whole cast"],
      ["The soundcheck", "is led", "by the engineer"],
      ["The old chorus", "was dropped", "from the set"],
      ["The trailer", "was released", "on Monday"],
      ["The violin part", "was written", "in the hotel"],
      ["The doors", "were opened", "at seven"]
    ]);

    if (id === "en-relative") return rows("dx-rel", "Stick the extra fact to the noun. The pronoun has to match: who, which, whose or where.", [
      ["the drummer", "who", "opened the show"],
      ["the city", "where", "they filmed the video"],
      ["the singer", "whose", "jacket is gold"],
      ["the song", "which", "closed the night"],
      ["the room", "where", "we rehearsed"],
      ["the guitarist", "who", "wrote the bridge"],
      ["the film", "which", "won the audience prize"],
      ["the fan", "whose", "letter arrived today"],
      ["the theatre", "where", "the tour started"],
      ["the engineer", "who", "saved the recording"],
      ["the chorus", "which", "everyone can sing"],
      ["the director", "whose", "notes were strict"],
      ["the hotel", "where", "she finished the lyric"],
      ["the dancer", "who", "missed the first cue"],
      ["the album", "which", "came out in May"],
      ["the violinist", "whose", "bow snapped"],
      ["the station", "where", "we missed the train"],
      ["the critic", "who", "stayed for the encore"],
      ["the scene", "which", "was cut from the film"],
      ["the photographer", "whose", "camera failed"],
      ["the café", "where", "the band wrote the second verse"],
      ["the actor", "who", "played the younger sister"],
      ["the poster", "which", "went up yesterday"],
      ["the manager", "whose", "plan kept changing"],
      ["the studio", "where", "the vocal was recorded"],
      ["the backup singer", "who", "found the harmony"],
      ["the documentary", "which", "follows one tour"],
      ["the designer", "whose", "sketches are in pencil"],
      ["the harbour", "where", "the last scene happens"],
      ["the pianist", "who", "never looks at the keys"],
      ["the review", "which", "quotes the quiet verse"],
      ["the aunt", "whose", "flat became the rehearsal room"]
    ]);

    if (id === "en-reported") return vary("dx-rep", [
      { prompt: 'She said, "I am tired." Report it. The telling comes first.', lines: ["She said", "she was tired"] },
      { prompt: 'They said, "We will play it again."', lines: ["They said", "they would play it again"] },
      { prompt: 'He said, "I have missed the train."', lines: ["He told me", "he had missed the train"] },
      { prompt: 'She said, "The encore is long."', lines: ["She said", "the encore was long"] },
      { prompt: 'I said, "I can stay for the soundcheck."', lines: ["I said", "I could stay for the soundcheck"] },
      { prompt: 'We said, "We are ready."', lines: ["We said", "we were ready"] },
      { prompt: 'She said, "I love this city."', lines: ["She said", "she loved this city"] },
      { prompt: 'He said, "I do not know the bridge."', lines: ["He said", "he did not know the bridge"] },
      { prompt: 'They said, "We have never played here."', lines: ["They said", "they had never played there"] },
      { prompt: 'She said, "I will call you after the show."', lines: ["She said", "she would call me after the show"] },
      { prompt: 'He said, "The lights are too bright."', lines: ["He said", "the lights were too bright"] },
      { prompt: 'She said, "I wrote this on the bus."', lines: ["She said", "she had written it on the bus"] },
      { prompt: 'They said, "We may add a string part."', lines: ["They said", "they might add a string part"] },
      { prompt: 'I said, "I need a quieter room."', lines: ["I said", "I needed a quieter room"] },
      { prompt: 'She said, "My mother is in the front row."', lines: ["She said", "her mother was in the front row"] },
      { prompt: 'He said, "I have lost the tuner."', lines: ["He said", "he had lost the tuner"] },
      { prompt: 'We said, "We cannot hear the bass."', lines: ["We said", "we could not hear the bass"] },
      { prompt: 'She said, "This chorus is too fast."', lines: ["She said", "that chorus was too fast"] },
      { prompt: 'He said, "I will fix the harmony tonight."', lines: ["He said", "he would fix the harmony that night"] },
      { prompt: 'They said, "The film starts at nine."', lines: ["They said", "the film started at nine"] },
      { prompt: 'She said, "I have already learned the words."', lines: ["She said", "she had already learned the words"] },
      { prompt: 'I said, "I am not nervous any more."', lines: ["I said", "I was not nervous any more"] },
      { prompt: 'He said, "We were on a break from rehearsal."', lines: ["He said", "they had been on a break from rehearsal"] },
      { prompt: 'She said, "Tell the drummer to wait."', lines: ["She told me", "to tell the drummer to wait"] },
      { prompt: 'They said, "Do not film the rehearsal."', lines: ["They told us", "not to film the rehearsal"] },
      { prompt: 'He said, "Please save me a seat."', lines: ["He asked me", "to save him a seat"] },
      { prompt: 'She said, "Where is the second verse?"', lines: ["She asked", "where the second verse was"] },
      { prompt: 'I said, "Can you hear the click?"', lines: ["I asked", "if they could hear the click"] },
      { prompt: 'He said, "What time is the encore?"', lines: ["He asked", "what time the encore was"] },
      { prompt: 'She said, "I must leave before the last train."', lines: ["She said", "she had to leave before the last train"] },
      { prompt: 'They said, "The review is unfair."', lines: ["They said", "the review was unfair"] },
      { prompt: 'She said, "I have never sung this live."', lines: ["She said", "she had never sung it live"] }
    ]);

    if (id === "en-if") return vary("dx-if", [
      { prompt: "Real future. Condition first, then will.", lines: ["If it rains", "we will move the encore inside"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If she arrives early", "we will soundcheck"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If the train is late", "we will start with the slow song"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If you come", "I will save you a seat"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If the chorus sticks", "the room will sing it"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If the lights fail", "we will finish acoustic"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If he finds the tuner", "the guitar will be ready"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If the review is kind", "she will read it twice"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If we miss the tram", "we will walk to the venue"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If the ending works", "we will keep it"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If you text me", "I will leave a ticket at the door"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If the crowd is quiet", "she will sing the verse unaccompanied"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If the film starts late", "we will still stay"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If the bridge is too high", "I will take it down a tone"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If they open the windows", "the street will hear the chorus"] },
      { prompt: "Real future. Condition first, then will.", lines: ["If the drummer nods", "we will go straight into the encore"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If I knew the bridge", "I would sing it tonight"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If we had a bigger room", "we would add strings"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If she were here", "she would fix the harmony"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If I spoke Japanese", "I would read the credits"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If he were less nervous", "he would take the solo"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If the venue were smaller", "we would skip the monitors"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If I had the words", "I would answer the critic"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If they were on time", "we would film the rehearsal"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If the song were slower", "the lyric would land"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If I were you", "I would keep the quiet ending"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If we knew the city", "we would walk"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If she had a piano here", "she would try the new chord"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If the budget were larger", "we would hire a string quartet"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If I weren't hoarse", "I would sing the high note"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If the scene were longer", "the silence would make sense"] },
      { prompt: "Imagined present. Would is not the past here.", lines: ["If he understood the chart", "he would come in on bar nine"] }
    ]);

    if (id === "en-modals") return mix("dx-mod", "How sure is the speaker? Must, can't and might are deductions, not rules of the venue.", [
      { id: "u", label: "Sure it is true" },
      { id: "n", label: "Sure it is not" },
      { id: "y", label: "Only possible" }
    ], {
      u: [
        "The lights are out and her case is gone. She must be on the way home.",
        "Everyone is on their feet. The last note must have landed.",
        "He has the only key. He must be the one who locked the room.",
        "The score is in her handwriting. She must have written the bridge.",
        "There is only one pair of shoes by the door. She must be alone.",
        "The metronome is still clicking. Someone must still be in the studio.",
        "The ticket scan matches her name. That must be her seat.",
        "The vocal is dry and close. It must have been recorded in a small room.",
        "He knew the cue without looking. He must have rehearsed it.",
        "The cake has her name on it. This must be her birthday show.",
        "The train is empty and the board says cancelled. She must be stuck.",
        "The mix sounds finished. They must have approved it."
      ],
      n: [
        "She can't be in the front row. Every seat there is empty.",
        "It can't be midnight. The sun is up.",
        "He can't be the drummer. He is holding a violin.",
        "This can't be the original tape. The label says next year.",
        "She can't have missed the show. I watched her take the bow.",
        "That can't be her jacket. Hers has a gold zipper.",
        "He can't be lost. He is standing under the sign he asked for.",
        "The chorus can't be in 3/4. I counted four.",
        "She can't be asleep. She just answered the talkback.",
        "This can't be a live vocal. There is no breath in it.",
        "He can't have taken the late train. It was cancelled before he arrived.",
        "The scene can't be the ending. The credits have not started."
      ],
      y: [
        "She might sing the old chorus.",
        "They might add a string part.",
        "The train might be late.",
        "The director might cut the last scene.",
        "He might take the solo if his voice holds.",
        "We might film the encore.",
        "The review might be kinder than she expects.",
        "She might change the bridge after tonight.",
        "The rain might keep the crowd in the hall.",
        "They might release the acoustic version.",
        "The guitarist might sit this song out.",
        "I might stay for the second screening."
      ]
    });

    if (id === "en-vocab") return vary("dx-voc", [
      { prompt: "Cause first, then the result you can name.", lines: ["The ending affected her.", "The effect was a long silence."] },
      { prompt: "Tell needs a person. Say does not.", lines: ["She told me the title.", "She said the title quietly."] },
      { prompt: "Borrow is take. Lend is give.", lines: ["Can I borrow your tuner?", "I can lend you mine."] },
      { prompt: "Actually corrects a fact. Currently means now.", lines: ["Actually, the bridge is new.", "She is currently on tour."] },
      { prompt: "Sensible is wise. Sensitive is easily hurt.", lines: ["Be sensible with the budget.", "The scene is too sensitive to joke about."] },
      { prompt: "Fewer for countable things. Less for amounts.", lines: ["Fewer tickets were left.", "There was less time than we thought."] },
      { prompt: "Advice is the noun. Advise is the verb.", lines: ["Her advice was to cut the verse.", "I would advise you to keep it."] },
      { prompt: "Lose is the verb. Loose is not tight.", lines: ["Do not lose the click track.", "The bass string is loose."] },
      { prompt: "Quite means fairly. Quiet means soft.", lines: ["The room was quite full.", "The verse is meant to be quiet."] },
      { prompt: "Raise takes an object. Rise does not.", lines: ["They raised the ticket price.", "The curtain will rise at nine."] },
      { prompt: "Remind means make someone remember.", lines: ["Remind me about the cue.", "I must remember the cue myself."] },
      { prompt: "Lie is recline. Lay needs an object.", lines: ["The cable should lie flat.", "Lay the score on the piano."] },
      { prompt: "Historic means important in history. Historical means about history.", lines: ["It was a historic first show.", "The film uses historical photos."] },
      { prompt: "Ensure means make sure.", lines: ["Please ensure the door is shut.", "I can assure you the take is safe."] },
      { prompt: "Imply is hint. Infer is conclude.", lines: ["The pause implies doubt.", "The critic inferred a quarrel."] },
      { prompt: "Principal is the main one. Principle is a rule.", lines: ["The principal theme returns.", "On principle she credits the band."] },
      { prompt: "Complement completes. Compliment praises.", lines: ["The strings complement the vocal.", "He paid her a compliment on the ending."] },
      { prompt: "Economic is about money systems. Economical means not wasteful.", lines: ["The tour has an economic risk.", "An economical set uses one light."] },
      { prompt: "Continuous does not stop. Continual keeps coming back.", lines: ["A continuous drone under the verse.", "Continual interruptions from the hallway."] },
      { prompt: "Farther is distance. Further is additional.", lines: ["The balcony is farther from the stage.", "We need further rehearsal."] },
      { prompt: "Job is a role. Work is the activity or the result.", lines: ["Her job is to lead the vocal.", "The work of the night is the quiet song."] },
      { prompt: "Travel is the verb. A trip is one journey.", lines: ["They travel by night train.", "The trip to Porto takes three hours."] },
      { prompt: "Hear is receive sound. Listen is pay attention.", lines: ["I can hear the street.", "Listen for the click on bar four."] },
      { prompt: "Look at is a glance. Watch is attention over time.", lines: ["Look at the new chart.", "Watch the conductor, not the crowd."] },
      { prompt: "Say who did it, then the precise verb.", lines: ["She made a mistake in the lyric.", "She did her best on the high note."] },
      { prompt: "Avoid means keep away. Prevent means stop something happening.", lines: ["Avoid the muddy monitor.", "A click track can prevent a rushed chorus."] },
      { prompt: "Bring is toward here. Take is away.", lines: ["Bring the spare lead.", "Take the broken one to the shop."] },
      { prompt: "Speak is formal or a language. Talk is a conversation.", lines: ["She speaks three languages.", "We need to talk about the ending."] },
      { prompt: "During is in the middle of. While joins two actions.", lines: ["Nobody clapped during the verse.", "She smiled while the band tuned."] },
      { prompt: "Already is sooner than expected. Yet belongs with negatives and questions.", lines: ["She has already learned it.", "She has not sung it live yet."] },
      { prompt: "Hardly means almost not. Hard means difficult.", lines: ["I could hardly hear the bass.", "The modulation is hard."] },
      { prompt: "Especially marks the strongest case.", lines: ["The hall was cold, especially near the door.", "The whole set worked, particularly the last song."] }
    ]);

    if (id === "en-review") return rows("dx-rev", "Order the review: what it is, then the turn (although, however, so...that), then your last thought.", [
      ["It is a short film about a first tour.", "Although the ending is abrupt, the songs carry it.", "I would watch it again on the train."],
      ["The chorus is so direct that the room sings it.", "However, the bridge feels crowded.", "I would still play it on the way home."],
      ["It is a concert film shot in one hall.", "The last song is so quiet that people lean in.", "However, the cameras miss the drummer."],
      ["This is a debut album of eleven songs.", "Although the production is glossy, the lyric stays plain.", "I would start a friend on track four."],
      ["The episode follows one rehearsal.", "It is so tightly cut that an hour feels short.", "However, the argument in the middle is never explained."],
      ["She plays a musician who will not compromise the ending.", "Although the plot is familiar, the silence before the chorus is not.", "I left wanting the real set list."],
      ["The documentary stays with one band for a month.", "However, it avoids the easy triumph.", "The tired bus scene is the one I trust."],
      ["Track seven is a piano ballad.", "The vocal is so close that you hear the breath.", "Although it is the shortest song, it is the centre."],
      ["The series uses mock interviews, like a family sitcom.", "However, the jokes never mock the music itself.", "I would show a sceptical friend the second episode."],
      ["This novel is about a girl who joins a touring crew.", "Although the romance is slight, the work backstage is exact.", "I finished it in two nights."],
      ["The live album keeps the talking between songs.", "It is so honest that the flubbed note stays in.", "However, the mix favours the vocal over the bass."],
      ["A critic called the show small.", "Although the room was small, the arrangement was not.", "I would rather have this than a bigger, emptier night."],
      ["The music video is one continuous take.", "However, the story inside it is hard to follow.", "The final look into the lens saves it."],
      ["The podcast interviews songwriters about craft.", "The host listens so carefully that guests slow down.", "Although some episodes wander, the best ones are about rewriting."],
      ["It is a comedy about a school band.", "Although the plot is silly, the rehearsal scenes are accurate.", "I laughed and I also winced."],
      ["The score uses only strings and voice.", "It is so spare that a wrong note would show.", "However, nothing here is showing off."],
      ["This biography stops before the famous years.", "Although that sounds incomplete, it is the point.", "I understand the later songs better now."],
      ["The play is set in a dressing room.", "However, we never see the concert.", "The absence makes the nerves louder."],
      ["Her second record is darker than the first.", "The hooks are so strong that the dark does not sink it.", "Although I miss the jokes, I trust this one more."],
      ["The film ends on a song instead of a speech.", "Although some viewers will want a clearer moral, I did not.", "The song says the complicated part."],
      ["A friend recommended the acoustic version.", "It is so different that it feels like another song.", "However, the lyric finally makes sense to me."],
      ["The exhibition pairs posters with headphones.", "However, the headphones are too loud for the room.", "The posters alone are worth the visit."],
      ["This is a review of a review, and it knows it.", "Although the tone is playful, the standard is serious.", "I would assign it in a writing class."],
      ["The opening number is almost a joke.", "However, the third song drops the joke.", "That turn is why the show works."],
      ["The translation keeps the rhyme.", "It is so faithful to the sound that one image blurs.", "Although I noticed, I would still use this version."],
      ["The director cuts on the breath, not on the beat.", "Although that is unusual, it suits this singer.", "I stopped tapping along, which was the idea."],
      ["The memoir is short and specific.", "However, it never pretends one tour explains a life.", "I respected that limit."],
      ["Two friends argue about the same film.", "Although they saw it together, they describe different endings.", "The argument is more interesting than a summary."],
      ["The chorus quotes a nursery shape, not a real nursery rhyme.", "However, the context makes it uneasy.", "I would not call it a happy song."],
      ["It is a warm record.", "Although warmth can mean vague, this one is precise.", "I know exactly which room she is singing from."],
      ["The last essay is about stage fright.", "It is so exact that it is useful, not only sad.", "However, it refuses a neat cure."],
      ["A B2 reader can follow this script.", "Although the jokes are fast, the grammar is clean.", "I would read a scene aloud before writing my own."]
    ]);

    if (id === "pt-poema") return vary("dx-poema", [
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["O foco aquece o chão", "e a sala prende o ar.", "Eu conto mais um são", "e saio devagar."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["O medo pede pausa,", "a voz pede canção.", "Um puxa pela causa,", "o outro pede ação."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["Guardei o verso inteiro", "no bolso do casaco.", "Saí do camarim primeiro", "e o coro ficou no saco."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["A mãe fica a contar", "antes de eu entrar.", "O coração quer saltar", "e adianta-se a cantar."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["Há pó de luz no chão", "e sombra no refrão.", "Eu penteio a mão", "e solto a comoção."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["O comboio parte tarde,", "a cidade fica atrás.", "Eu levo o que é cobarde", "e o que eu quero a mais."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["Escrevo com lápis gasto", "à mesa do café.", "O que era quase um rasto", "já canta de pé."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["O espelho devolve o medo", "maior do que eu estou.", "Eu pisco, e já não o vedo:", "cabe, e mesmo assim vou."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["Chove no vidro do carro", "a caminho do ensaio.", "O mundo lá fora é barro.", "Aqui dentro é o raio."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["Não quero a nota perfeita", "se a frase ficar fria.", "Quero a voz que se enfeita", "da minha alegria."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["Fica tudo em silêncio", "quando a luz se acende.", "Eu trago o meu receio", "e a frase que me defende."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["Guardo um verso no pulso", "escrito a caneta azul.", "Se a memória tem impulso,", "o pulso puxa o azul."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["A luz fria separa", "o palco da plateia.", "O que em mim se declara", "não cabe na plateia."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["Canso de ser valente", "o tempo todo em cena.", "Ser valente é decente.", "Ser mole também ordena."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["O bis não é um prémio.", "É a sala a pedir mais.", "Eu volto sem o génio", "e canto o que há de trás."] },
      { prompt: "Repõe a quadra. Os versos 1 e 3 rimam, 2 e 4 também.", lines: ["No camarim há riso", "e um minuto de atenção.", "Os dois cabem no aviso", "que marca a tua canção."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["Sorrio para a fila", "e treino o ar por dentro."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["O casaco está direito", "e o verso ainda é estreito."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["A luz marca o meu lugar", "e eu ainda vou chegar."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["A plateia vê o fim", "e eu ainda estou em mim."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["O microfone está quente", "e a frase está pendente."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["Bato o compasso no pé", "e o peito pede até."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["A roupa já está pronta", "e a coragem desaponta."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["Dizem que estou segura", "e eu conto até à altura."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["O refrão sai redondo", "e o medo fica ao fundo."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["A mão não treme na luz", "e por dentro não há luz."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["Cumprimento quem entrou", "e ainda não me achou."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["O sapato brilha bem", "e o passo sabe a quem."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["A sala pede mais alto", "e eu guardo um tom mais alto."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["Fecho a porta do som", "e abro a porta de dom."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["O ensaio acaba em riso", "e o nervo fica preciso."] },
      { prompt: "Põe primeiro o lado de fora, depois o de dentro.", lines: ["Saio tarde do palco", "e chego cedo a mim."] }
    ]);

    if (id === "pt-teatro") return rows("dx-teo", "Monta a cena: parte, momento, indicação entre parênteses, fala.", [
      ["ATO I", "CENA 1", "(A luz do café acende-se.)", "CHARISSE — Hoje o sofá é plateia."],
      ["ATO I", "CENA 2", "(Entra com o microfone.)", "MÃE — Passa-me o refrão."],
      ["ATO I", "CENA 3", "(A banda fica em silêncio.)", "CHARISSE — Ainda não é o bis."],
      ["ATO I", "CENA 4", "(Olha para o público, depois para o chão.)", "AMIGA — Respira antes da nota."],
      ["ATO II", "CENA 1", "(O comboio arranca.)", "CHARISSE — Levo o verso no bolso."],
      ["ATO II", "CENA 2", "(Abre a caixa do instrumento.)", "TÉCNICO — Falta um cabo, não uma desculpa."],
      ["ATO II", "CENA 3", "(A chuva ouve-se na janela.)", "MÃE — Ensaiamos mesmo assim."],
      ["ATO II", "CENA 4", "(Senta-se no chão do palco.)", "CHARISSE — Daqui a sala parece maior."],
      ["ATO III", "CENA 1", "(Acende-se só um foco.)", "CHARISSE — Uma luz chega."],
      ["ATO III", "CENA 2", "(A amiga entra pela coxia.)", "AMIGA — Esqueci-me de ter medo."],
      ["ATO III", "CENA 3", "(Ouve-se um telemóvel. Alguém o desliga.)", "TÉCNICO — Agora sim."],
      ["ATO III", "CENA 4", "(As duas olham o mesmo papel.)", "MÃE — Lê outra vez, mais devagar."],
      ["ATO IV", "CENA 1", "(O pano ainda está fechado.)", "CHARISSE — Ouço a sala do lado de cá."],
      ["ATO IV", "CENA 2", "(Entrega um casaco.)", "AMIGA — Está frio. A voz também sente."],
      ["ATO I", "CENA 5", "(Risca uma frase no papel.)", "CHARISSE — Esta não é minha."],
      ["ATO II", "CENA 5", "(O relógio do camarim adianta.)", "MÃE — O palco não espera pelo relógio."],
      ["ATO III", "CENA 5", "(Experimenta a primeira nota, pára.)", "CHARISSE — Outra vez, sem pressa."],
      ["ATO IV", "CENA 3", "(A luz passa de fria a quente.)", "TÉCNICO — Assim já pareces tu."],
      ["ATO I", "CENA 2", "(Põe a cadeira de frente para a mãe.)", "CHARISSE — Finge que és a fila da frente."],
      ["ATO II", "CENA 1", "(Guarda o telemóvel na mala.)", "AMIGA — Sem ecrã. Só a frase."],
      ["ATO III", "CENA 2", "(Conta quatro compassos com a mão.)", "CHARISSE — Entro no cinco."],
      ["ATO IV", "CENA 4", "(O pano abre devagar.)", "MÃE — Eu fico aqui. Tu avanças."],
      ["ATO I", "CENA 3", "(Bebe água e pousa o copo fora de cena.)", "CHARISSE — A sede não entra no verso."],
      ["ATO II", "CENA 3", "(Dobra o papel até caber na palma.)", "AMIGA — Se esqueceres, a mão lembra."],
      ["ATO III", "CENA 1", "(Aproxima dois microfones.)", "TÉCNICO — Um é teu. O outro é da sala, se ela cantar."],
      ["ATO IV", "CENA 2", "(Descalça um sapato, pensa, volta a calçá-lo.)", "CHARISSE — O chão também é instrumento."],
      ["ATO I", "CENA 4", "(A mãe aplaude uma vez, só.)", "MÃE — Outra. Esta foi quase."],
      ["ATO II", "CENA 4", "(Abre a janela do camarim.)", "CHARISSE — Quero ar antes de querer aplauso."],
      ["ATO III", "CENA 4", "(As três ficam imóveis um segundo.)", "AMIGA — Esse silêncio já é a cena."],
      ["ATO IV", "CENA 5", "(O foco apaga-se. Fica a luz da saída.)", "CHARISSE — Acabou, e eu ainda estou aqui."],
      ["ATO II", "CENA 2", "(Passa a partitura à mãe.)", "CHARISSE — Marca onde eu fujo."],
      ["ATO IV", "CENA 1", "(Prende o cabelo, solta-o outra vez.)", "MÃE — Como estiveres a cantar. O resto é adereço."]
    ]);

    if (id === "pt-escrita") return rows("dx-esc", "Ordena: pergunta, resposta, comentário com uma razão.", [
      ["Quando começaste a cantar em público?", "Aos onze, num sarau da escola.", "A data importa porque explica o nervo antigo."],
      ["Que instrumento te segura em palco?", "O piano, mesmo quando a digressão é pequena.", "O instrumento importa porque dá um sítio às mãos."],
      ["O que mudou na tua voz este ano?", "Passei a confiar na nota alta.", "A mudança ouve-se porque o refrão já não recua."],
      ["Porque é que ensaias de manhã?", "A voz está mais honesta antes do dia a puxar.", "A hora explica o tom, não é só um hábito."],
      ["Quem te diz a verdade no camarim?", "A minha mãe, e uma amiga que não aplaude cedo.", "Quem critica cedo evita o elogio vazio."],
      ["O que cortas de uma canção?", "A frase que eu não diria fora do palco.", "Cortar é uma escolha, não uma falta de ideias."],
      ["Como preparas um bis?", "Tenho dois finais e escolho pelo silêncio da sala.", "O bis depende de quem ouve, não só do plano."],
      ["O que te cansa numa digressão?", "Sorrir antes de saber se a voz chegou.", "O cansaço não é só físico. É de atenção."],
      ["Que cidade te mudou um verso?", "Uma cidade à beira-rio, à noite, sem pressa.", "O lugar entra na letra quando a pressa sai."],
      ["Escreves primeiro a letra ou a melodia?", "Muitas vezes a melodia, e a letra discute com ela.", "A ordem mostra que a música também pensa."],
      ["O que fazes quando falhas uma entrada?", "Sigo, e corrijo no verso seguinte.", "Parar a meio castiga a sala mais do que o erro."],
      ["Como escolhes a roupa do concerto?", "Algo em que eu consiga respirar e ajoelhar.", "A roupa é trabalho, não só fotografia."],
      ["Lês as críticas?", "Leio uma, devagar, no dia seguinte.", "No próprio dia a crítica ainda é ruído."],
      ["O que guardas de um bom concerto?", "O segundo em que a sala cantou sem eu pedir.", "Esse segundo vale mais do que o aplauso marcado."],
      ["Tens medo do silêncio?", "Tenho, e mesmo assim deixo-o ficar.", "O medo não impede a escolha. Às vezes afia-a."],
      ["Que conselho darias a ti aos onze anos?", "Canta a frase inteira antes de pedir desculpa.", "Pedir desculpa cedo ensina a voz a encolher."],
      ["O que é um ensaio bom?", "Aquele em que alguém diz não e a canção melhora.", "Concordar sempre não é ensaiar."],
      ["Como sabes que a canção acabou?", "Quando acrescentar outra frase a explica demais.", "Acabar é também recusar uma frase."],
      ["O público adolescente é diferente?", "Ouve rápido e nota quando a frase é falsa.", "A idade não torna o ouvido mais fácil de enganar."],
      ["Usas o telemóvel para escrever?", "Uso as notas, e depois passo à mão o que fica.", "A mão corta o que o ecrã deixa inchado."],
      ["O que é uma ponte, para ti?", "O sítio onde a canção muda de ideia.", "Sem mudança, a ponte é só mais um refrão."],
      ["Cantas em inglês e em português. Porquê os dois?", "Há frases que só cabem numa das línguas.", "A língua não é um enfeite. É o tamanho da frase."],
      ["O que não mostras nas redes?", "O ensaio em que eu chorei de cansaço.", "Nem tudo o que é verdade é um conteúdo."],
      ["Como agradeces à banda?", "Pelo nome, no fim, e também à mesa.", "O microfone não chega como obrigada."],
      ["O que faz um bom técnico de som?", "Ouve o que eu não consigo ouvir de frente.", "Quem está de frente para a sala ouve outra canção."],
      ["Preferes salas pequenas?", "Prefiro ouvir tosse e cadeira. Sei que há gente.", "A sala grande pode esconder as pessoas."],
      ["O que levas na mala além da voz?", "Água, um lápis e o papel com as entradas.", "O lápis é para mudar a frase, não para autógrafos."],
      ["Já recusaste um espetáculo?", "Recusei um em que a letra tinha de ser mais simples do que eu.", "Recusar também é uma frase."],
      ["O que é o sucesso, nesta fase?", "Voltar a cantar a mesma canção e ainda a reconhecer.", "O número de pessoas não define sozinho."],
      ["Como fechas a noite?", "Com a canção que eu consigo cantar cansada.", "O fim devia ser possível, não só bonito."],
      ["O que aprendeste com um filme?", "Que o silêncio antes da fala também é ritmo.", "A música não inventou a pausa."],
      ["Se a voz falhar, o que fica?", "A frase, se eu a disser como quem a pensa.", "Falar a sério ainda é cantar pela metade certa."]
    ]);

    if (id === "pt-obliquo") return mix("dx-obl", "Onde está o predicativo do complemento direto, a oração completiva e o quantificador?", [
      { id: "o", label: "Predicativo do complemento direto" },
      { id: "c", label: "O que foi dito ou pensado" },
      { id: "q", label: "Quantidade" },
      { id: "n", label: "Nenhum destes" }
    ], {
      o: ["Acham a canção bonita.", "Consideram o refrão curto.", "Encontraram a sala vazia.", "Elegeram-na representante.", "Julgam o ensaio longo.", "Deixaram o público em silêncio.", "Tornaram o final mais breve.", "Viram a ponte difícil."],
      c: ["Disse que vinha.", "Penso que chega.", "Contou que cantou.", "Acho que fica.", "Prometeu que voltava.", "Duvido que chova.", "Espero que ouças.", "Julgo que basta."],
      q: ["Todos os fãs da fila.", "Muitos refrões.", "Alguns lugares vazios.", "Poucas luzes acesas.", "Cada verso.", "Vários microfones.", "Nenhum lugar marcado.", "Toda a banda."],
      n: ["O microfone espera.", "A sala tem duzentos lugares.", "CHARISSE entra.", "A luz acende-se.", "A mãe sorri.", "O comboio parte.", "A chuva começa.", "O pano abre."]
    });

    if (id === "pt-varia") return mix("dx-var", "Camarim com amigos, ou situação formal?", [
      { id: "i", label: "Entre amigos" },
      { id: "f", label: "Situação formal" }
    ], {
      i: ["Tá fixe.", "Bora ensaiar.", "Gostaste do refrão?", "A voz tá boa.", "Depois logo se vê.", "Nem pensei, saiu.", "Tás onde?", "Manda o ficheiro.", "Que seco, esse fim.", "Bora embora.", "Tá-se.", "Não stresses."],
      f: ["Está bem.", "Vamos ensaiar.", "Gostou do refrão?", "A voz está boa.", "Logo combinamos.", "Não pensei, saiu assim.", "Onde está?", "Pode enviar o ficheiro?", "O final ficou seco.", "Vamos embora.", "Está combinado.", "Não se preocupe."]
    });

    if (id === "cn-vida") return mix("dx-vida", "O que permite a vida que conhecemos, neste planeta?", [
      { id: "s", label: "Permite" },
      { id: "n", label: "Torna muito difícil" }
    ], {
      s: ["Água no estado líquido.", "Uma atmosfera que filtra parte da radiação.", "Energia que chega do Sol.", "Temperaturas em que a água não está sempre a ferver.", "Nutrientes no solo e no mar.", "Uma camada de ozono que reduz ultravioletas nocivos.", "Ciclos que reciclam carbono e água.", "Gravidade suficiente para segurar a atmosfera."],
      n: ["Duzentos graus permanentes à superfície.", "Ausência total de atmosfera.", "Zero energia disponível.", "Vácuo sem qualquer gás.", "Água sempre congelada, sem nunca derreter.", "Radiação tão forte que parte as moléculas da vida.", "Nenhuma fonte de energia química nem luminosa.", "Temperaturas que destroem qualquer membrana celular."]
    });

    if (id === "cn-estufa") return rows("dx-est", "Ordena a história do calor. Cada passo é consequência do anterior.", [
      ["A luz do Sol chega", "O chão aquece", "Parte do calor quer sair", "A atmosfera segura uma parte"],
      ["Há mais dióxido de carbono", "Fica retido mais calor", "A temperatura média tende a subir"],
      ["O Sol aquece a Terra", "A atmosfera segura parte do calor", "O planeta fica habitável"],
      ["Sem atmosfera", "O calor escapa quase todo", "A superfície arrefece muito"],
      ["Queimam-se combustíveis", "Sai dióxido de carbono", "O efeito de estufa reforça-se"],
      ["O metano aumenta na atmosfera", "Esse gás retém calor", "O aquecimento reforça-se"],
      ["A luz visível entra com facilidade", "A superfície emite calor", "Os gases de estufa absorvem parte desse calor"],
      ["O vapor de água também é um gás de estufa", "Segura calor", "Contribui para a temperatura que conhecemos"],
      ["Cortam-se florestas em grande escala", "Menos carbono fica retido nas árvores", "Mais dióxido de carbono permanece no ar"],
      ["O efeito de estufa natural existe", "Sem ele a Terra seria muito fria", "Em excesso, os mesmos gases aquecem demais"],
      ["Uma manta tapa o corpo", "O calor do corpo sai mais devagar", "A pessoa aquece"],
      ["O para-brisas de um carro ao sol deixa entrar luz", "O interior aquece", "O calor sai com mais dificuldade"],
      ["Mais nuvens baixas podem refletir luz", "Menos energia chega ao chão", "Esse efeito não apaga o dos gases"],
      ["O oceano absorve calor", "A água guarda energia durante muito tempo", "O aquecimento não se vê só no ar"],
      ["O gelo claro reflete luz", "Se derrete, fica superfície mais escura", "A superfície absorve mais calor"],
      ["Uma estufa de vidro deixa entrar sol", "O ar lá dentro aquece", "O vidro atrasa a saída do calor"],
      ["Os gases deixam passar a luz do Sol", "Dificultam a saída do calor da Terra", "A diferença é o efeito de estufa"],
      ["A concentração de CO₂ sobe", "A mesma luz de sempre entra", "Sai menos calor do que antes"],
      ["Um vulcão liberta gases e poeiras", "As poeiras podem arrefecer durante um tempo", "Os gases podem aquecer durante mais tempo"],
      ["A atividade humana acrescenta gases", "O efeito natural já existia", "O reforço é a parte nova"],
      ["Mede-se a temperatura durante muitos anos", "Vê-se uma tendência e não um dia quente", "Um dia de calor não prova sozinho a tendência"],
      ["O calor fica mais tempo no sistema", "Os oceanos e o ar aquecem", "Os gelos tendem a recuar"],
      ["Menos gelo", "Menos reflexão", "Mais absorção de energia"],
      ["A atmosfera é fina", "Mesmo fina, os gases atuam", "Pequenas percentagens mudam o balanço"],
      ["A luz não é o mesmo que o calor que a Terra devolve", "A Terra devolve infravermelho", "É essa parte que os gases seguram melhor"],
      ["Fecha-se uma janela numa sala quente", "O calor sai mais devagar", "A sala mantém-se quente"],
      ["Abre-se a janela", "O calor sai", "A sala aproxima-se do ar de fora"],
      ["O CO₂ já fazia parte do ar", "A quantidade aumentou", "O efeito reforçou-se"],
      ["As plantas retiram CO₂ enquanto há luz", "Não retiram todo o que se emite", "O excedente acumula-se"],
      ["Um inverno frio numa cidade", "Não apaga a média do planeta", "A média olha para muitos sítios e muitos anos"],
      ["O Sol varia pouco de ano para ano", "Os gases variam mais depressa", "A mudança recente liga-se sobretudo aos gases"],
      ["Segurar algum calor é útil", "Segurar cada vez mais deixa de o ser", "O problema é o excesso, não a existência do efeito"]
    ]);

    if (id === "cn-sub") return mix("dx-sub", "Em que subsistema cabe? A nuvem fica de fora: é água no ar, e aqui só entram casos claros.", [
      { id: "h", label: "Hidrosfera" },
      { id: "a", label: "Atmosfera" },
      { id: "g", label: "Geosfera" },
      { id: "b", label: "Biosfera" }
    ], {
      h: ["Os oceanos.", "Um rio.", "Um glaciar.", "Um lago.", "Água subterrânea.", "Um icebergue.", "O vapor de água.", "As marés."],
      a: ["O ar à volta da Terra.", "A camada de gases.", "O oxigénio do ar.", "O azoto do ar.", "O vento.", "A troposfera.", "O ar que respiramos antes de entrar nos pulmões.", "Uma massa de ar frio."],
      g: ["As rochas da crosta.", "O magma.", "Um mineral.", "A areia de uma praia, como grão mineral.", "O interior quente da Terra.", "A lava a solidificar.", "Um solo visto como parte mineral.", "A crusta oceânica."],
      b: ["Uma floresta.", "Um animal.", "Bactérias do solo.", "Um recife de coral.", "O plâncton.", "As pessoas.", "Um fungo.", "Uma alga."]
    });

    if (id === "cn-celula") return mix("dx-cel", "Vegetal, animal ou bactéria? Usa o que só cabe num deles.", [
      { id: "v", label: "Célula vegetal" },
      { id: "a", label: "Célula animal" },
      { id: "b", label: "Bactéria" }
    ], {
      v: ["Tem cloroplastos.", "Tem parede celular de celulose.", "Tem um grande vacúolo central.", "Faz fotossíntese.", "A parede dá-lhe uma forma mais rígida.", "Guarda clorofila nos cloroplastos.", "Produz glucose com luz.", "Tem cloroplastos e também mitocôndrias."],
      a: ["Não tem parede celular.", "Não tem cloroplastos.", "Os vacúolos são pequenos.", "Não faz fotossíntese.", "O limite exterior é a membrana.", "A forma é mais flexível do que a da célula vegetal.", "Nutre-se de alimentos já feitos.", "Na divisão, os centríolos são típicos."],
      b: ["Não tem núcleo organizado.", "O ADN está solto no citoplasma.", "Não tem mitocôndrias.", "É muito menor do que uma célula animal.", "É procariótica.", "Não tem cloroplastos.", "Muitas reproduzem-se por bipartição.", "É um microrganismo unicelular.", "Não tem organelos envolvidos por membrana."]
    });

    if (id === "cn-bio") {
      var chunks = [];
      var bioZones = {
        p: { id: "p", label: "Predação" },
        s: { id: "s", label: "Parasitismo" },
        m: { id: "m", label: "Mutualismo" },
        c: { id: "c", label: "Comensalismo" },
        k: { id: "k", label: "Competição" },
        i: { id: "i", label: "Cooperação na mesma espécie" },
        ab: { id: "ab", label: "Fator abiótico" }
      };
      var bioPools = {
        p: ["Um falcão apanha um rato.", "Uma aranha come uma mosca.", "Uma coruja caça um ratinho.", "Um lince persegue uma lebre."],
        s: ["Uma carraça alimenta-se de um cão.", "Um piolho vive no cabelo e alimenta-se do hospedeiro.", "Uma ténia absorve alimento no intestino.", "Um pulgão suga a seiva e enfraquece a planta."],
        m: ["No líquen, alga e fungo beneficiam os dois.", "A abelha leva pólen e a flor reproduz-se.", "O peixe-palhaço e a anémona protegem-se.", "Micorrizas: fungo e raiz trocam benefícios."],
        c: ["A rémora viaja no tubarão sem o prejudicar.", "Uma bromélia apoia-se na árvore sem a comer.", "Aves que usam um ninho abandonado.", "Um musgo cresce na casca sem se alimentar da árvore."],
        k: ["Dois leões disputam a mesma presa.", "Duas plantas disputam a mesma luz.", "Hienas e leões disputam uma carcaça.", "Duas aves disputam o mesmo buraco para ninho."],
        i: ["Lobos caçam juntos.", "Formigas da mesma colmeia trabalham juntas.", "Pinguins apertam-se para conservar calor.", "Suricatas revezam-se a vigiar."],
        ab: ["A luz do sol no recinto.", "A temperatura do ar.", "A quantidade de água no solo.", "O vento na encosta.", "O pH do solo.", "A rocha nua, sem ser vivo."]
      };
      [["p", "s", "m"], ["c", "k", "i"], ["p", "m", "ab"], ["s", "c", "k"]].forEach(function (keys, ix) {
        chunks = chunks.concat(mix("dx-bio" + ix, "Que encontro é este?", keys.map(function (k) { return bioZones[k]; }), keys.reduce(function (o, k) { o[k] = bioPools[k]; return o; }, {})));
      });
      return chunks.slice(0, 36);
    }

    if (id === "cn-ciclo") return rows("dx-cic", "Ordena o ciclo. A água ou os gases voltam, mas cada cartão é um troço com ordem.", [
      ["O sol aquece o rio", "A água evapora", "O vapor sobe"],
      ["O vapor sobe", "Arrefece", "Condensa em gotas"],
      ["Formam-se nuvens", "A água cai", "Escorre para o rio"],
      ["A chuva infiltra-se", "A água chega a um reservatório subterrâneo", "Pode voltar numa nascente"],
      ["A planta transpira", "O vapor entra no ar", "Pode condensar outra vez"],
      ["A água líquida evapora", "O vapor condensa", "A água cai"],
      ["O gelo funde", "A água corre", "Parte evapora no caminho"],
      ["O mar perde água por evaporação", "Essa água viaja no ar", "Pode chover longe da costa"],
      ["A planta usa dióxido de carbono com luz", "Produz alimento", "Liberta oxigénio"],
      ["O animal inspira oxigénio", "Usa-o na respiração", "Liberta dióxido de carbono"],
      ["A planta liberta oxigénio de dia, com luz", "Um animal usa esse oxigénio", "Devolve dióxido de carbono"],
      ["Um ser vivo morre", "Decompositores atuam", "Parte da matéria volta ao solo"],
      ["O carbono está no ar como CO₂", "Uma planta fixa-o", "Passa a fazer parte do corpo da planta"],
      ["Um herbívoro come a planta", "O carbono passa para o herbívoro", "A respiração devolve parte ao ar"],
      ["A madeira guarda carbono", "Se arde, o carbono volta ao ar", "O CO₂ pode ser outra vez usado por uma planta"],
      ["A água do solo entra na raiz", "Sobe na planta", "Parte sai pelas folhas"],
      ["Há luz", "O cloroplasto usa água e CO₂", "Forma-se glucose e sai oxigénio"],
      ["Sem luz", "A fotossíntese pára", "A planta continua a respirar"],
      ["O açúcar da planta é comido", "O consumidor obtém energia", "Na respiração forma-se CO₂"],
      ["Bactérias decompositoras atuam sobre restos", "Libertam substâncias simples", "As plantas podem voltar a usá-las"],
      ["A neve acumula-se", "Derrete na estação quente", "Alimenta ribeiros"],
      ["Um lago recebe a chuva", "Parte da água evapora", "O nível depende dos dois"],
      ["O oxigénio entra no sangue", "Chega às células", "É usado na respiração celular"],
      ["A respiração celular usa glucose", "Precisa de oxigénio neste caminho", "Produz CO₂ e água"],
      ["As algas do mar fazem fotossíntese", "Libertam oxigénio", "Esse oxigénio entra na água e no ar"],
      ["Um incêndio liberta CO₂", "O gás mistura-se na atmosfera", "Plantas vivas podem voltar a fixá-lo"],
      ["A urina e os restos não são o fim", "Os decompositores continuam o ciclo", "Os minerais regressam ao meio"],
      ["O orvalho forma-se de madrugada", "As gotas evaporam com o sol", "A água volta ao ar"],
      ["Um aquífero enche devagar", "Um poço pode tirá-lo", "Se se tira mais do que entra, o reservatório desce"],
      ["A folha caída no outono", "É decomposta", "Os nutrientes ficam no solo para outra planta"],
      ["O CO₂ entra no estoma", "Chega ao cloroplasto", "Entra na fotossíntese"],
      ["O ciclo não tem um último passo", "A água e o carbono circulam", "Por isso o cartão seguinte pode ser outra vez o primeiro"]
    ]);

    if (id === "cn-sust") return mix("dx-sus", "Ainda estão a procurar, ou já estão a extrair?", [
      { id: "p", label: "Prospeção" },
      { id: "e", label: "Exploração" }
    ], {
      p: ["Estudar mapas geológicos.", "Fazer uma sondagem de pesquisa.", "Analisar amostras para saber se há minério.", "Medir sem ainda abrir a mina.", "Procurar sinais de um jazigo.", "Ler estudos antigos da região.", "Decidir se vale a pena, antes de extrair.", "Cartografar a zona."],
      e: ["Abrir a mina.", "Retirar o minério.", "Produzir a partir do jazigo.", "Transportar o minério já extraído.", "Esvaziar um filão.", "Instalar a extração contínua.", "Separar o minério da rocha já tirada.", "Explorar o jazigo até ao plano aprovado."]
    });

    if (id === "fq-estados") return mix("dx-estados", "Sólido, líquido ou gás? Olha para a proximidade e para a forma.", [
      { id: "s", label: "Sólido" },
      { id: "l", label: "Líquido" },
      { id: "g", label: "Gás" }
    ], {
      s: ["Partículas próximas, a vibrar no lugar.", "Forma própria.", "Volume próprio e forma que não escorre.", "Um cubo de gelo que mantém a forma.", "Um cristal que não enche o copo.", "As partículas não escorregam umas sobre as outras.", "Dá para o pousar na mesa sem um recipiente.", "A forma não muda só por mudar de taça."],
      l: ["Partículas próximas, a escorregar.", "Volume próprio e forma do copo.", "A água toma a forma do copo.", "Escorre se a taça tomba.", "A superfície fica horizontal.", "Não tem forma própria.", "Cabe num copo e não enche a sala.", "As partículas mudam de vizinhos, mas ficam perto."],
      g: ["Partículas longe e em movimento livre.", "Ocupa a sala toda.", "Não tem forma nem volume próprios.", "O vapor espalha-se.", "Enche qualquer recipiente aberto, e foge.", "Comprime-se com facilidade relativa.", "O cheiro chega ao fundo da sala.", "As partículas quase não se seguram umas às outras."]
    });

    if (id === "fq-atomo") {
      var els = [["Hidrogénio", 1], ["Hélio", 2], ["Lítio", 3], ["Berílio", 4], ["Boro", 5], ["Carbono", 6], ["Azoto", 7], ["Oxigénio", 8], ["Flúor", 9], ["Néon", 10], ["Sódio", 11], ["Magnésio", 12], ["Alumínio", 13], ["Silício", 14], ["Fósforo", 15], ["Enxofre", 16], ["Cloro", 17], ["Árgon", 18], ["Potássio", 19], ["Cálcio", 20], ["Escândio", 21], ["Titânio", 22], ["Vanádio", 23], ["Crómio", 24], ["Manganês", 25], ["Ferro", 26], ["Cobalto", 27], ["Níquel", 28], ["Cobre", 29], ["Zinco", 30]];
      return els.map(function (a, i) {
        var n = a[1] === 1 ? "1 protão" : a[1] + " protões";
        var e = a[1] === 1 ? "1 eletrão" : a[1] + " eletrões";
        return orderFrom("dx-at-" + a[1], "Átomo neutro de " + a[0] + ". O número de eletrões iguala o de protões. Ordena: nome, protões, eletrões.", [a[0], n, e], i < 6);
      });
    }

    if (id === "fq-massa") return rows("dx-massa", "Ordena. A massa não desaparece: ou fica no copo, ou sai com o que escapa.", [
      ["Há reagentes num copo fechado", "Os átomos rearranjam-se", "Aparecem produtos", "A massa total mantém-se"],
      ["A reação produz um gás", "O copo está aberto", "A balança do copo desce", "O gás continua a ter massa, fora do copo"],
      ["Dissolves um sólido em água", "Deixa de se ver o grão", "A massa do copo não desce por isso", "O sólido passou à solução"],
      ["Duas soluções límpidas juntam-se num copo fechado", "Forma-se um sólido", "A massa total é a soma das duas", "Nada se perde para fora"],
      ["Queimas uma fita num frasco fechado", "Entra oxigénio que já estava lá dentro", "Forma-se óxido", "A massa do frasco fechado mantém-se"],
      ["Queimas a mesma fita ao ar livre", "O produto pode sair como fumo", "A balança da fita desce", "A massa foi para o ar"],
      ["Contas os átomos dos reagentes", "A reação só os reordena", "Os produtos têm os mesmos átomos", "Por isso a massa coincide"],
      ["Pesas o copo antes", "Acontece a reação fechada", "Pesas outra vez", "Os dois valores coincidem"],
      ["Um comprimido efervescente entra em água aberta", "Sai gás", "A espuma baixa", "A massa que faltava no copo está no gás"],
      ["Fechas o efervescente num saco", "O saco enche", "A balança do saco não perde essa massa", "O gás ficou lá dentro"],
      ["Misturas areia e sal", "Não há reação", "A massa é a soma", "Separar depois também não cria nem destrói massa"],
      ["A água ferve numa panela aberta", "O vapor sai", "A panela fica mais leve", "A água passou ao ar"],
      ["A mesma água condensa numa tampa fria", "As gotas são a água que saiu", "Se as recolhes, a massa volta", "Mudou de sítio, não de existência"],
      ["Parte um giz", "Há mais bocados", "A massa dos bocados soma a do giz", "Partir não é fazer desaparecer"],
      ["Numa equação acertada", "Cada elemento aparece dos dois lados", "O número de átomos coincide", "A massa também"],
      ["Esqueces um gás no lado dos produtos", "A conta dos átomos falha", "Parece que a massa desapareceu", "O gás é que não foi contado"],
      ["A ferrugem parece aparecer do nada", "O ferro reagiu com oxigénio do ar", "O sólido fica mais pesado se nada sair", "O oxigénio entrou na conta"],
      ["Guardas gelo num copo fechado", "O gelo derrete", "Continua a ser água", "A massa não muda com a fusão"],
      ["O copo aberto com gelo", "Se houver evaporação, a massa do copo desce", "A água não deixou de existir", "Está no ar da sala"],
      ["Medes só o sólido seco", "Ignoras o gás", "A conta fica curta", "O sistema tem de incluir tudo"],
      ["Dois reagentes, 3 g e 5 g, num sistema fechado", "Reagem por completo", "Os produtos pesam 8 g", "3 + 5 mantém-se"],
      ["Os mesmos 3 g e 5 g num copo aberto", "Sai 1 g de gás", "No copo ficam 7 g", "O grama que falta está fora"],
      ["A balança não distingue reagente de produto", "Só mede o que está em cima dela", "Se algo sai, a leitura desce", "A massa total do mundo não desceu"],
      ["Filtras um precipitado", "O papel e o líquido e o sólido", "Se os pesares todos, recuperaste a massa", "Filtrar separa, não apaga"],
      ["Aquece sem deixar sair nada", "As partículas mexem-se mais", "A massa não depende dessa agitação", "Quente ou frio, os átomos são os mesmos"],
      ["Um balão enche com a reação", "O balão está atado", "A massa do balão mais o conteúdo mantém-se", "O volume mudou, a massa não"],
      ["Lês a palavra desapareceu", "Em química, o que desaparece da vista pode ter mudado de estado", "Confirma com a balança", "A balança inclui o que os olhos perderam"],
      ["Há um cheiro novo", "Moléculas chegaram ao ar", "Saíram do copo", "A massa do copo pode descer"],
      ["Não há cheiro e o copo está fechado", "Nada visível sai", "A leitura mantém-se", "A conservação vê-se no número"],
      ["Escreves a reação", "Acertas os números grandes", "Contas os átomos outra vez", "Só então a massa fica explicada"],
      ["O produto parece menos", "Olhas para o estado", "Se há gás, procuras o gás", "A massa está no gás"],
      ["O produto parece mais", "Olhas para o que entrou do ar", "Oxigénio ou água podem ter entrado", "Entrar também é massa"]
    ]);

    if (id === "fq-luz") return mix("dx-luz", "Isto é do som ou da luz?", [
      { id: "s", label: "Som" },
      { id: "l", label: "Luz" }
    ], {
      s: ["Precisa de um meio material.", "Faz eco numa parede distante.", "Não atravessa o vácuo.", "A nota sobe se a frequência sobe.", "Chega mais tarde do que a luz de um relâmpago.", "Uma sala dura devolve-o.", "O vazio entre o Sol e a Terra não o transporta.", "Bates palmas e elas voltam do vale."],
      l: ["Viaja no vácuo.", "Faz uma sombra de borda nítida se a fonte for pequena.", "Reflete-se num espelho.", "Segue em linha reta num meio homogéneo.", "O branco pode separar-se num prisma.", "Chega do Sol através do espaço sem ar.", "Um corpo opaco tapa-a e aparece sombra.", "Vemos o relâmpago antes de ouvir o trovão."]
    });

    if (id === "fq-vel") return mix("dx-vel", "Isto muda a rapidez de uma reação química?", [
      { id: "s", label: "Sim, é um fator" },
      { id: "n", label: "Não é um fator químico" }
    ], {
      s: ["Subir a temperatura.", "Partir o sólido em bocados menores.", "Juntar um catalisador.", "Aumentar a concentração de um reagente em solução.", "Haver mais superfície de contacto.", "Aquecer a água do efervescente.", "Usar o sólido em pó em vez de uma pastilha inteira.", "Um catalisador que acelera e não é o produto."],
      n: ["Afastar o copo do microfone.", "Mudar a música da sala.", "Pintar o copo por fora, sem tocar na mistura.", "Aplaudir mais alto.", "Mudar o nome escrito no rótulo.", "Apagar a luz da sala, nesta reação que não depende da luz.", "Pôr o copo mais perto da porta.", "Falar mais baixo ao lado da experiência."]
    });

    if (id === "fq-precip") return mix("dx-prec", "Sólido que aparece na solução, ou chuva que cai do céu?", [
      { id: "q", label: "Precipitado químico" },
      { id: "c", label: "Chuva" }
    ], {
      q: ["Duas soluções límpidas e aparece um sólido.", "Forma-se um sólido pouco solúvel no copo.", "O sólido desce no líquido da reação.", "A equação mostra um produto sólido, marcado (s).", "Não veio de uma nuvem.", "Filtras e ficas com um sólido que não estava lá no início.", "A mistura turva dentro do tubo.", "Dois iões juntam-se num sal que não se dissolve."],
      c: ["A água cai das nuvens.", "Há trovoada e o chão molha-se.", "O boletim chama-lhe precipitação.", "Começa a chover na cidade.", "As gotas vêm da condensação nas nuvens.", "Abres o guarda-chuva.", "O rio sobe depois de muitas horas de chuva.", "Não misturaste duas soluções. O céu é que escureceu."]
    });

    if (id === "hi-motivos") return mix("dx-mot", "Cabe na expansão marítima dos séculos XV e XVI, ou é de outro tempo?", [
      { id: "s", label: "Séculos XV e XVI" },
      { id: "n", label: "Outro tempo" }
    ], {
      s: ["Busca de especiarias.", "Tratado de Tordesilhas, 1494.", "Poder do rei a organizar viagens.", "Saber náutico do século XV.", "A rota do Cabo até à Índia.", "A caravela.", "Rivalidade com Castela no Atlântico.", "Feitorias na costa para o comércio.", "A procura de ouro na costa africana.", "A justificação religiosa das viagens, no discurso da época."],
      n: ["A máquina a vapor.", "A Constituição de 1822.", "O caminho de ferro da Regeneração.", "O Tratado de Methuen, 1703.", "O terramoto de Lisboa, 1755.", "As invasões francesas.", "A independência do Brasil, 1822.", "A indústria do século XIX.", "A televisão.", "Fontismo e estradas no século XIX."]
    });

    if (id === "hi-pessoas") return mix("dx-pes", "Posto de comércio, ou comércio de pessoas escravizadas? São coisas diferentes.", [
      { id: "f", label: "Feitoria" },
      { id: "t", label: "Tráfico de pessoas" }
    ], {
      f: ["Posto que guarda mercadorias.", "Armazém na costa para o comércio.", "Representação do rei num porto distante.", "Sítio onde se trocavam especiarias.", "Entreposto, não uma pessoa.", "Um edifício e uma função comercial.", "Guardava pimenta e outros bens.", "Servia a rota, como posto."],
      t: ["Pessoas capturadas e vendidas.", "Comércio de seres humanos escravizados.", "Viagens em que pessoas eram transportadas à força.", "A venda de pessoas, não de um armazém.", "Escravização como negócio.", "Pessoas tratadas como mercadoria, o que era um crime contra elas.", "Rotas que levavam pessoas cativas.", "O lucro feito com a vida de outras pessoas."]
    });

    if (id === "hi-renas") return mix("dx-ren", "Onde cabe a frase?", [
      { id: "h", label: "Humanismo" },
      { id: "t", label: "Teocentrismo" },
      { id: "m", label: "Manuelino" },
      { id: "r", label: "Reforma" }
    ], {
      h: ["O ser humano no centro do olhar.", "Ler autores da Antiguidade.", "A dignidade da pessoa como tema.", "A perspectiva muda a pintura.", "Estudar o corpo e a natureza.", "Camões lê-se neste horizonte cultural.", "A educação das humanidades.", "O indivíduo ganha relevo."],
      t: ["Deus como único centro da explicação do mundo.", "A vida vale sobretudo para a salvação, neste olhar.", "O além organiza a arte e a regra.", "O mundo é um caminho para Deus, antes do novo olhar.", "A pergunta principal é religiosa.", "O humano fica em segundo, de propósito.", "A autoridade do sagrado ordena o saber.", "Este olhar é anterior ao destaque humanista."],
      m: ["Pedra com cordas e temas do mar.", "Esferas armilares na arquitetura.", "O mosteiro dos Jerónimos.", "A torre de Belém.", "Cruzes da Ordem de Cristo na pedra.", "Motivos de viagens na fachada.", "Arte do tempo de D. Manuel I.", "O mar entra na decoração."],
      r: ["Lutero critica a Igreja em 1517.", "A cristandade ocidental parte-se.", "Traduzir a Bíblia para a língua de todos os dias.", "Novas igrejas protestantes.", "A imprensa ajuda a espalhar as teses.", "Roma deixa de ser a única autoridade para muitos.", "Guerras de religião na Europa.", "A fé individual ganha outro peso no protestantismo."]
    });

    if (id === "hi-ib") return dated("dx-ib", "Põe estes momentos na ordem do tempo.", [
      ["1580", "Começa a União Ibérica"],
      ["1588", "Derrota da Armada Invencível"],
      ["1640", "Restauração da independência"],
      ["1668", "Tratado de Lisboa: Espanha reconhece Portugal"],
      ["1703", "Tratado de Methuen"],
      ["1750", "Começa o reinado de D. José"],
      ["1755", "Terramoto de Lisboa"],
      ["1759", "Expulsão dos Jesuítas"],
      ["1777", "D. Maria I e a queda política de Pombal"],
      ["1807", "A corte parte para o Brasil"]
    ], 3);

    if (id === "hi-lib") return dated("dx-lib", "Ordena as ruturas. O ano vai no cartão.", [
      ["1776", "Independência dos EUA"],
      ["1789", "Revolução Francesa"],
      ["1807", "A corte portuguesa parte para o Brasil"],
      ["1808", "Invasões francesas"],
      ["1820", "Revolução liberal no Porto"],
      ["1821", "Regresso de D. João VI"],
      ["1822", "Constituição e independência do Brasil"],
      ["1834", "Convenção de Évoramonte"]
    ], 4);

    if (id === "hi-ind") return mix("dx-ind", "Revolução Industrial, ou Regeneração em Portugal?", [
      { id: "i", label: "Revolução Industrial" },
      { id: "r", label: "Regeneração" }
    ], {
      i: ["Máquina a vapor.", "Fábricas e maquinofatura.", "Carvão como energia central.", "Êxodo para cidades industriais.", "Produção em série nascente.", "A fábrica substitui parte da oficina.", "O operariado cresce.", "Começa na Grã-Bretanha e espalha-se."],
      r: ["Fontismo.", "Estradas e caminhos de ferro em Portugal.", "Obras públicas da segunda metade do século XIX.", "A Regeneração depois das lutas liberais.", "Apostar nas vias para ligar o país.", "Política de melhoramentos materiais.", "A linha férrea como programa.", "O Estado a empurrar as obras."]
    });

    if (id === "ge-onde") return mix("dx-onde", "Onde costuma haver mais gente, e onde o povoamento é muito fraco?", [
      { id: "l", label: "Mais gente" },
      { id: "v", label: "Povoamento muito fraco" }
    ], {
      l: ["A faixa litoral portuguesa.", "Uma grande cidade costeira.", "Uma capital junto ao estuário.", "O litoral com porto e emprego.", "Uma área urbana contínua.", "O vale de um rio fértil e acessível.", "Uma costa com clima ameno e serviços.", "A periferia de uma metrópole com transportes."],
      v: ["Um deserto muito seco.", "Uma região gelada sem povoados.", "Um planalto alto e isolado, sem vilas.", "O interior de um deserto quente.", "Uma calote de gelo.", "Uma serra sem estrada nem água.", "Uma floresta densa sem acesso.", "Um território onde falta água o ano inteiro."]
    });

    if (id === "ge-cid") return mix("dx-cid", "Que função da cidade, ou que problema?", [
      { id: "h", label: "Habitar" },
      { id: "c", label: "Comércio ou serviço" },
      { id: "p", label: "Problema" }
    ], {
      h: ["Prédios de casas.", "Um bairro residencial.", "Apartamentos junto ao parque.", "Moradias na periferia.", "Um quarteirão de habitação.", "Casas junto da escola do bairro.", "Um prédio com famílias a viver.", "A função de morar."],
      c: ["Uma rua de lojas.", "Um mercado.", "Uma escola.", "Um hospital.", "Um escritório de serviços.", "Uma estação de comboios.", "Um centro comercial.", "Um café que serve o bairro."],
      p: ["Trânsito parado todos os dias.", "A renda que expulsa quem trabalha na cidade.", "Falta de jardins.", "Poluição do ar nas horas de ponta.", "Bairros sem transporte ao fim do dia.", "Casas vazias e pessoas sem casa, ao mesmo tempo.", "O calor excessivo num bairro sem árvores.", "Um rio urbano tratado como esgoto."]
    });

    if (id === "ge-set") return mix("dx-set", "De que setor é o trabalho?", [
      { id: "p", label: "Primário" },
      { id: "s", label: "Secundário" },
      { id: "t", label: "Terciário" }
    ], {
      p: ["Pesca.", "Cortar cortiça no montado.", "Apanha da azeitona.", "Uma vinha.", "Pastoreio.", "Extração de minério, ainda só a tirar da terra.", "Uma horta.", "Apicultura."],
      s: ["Uma fábrica de sumos.", "Uma fábrica de rolhas.", "Um estaleiro que constrói navios.", "Uma oficina que transforma madeira em móveis.", "Uma fábrica de conservas.", "A construção de um prédio.", "Uma refinaria.", "Uma fábrica de têxteis."],
      t: ["Um hotel.", "Um guia turístico.", "Uma professora.", "Um médico.", "Um motorista de autocarro.", "Uma loja.", "Um banco.", "Um concerto, como serviço ao público."]
    });

    if (id === "cn-equilibrio") return mix("dx-eq", "Que regresso da vida, ou que tipo de catástrofe?", [
      { id: "p", label: "Sucessão primária" },
      { id: "s", label: "Sucessão secundária" },
      { id: "n", label: "Catástrofe natural" },
      { id: "a", label: "Catástrofe causada por pessoas" }
    ], {
      p: ["Rocha nua, ainda sem solo.", "Os líquenes chegam primeiro.", "Não havia comunidade antes.", "O solo forma-se devagar.", "Começa numa ilha vulcânica nova.", "Os primeiros seres preparam o chão.", "Não há sementes de uma floresta antiga.", "A vida parte quase do zero."],
      s: ["Depois de um incêndio, o solo ficou.", "A vegetação volta mais depressa.", "Havia já uma comunidade.", "As raízes e as sementes resistiram.", "Um campo abandonado enche-se de ervas.", "O chão não teve de nascer outra vez.", "A floresta pode regressar sem começar na rocha.", "O fogo passou e o solo continua."],
      n: ["Um sismo derruba casas.", "Uma erupção cobre a encosta.", "Uma cheia leva a ponte.", "Um tsunami entra na costa.", "A origem não foi uma decisão humana.", "Um ciclone arranca telhados.", "A terra treme sem ninguém a mandar.", "Uma avalancha desce a serra."],
      a: ["Um derrame de petróleo na costa.", "Desflorestação para abrir terreno.", "Um incêndio posto.", "Uma invasão biológica desequilibra o meio.", "Poluição que mata o rio.", "A causa está numa ação humana.", "Resíduos lançados sem tratamento.", "Uma espécie trazida que ocupa o lugar das outras."]
    });

    if (id === "ge-idade") return mix("dx-idade", "Que movimento ou que forma da população?", [
      { id: "e", label: "Envelhecimento" },
      { id: "r", label: "Rejuvenescimento" },
      { id: "p", label: "Movimento pendular" },
      { id: "f", label: "Refugiado" }
    ], {
      e: ["Há cada vez mais avós do que bebés.", "A esperança de vida sobe.", "O topo da pirâmide alarga-se.", "Muita gente passa dos 65 anos.", "Nascem poucos e vive-se mais anos.", "A população fica mais idosa.", "Faltam jovens para renovar as gerações.", "Os cuidados de saúde acompanham mais anos de vida."],
      r: ["Nascem muitos bebés.", "A base da pirâmide alarga-se.", "A população fica mais jovem.", "Há mais crianças do que idosos.", "O índice de renovação sobe.", "Uma política favorece os nascimentos.", "A escola enche antes do lar.", "A geração nova é larga."],
      p: ["Sai de manhã para o trabalho e volta à noite.", "Não muda o país onde mora.", "O comboio das 7 h está cheio nos dois sentidos.", "Estuda na cidade e dorme na vila.", "É um vai-e-vem do mesmo dia.", "A residência não muda.", "O movimento é diário, não uma mudança de vida.", "Volta a casa no fim do turno."],
      f: ["Sai porque há guerra.", "Pede proteção noutro país.", "Não é um turista.", "Foge de perseguição.", "Não emigra só por um emprego.", "O regresso não é seguro.", "A saída é forçada.", "Procura asilo, não férias."]
    });

    if (id === "ge-dist") return mix("dx-dist", "Quilómetros no mapa, ou tempo e custo de lá chegar?", [
      { id: "a", label: "Distância absoluta" },
      { id: "r", label: "Distância relativa" }
    ], {
      a: ["12 km no mapa.", "8 km em linha.", "3 km medidos na estrada.", "A escala diz 1 cm para 1 km, e há 4 cm.", "Duas cidades a 90 km.", "O rio fica a 2 km da escola.", "São 15 km até ao comboio seguinte.", "O mapa marca 6 km entre as duas salas da digressão."],
      r: ["40 minutos de autocarro.", "O bilhete custa 15 euros.", "Duas horas por causa do trânsito.", "Um comboio direto de 25 minutos.", "A portagem torna a viagem cara.", "A pé são 35 minutos.", "Há greve e a viagem deixa de ser possível hoje.", "O transbordo acrescenta uma hora."]
    });

    return [];
  }

  root.TourDeep = { extra: extra };
})(typeof window !== "undefined" ? window : globalThis);
