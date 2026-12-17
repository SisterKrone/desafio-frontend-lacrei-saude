# Jornada na URL pública

[https://desafio-frontend-lacrei-saude.vercel.app](https://desafio-frontend-lacrei-saude.vercel.app) · 16/12/2026 às 22h27 (Brasília) · Chrome 159.0.8154.107 com Playwright, movimento reduzido.

A conferência corresponde à versão com a marca em texto, [7cf7eda](https://github.com/SisterKrone/desafio-frontend-lacrei-saude/commit/7cf7eda) em `main`. O status desse commit no GitHub registrou a [implantação concluída pela Vercel](https://vercel.com/sister-s-team/desafio-frontend-lacrei-saude/HmsPRLdzNVmDVkKC3WzmLAzzPNFF). A [CI passou](https://github.com/SisterKrone/desafio-frontend-lacrei-saude/actions/runs/49949575795). A URL pública pode mudar em publicações posteriores.

- Acesso direto a `/` em 1280 × 900 px com HTTP 200, cabeçalho, rodapé e rota ativa. HTML recebido com CSS em `style[data-styled]` antes do conteúdo principal. Sem rolagem horizontal.
- Enter levou o foco ao título da missão e, pelo link de busca, abriu Atendimento. Voltar restaurou `/#missao` e Avançar exibiu os dez perfis em Atendimento.
- Acesso direto a `/atendimento` em 375 × 900 px com HTTP 200, cabeçalho, rodapé e rota ativa. HTML recebido com CSS em `style[data-styled]` antes do conteúdo principal. Sem rolagem horizontal.
- GET `/api/profissionais` retornou HTTP 200 e JSON com os dez perfis fictícios do arquivo de demonstração, na ordem esperada e com IDs distintos.
- A busca por ` CLIN ` preservou dois resultados após Enter. A primeira especialidade e a primeira modalidade reduziram a lista a um perfil. Enter abriu seus horários e formas de atendimento. Espaço fechou o painel. A busca por `zzzz` exibiu o estado vazio. Limpar filtros restaurou dez perfis e zerou os três campos. A interface fez uma única consulta à API nessa página.
- O menu móvel permitiu retornar ao início.
- As duas páginas apresentaram títulos de documento e títulos principais distintos. A jornada não registrou exceções de página nem erros de hidratação no console.
- A rota `/inexistente` retornou HTTP 404. O link no conteúdo principal levou de volta ao início por teclado.

A presença de CSS no HTML inicial foi verificada na resposta HTTP. Esta checagem não mede quadro a quadro a exibição dos estilos.
