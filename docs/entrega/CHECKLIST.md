# Matriz de entrega · Lacrei Saúde

[Requisitos originais](../desafio/ENUNCIADO.md) · [Instruções de execução](../../README.md)

Em 16/12/2026, a validação local das páginas completas usou o build de produção de `e486a25`. A instalação limpa com `pnpm install --frozen-lockfile` passou em uma cópia de `26a5a16`. A única publicação comprovada aqui é a da página inicial provisória de `28f36db`.

| Nº | Requisito | Situação | Evidência e limites |
| --- | --- | --- | --- |
| 1 | Duas páginas e roteamento | Verificado localmente | [Início](../../src/app/page.tsx), [Atendimento](../../src/app/atendimento/page.tsx) e [percurso por teclado](../acessibilidade/teclado.md) com títulos, histórico e retorno da página 404. |
| 2 | Header e Footer personalizados | Verificado com marca provisória | [Layout compartilhado](../../src/app/layout.tsx), [menu móvel](../../src/components/header.test.tsx) e [rodapé](../../src/components/footer.test.tsx). O nome em texto substitui provisoriamente a marca. |
| 3 | Três ações interativas | Verificado localmente | [Entrada na busca e foco na missão](../../src/app/page.test.tsx), [limpeza e detalhes](../../src/app/atendimento/professional-search.test.tsx) e [semântica dos controles](../../src/components/button.tsx). |
| 4 | Fidelidade ao Marsha | **Pendente** | [Medidas e estados](../evidencias/t05-responsividade.md), [tema](../../src/styles/theme.ts) e [ajuste de contraste](../adr/0007-contraste.md). Faltam referências autorizadas do Figma para comparar lado a lado com as [capturas](../evidencias/fidelidade) de 360, 768 e 1280 px. |
| 5 | Responsividade mobile-first | Verificado localmente | [Medições](../evidencias/responsividade/medicoes.csv) e [regressão](../evidencias/t07-build.md). As 120 verificações incluem 320, 375, 768, 1024 e 1440 px, sem excesso horizontal ou alvos visíveis menores que 44 × 44 px. |
| 6 | Acessibilidade | Verificado localmente com relato humano geral | [Teclado e axe](../acessibilidade/teclado.md) com zero violações em 11 estados, [contraste calculado](../evidencias/t06-contraste.md) e [Lighthouse](../evidencias/t07-lighthouse.md) com medianas de 100. A pessoa responsável [confirmou o teste com NVDA no Windows](../evidencias/t06-nvda.md). Ainda é preciso conferir o contraste renderizado no navegador e detalhar a experiência por etapa do [roteiro](../acessibilidade/roteiro-leitor-de-tela.md). |
| 7 | Performance | **Pendente em produção pública** | [Lighthouse local](../evidencias/t07-lighthouse.md) com medianas de 100 no Início e 99 em Atendimento nos dois perfis. Uma execução desktop marcou 69. [Recursos e fonte local](../evidencias/t07-build.md). Somente SVG embutido na ilustração, sem mídia secundária para adiar. |
| 8 | Next.js, TypeScript e styled-components | Verificado localmente | [Registro SSR](../../src/styles/registry.tsx), [build, CSS no HTML inicial e hidratação](../evidencias/t07-build.md). A verificação do HTML não mede quadro a quadro a pintura inicial. |
| 9 | Testes unitários | Verificado localmente | [Duas execuções consecutivas](../evidencias/t07-estabilidade.md) passaram nos 25 testes de nove arquivos, incluindo os cinco componentes pedidos. [Saída da suíte em `d562074`](../evidencias/testes.txt). Após os [tempos excedidos em `e486a25`](../evidencias/t07-testes.txt), a suíte passou a usar até dois workers e um teste separado para o axe com os detalhes abertos. Lint, verificação de tipos e build passaram após o ajuste. |
| 10 | Deploy público | **Pendente** | A [URL pública](https://desafio-frontend-lacrei-saude.vercel.app/) tem [evidência da primeira publicação](../evidencias/t01-producao.md). Faltam CI, acesso sem login e Lighthouse da versão completa nas duas rotas. |
| 11 | Documentação | Documentada nesta revisão | [README](../../README.md) com instalação, testes, auditorias, deploy, rollback, decisões, IA e limitações. Atualizar as evidências públicas após a publicação. |
| 12 | API simulada | Verificado localmente | [JSON fictício](../../src/mocks/professionals.json), [serviço tipado](../../src/services/professionals.ts), [rota estática](../../src/app/api/profissionais/route.ts), [contrato HTTP](../../src/app/api/profissionais/route.test.ts) e [espera, vazio, falha e recuperação](../../src/app/atendimento/professional-search.test.tsx). |

## Conferência após publicar

Registre a data, o commit, a execução da CI e a implantação. Repita o percurso do README em janela privada e confirme o retorno ao início. Guarde os relatórios HTML e JSON de três execuções do Lighthouse por rota e perfil. Calcule separadamente as medianas de acessibilidade e desempenho e atualize os itens 7 e 10.
