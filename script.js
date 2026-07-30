/* =========================================================
   Central de Aulas — lógica
   Lê o array AULAS (de aulas.js) e monta a tela.
   ========================================================= */

// --- Elementos da página ---
const campoBusca = document.getElementById("campo-busca");
const filtrosEl = document.getElementById("filtros");
const gradeEl = document.getElementById("grade");
const contadorEl = document.getElementById("contador");
const vazioEl = document.getElementById("vazio");

// --- Estado atual da tela ---
let categoriaAtiva = "Todas";
let termoBusca = "";

/* ---------------------------------------------------------
   Ordena as aulas pela data (mais recentes primeiro).
   Aulas sem data vão para o final.
   --------------------------------------------------------- */
const aulasOrdenadas = [...AULAS].sort((a, b) =>
  a.titulo.localeCompare(b.titulo, "pt-BR", { sensitivity: "base" }) 

  //aulas.sort((a, b) => e uma arrow function que recebe dois parametros a e b, que representam dois elementos do array aulas.
  //a.titulo.localCompare faz a comparação de strings de acordo com a localidade (pt-BR) e ignora diferenças de acentuação e capitalização. 
  // b.titulo eh o segundo elemento a ser comparado. O resultado da comparação é usado para ordenar o array de aulas em ordem alfabética.
  //sensitivity: "base" ignora acentos e maiúsculas/minúsculas
);

/* ---------------------------------------------------------
   Monta a lista de categorias únicas para os filtros.
   "Todas" sempre vem primeiro.
   --------------------------------------------------------- */
function montarFiltros() {
  const categorias = ["Todas", ...new Set(AULAS.map((a) => a.categoria))];

  filtrosEl.innerHTML = "";
  categorias.forEach((cat) => {
    const botao = document.createElement("button");
    botao.className = "chip" + (cat === categoriaAtiva ? " ativo" : "");
    botao.textContent = cat;
    botao.addEventListener("click", () => {
      categoriaAtiva = cat;
      montarFiltros(); // atualiza qual chip fica ativo
      renderizar();
    });
    filtrosEl.appendChild(botao);
  });
}

/* ---------------------------------------------------------
   Formata "2026-01-10" para "10 jan 2026".
   --------------------------------------------------------- */
function formatarData(iso) {
  if (!iso) return "";
  const meses = ["jan", "fev", "mar", "abr", "mai", "jun",
                 "jul", "ago", "set", "out", "nov", "dez"];
  const [ano, mes, dia] = iso.split("-");
  return `${dia} ${meses[Number(mes) - 1]} ${ano}`;
}

/* ---------------------------------------------------------
   Decide quais aulas mostrar com base na categoria
   ativa e no termo de busca.
   --------------------------------------------------------- */
function filtrarAulas() {
  const termo = termoBusca.trim().toLowerCase();

  return aulasOrdenadas.filter((aula) => {
    const bateCategoria =
      categoriaAtiva === "Todas" || aula.categoria === categoriaAtiva;

    const bateBusca =
      termo === "" ||
      aula.titulo.toLowerCase().includes(termo) ||
      aula.descricao.toLowerCase().includes(termo) ||
      aula.categoria.toLowerCase().includes(termo);

    return bateCategoria && bateBusca;
  });
}

/* ---------------------------------------------------------
   Cria o HTML de um card de aula.
   O card inteiro é um link para o arquivo da aula.
   --------------------------------------------------------- */
function criarCard(aula) {
  const card = document.createElement("a");
  card.className = "card";
  card.href = aula.arquivo;

  card.innerHTML = `
    <span class="card-categoria">${aula.categoria}</span>
    <h2 class="card-titulo">${aula.titulo}</h2>
    <p class="card-descricao">${aula.descricao}</p>
    <div class="card-rodape">
      <span class="card-caminho">${aula.arquivo}</span>
      <span class="card-data">${formatarData(aula.data)}</span>
    </div>
  `;
  return card;
}

/* ---------------------------------------------------------
   Desenha a grade com base no filtro atual.
   --------------------------------------------------------- */
function renderizar() {
  const aulas = filtrarAulas();

  gradeEl.innerHTML = "";

  if (aulas.length === 0) {
    vazioEl.hidden = false;
    contadorEl.textContent = "0 aulas encontradas";
    return;
  }

  vazioEl.hidden = true;
  aulas.forEach((aula) => gradeEl.appendChild(criarCard(aula)));

  const total = aulas.length;
  contadorEl.textContent =
    total === 1 ? "1 aula encontrada" : `${total} aulas encontradas`;
}

/* ---------------------------------------------------------
   Liga a busca ao campo de texto.
   --------------------------------------------------------- */
campoBusca.addEventListener("input", (e) => {
  termoBusca = e.target.value;
  renderizar();
});

// --- Início ---
montarFiltros();
renderizar();
