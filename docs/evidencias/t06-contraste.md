# T06 · Contraste do tema e axe nos componentes

Em 16/12/2026, a verificação automatizada usou a base `16b2447` com os testes de contraste ampliados. Para repetir com as dependências instaladas, execute `pnpm exec vitest run --maxWorkers=2`.

## Contraste das cores declaradas

O teste em `src/styles/theme.test.ts` usa luminância relativa sRGB e compara as razões sem arredondar. Os mínimos são 4,5 para texto e 3 para indicadores habilitados. As tabelas mostram razões para 1 com duas casas decimais. Branco e verde-claro são também os extremos dos gradientes. As duas colunas incluem verificações preventivas para cores que aparecem em apenas um dos fundos.

| Uso e cor | #FFFFFF | #F5FFFB |
| --- | ---: | ---: |
| Títulos e perguntas · #131313 | 18,58 | 18,21 |
| Corpo e valores dos campos · #2D2D2D | 13,77 | 13,50 |
| Texto secundário e exemplo no campo · #515151 | 7,94 | 7,78 |
| Links em destaque, atalho e detalhes · #014C37 | 10,05 | 9,85 |
| Links, ícones, bordas dos campos e menu · #007756 | 5,57 | 5,45 |
| Contorno externo de foco · #28588A | 7,36 | 7,21 |
| Borda padrão dos botões · #018762 | 4,52 | 4,43 |
| Borda do botão contornado em foco · #29A480 | 3,13 | 3,06 |

O valor 4,43 vale apenas para a borda em contato com a área externa. O rótulo nessa cor fica sobre branco. O menu aberto ou sob o ponteiro e os selos usam #014C37 sobre #B2DFD0, com razão 6,87. A borda e o ícone do menu acompanham a cor do texto.

| Botão e estado | Texto | Fundo | Razão do texto | Borda contra o interior |
| --- | --- | --- | ---: | ---: |
| Sólido padrão e em foco | #FFFFFF | #018762 | 4,52 | — |
| Sólido sob o ponteiro | #FFFFFF | #007756 | 5,57 | — |
| Sólido pressionado | #FFFFFF | #014C37 | 10,05 | — |
| Sólido desabilitado | #515151 | #CFCFCF | 5,09 | — |
| Contornado padrão | #018762 | #FFFFFF | 4,52 | 4,52 |
| Contornado em foco | #018762 | #FFFFFF | 4,52 | 3,13 |
| Contornado sob o ponteiro | #014C37 | #B2DFD0 | 6,87 | 3,81 |
| Contornado pressionado | #014C37 | #80CAB1 | 5,26 | 5,26 |
| Contornado desabilitado | #515151 | #FFFFFF | 7,94 | — |

O botão sólido usa o preenchimento como limite externo. As bordas sob o ponteiro e durante a pressão usam #007756 e #014C37, respectivamente, nas duas variantes. A meta de indicadores exclui controles desabilitados, divisórias e ilustrações decorativas. Os cálculos consideram cores opacas e não medem sombras, suavização de pixels ou estilos nativos do navegador.

## Resultados da suíte

Vitest 4.1.12 executou 24 testes em 9 arquivos, todos aprovados. O comando local foi `node_modules\.bin\vitest.cmd run --maxWorkers=2`. As verificações de axe nos cinco componentes retornaram zero violações em cada cenário abaixo.

| Componente | Estado durante a análise |
| --- | --- |
| Header | Menu aberto e foco em Início |
| Footer | Rodapé com links e aviso da demonstração |
| Button | Botão habilitado, depois botão desabilitado com link contornado |
| Accordion | Respostas fechadas e primeira resposta aberta |
| ProfessionalSearch | Perfil com horários e forma de atendimento visíveis |

O jsdom emitiu um aviso sobre a ausência de `HTMLCanvasElement.getContext()`. O auxiliar `src/test/axe.ts` desativa a regra `color-contrast` nesse ambiente. Os testes do tema verificam as combinações declaradas separadamente. As auditorias das páginas completas no navegador e a leitura com NVDA têm escopo próprio.
