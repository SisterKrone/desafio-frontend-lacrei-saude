# Referências visuais do Marsha

Consulta de 14/12/2026 ao [Guia de Estilo Marsha P. Johnson](https://www.figma.com/design/P4fEHULnr9okeGIT7p3P0G/Guia-de-Estilo---Marsha-P.-Johnson), em modo de leitura. Medidas em pixels CSS. Os quadros descrevem o produto institucional. A demonstração usará apenas as rotas, ações e informações previstas no [desafio](../desafio/ENUNCIADO.md).

## Header e Footer

| Camada institucional | Referência | Observação |
| --- | --- | --- |
| Header-Institucional-Desktop | 1440 × 96 | Recuo vertical 24, laterais 162, conteúdo 1116. Marca à esquerda, ações separadas por 24 à direita. O espaço de 420 entre grupos pertence a este exemplo. |
| Header-Institucional-Mobile | 375 × 96 | Recuo 24, logotipo à esquerda e ações à direita. A demonstração terá menu acessível no lugar dos controles de conta. |
| Footer-Desktop-Institucional | 1440 × 531 | Laterais 162. Marca e grupos de links lado a lado. Separação de 24 entre título e lista e de 8 entre itens. |
| Footer-Mobile-Institucional | 375 × 932 | Laterais 24, área útil 327. Dois grupos lado a lado no topo, demais seções abaixo. |

A altura do rodapé depende do conteúdo. Ambas as versões têm fundo branco, fluxo vertical, espaçamento de 24, recuo superior de 1 e inferior de 24. O cabeçalho usa o gradiente linear `gradient-subtle` de `#F5FFFB` a `#FFFFFF`. Não transportar contas, contatos ou links institucionais sem destino fornecido.

Em **Logo e branding → Logo - Desktop e Mobile**, o cabeçalho desktop usa símbolo e nome na horizontal. O mobile usa apenas o nome. O rodapé desktop usa símbolo e nome em duas linhas.

Na versão publicada em `7cf7eda`, o cabeçalho e o rodapé exibem apenas o nome em texto. A [revisão local](../../README.md#identidade-visual) usa o símbolo LS do favicon fornecido pela pessoa responsável pelo desafio. A composição com o nome foi montada em código. A exportação da marca completa do guia continua indisponível e a comparação lado a lado com o Figma permanece pendente.

No cabeçalho, a revisão local exibe [apenas o nome abaixo de 600 px](../evidencias/t09header320.png) e [símbolo e nome na horizontal a partir de 600 px](../evidencias/t09header1280.png). O rodapé móvel reúne símbolo e nome. No [rodapé desktop](../evidencias/t09footer1280.png), o nome ocupa duas linhas ao lado do símbolo.

## Button → Estilos → ButtonDefault

Variantes de texto sem ícone. A base tem altura 48, raio 8, recuos verticais 12 e horizontais 32, distância interna 8 e largura conforme o conteúdo. O contorno interno mede 2. O rótulo usa Text-xl-highlight, peso 700, tamanho 18, entrelinha 27 e espaçamento entre letras de 0%. A amostra com a palavra “Texto” mede 111 × 48.

| Estado | Sólido, fundo / texto | Contornado, fundo / texto / borda |
| --- | --- | --- |
| Default | #018762 / #FFFFFF | #FFFFFF / #018762 / #018762 |
| Hover | #007756 / #FFFFFF | #B2DFD0 / #007756 / #29A480 |
| Pressed | #014C37 / #FFFFFF | #80CAB1 / #014C37 / #014C37 |
| Disabled | #CFCFCF / #515151 | #FFFFFF / #515151 / #CFCFCF |
| Focus | #018762 / #FFFFFF | #FFFFFF / #018762 / #29A480 |

O foco acrescenta uma moldura de raio 12 com borda interna de 2 em #28588A e recuo de 4 até a base. A amostra passa a 119 × 56. Reservar espaço para o indicador sem deslocar o conteúdo. A sombra shadow-md observada no padrão e no foco tem deslocamentos 0 e 5, desfoque 10, expansão 0 e preto a 30%. Ver [ajustes de contraste](../adr/0007-contraste.md).

## Fundamentos

- **Cores → Design Tokens → Text**. Títulos gray-80 #131313, corpo e rótulos gray-70 #2D2D2D, texto invertido #FFFFFF, destaque #018762, hover #007756 e pressionado #014C37.
- **Tipografia → Estilo**. Nunito aparece nas propriedades dos exemplos de uso. Títulos de 48, 40 e 32 em negrito com entrelinha de 120%. Título menor de 24 regular ou negrito com 150%. Texto de 18, 16, 14 e 12 com 150%. O botão mostra a variável Font-family sem exibir o valor literal no painel.
- **Espaços → Estilo → Base Space Scale**. Escala de 2, 4, 8, 12, 16, 24, 32, 40, 48 e 56. Espaços de layout de 64, 96 e 128.
- **Pontos de quebra → Estilo → Breakpoint**. Mobile até 599, com mudanças em 360, 414 e 480. Tablet de 600 a 1023, subdivisões em 768, 912 e 992. Desktop a partir de 1024, subdivisões em 1280, 1440 e 1920. O grid XL começa em 1200. Bases de referência de 375, 768 e 1440.

A inspeção não substitui a comparação da implementação a 360, 768 e 1280 px. Não há captura do arquivo privado anexada a este registro.
