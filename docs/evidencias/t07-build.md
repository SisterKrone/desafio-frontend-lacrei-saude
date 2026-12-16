# T07 · Build local e regressão

Em 16/12/2026, no Windows, usei uma cópia de `e486a25` feita com `git archive`. A instalação offline não encontrou o pacote do Next.js. Esta rodada reutilizou as dependências da T06 com o mesmo manifesto e lockfile. Node 24.22.3, pnpm 10.12.4 e Next.js 16.5.1.

## Verificações

[Saída dos comandos](t07-testes.txt). Lint, typecheck e build passaram. Na primeira execução de `pnpm test`, dois testes da busca ultrapassaram 5 s (filtros e detalhes com axe). Ao repetir o arquivo isolado, o segundo voltou a exceder o limite. A repetição integral passou nos 24 testes dos nove arquivos em 34,30 s, sem alterar código ou limites. A primeira execução levou 105,70 s. Houve outras tarefas simultâneas na máquina, mas a causa dos timeouts não foi isolada. O jsdom avisou que não implementa o contexto de canvas neste ambiente.

## HTML, hidratação e recursos

O build marcou as duas páginas como estáticas. Com `pnpm start -H 127.0.0.1 -p 3476`, consulte cada caminho com `curl -fsS` e inspecione o HTML antes de executar JavaScript. Ambos continham H1 e estilos de styled-components antes do main. A tabela soma o conteúdo dos blocos `style[data-styled]` em UTF-8.

| Rota | CSS embutido | Interação confirmada após hidratação |
| --- | ---: | --- |
| `/` | 7.922 B | A primeira pergunta abriu com aria-expanded verdadeiro. |
| `/atendimento` | 6.113 B | A busca por CLIN retornou dois profissionais. |

No Chrome 159.0.8154.107 sem interface gráfica, cada página abriu em um contexto novo a 1280 × 900, sem avisos, erros de console ou exceções. O [inventário por recurso](t07-bundle.json) usa Resource Timing após a rede ficar ociosa e antes da interação. As duas rotas carregaram dez arquivos JS, 161.888 B codificados e 524.496 B decodificados por rota, incluindo possíveis antecipações do Next. O CSS externo somou 409 B codificados. Os valores excluem cabeçalhos. Essa medição não identifica um módulo pesado específico que justifique dividir código.

Uma única fonte Nunito variável local em WOFF2 latino (39.128 B) atende aos pesos observados 400 e 700, com swap. O navegador antecipou fonte e script. O último candidato a LCP observado antes da interação foi o H1 nas duas páginas nessa janela. A ilustração usa SVG embutido de 540 × 440, e os ícones têm dimensões explícitas. Sem imagem raster, vídeo ou mídia externa abaixo da dobra, não houve uso aplicável de next/image, sizes, carregamento adiado ou prioridade de imagem.

## Regressões

- **T05** · Repeti a [matriz responsiva](t05-responsividade.md) nas duas rotas, dez larguras, três estados e zoom de 100% e 200%. As 120 medições passaram sem excesso horizontal nem alvos visíveis abaixo de 44 × 44 px CSS.
- **T06** · Conferi teclado, foco, menu, histórico, filtros, detalhes, erro de rede simulado e recuperação. O axe 4.14.1 no Chrome não encontrou violações em 11 estados. A regra de contraste ficou inconclusiva nos 11. Consulte a [verificação das cores da T06](t06-contraste.md). Não houve nova avaliação com leitor de tela nesta rodada.
