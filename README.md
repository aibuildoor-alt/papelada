# Papelada.pt

Guias passo a passo para a burocracia em Portugal, em português e inglês: que documentos levar, onde ir, quanto custa e o que acontece ao balcão.

Site estático: HTML, CSS e JavaScript puros. Não há servidor, base de dados nem serviços de IA. O assistente responde só com a informação dos próprios guias.

## Estrutura

| Ficheiro | Para que serve |
|---|---|
| `index.html` | A estrutura da página |
| `css/base.css` | Estilos comuns: foco do teclado, menu, listas, assistente |
| `css/design.css` | O design "A Senha": cores, tipos de letra, bilhetes e máquina de senhas |
| `js/app.js` | Pesquisa, percurso, guias, listas de documentos e assistente |
| `js/design.js` | A disposição da página inicial e dos guias |
| `data/arrive.js` | Guias "Chegar a Portugal" |
| `data/identity.js` | Guias "Identificação e documentos" |
| `data/family.js` | Guias "Família" |
| `data/work.js` | Guias "Trabalho, impostos e apoios" |
| `data/home-car.js` | Guias "Casa" e "Carro e condução" |
| `data/where.js` | Respostas "Onde obter?" de cada documento (usadas também pelo assistente) |
| `favicon.svg` | Ícone do site |

## Acrescentar ou corrigir um guia

Cada guia é um objeto com campos comuns (`id`, `cat`, `name`, `src`…) e o texto em `pt` e `en`.
Quando um valor vem de uma fonte não oficial, preencha `chk` para aparecer o aviso amarelo.

## Publicar no Cloudflare Pages

1. Workers & Pages → Create → Pages → Connect to Git → escolha este repositório.
2. Framework preset: **None**. Build command: *(vazio)*. Build output directory: **/**
3. Save and Deploy. O site fica em `https://<nome-do-projeto>.pages.dev`.

Cada alteração enviada para o GitHub é publicada automaticamente.

## Aviso

Guia independente, não é fonte oficial nem aconselhamento jurídico. Valores verificados em dezembro de 2026.
