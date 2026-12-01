/* REA Senha Poderosa
   1. Paginação: mostra uma seção (<section class="page">) por vez, conforme o
      endereço (#inicio, #plano, #cronograma, #roteiro, #materiais). Links para
      partes internas (ex.: #slide-4, #agenda) abrem a seção certa e rolam até lá.
      Sem JavaScript, todas as seções aparecem em sequência.
   2. Materiais: monta os cartões a partir da lista MATERIAIS e abre o visualizador. */

/* =========================================================
   LISTA DE MATERIAIS
   Para adicionar um material, coloque o arquivo em "materiais/"
   e acrescente um item abaixo.
   - arquivo: o que abre em "Visualizar" e em "Baixar" (PDF ou imagem)
   - extras:  outros formatos para baixar (opcional)
   - capa:    imagem de capa (opcional)
   - externo: link para o original, ex.: Canva (opcional)
   ========================================================= */
const MATERIAIS = [
  {
    titulo: "Slides da oficina",
    tipo: "Apresentação",
    descricao: "12 slides com tema de videogame, da chave da casa digital à missão cumprida. Baixe em PDF para projetar ou em PowerPoint para editar.",
    formato: "PDF",
    tamanho: "2,5 MB",
    arquivo: "materiais/slides-senha-poderosa.pdf",
    capa: "materiais/img/slide-01.jpg",
    extras: [
      { rotulo: "Baixar PPTX (editável)", arquivo: "materiais/slides-senha-poderosa.pptx", formato: "PPTX", tamanho: "13,5 MB" }
    ],
    externo: "https://canva.link/ndxog14pfyag5ds",
    rotuloExterno: "Abrir no Canva"
  },
  {
    titulo: "Cartões de palavras",
    tipo: "Atividade impressa",
    descricao: "Cartões numerados com palavras aleatórias (gato, sol, livro…) para o Desafio da senha poderosa. Imprima e recorte.",
    formato: "PDF, 8 páginas A4",
    tamanho: "4,2 MB",
    arquivo: "materiais/cartoes-de-palavras.pdf",
    capa: "materiais/img/capa-cartoes-1.jpg"
  },
  {
    titulo: "Ficha da missão: Forjar a Senha Poderosa",
    tipo: "Atividade impressa",
    descricao: "Ficha para cada equipe anotar as cartas sorteadas, a senha criada e por que ela é segura. Imprima uma por equipe.",
    formato: "PDF, 1 página A4",
    tamanho: "2,6 MB",
    arquivo: "materiais/missao-forjar-a-senha-poderosa.pdf",
    capa: "materiais/img/capa-ficha-1.jpg"
  }
];

const TITULO_SITE = "Senha Poderosa – Recurso Educacional Aberto";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const formatoCurto = f => String(f || "").split(/[ ,]/)[0];
const formatoTexto = (f, t) => [f, t].filter(Boolean).join(", ");

/* ===================== 1. Paginação ===================== */
const paginas = [...document.querySelectorAll("main > section.page")];
const linksMenu = [...document.querySelectorAll("body > header nav a")];
const $pager = document.getElementById("paginacao");

/* Descobre a seção e o alvo interno a partir do endereço */
function destino() {
  const id = decodeURIComponent(location.hash.slice(1));
  const alvo = id ? document.getElementById(id) : null;
  const pagina = alvo?.closest("section.page");
  if (!pagina) return { pagina: paginas[0], alvo: null };
  return { pagina, alvo: alvo === pagina ? null : alvo };
}

function montarPager(i) {
  const ant = paginas[i - 1], prox = paginas[i + 1];
  const link = (p, classe, dir, rel) =>
    `<a class="${classe}" href="#${p.id}" rel="${rel}"><span class="dir">${dir}<span class="visually-hidden">:</span></span><span class="name">${esc(p.dataset.titulo)}</span></a>`;
  $pager.innerHTML =
    (ant ? link(ant, "prev", "← Anterior", "prev") : "<span></span>") +
    `<p class="pos">Página ${i + 1} de ${paginas.length}</p>` +
    (prox ? link(prox, "next", "Próxima →", "next") : "<span></span>");
  $pager.hidden = false;
}

