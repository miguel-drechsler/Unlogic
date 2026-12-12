# Unlogic — um jogo de terror em primeira pessoa sobre Lógica Proposicional

Link: https://miguel-drechsler.github.io/Unlogic/

## Como rodar o jogo
1. Descompacte o zip.
2. Dê dois cliques em `index.html`. O jogo abre no navegador (Chrome, Safari, Edge ou Firefox).

Não precisa instalar nada nem ter internet: o Three.js vai junto, na pasta `vendor/`.
A versão 2D original continua disponível em `classico.html` (link “Versão 2D clássica” no menu);
de lá, o botão **← Voltar ao modo 3D**, no topo, traz de volta.

## A ideia
Você acorda no subsolo mais fundo de um laboratório escuro, o andar −4, e precisa subir até o T,
onde fica a saída. Em cada andar:

- cada **alavanca** na parede é uma variável proposicional (cabo para cima = V, para baixo = F);
- cada **porta** tem uma fórmula no painel neon e abre na hora em que a fórmula fica verdadeira;
- o **elevador** só libera quando todas as portas estão abertas (ou seladas) **ao mesmo tempo** —
  e aí as alavancas travam, para nenhum clique acidental desfazer a solução no caminho até a saída;
- uma **criatura** (duas no T) patrulha o andar, ouve as alavancas e persegue quem chega perto.

Como as alavancas são compartilhadas, abrir uma porta pode fechar outra — e cada virada gasta energia.

### Versão da exposição (Techdesign CESAR)
Esta versão foi ajustada para quem **nunca estudou lógica**:
- **Sem tablet e sem terminal.** Todas as portas e fórmulas ficam o tempo todo num **painel à
  direita da tela**. Cada porta aparece de três jeitos: a fórmula (`A ∧ ¬B`), a leitura em
  português ("A e não B") e a conta com os valores atuais das alavancas (`F ∧ ¬V = F`), com a
  situação ABERTA/FECHADA. Mirar numa alavanca acende as portas em que ela aparece.
- **Tudo visível desde o início:** o minimapa mostra o andar inteiro e as alavancas já aparecem
  no painel com os valores atuais. O desafio é raciocinar, não explorar às cegas.
- **Fases novas e mais curtas** (2 a 4 viradas), sem contradições, tautologias, alavancas presas
  ou ↔. Os conectivos entram um por vez: ∧ e ¬, depois ∨, depois a mistura, depois →.
  Todo andar perdoa dois erros de virada.
- **Criatura mais branda:** trégua inicial de 10 a 15 s, caça sempre mais lenta que o seu passo,
  uma criatura por andar e duas só no T.
- **Ser pego não apaga o progresso:** você volta ao começo do andar e as alavancas e a energia
  continuam como estavam.

### Controles
| Tecla | Ação |
|---|---|
| W A S D / setas | andar |
| Mouse | olhar (se o navegador bloquear a trava do cursor, arraste para olhar) |
| Shift | correr (gasta fôlego) |
| E ou clique | virar a alavanca na sua frente |
| R (duas vezes) | reiniciar o andar (alavancas e energia voltam ao início) |
| M | minimapa: local (gira com você) → completo → oculto |
| F | tela cheia |
| K | ligar/desligar o som |
| P ou Esc | pausar (P também continua) — em tela cheia, pausa **sem sair dela** |

**Tela de início:** escolha o andar no painel do elevador (clique ou ↑/↓; o T fica no alto) e suba com Enter.
"Como jogar" e "Opções" ficam logo abaixo.
**Pausa:** continuar, ver o manual do andar, reiniciar o andar, opções, controles ou sair para o menu.
Reiniciar e sair pedem um segundo clique de confirmação, porque perdem o progresso do andar.

### Manual "Neste andar"
O "Como jogar" da tela de início abre com um bloco **Neste andar**, que muda com o andar
escolhido no elevador, inclusive se você trocar de andar com o manual aberto. A pausa mostra
o mesmo bloco em "Neste andar". Ele é gerado a partir da fase (`js/manual.js`):
- conceito e texto da fase, mais o campo opcional `manual` (texto escrito à mão em `js/fases.js`);
- os conectivos que aparecem nas portas;
- as mecânicas especiais, se uma fase as usar: alavancas presas e tautologia;
- a folga de energia em linguagem de jogo ("dá para errar uma virada e desfazê-la").

