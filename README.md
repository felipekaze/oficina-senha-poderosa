# Oficina Senha Poderosa – Recurso Educacional Aberto

Recurso Educacional Aberto (REA) para aplicar uma oficina de **cibersegurança e proteção de dados** de 90 minutos com turmas do **4º ano do ensino fundamental**. As crianças aprendem, brincando, que uma senha forte é **longa, imprevisível e secreta**: montam senhas com cartões de palavras sorteadas, comparam com senhas fracas e praticam no jogo Interland (ilha Torre do Tesouro).

O site reúne, em uma única página com paginação:

| Seção | Conteúdo |
|---|---|
| Início | Apresentação da oficina e a ideia central |
| Plano | Objetivos, justificativa, métodos, resultados esperados e referências |
| Cronograma | Etapas do projeto e agenda minuto a minuto da oficina |
| Roteiro | Falas sugeridas para cada um dos 12 slides, com tempos e orientações |
| Materiais | Slides, cartões de palavras e ficha da missão para visualizar e baixar |

## Materiais

| Material | Arquivo |
|---|---|
| Slides da oficina (PDF para projetar) | [`materiais/slides-senha-poderosa.pdf`](materiais/slides-senha-poderosa.pdf) |
| Slides da oficina (PowerPoint editável) | [`materiais/slides-senha-poderosa.pptx`](materiais/slides-senha-poderosa.pptx) |
| Cartões de palavras (8 páginas A4) | [`materiais/cartoes-de-palavras.pdf`](materiais/cartoes-de-palavras.pdf) |
| Ficha da missão: Forjar a Senha Poderosa (1 página A4) | [`materiais/missao-forjar-a-senha-poderosa.pdf`](materiais/missao-forjar-a-senha-poderosa.pdf) |

## Como usar

- **Online:** abra o site publicado pelo GitHub Pages (veja o link na descrição do repositório).
- **No computador:** baixe o repositório (botão **Code → Download ZIP**), extraia e abra o `index.html` no navegador.
- **Para imprimir:** use os PDFs da pasta `materiais/`. Ao imprimir a página do site, todas as seções saem em sequência.

## Estrutura

```
index.html          página única do REA
css/simple.css      tema Simple.css (MIT)
css/rea.css         complementos de layout e contraste
js/rea.js           paginação entre seções, lista de materiais e visualizador
materiais/          PDFs, PPTX e imagens dos slides
```

Para adicionar um material, coloque o arquivo em `materiais/` e inclua um item na lista `MATERIAIS`, no início de `js/rea.js`.

## Acessibilidade

Navegação por teclado, link para pular ao conteúdo, foco levado ao título de cada seção ao trocar de página, textos alternativos nos slides, contraste reforçado, tema claro e escuro automáticos e funcionamento sem JavaScript (todas as seções aparecem em sequência).

## Autoria

Felipe A. Kavetski, Isabela M. Gonçalves, Jennyfer M. Melo da Silva, Gabriela J. Henning e Romulo Barbosa da Silva – Bacharelado em Sistemas de Informação, Departamento de Informática, UTFPR Curitiba. Ação de extensão da disciplina Computação e Sociedade, 2026, em parceria com o Lar dos Meninos de São Luiz (Curitiba, PR).

## Licença

O conteúdo deste recurso (textos, slides, cartões, fichas e imagens) está licenciado sob a [Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br). Veja o arquivo [`LICENSE`](LICENSE). Você pode copiar, adaptar e redistribuir, inclusive para fins comerciais, desde que cite a autoria e compartilhe as adaptações sob a mesma licença.

Exceções:

- `css/simple.css` é do projeto [Simple.css](https://github.com/kevquirk/simple.css), de Kev Quirk, sob licença MIT ([`css/LICENSE-simple.css.txt`](css/LICENSE-simple.css.txt)).
- Interland e Be Internet Awesome são marcas do Google e não fazem parte desta licença.
