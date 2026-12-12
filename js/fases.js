/*
 * fases.js — Os 5 andares do jogo, na ordem em que são jogados: do −4 (o fundo) ao T (a saída)
 *
 * VERSÃO PARA EXPOSIÇÃO (público que nunca estudou lógica): fórmulas curtas, só
 * ¬ (não), ∧ (e), ∨ (ou) e → (se… então); 3 ou 4 alavancas; nenhuma porta impossível
 * (contradição) nem sempre aberta (tautologia), porque o terminal "Impossível!" saiu
 * do jogo junto com o tablet; e energia com folga de 4 em todo andar (dá para errar
 * duas viradas e desfazê-las). Um novo conectivo de cada vez:
 *   −4: e, não    −3: ou    −2: tudo junto, com parênteses    −1: se… então    T: final
 *
 * Para criar uma fase nova, basta adicionar um objeto nesta lista:
 *   alavancas : valor inicial de cada alavanca (true = V, false = F)
 *   presas    : alavancas que o jogador NÃO pode mexer (funcionam como premissas)
 *   portas    : fechaduras lógicas (fórmulas escritas como texto)
 *   energia   : quantas vezes o jogador pode virar uma alavanca
 *   manual    : (opcional) texto escrito à mão para o bloco "Neste andar" do manual.
 *               O resto do bloco é gerado sozinho (manual.js). Nunca escreva a solução aqui.
 * Não use contradições: sem o terminal, uma porta que nunca abre trava o andar
 * (a suíte testes/testes.html reprova a fase).
 *
 * Rode  node testes/verificador_fases.js  para conferir se todas as fases têm solução
 * com a energia disponível, e  node testes/verificar_regras.js  para simular a partida.
 *
 * Viradas mínimas / energia, por andar:   −4: 2/6   −3: 3/7   −2: 3/7   −1: 2/6   T: 4/8
 * Evite chamar uma alavanca de V ou F: confunde com os valores.
 */
const FASES = [
  {
    titulo: "Primeiro contato",
    conceito: "E (∧) e NÃO (¬)",
    texto:
      "Cada porta abre quando a frase dela fica VERDADEIRA (V). " +
      "Alavanca com o cabo para cima vale V; para baixo, F. " +
      "“A ∧ B” (A e B) pede as duas para cima. “¬C” (não C) pede C para baixo. " +
      "Abra as três portas ao mesmo tempo para liberar o elevador.",
    manual:
      "O painel à direita mostra cada porta, a frase dela em português e a conta com os " +
      "valores de agora. Olhe o painel antes de virar: cada virada gasta energia.",
    // Solução única: A=V B=V C=F (2 viradas: A e C)
    alavancas: { A: false, B: true, C: true },
    presas: [],
    portas: ["A", "A & B", "!C"],
    energia: 6,
  },
  {
    titulo: "Um ou outro",
    conceito: "OU (∨)",
    texto:
      "“A ∨ B” (A ou B) abre com pelo menos uma das duas para cima — ou as duas. " +
      "Algumas portas já começam abertas: cuidado para não fechá-las ao virar outra alavanca.",
    // Mais curtas (3 viradas): A=F B=V C=F D=F ou A=V B=V C=V D=F
    alavancas: { A: true, B: false, C: false, D: true },
    presas: [],
    portas: ["A | B", "!A | C", "!D", "B | D"],
    energia: 7,
  },
  {
    titulo: "Tudo junto",
    conceito: "E, OU, NÃO e parênteses",
    texto:
      "Agora as frases misturam tudo. Resolva primeiro o que está entre parênteses, " +
      "como numa conta. “¬(C ∧ D)” só fecha quando C e D estão as duas para cima.",
    // Solução única: A=V B=F C=V D=F (3 viradas: A, B e C)
    alavancas: { A: false, B: true, C: false, D: false },
    presas: [],
    portas: ["A & !B", "B | C", "!(C & D)", "(A | D) & !(B & C)"],
    energia: 7,
  },
  {
    titulo: "Se... então",
    conceito: "SE… ENTÃO (→)",
    texto:
      "“A → B” (se A, então B) é uma promessa: só é quebrada quando A está para cima " +
      "e B para baixo. Com A para baixo, a promessa vale de qualquer jeito.",
    // Mais curtas (2 viradas): A=F B=F C=V ou A=V B=V C=V
    alavancas: { A: true, B: false, C: false },
    presas: [],
    portas: ["A -> B", "B -> C", "C"],
    energia: 6,
  },
  {
    titulo: "A saída",
    conceito: "Tudo o que você aprendeu",
    texto:
      "Último andar: a saída do laboratório. As portas usam e, ou, não e se… então. " +
      "Comece pela porta mais simples: ela diz exatamente como deixar duas alavancas.",
    // Solução única: A=V B=F C=V D=V (4 viradas)
    alavancas: { A: false, B: true, C: false, D: false },
    presas: [],
    portas: ["A & !B", "B | C", "C -> D", "!(B & D)"],
    energia: 8,
  },
];

/*
 * Índice da fase -> nome do andar. A ordem de FASES é a ordem em que se joga:
 * a fase 0 é o andar mais fundo e a última é o T (térreo), a saída do laboratório.
 *   nomeDoAndar(0) === "−4"   ...   nomeDoAndar(FASES.length - 1) === "T"
 * Cuidado: índice e nome do andar NÃO coincidem (índice 0 = andar −4).
 * Recordes e sementes do labirinto continuam indexados pela fase (0, 1, 2...),
 * então mudar só a exibição não exige migrar nada. Use sempre este helper.
 */
function nomeDoAndar(indice) {
  const abaixo = FASES.length - 1 - indice; // quantos andares abaixo do térreo
  return abaixo === 0 ? "T" : `−${abaixo}`; // "−" tipográfico (U+2212), não o hífen
}

if (typeof module !== "undefined") {
  module.exports = FASES;
  // Sem enumerar: quem percorre a lista de fases continua vendo só as fases.
  Object.defineProperty(module.exports, "nomeDoAndar", { value: nomeDoAndar });
}