O manual nunca entrega a solução: não mostra valores de alavanca, não diz quais portas são
contradições (nem quantas) e não informa o número mínimo de viradas. A suíte
`testes/testes.html` confere isso em todos os andares.

Em "Opções" (no início e na pausa) há **sensibilidade do mouse**, **volume**, **som ligado** e
**modo estudo**. Tudo isso e os recordes de cada andar ficam salvos no navegador (`js/progresso.js`).
A resolução interna se ajusta sozinha se o FPS cair.
Apontar a mira para uma porta mostra a fórmula e a situação dela.

Se o navegador ou o preview bloquear a **trava do mouse** (Pointer Lock), o jogo entra
automaticamente no modo de **arrastar para olhar**: segure o botão esquerdo (ou direito)
e arraste. Um clique curto sem arrastar continua interagindo, e `E` também funciona.
`Esc` pausa normalmente nesse modo.

### Ajudas para raciocinar (sem entregar a solução)
- **Painel das portas.** Fica sempre na tela. Cada porta mostra a fórmula, a leitura
  em português (`Logica.emPalavras`) e a conta com os valores atuais. O rodapé do painel
  traz a legenda dos símbolos (¬ não, ∧ e, ∨ ou, → se… então) e lembra que V é o cabo
  para cima e F o cabo para baixo.
- **Dependências da alavanca.** Ao mirar uma alavanca, as portas em que ela aparece
  acendem no painel e a dica lista essas portas. Isso orienta a jogada, mas não diz
  o valor correto nem a solução.
- **Contador de portas e energia.** O topo da tela mostra `PORTAS abertas/total` e a
  energia exata (`3/5`), para o jogador medir o custo de cada virada.
- **Alavancas travadas após a vitória.** Quando o elevador é liberado, as alavancas
  param de responder. Assim um toque acidental não fecha a saída já conquistada.

### Modo estudo
A opção **Modo estudo** no menu (Esc) desliga a criatura e os sustos, mantém a
pontuação na tela e **não altera os recordes**. O HUD marca `ESTUDO`. É o modo
indicado para estudar as fases com calma ou para apresentar a lógica em sala,
sem o componente de terror atrapalhar a explicação. A lógica, a energia e as
portas continuam exatamente iguais.

### Recordes e preferências
O melhor resultado de cada andar, o total de andares vencidos, a preferência de
modo estudo e o estado do som ficam salvos no `localStorage` do navegador
(`unlogic.progresso.v1`). O menu mostra o recorde por andar e o acumulado.
Se o navegador bloquear o armazenamento (por exemplo, em janela privada), o jogo
continua funcionando e o progresso vale só durante a sessão. Limpar os dados do
site zera os recordes.

### Mecânicas e onde está a lógica
| Mecânica | Conceito de lógica |
|---|---|
| Alavancas | Variáveis proposicionais e valoração |
| Portas | Avaliação de fórmulas com ¬, ∧, ∨, →, ↔ |
| Energia limitada → apagão | Obriga a raciocinar antes de mexer: quando a energia não alcança mais nenhuma solução, as luzes apagam e a criatura corre até você |
| Virada em falso acelera a criatura | Tentativa e erro é punida (em falso = não aproxima de nenhuma solução que ainda caiba na energia; seguir uma rota válida mais longa não é punido) |
| Painel das portas | Fórmula, leitura em português e **valoração** atual lado a lado |

O motor ainda aceita contradições, tautologias e alavancas presas (o código do `Estado` e os
testes continuam cobrindo isso), mas as fases da exposição não usam nada disso.

### Os andares
A ordem é a de jogo: começa no −4, o mais fundo, e termina no T, a saída.

| Andar | Nome | Conceito | Alavancas | Portas | Viradas mínimas / energia |
|---|---|---|---|---|---|
| −4 | Primeiro contato | ∧ (e) e ¬ (não) | 3 | 3 | 2 / 6 |
| −3 | Um ou outro | ∨ (ou): basta um lado ser V | 4 | 4 | 3 / 7 |
| −2 | Tudo junto | ∧, ∨ e ¬ com parênteses | 4 | 4 | 3 / 7 |
| −1 | Se... então | → : só é falsa quando o "se" é V e o "então" é F | 3 | 3 | 2 / 6 |
| T | A saída | revisão com ∧, ∨, ¬ e →; solução única | 4 | 4 | 4 / 8 |

