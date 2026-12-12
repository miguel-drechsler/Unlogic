/*
 * hud.js — Interface sobreposta ao 3D: bateria, alavancas, avisos e o painel das portas
 *
 * Versão para exposição: o tablet saiu. Todas as portas e alavancas ficam na tela desde
 * o começo do andar, no painel fixo da direita (painel) e nos chips da esquerda (barra).
 */
const Hud = (() => {
  const $ = (id) => document.getElementById(id);
  const VF = (b) => (b ? "V" : "F");
  const cls = (b) => (b ? "v" : "f");
  let relogioAviso = null;

  // ---------- Barra fixa ----------
  function barra(e, modoEstudo = false) {
    const resolvidas = e.portas.filter((_, i) => Estado.portaResolvida(e, i)).length;
    $("andar").textContent = `ANDAR ${nomeDoAndar(e.indice)} · ${e.fase.titulo}` +
      ` · PORTAS ${resolvidas}/${e.portas.length}` + (modoEstudo ? " · ESTUDO" : "");
    let pips = "";
    for (let i = 0; i < e.fase.energia; i++) pips += `<span class="pip${i < e.energia ? " cheio" : ""}"></span>`;
    $("bateria").innerHTML = pips;
    $("bateria").classList.toggle("vazia", e.energia === 0);
    $("energiaNum").textContent = `${e.energia}/${e.fase.energia}`;

    $("chips").innerHTML = Object.keys(e.valores).map((n) => {
      if (!e.alavancasVistas.has(n)) return `<span class="chip oculto">${n} ?</span>`;
      const presa = e.fase.presas.includes(n);
      return `<span class="chip ${cls(e.valores[n])}${presa ? " presa" : ""}">${n} ${VF(e.valores[n])}${presa ? " ▣" : ""}</span>`;
    }).join("");
  }

  // ---------- Avisos com fila ----------
  // Vários avisos podem chegar no mesmo quadro (ex.: "ELEVADOR LIBERADO" e logo depois
  // "Porta 3 catalogada"). Sem fila, o segundo apagava o primeiro antes de ser lido.
  // tipo: "" (informativo), "bom" ou "ruim" (importantes).
  const DURACAO = 4200;   // ms que o último aviso fica na tela
  const MINIMO = 1600;    // ms mínimos antes de dar lugar ao próximo da fila
  const FILA_MAX = 3;
  const fila = [];
  let atual = null;       // { texto, tipo, desde }

  /*
   * O aviso `novo` pode tomar o lugar do `atual` agora, ou deve esperar na fila?
   *   atual, novo : { texto, tipo }  — tipo "" é informativo; "bom"/"ruim" são importantes
   *   passou      : ms desde que `atual` apareceu
   * Devolva true para interromper já, false para enfileirar.
   *
   * Política: enfileirar é barato (a fila troca de aviso a cada MINIMO ms), então só
   * interrompe na hora quando um aviso IMPORTANTE chega sobre um INFORMATIVO.
   *   - informativo nunca apaga importante ("A criatura te pegou" não some sob
   *     "Porta 7 catalogada", que chega no quadro seguinte ao renascer);
   *   - importante sobre importante espera o MINIMO, para dar tempo de ler o primeiro;
   *   - informativo sobre informativo também espera: catalogar duas coisas no mesmo
   *     passo mostra as duas, uma depois da outra.
   * `passou` é usado só pelo caso importante-sobre-importante.
   */
  function deveInterromper(atual, novo, passou) {
    if (!atual.tipo) return !!novo.tipo;          // atual informativo: só o importante fura
    return !!novo.tipo && passou >= MINIMO;      // atual importante: só outro, e já lido
  }

  function mostrarAviso(a) {
    const el = $("aviso");
    atual = { ...a, desde: performance.now() };
    el.textContent = a.texto;
    el.className = "mostrar " + a.tipo;
    agendarAviso();
  }

  function agendarAviso() {
    clearTimeout(relogioAviso);
    const passou = performance.now() - atual.desde;
    relogioAviso = setTimeout(proximoAviso, Math.max(0, (fila.length ? MINIMO : DURACAO) - passou));
  }

  function proximoAviso() {
    if (fila.length) return mostrarAviso(fila.shift());
    atual = null;
    $("aviso").className = "";
  }

  // chave (opcional): avisos de alternância ("minimapa", "som"...). Um aviso novo com a
  // mesma chave substitui o anterior, na tela ou na fila: apertar M três vezes mostra só
  // o modo final, em vez de enfileirar três mensagens que já ficaram velhas.
  function aviso(texto, tipo = "", chave = null) {
    const novo = { texto, tipo, chave };
    if (chave) {
      const k = fila.findIndex((a) => a.chave === chave);
      if (k >= 0) fila.splice(k, 1);
      if (atual && atual.chave === chave) return mostrarAviso(novo);
    }
    if (!atual || deveInterromper(atual, novo, performance.now() - atual.desde)) return mostrarAviso(novo);
    if (fila.some((a) => a.texto === texto)) return; // repetido: não enfileira de novo
    fila.push(novo);
    if (fila.length > FILA_MAX) { // fila cheia: descarta o informativo mais velho (ou o mais velho de todos)
      const k = fila.findIndex((a) => !a.tipo);
      fila.splice(k >= 0 ? k : 0, 1);
    }
    agendarAviso();
  }

  function limparAvisos() {
    fila.length = 0;
    atual = null;
    clearTimeout(relogioAviso);
    $("aviso").textContent = "";
    $("aviso").className = "";
  }

  // Mira e fôlego são atualizados a cada quadro: só tocam no DOM quando o valor muda.
  // `ativa`: a mira cresce e fica verde (há algo para apertar). Portas só informam.
  let ultimaDica = null, ultimoFolego = -1;
  function dica(texto, ativa = !!texto) {
    texto = texto || "";
    const chave = texto + (ativa ? "\u0001" : "");
    if (chave === ultimaDica) return;
    ultimaDica = chave;
    $("dica").textContent = texto;
    $("mira").classList.toggle("ativa", ativa);
  }

  function folego(f) {
    const pct = Math.round(f * 100);
    if (pct === ultimoFolego) return;
    ultimoFolego = pct;
    $("folegoNivel").style.width = `${pct}%`;
    $("folego").classList.toggle("baixo", f < 0.3);
  }
  const perigo = (p) => { $("perigo").style.opacity = p.toFixed(2); };

  // ---------- Painel das portas (substitui o tablet) ----------
  // Fixo na tela, com TODAS as portas do andar desde o começo: quem joga numa exposição
  // não estudou lógica e não deve precisar abrir nada para ler as regras. Cada porta
  // mostra três linhas: a fórmula, a leitura em português e a conta com os valores de
  // agora (V/F coloridos), que deixa ver qual pedaço da frase está segurando a porta.
  //   destaque: { porta: i } (a mira está na porta i) ou { alavanca: "A" } (a mira está
  //   na alavanca A: acendem as portas em que ela aparece, ou seja, as que ela mexe).
  // É chamado a cada quadro pela mira: só redesenha quando algo mudou.
  let ultimoPainel = null;
  function painel(e, destaque = null) {
    const chave = JSON.stringify([e.indice, e.valores, [...e.seladas], destaque]);
    if (chave === ultimoPainel) return;
    ultimoPainel = chave;

    const resolvidas = e.portas.filter((_, i) => Estado.portaResolvida(e, i)).length;
    $("painelContagem").textContent = `${resolvidas} de ${e.portas.length} abertas`;
    $("painelPortas").innerHTML = e.portas.map((p, i) => {
      const s = Estado.situacaoPorta(e, i);
      const aceso = destaque && (destaque.porta === i ||
        (destaque.alavanca && Logica.variaveis(p.arvore).includes(destaque.alavanca)));
      const conta = Logica.paraTexto(p.arvore, (n) => `<b class="${cls(e.valores[n])}">${VF(e.valores[n])}</b>`);
      const valor = Estado.portaAberta(e, i);
      return `<li class="${s}${aceso ? " destaque" : ""}">
        <span class="num">${i + 1}</span>
        <span class="formula">${Logica.paraTexto(p.arvore)}</span>
        <span class="selo">${s.toUpperCase()}</span>
        <span class="palavras">${Logica.emPalavras(p.arvore)}</span>
        <span class="conta">${conta} = <b class="${cls(valor)}">${VF(valor)}</b></span></li>`;
    }).join("");

    const liberado = Estado.venceu(e);
    const elevador = $("painelElevador");
    elevador.textContent = liberado
      ? "ELEVADOR LIBERADO: vá para a saída!"
      : "Elevador: abra todas as portas ao mesmo tempo.";
    elevador.className = liberado ? "liberado" : "";
  }

  // ---------- Tela de resultado (início e pausa ficam em menus.js) ----------
  function telaFim(mostrar, { titulo, corpo, botoes } = {}) {
    $("telaFim").hidden = !mostrar;
    if (!mostrar) return;
    $("fimTitulo").textContent = titulo;
    $("fimCorpo").innerHTML = corpo;
    const acoes = $("fimAcoes");
    acoes.innerHTML = "";
    botoes.forEach(([rotulo, acao], k) => {
      const b = document.createElement("button");
      b.className = "botao" + (k === 0 ? " primario" : "");
      b.textContent = rotulo;
      b.onclick = acao;
      acoes.appendChild(b);
    });
    acoes.firstChild.focus({ preventScroll: true }); // Enter já escolhe a ação principal
  }

  const susto = (ligado) => $("susto").classList.toggle("ligado", ligado);

  return { barra, aviso, limparAvisos, dica, folego, perigo, painel, telaFim, susto, VF };
})();
