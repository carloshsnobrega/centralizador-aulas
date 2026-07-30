# Central de Aulas

Uma página inicial simples para reunir todas as suas aulas em HTML num lugar só, com busca e filtro por categoria.

## Estrutura dos arquivos

```
centralizador-aulas/
├── index.html      → a página principal (abra esta no navegador)
├── estilo.css      → o visual
├── script.js       → a lógica (busca, filtros, cards)
├── aulas.js        → SUA LISTA DE AULAS (é só aqui que você mexe no dia a dia)
└── aulas/          → coloque os HTMLs das aulas aqui dentro
    └── aula-01-exemplo.html
```

## Como usar

1. Abra o `index.html` no navegador (clique duas vezes nele).
2. Pronto: você vê os cards das aulas, com busca e filtros.

## Como adicionar uma aula nova

1. Coloque o arquivo HTML da aula dentro da pasta `aulas/`.
   Ex.: `aulas/aula-04.html`
2. Abra o `aulas.js` e adicione um bloco novo no array, assim:

```js
{
  titulo: "Aula 04 — Funções em JavaScript",
  descricao: "Como criar e reutilizar funções.",
  arquivo: "aulas/aula-04.html",
  categoria: "JavaScript",
  data: "2026-02-01",
},
```

3. Salve e atualize a página. O card aparece sozinho, e a categoria
   vira um filtro automaticamente.

> Atenção à vírgula no fim de cada bloco `{ ... }`.

## Dicas

- A categoria não precisa ser só "HTML/CSS/JS" — pode ser por módulo,
  por semana, por professor… o que fizer sentido pra você.
- As aulas aparecem ordenadas pela `data` (mais recentes primeiro).
  Se não quiser data, é só apagar o campo.
- Quer mudar as cores? Tudo fica nas variáveis no topo do `estilo.css`.