A energia conta **viradas**, não alavancas nem portas: as alavancas já começam em alguma
posição, e só as erradas precisam ser viradas. A ficha do elevador mostra a energia ao
lado do mínimo de viradas. Uma virada errada custa 2 de energia (ida e volta), e todo
andar tem folga de 4, ou seja, perdoa dois erros.

Por dentro, cada andar continua sendo a fase de mesmo índice em `js/fases.js` (0 = a primeira
jogada). Só a exibição mudou: `nomeDoAndar(i)` converte o índice `i` no andar `−(total − i)`.
Por isso os recordes salvos e o mapa de cada andar continuam valendo.

### A criatura
- Patrulha o andar e vai investigar o barulho de cada alavanca virada.
- Começa a caçar quando o caminho até você fica curto; caçando, é mais lenta que o seu passo
  normal — até você errar. Cada virada em falso a acelera, mas nem com muitos erros ela
  alcança a sua corrida.
- Fica parada alguns segundos no começo do andar. Uma caçada tem duração máxima; depois ela
  cansa, recua e passa um tempo sem caçar.
- **Fica um pouco mais perigosa a cada andar** (`Monstro.dificuldade` em `js/monstro.js`).
  A ficha do andar e o manual "Neste andar" mostram o nível. Valores da versão da exposição:

  | Andar | Nível | Trégua inicial | Patrulha / caça / teto (m/s) | Caça a partir de | Caçada / descanso | Ronda perto de você |
  |---|---|---|---|---|---|---|
  | −4 | lenta | 15 s | 1,3 / 2,2 / 3,6 | 3 tiles | 6 s / 18 s | 10% |
  | −3 | lenta | 13,8 s | 1,4 / 2,4 / 3,8 | 4 tiles | 7 s / 16,5 s | 15% |
  | −2 | atenta | 12,5 s | 1,6 / 2,6 / 4,0 | 4 tiles | 8 s / 15 s | 20% |
  | −1 | atenta | 11,3 s | 1,7 / 2,7 / 4,2 | 5 tiles | 9 s / 13,5 s | 25% |
  | T | implacável | 10 s | 1,8 / 2,9 / 4,4 | 5 tiles | 10 s / 12 s | 30% |

  Dois limites nunca mudam, porque mantêm todo andar vencível: sem erros, ela caça mais
  devagar que o seu passo (4,0 m/s); com erros, o teto fica abaixo da sua corrida (6,4 m/s).
  A trégua (parada inicial, fim da caçada e descanso) existe em todos os andares. O modo
  estudo continua desligando a criatura.
- **Quantidade:** uma criatura por andar e duas só no T. As duas do T são mais fracas que uma
  caçadora solitária (velocidade, farejo e fôlego menores, descanso maior), e as tréguas
  começam em momentos diferentes para não acordarem juntas. Os limites da tabela continuam
  valendo para as duas (`Monstro.paraGrupo` em `js/monstro.js`).
- **Ser pego** te devolve ao começo do andar. As alavancas e a energia ficam como estavam, então
  o raciocínio feito até ali não se perde. Só o apagão (energia sem solução) reinicia o puzzle.
- Portas fechadas a bloqueiam; portas abertas são atalho para ela também. Se uma porta fecha
  no meio da rota (ou com ela no vão), ela recua e procura outro caminho.
- Os andares não têm becos sem saída: sempre existe uma segunda rota de fuga.
  Mas virar uma alavanca pode **fechar** uma porta atrás de você — a lógica avisa antes.

### Pontuação
100 por andar + até 100 pela **folga de energia preservada** (energia que sobra além do mínimo de
viradas, proporcional à folga do andar). Resolver sem desperdício vale 200 em **qualquer** andar.
Como as fases mudaram nesta versão, recordes salvos antes dela não são comparáveis.

Reiniciar (R duas vezes, ou pela pausa) devolve as alavancas e a energia ao início do andar.
"Recomeçar do andar −4", na tela final, não apaga os recordes. O elevador abre no primeiro
andar ainda não vencido.