function mostrar(mover) {
  const { pagina, alvo } = destino();
  const i = paginas.indexOf(pagina);

  paginas.forEach(p => { p.hidden = p !== pagina; });
  linksMenu.forEach(a => {
    if (a.hash === "#" + pagina.id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.title = i === 0 ? TITULO_SITE : `${pagina.dataset.titulo} · ${TITULO_SITE}`;
  montarPager(i);

  if (!mover) return;
  if (alvo) {
    alvo.scrollIntoView();
  } else {
    /* Leva o foco ao título da seção: o leitor de tela anuncia a nova página */
    window.scrollTo(0, 0);
    document.getElementById(`${pagina.id}-titulo`).focus({ preventScroll: true });
  }
}

window.addEventListener("hashchange", () => mostrar(true));
mostrar(location.hash !== "");

/* ===================== 2. Materiais ===================== */
const $lista = document.getElementById("lista-materiais");
const $dlg = document.getElementById("visualizador");
const $dlgTitulo = document.getElementById("visualizador-titulo");
const $dlgCorpo = document.getElementById("visualizador-corpo");
const $dlgBaixar = document.getElementById("visualizador-baixar");
const $dlgFechar = document.getElementById("visualizador-fechar");
let focoAnterior = null;

function cartao(m, id) {
  const tid = `material-${id}`;
  const formatos = [formatoTexto(m.formato, m.tamanho)]
    .concat((m.extras || []).map(x => formatoTexto(x.formato, x.tamanho)))
    .join(" · ");
  const extras = (m.extras || []).map(x =>
    `<a class="button secondary" href="${esc(x.arquivo)}" download>${esc(x.rotulo || "Baixar " + formatoCurto(x.formato))}<span class="visually-hidden"> – ${esc(m.titulo)}, ${esc(x.tamanho)}</span></a>`
  ).join("");
  const externo = m.externo
    ? `<a class="button secondary" href="${esc(m.externo)}" target="_blank" rel="noopener noreferrer">${esc(m.rotuloExterno || "Abrir original")}<span class="visually-hidden"> – ${esc(m.titulo)} (abre em nova aba)</span></a>`
    : "";
  return `<li>
    <article aria-labelledby="${tid}">
      ${m.capa ? `<div class="cover"><img src="${esc(m.capa)}" alt="" loading="lazy"></div>` : ""}
      <div class="body">
        <p class="type">${esc(m.tipo)}</p>
        <h3 id="${tid}">${esc(m.titulo)}</h3>
        <p>${esc(m.descricao)}</p>
        <p class="meta"><span class="visually-hidden">Formatos: </span>${esc(formatos)}</p>
        <div class="actions">
          <button type="button" data-ver="${id}">Visualizar<span class="visually-hidden"> ${esc(m.titulo)}</span></button>
          <a class="button secondary" href="${esc(m.arquivo)}" download>Baixar ${esc(formatoCurto(m.formato))}<span class="visually-hidden"> – ${esc(m.titulo)}, ${esc(m.tamanho)}</span></a>
          ${extras}${externo}
        </div>
      </div>
    </article>
  </li>`;
}

function abrirVisualizador(m) {
  focoAnterior = document.activeElement;
  $dlgTitulo.textContent = m.titulo;
  $dlgBaixar.href = m.arquivo;
  $dlgBaixar.innerHTML = `Baixar ${esc(formatoCurto(m.formato))}<span class="visually-hidden"> – ${esc(m.titulo)}</span>`;
  const ext = m.arquivo.split(".").pop().toLowerCase();
  $dlgCorpo.innerHTML = ext === "pdf"
    ? `<iframe src="${esc(m.arquivo)}" title="Conteúdo de ${esc(m.titulo)}"></iframe>`
    : `<img src="${esc(m.arquivo)}" alt="${esc(m.titulo)}">`;
  $dlg.showModal();
  $dlgFechar.focus();
}

$lista.innerHTML = MATERIAIS.map(cartao).join("");
$lista.addEventListener("click", e => {
  const b = e.target.closest("[data-ver]");
  if (b) abrirVisualizador(MATERIAIS[Number(b.dataset.ver)]);
});
$dlgFechar.addEventListener("click", () => $dlg.close());
$dlg.addEventListener("click", e => { if (e.target === $dlg) $dlg.close(); }); /* clique fora fecha */
$dlg.addEventListener("close", () => {
  $dlgCorpo.innerHTML = "";
  focoAnterior?.focus();
});
