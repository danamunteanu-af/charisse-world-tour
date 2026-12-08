# A Tour da Charisse

Jogo de aprender no navegador. A Charisse é uma estrela em digressão: cada passo acende fãs, looks, canções originais e paragens no mapa do ano.

Não há notas, nem ecrã de falha. Uma resposta que ainda não está certa traz uma pista e outra tentativa.

## Abrir

O jogo é um site estático. Não precisa de instalação.

1. Abre a pasta `charisse-world-tour`.
2. Faz duplo clique em `index.html`.
   O Chrome e o Edge abrem o ficheiro direto.
3. Se o navegador bloquear alguma coisa, na pasta do jogo corre:

```bash
python3 -m http.server 8765
```

e abre [http://127.0.0.1:8765](http://127.0.0.1:8765).

O progresso grava-se neste aparelho (`localStorage` e IndexedDB). Na vista da mãe pode ligar-se a sincronização online (função Netlify em `charisse-tour-sync.netlify.app`), para o mesmo progresso continuar no iPhone e no Chromebook, e guardar ou repor uma cópia em ficheiro.

No telemóvel o mesmo endereço funciona. Os botões grandes ficam em baixo.

## Método

As lições, de matemática e das outras disciplinas, seguem Descobrir, Brincar, Perceber, Traduzir, Aplicar e Dominar. Cada lição tem pelo menos 30 situações suas. O inglês está no topo do B1 e no B2. Na brincadeira de matemática há regletas no ecrã, com as cores das Power Strips da Goula. Em Ciências, a célula convida a usar o microscópio de casa. O plano do 8.º ano cabe até 15 de maio de 2027. Primeiro mexes em cestos, filas, pizzas, moedas, um elevador, caixas, uma balança ou o atalho de um jardim. O símbolo chega depois. As perguntas vistas ficam guardadas neste navegador: não voltam na mesma sessão e, entre sessões, só voltam quando o baralho daquele tema acabou. A ordem das respostas é baralhada sempre.

## Programa de Matemática (3.º ao 8.º ano)

Em **Contas → Abrir o programa** estão os 99 temas das Aprendizagens Essenciais de Matemática (Despacho n.º 8209/2021), ano a ano, nos quatro temas: Números, Álgebra, Dados e Probabilidades, e Geometria e Medida. Os ficheiros são `js/curr.js` (motor) e `js/curr3.js` a `js/curr8.js` (temas de cada ano).

Cada tema tem: explicação com exemplo resolvido, prática com três níveis que sobem sozinhos (pista ao primeiro erro, passos ao segundo), uma prova de 5 perguntas (4 certas à primeira para dominar) e revisões espaçadas. Há um teste de ponto de partida que marca os anos já sabidos. Os testes em `tests/curr.test.js` geram milhares de perguntas e verificam que todas estão bem formadas.

## O que há para jogar

São **70 lições**: 22 de matemática, do 2.º ao 8.º ano, e 48 do 8.º ano nas outras disciplinas. Cada uma tem seis etapas (Descobrir, Brincar, Perceber, Traduzir, Aplicar, Dominar) e pelo menos 30 situações. Depois da primeira visita o jogo fica guardado no aparelho e abre sem internet.

- **Palco**: o sítio onde se entra. Missões do dia, o plano até maio e o cartão «Como começar».
- **Mapa**: o ano letivo em três períodos, com as luzes das paragens.
- **Contas**: a matemática, do juntar ao Pitágoras, com regletas no ecrã.
- **Bastidores**: Português, Inglês, Ciências Naturais, Físico-Química, História e Geografia. No fim da página estão as pausas, o quiz das séries, canções e filmes. Não conta para nota.
- **Looks**: o guarda-roupa. **Mãe**: o que já fez, e o desafio de 5 minutos a duas.
- O botão **Aquecimento**, ao lado do som, abre o quiz das séries, canções e filmes. Não conta para nota. O nome do nível dos fãs aparece no Palco.

O visual é inspirado em pop, café de série, família, cinema de verão e moda. Não usa imagens, letras nem áudio de terceiros.

## De onde vêm os conteúdos

As lições do 8.º ano seguem as Aprendizagens Essenciais de julho de 2018, as que estão em vigor no ano letivo de 2026/27. Os ficheiros `8_portugues.pdf` e os irmãos na raiz do site da DGE são a consulta pública de 2026, para 2027/28, e não são a fonte deste jogo.

- [Português](https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/portugues_3c_8a_ff.pdf)
- [Inglês](https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/ingles_3c_8a_ff.pdf) (o documento oficial é B1; aqui o inglês fica no topo do B1 e no B2, como foi pedido)
- [Ciências Naturais](https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/ciencias_naturais_3c_8a_ff.pdf)
- [Físico-Química](https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/fisico-quimica_3c_8a_ff.pdf)
- [História](https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/historia_3c_8a_ff.pdf) (revisão de 4 de fevereiro de 2022, ainda o texto em vigor)
- [Geografia](https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/8_geografia.pdf)

A matemática sobe ano a ano com as Aprendizagens Essenciais homologadas pelo Despacho n.º 8209/2021 (2.º a 8.º). O jogo treina números, operações, medida, geometria inicial, álgebra e dados em contexto de palco, e não substitui o programa inteiro de cada ano.

O complemento oblíquo, que a consulta de 2026 põe no 8.º ano, saiu da lição de gramática. No texto de 2018 o que se trabalha aqui é o predicativo do complemento direto, as comparativas, as consecutivas e as concessivas. Entraram a sucessão ecológica, as catástrofes, o envelhecimento e os refugiados, que a AE de 2018 pede e o jogo ainda não tinha. A lista oficial de obras literárias (nove poemas, duas narrativas, um texto dramático) não está transformada em leituras dentro do jogo.

Os três períodos do mapa usam a forma habitual do ano letivo (setembro–dezembro, janeiro–março, abril–junho). As datas oficiais do calendário escolar de 2026/2027 não foram confirmadas despacho a despacho.