## Estrutura dos arquivos
```
index.html                 página do jogo 3D (HUD sobreposto ao Three.js)
classico.html              versão 2D original (usa css/estilo.css e js/jogo.js)
css/terror.css             HUD, painel das portas e telas
vendor/                    Three.js r147 + PointerLockControls

js/logica.js               MOTOR LÓGICO: parser, avaliação, tabela-verdade, classificação, leitura em português
js/fases.js                as fases (fácil de editar e criar novas)
js/estado.js               regras em tempo real (energia, vitória, apagão, pontuação)
js/progresso.js            recordes e preferências no localStorage
js/labirinto.js            labirinto procedural por fase + pathfinding A*
js/mundo.js                o andar em 3D; liga portas e alavancas ao motor lógico
js/jogador.js              movimentação em primeira pessoa e colisão
js/monstro.js              modelo e IA da criatura
js/hud.js                  bateria, avisos e painel das portas
js/manual.js               bloco "Neste andar" do manual, gerado a partir da fase
js/menus.js                tela de início (painel do elevador) e menu de pausa
js/minimapa.js             minimapa com névoa de exploração
js/texturas.js             texturas desenhadas em canvas (inclui o painel das portas)
js/som.js                  sons sintetizados (Web Audio)
js/jogo3d.js               cena, raycast de interação e laço principal

testes/testes.html            suíte que roda no navegador, sem Node.js (parser, regras, fases)
testes/verificador_fases.js   confere se toda fase tem solução com a energia dada
testes/verificar_labirinto.js confere se o mapa de cada fase é jogável (e sem becos)
testes/verificar_regras.js    simula partidas: caminho ótimo, viradas erradas, apagão
testes/verificar_criatura.js  confere a dificuldade da criatura em cada andar e os limites
testes/jogar_andares.js       um bot joga os andares no ?demo com a criatura ligada (Chrome/Edge)
```

### Como o mapa nasce das fases
Cada andar tem a mesma planta organizada: um **saguão central** onde o jogador nasce (quatro saídas),
quatro alas de corredores que crescem a partir dele e **salas de laboratório nos cantos**.
`labirinto.js` monta isso como um labirinto perfeito (tudo alcançável) e depois abre uma parede
extra para cada porta da fase. Assim as portas bloqueiam **atalhos**, nunca o único caminho: o jogador
sempre consegue chegar a todas as alavancas, e a fase 3D tem solução sempre que a fase lógica tem.
A mesma fase gera sempre o mesmo mapa.

O **minimapa** mostra o andar inteiro desde o início (versão da exposição). No modo **local** (o padrão) ele fica centrado no
jogador e gira junto com a câmera: a sua frente é sempre "para cima", e um marcador **N** mostra
onde fica o norte. No modo **completo** aparece o andar inteiro com o norte fixo. Cada coisa tem
uma forma, não só uma cor: portas são traços com o número, alavancas são círculos com a letra
(na cor do valor), o elevador é o bloco `S` e a criatura é um anel
pulsando, que só aparece quando ela está perto. A escolha do modo fica salva.

**Tela cheia sem perder a pausa:** em tela cheia (F), o Esc do navegador sairia da tela cheia.
No Chrome/Edge o jogo captura o Esc (Keyboard Lock API): um toque pausa, e para sair da tela
cheia aperte F ou segure o Esc. Nos outros navegadores, P pausa sem sair da tela cheia.

## Criando novas fases
Edite `js/fases.js`. As fórmulas são escritas como texto:
`!` (não), `&` (e), `|` (ou), `->` (se...então), `<->` (se e somente se).
Exemplo: `"(A & !B) | C"`. O labirinto, as alavancas e as portas do novo andar são gerados sozinhos.
O campo opcional `manual` acrescenta um texto seu ao bloco "Neste andar"; o resto do bloco
também é gerado sozinho. Não escreva a solução nele.

Depois, para conferir tudo:

**Sem instalar nada:** abra `testes/testes.html` no navegador (dois cliques). A suíte
testa o parser, a precedência, as tabelas-verdade, a classificação, as regras de
energia/vitória/apagão, a existência de solução em todas as fases e o manual "Neste andar"
(que ele cite os conectivos certos e não vaze a solução).

