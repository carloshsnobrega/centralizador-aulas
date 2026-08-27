/* =========================================================
   AULAS — sua lista de aulas
   ---------------------------------------------------------
   Para adicionar uma aula nova, copie um bloco { ... } abaixo
   e preencha. Os campos:

     titulo     -> nome que aparece no card
     descricao  -> uma frase curta sobre a aula
     arquivo    -> caminho do HTML (ex.: "aulas/aula-02.html")
     categoria  -> grupo da aula (vira um filtro automático)
     data       -> "AAAA-MM-DD" (usado para ordenar; opcional)

   Não esqueça da vírgula entre um bloco e outro.
   ========================================================= */

const AULAS = [
  {
    titulo: "Aula 01 — Conteinerização (Docker)",
    descricao: "Como utilizar o Docker para containerizar aplicações.",
    arquivo: "aulas/docker_guia_completo.html",
    categoria: "Docker",
    data: "2026-05-07",
  },
  {
    titulo: "Aula 02 — Desenvolvimento Frontend I e II",
    descricao: "Desenvolvimento frontend com HTML, CSS e JavaScript.",
    arquivo: "aulas/frontend.html",
    categoria: "Frontend",
    data: "2026-05-14",
  },
  {
    titulo: "Aula 03 — Desenvolvimento Backend I",
    descricao: "Desenvolvimento com Python.",
    arquivo: "aulas/backend-01-python.html",
    categoria: "Backend",
    data: "2026-05-21",
  },
  {
    titulo: "Aula 04 — Desenvolvimento Backend II",
    descricao: "Frameworks: Django e FastAPI.",
    arquivo: "aulas/backend-02-frameworks.html",
    categoria: "Backend",
    data: "2026-05-26",
  },
  {
    titulo: "Aula 05 — Paradigmas de Desenvolvimento de Software I e II",
    descricao: "Paradigmas de Desenvolvimento de Software I e II.",
    arquivo: "aulas/paradigmas-desenvolvimento-software.html",
    categoria: "Engenharia de Software",
    data: "2026-06-11",
  },
  {
    titulo: "Aula 06 — Padrões de Projetos (Design Patterns) I",
    descricao: "Padrões de Projetos (Design Patterns) I.",
    arquivo: "aulas/padroes-de-projetos-01.html",
    categoria: "Engenharia de Software",
    data: "2026-06-18",
  },
];
