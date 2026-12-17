# Responsividade e componentes do Marsha

Em 16/12/2026, as duas rotas passaram em **120 verificações de layout** no Chrome 159.0.8154.107 sem interface gráfica, em Windows, com o build de produção da revisão `77e8f40`. Nenhuma combinação apresentou rolagem horizontal ou alvo visível menor que 44 × 44 px CSS. A [planilha de medições](responsividade/medicoes.csv) registra largura útil, largura do documento e menores dimensões dos controles em cada caso.

## Como reproduzir

1. Execute `pnpm build` e `pnpm start`. Abra `/` e `/atendimento` e aguarde as fontes e os dez perfis. A verificação usou Next 16.5.1, Node 24.22.3 e Playwright Core 1.66.0.
2. Teste 320, 360, 375, 599, 600, 768, 1023, 1024, 1280 e 1440 px CSS de largura útil. Repita com zoom do Chrome em 200%, dobrando a largura de entrada para manter a mesma largura útil. Em uma janela de 1280 × 900, o zoom reduziu a área útil para 640 × 450 e mudou `devicePixelRatio` de 1 para 2.
3. Confira o estado inicial. Depois abra as quatro perguntas no Início. Na busca, selecione Endocrinologia e abra os dois perfis. Abaixo de 600 px abra também o menu, por último. Repita a medição com os painéis abertos e os estilos abaixo aplicados.
4. Compare `document.documentElement.scrollWidth` com `innerWidth`. Confira os limites e a largura interna dos elementos visíveis, o espaço para a opção selecionada e as dimensões de links, botões, campos e seletores com `getBoundingClientRect()`. Confira também o primeiro Tab. O link para pular a navegação mediu 181 × 48 em 360, 768, 1280 e 1440 px a 100%.

```css
* {
  line-height: 1.5 !important;
  letter-spacing: 0.12em !important;
  word-spacing: 0.16em !important;
}
p {
  margin-bottom: 2em !important;
}
```

| Largura útil | Início | Atendimento |
| --- | --- | --- |
| 320 | [Perguntas](responsividade/home-320-faq.png) | [Detalhes](responsividade/atendimento-320-detalhes.png) |
| 375 | [Perguntas](responsividade/home-375-faq.png) | [Detalhes](responsividade/atendimento-375-detalhes.png) |
| 768 | [Perguntas](responsividade/home-768-faq.png) | [Detalhes](responsividade/atendimento-768-detalhes.png) |
| 1024 | [Perguntas](responsividade/home-1024-faq.png) | [Detalhes](responsividade/atendimento-1024-detalhes.png) |
| 1440 | [Perguntas](responsividade/home-1440-faq.png) | [Detalhes](responsividade/atendimento-1440-detalhes.png) |
| 320 com zoom de 200% e espaçamento ampliado | [Perguntas](responsividade/home-320-zoom-espacamento.png) | [Detalhes](responsividade/atendimento-320-zoom-espacamento.png) |

## Estados interativos a 375 px

No Chrome a 100%, o foco por Tab mostrou contorno azul `#28588A` de 2 px em todos os controles da amostra abaixo. Com o foco mantido, comparei as cores calculadas antes e durante a passagem do ponteiro e o pressionamento.

| Controle | Resultado |
| --- | --- |
| Menu | O fundo branco mudou para `#B2DFD0` sob o ponteiro e permaneceu assim durante o pressionamento. Ao abrir, `aria-expanded` passou a `true`. Esc restaurou `false`. |
| Links | “Início” no cabeçalho já estava sublinhado com `aria-current="page"`. “Buscar atendimento” no cabeçalho e “Início” no rodapé ganharam sublinhado e texto `#014C37` sob o ponteiro e durante o pressionamento. |
| Primeira pergunta | O texto mudou de `#131313` para `#007756` sob o ponteiro e manteve essa cor durante o pressionamento. O clique expandiu a resposta. |
| Campo e seletores | O texto permaneceu `#2D2D2D` sobre branco sob o ponteiro e ao pressionar o campo. A combinação “psico”, Psicologia e Online retornou um perfil. Não foram avaliados o pressionamento dos seletores nem a aparência da lista nativa de opções. |
| “Limpar filtros” e “Ver detalhes” | O fundo passou de branco a `#B2DFD0` sob o ponteiro e a `#80CAB1` durante o pressionamento. O clique em detalhes expandiu o perfil. A limpeza restaurou os dez resultados. |

## Comparação com o levantamento

As medidas da tabela foram coletadas em `77e8f40`, antes da inclusão do símbolo LS. Os links mostram a [versão com a marca](fidelidade) nas mesmas larguras. O [levantamento do Marsha](../desafio/MARSHA.md) documenta as referências visuais.

| Largura | Início | Atendimento | Área interna do cabeçalho | Altura do rodapé no Início |
| --- | --- | --- | --- | --- |
| 360 | [Início](fidelidade/home-360.png) | [Busca](fidelidade/atendimento-360.png) | 312 × 96 | 405 |
| 768 | [Início](fidelidade/home-768.png) | [Busca](fidelidade/atendimento-768.png) | 720 × 96 | 215 |
| 1280 | [Início](fidelidade/home-1280.png) | [Busca](fidelidade/atendimento-1280.png) | 1116 × 96 | 215 |

- **Cabeçalho e rodapé.** O gradiente vai de `#F5FFFB` a branco. A margem é de 24 px no celular e de 162 px em 1440. Na revisão medida, a marca aparecia apenas em texto. O menu reúne os destinos da demonstração. O rodapé empilha os grupos no celular e usa duas colunas a partir de 600 px. Tem menos conteúdo que o institucional, com altura variável e 24 px de espaço interno superior.
- **Layout.** Os estilos começam pelo celular. As regras de largura mínima mostram a navegação e duas colunas de perfis em 600 px. Em 1024 px os filtros passam para uma linha e os perfis para três colunas. Em 1200 px aumentam o recuo dos cartões e a fonte dos nomes. Cores, tipografia, espaços, raios, sombra, dimensões de referência e pontos de quebra ficam em [tokens](../../src/styles/tokens.ts) e [tema](../../src/styles/theme.ts).
- **Botões.** As ações do Início usam Nunito 700, corpo 18, entrelinha 27, raio 8 e altura mínima 48. A largura acompanha a coluna no celular e no tablet. No desktop acompanha o texto. A altura mínima e a centralização permitem quebrar linhas sem fixar o recuo vertical. Os botões de detalhes têm recuo horizontal menor para acomodar o ícone.
- **Estados.** Nos dois estilos de ação do Início foram conferidos o padrão, o foco com Tab, a passagem do ponteiro e o pressionamento. O foco externo usa `#28588A` com 2 px de espessura e 2 px de afastamento. O hover contornado usa texto `#014C37`, fundo `#B2DFD0` e borda `#007756`. O texto verde no gradiente usa `#007756`, conforme o [ADR 0007](../adr/0007-contraste.md). Para inspecionar o estado desabilitado, foi aplicado temporariamente o atributo `disabled` a “Limpar filtros” e “Tentar novamente” no navegador. Ambos usaram texto `#515151` e borda `#CFCFCF`, com fundo branco no contornado e cinza no sólido.