**Com Node.js instalado:**
```
node testes/verificador_fases.js     # a fase tem solução? quantos movimentos no mínimo?
node testes/verificar_labirinto.js   # desenha o mapa e confere se tudo é alcançável
node testes/verificar_regras.js      # simula a partida com as regras do jogo
node testes/verificar_criatura.js    # a criatura cresce a cada andar sem passar dos limites?
```

**Bot jogando de verdade (opcional):** `node testes/jogar_andares.js [rodadas]` abre o
`index.html?demo` num Chrome ou Edge sem janela (já instalado; nenhum pacote npm) e joga cada
andar com a criatura ligada. O bot conhece o mapa e a solução, nunca erra uma virada e foge
quando a criatura chega perto, usando as mesmas teclas e colisão do jogador. Ser pego não
reprova o andar; reprova não vencer em 15 minutos de jogo simulado.

## Versão clássica 2D
`classico.html` mantém o puzzle original. Ela ganhou um link **← Voltar ao modo 3D** no topo
(alcançável com `Tab`; em tela estreita ele divide a primeira linha com o título) e duas
correções de consistência com o jogo 3D:
- a fase termina assim que a energia restante **não alcança mais nenhuma solução**,
  em vez de deixar o jogador virando alavancas sem saída (a mensagem explica se
  ainda faltavam viradas ou se nenhuma valoração abre todas as portas);
- `R` reinicia a fase, além do botão “Reiniciar fase”.

## Para a apresentação
- Ative o **Modo estudo** em Opções para desligar a criatura; o recorde não é afetado.
- O painel do elevador na tela de início pula para qualquer andar (pela pausa: "Sair para o menu").
- O painel das portas, à direita, já mostra cada fórmula em português e a conta com os valores
  atuais. Para explicar a alguém, mire numa alavanca: as portas que dependem dela acendem.
- `index.html?demo` roda sem travar o mouse e expõe `depurar` no console do navegador
  (`depurar.passos = 8` acelera a simulação). É assim que `testes/jogar_andares.js` joga os cinco andares.

## O que mudou nesta versão
- **Versão da exposição (Techdesign CESAR):** tablet, tabela dos conectivos (`H`) e terminal
  removidos; painel fixo com as portas, a leitura em português e a conta; cinco fases novas e
  mais curtas; tudo visível desde o início; criatura mais branda (duas só no T); ser pego não
  desfaz as alavancas.

Mudanças anteriores:
- Ajudas de raciocínio no tablet: avaliação passo a passo da valoração atual,
  referência dos conectivos (`H`) e dica das portas em que cada alavanca aparece.
- Modo estudo (sem criatura e sem recorde), recordes persistentes por andar e
  preferências de som/estudo no `localStorage`.
- Contador de portas e de energia, reinício rápido (`R`), mudo (`K`) e alavancas
  travadas depois que o elevador é liberado.
- Fallback de câmera: se o navegador bloquear a trava do mouse, o jogo aceita
  arrastar para olhar em vez de ficar preso no menu.
- Correção do apagão: ele também dispara quando ainda há energia, mas não há mais
  solução possível. A mesma regra foi levada à versão 2D.
- Selar uma contradição no terminal é gratuito e pode ser a última jogada mesmo com
  energia zero.
- Suíte de testes no navegador, sem depender de Node.js.
- Versão 2D com link de volta ao modo 3D (issue #5).
- O jogo começa no −4 e sobe até o T, que é a saída. O painel do elevador mantém o T
  no alto; as setas ↑/↓ andam no sentido do painel (issue #4).
- Manual "Neste andar", diferente para cada andar, no "Como jogar" e na pausa (issue #6).
- A criatura fica mais perigosa a cada andar (lenta → atenta → implacável), sem passar dos
  limites que mantêm o jogo vencível; um bot confere isso jogando no `?demo` (issue #3).
  Os dois últimos andares têm duas e três criaturas, cada uma mais fraca que uma solitária.
- Revisão de jogabilidade: a virada em falso não pune mais rotas válidas (−3); avisos importantes
  não são apagados por avisos informativos; `R` pede confirmação; ser pego mantém as descobertas;
  a luz do tablet atrai a criatura; a pontuação máxima é igual em todos os andares.

Nada disso muda o núcleo: as fases continuam sendo resolvidas avaliando fórmulas
proposicionais sobre as mesmas alavancas compartilhadas.
