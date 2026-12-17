# Lacrei Saúde · Acolhimento e busca de atendimento

A página inicial apresenta a missão da Lacrei Saúde e leva à busca por nome, especialidade e modalidade. É possível comparar dez perfis e consultar horários ilustrativos.

**Demonstração não oficial.** Todos os perfis são fictícios. Não há cadastro, agendamento ou atendimento real.

[Abrir o site na Vercel](https://desafio-frontend-lacrei-saude.vercel.app/) · [Conferir os 12 requisitos](docs/entrega/CHECKLIST.md)

Em 16/12/2026, o [PR #1](https://github.com/SisterKrone/desafio-frontend-lacrei-saude/pull/1) entrou em `main` no commit [`7cf7eda`](https://github.com/SisterKrone/desafio-frontend-lacrei-saude/commit/7cf7eda). A [CI](https://github.com/SisterKrone/desafio-frontend-lacrei-saude/actions/runs/49949575795) e o deploy na Vercel passaram. A [busca de atendimento](https://desafio-frontend-lacrei-saude.vercel.app/atendimento) está disponível sem login. Consulte a [jornada pública](docs/evidencias/t09-jornada.md) e o [Lighthouse em produção](docs/evidencias/t09-lighthouse.md).

Essa publicação usa o nome em texto. A [revisão local da marca](#identidade-visual) ainda não foi publicada.

## Stack e escolhas

- Next.js 16 e React 19 com [App Router](docs/adr/0001-app-router.md) compartilham a navegação entre páginas estáticas. TypeScript em modo estrito verifica o contrato dos perfis e as propriedades dos componentes.
- styled-components v6 aplica o tema e [entrega os estilos no HTML inicial](docs/adr/0003-estilos-ssr.md).
- [Vitest e React Testing Library](docs/adr/0004-testes.md) exercitam a interface pelo texto, pelos papéis acessíveis e pelo teclado. O axe complementa a verificação no navegador.

## Como rodar localmente

Use Node.js 24 e pnpm 10.12.4. Na raiz do projeto, execute os comandos abaixo. A aplicação dispensa variáveis de ambiente e serviços externos.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra o [Início](http://localhost:3000/) e escolha **Buscar atendimento**. Em [Atendimento](http://localhost:3000/atendimento), digite `CLIN` para ver dois perfis. Selecione **Clínica geral** e **Online** para encontrar Alex Ribeiro. Abra os detalhes e use **Limpar filtros** para voltar aos dez perfis.

## Build e deploy

Encerre o servidor de desenvolvimento e execute na raiz do projeto.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm start
```

O último comando serve o build em [localhost:3000](http://localhost:3000/). O [GitHub Actions](.github/workflows/ci.yml) executa a instalação com lockfile congelado, lint, verificação de tipos, testes e build a cada push e pull request.

### Publicação na Vercel

1. Para uma nova instalação, importe o repositório Git na Vercel. No projeto existente, confira a conexão em **Settings → Git**.
2. Confira a raiz do repositório, o preset Next.js, Node.js 24 e a branch de produção `main`. Use pnpm com o lockfile versionado e `pnpm build` para o build.
3. Em uma nova importação, selecione **Deploy**. Para alterações posteriores, valide a prévia da branch e a CI antes de integrar em `main`. A [integração Git](docs/adr/0006-hospedagem.md) gera o deploy de produção.
4. Confira o commit publicado. Em janela privada, abra as duas rotas sem login, repita a busca e teste o retorno ao início. Registre a URL, a revisão e as novas medições do Lighthouse.

## Testes aplicados

Use `pnpm test` para uma execução, `pnpm test:watch` durante o desenvolvimento e `pnpm test:coverage` para gerar a cobertura.

Em 16/12/2026, **25 testes passaram em nove arquivos em duas execuções consecutivas**. A [execução de confirmação em `d562074`](docs/evidencias/testes.txt) também passou. A [validação em cópia limpa de `26a5a16`](docs/evidencias/t07-estabilidade.md) confirmou a instalação. Após o ajuste da suíte, lint, verificação de tipos e build também passaram.

Na [rodada anterior em `e486a25`](docs/evidencias/t07-testes.txt), dois testes da busca ultrapassaram 5 s. A suíte agora usa até dois workers. A análise do axe com os detalhes abertos ganhou um teste separado com limite de 15 s. Os testes de interação mantêm o limite de 5 s. O jsdom emitiu um aviso sobre a falta de suporte a canvas. A avaliação do contraste renderizado continua pendente.

| Arquivo | Comportamento verificado | Resultado final |
| --- | --- | ---: |
| [Header](src/components/header.test.tsx) | Atalho, menu, Esc e retorno do foco | 2/2 |
| [Footer](src/components/footer.test.tsx) | Missão, aviso e links | 1/1 |
| [Button](src/components/button.test.tsx) | Clique, teclado, link e estado desabilitado | 2/2 |
| [Accordion](src/components/accordion.test.tsx) | Expansão, fechamento e foco | 1/1 |
| [ProfessionalSearch](src/app/atendimento/professional-search.test.tsx) | Espera, filtros, vazio, limpeza, falha, nova tentativa, detalhes pelo teclado e axe com o painel aberto | 5/5 |
| [Início](src/app/page.test.tsx) | Acolhimento, busca, foco na missão, perguntas e ilustração | 7/7 |
| [Página 404](src/app/not-found.test.tsx) | Retorno ao início | 1/1 |
| [API simulada](src/app/api/profissionais/route.test.ts) | Dez perfis distintos e completos | 1/1 |
| [Tema](src/styles/theme.test.ts) | Contraste de texto, bordas e foco | 5/5 |

### Auditorias locais de 16/12/2026

- **Teclado e axe** · O [percurso automatizado no Chrome](docs/acessibilidade/teclado.md) em `16b2447` verificou navegação, histórico, menu, perguntas, filtros, detalhes e recuperação de erro. O [axe em 11 estados](docs/evidencias/t06-browser.json) encontrou zero violações. O contraste sobre o gradiente foi inconclusivo e exigiu [cálculo separado](docs/evidencias/t06-contraste.md). A [regressão em e486a25](docs/evidencias/t07-build.md) repetiu as verificações no navegador.
- **Leitor de tela** · A pessoa responsável pelo desafio testou com NVDA no Windows e [não relatou problemas](docs/evidencias/t06-nvda.md). O relato geral não especifica navegador, revisão ou etapas. Os anúncios descritos no [roteiro](docs/acessibilidade/roteiro-leitor-de-tela.md) são expectativas para conferência.
- **Lighthouse 13.8.0** · Medianas de três execuções por rota e perfil no build de produção local de `e486a25`. A primeira execução desktop do Início marcou 69 em desempenho, seguida por duas de 100. As três entraram no cálculo. Consulte o [método e as notas individuais](docs/evidencias/t07-lighthouse.md) e os [relatórios HTML e JSON](docs/evidencias/t07-lighthouse.zip).

| Rota | Desempenho mobile | Desempenho desktop | Acessibilidade mobile | Acessibilidade desktop |
| --- | ---: | ---: | ---: | ---: |
| `/` | 100 | 100 | 100 | 100 |
| `/atendimento` | 99 | 99 | 100 | 100 |

Para repetir com Chrome instalado e `pnpm start` ativo, rode em outro terminal o comando abaixo. Troque a rota e o nome do arquivo em cada execução. Acrescente `--preset=desktop` para desktop. Repita três vezes por combinação e use o valor central de cada categoria após ordenar as notas.

```sh
pnpm dlx lighthouse@13.8.0 http://localhost:3000/ --only-categories=performance,accessibility --output=html --output=json --output-path=docs/evidencias/home-mobile-1
```

### Lighthouse em produção · 16/12/2026

Na [URL pública de `7cf7eda`](docs/evidencias/t09-lighthouse.md), as medianas de três execuções por rota e perfil superaram os mínimos de 80 em desempenho e 90 em acessibilidade. As 12 execuções terminaram sem avisos.

| Rota | Desempenho mobile | Desempenho desktop | Acessibilidade mobile | Acessibilidade desktop |
| --- | ---: | ---: | ---: | ---: |
| `/` | 99 | 100 | 100 | 100 |
| `/atendimento` | 97 | 99 | 100 | 100 |

## Acessibilidade, performance e responsividade

- **Acessibilidade** · O primeiro link pula a navegação. Links mudam de destino e botões nativos controlam painéis. A busca atualiza uma região de status sem remover o foco do campo. [Resultados de teclado e foco](docs/acessibilidade/teclado.md).
- **Performance** · O build gera páginas estáticas. Nunito variável usa `next/font/local`. A ilustração em SVG embutido tem dimensões reservadas. O [inventário de recursos de `e486a25`](docs/evidencias/t07-bundle.json) registrou 161.888 bytes de JavaScript codificado por rota antes da interação, sem identificar um módulo que justificasse divisão adicional.
- **Responsividade** · Os estilos partem do celular. Os perfis passam para duas colunas em 600 px e três em 1024 px. As [120 verificações](docs/evidencias/t05-responsividade.md) entre 320 e 1440 px, incluindo zoom de 200% e espaçamento ampliado, não encontraram rolagem horizontal nem alvos visíveis abaixo de 44 × 44 px.

## Proposta de rollback

**Antes do merge**, use a [Preview da Vercel](https://vercel.com/docs/deployments/environments) gerada pelo push de uma branch fora de produção ou vinculada ao PR. Confira o acesso à prévia, a navegação e os filtros.

**Se a produção falhar**, abra **Production Deployment → Instant Rollback** no painel, confira o destino e confirme. Outra opção, com a CLI autenticada no projeto correto, é executar `vercel rollback <id-ou-url>` e acompanhar com `vercel rollback status`. No Hobby só é possível voltar à produção imediatamente anterior. Nos planos Pro e Enterprise, escolha uma implantação disponível que já recebeu domínio de produção. O [Instant Rollback](https://vercel.com/docs/instant-rollback) reutiliza o build e as variáveis anteriores. Verifique as duas rotas no domínio público.

**Para corrigir o histórico do projeto**, parta de uma branch de correção com árvore limpa e use [git revert](https://git-scm.com/docs/git-revert) com `git revert <sha-com-falha>`. Para um merge, determine primeiro o pai de referência e use `git revert -m <numero-do-pai> <sha-do-merge>`. Valide a correção na CI e na prévia antes de integrar.

**Para retomar a publicação automática**, após o rollback valide a implantação corrigida de produção e execute `vercel promote <id-ou-url>`. O rollback suspende a atribuição automática dos domínios mesmo após novos pushes. [Promover uma Preview](https://vercel.com/docs/cli/promote) cria outra implantação de produção. Confira `vercel promote status` e repita a jornada pública.

**Para identificar uma versão estável**, use uma [tag anotada](https://git-scm.com/docs/git-tag) no formato `vX.Y.Z`. Por exemplo, execute `git tag -a v1.0.0 <sha-validado> -m "Versão validada"`, confira com `git show v1.0.0` e publique com `git push origin v1.0.0`. Guarde o ID da implantação junto à versão. A tag permite localizar o código mesmo após expirar a retenção do deploy.

## Justificativas visuais e técnicas

As medidas do [Marsha](docs/desafio/MARSHA.md) originaram os [tokens](src/styles/tokens.ts) de cor, tipografia, espaço e tamanho. O [tema](src/styles/theme.ts) associa esses valores aos estados dos componentes, conforme o [ADR 0002](docs/adr/0002-marsha.md). Os botões têm altura mínima de 48 px para acomodar quebras de linha. No hover contornado, a combinação de verdes do [ADR 0007](docs/adr/0007-contraste.md) elevou o contraste do texto de 3,81 para 6,87.

O [registro SSR](src/styles/registry.tsx) insere as regras antes do conteúdo. A [API estática](docs/adr/0005-dados.md) entrega os dez perfis de uma vez. Filtrar no navegador evita enviar os termos digitados ao servidor. Uma lista maior exigiria reavaliar o volume transferido.

### Identidade visual

Em produção, `7cf7eda` identifica a Lacrei Saúde pelo nome em texto no cabeçalho e no rodapé. A revisão local usa o [favicon de um projeto anterior](src/app/favicon.ico) (100 × 81 px), fornecido pela pessoa responsável pelo desafio, na aba do navegador e na composição da marca.

- **Cabeçalho** · Abaixo de 600 px, aparece [apenas o nome](docs/evidencias/t09header320.png). A partir de 600 px, o [símbolo LS fica ao lado do nome](docs/evidencias/t09header1280.png).
- **Rodapé** · No celular, aparecem o símbolo e o nome. No [desktop](docs/evidencias/t09footer1280.png), o nome ocupa duas linhas ao lado do símbolo.

O [componente da marca](src/components/site-links.tsx) usa `next/image` com texto alternativo vazio para o símbolo decorativo e mantém o nome em texto. A composição foi montada em código a partir das [referências do Marsha](docs/desafio/MARSHA.md). A comparação lado a lado com o Figma continua pendente.

## Uso de IA e Refatoração

O Codex e agentes de revisão ajudaram a especificar a jornada, implementar componentes com testes e conferir os critérios de aceite. A revisão identificou duplicação em testes do Início e uma lacuna na verificação da borda do botão contornado. Os testes foram simplificados e o [teste de contraste](src/styles/theme.test.ts) passou a cobrir a borda interna. A automação não confirma a experiência de escuta do NVDA nem a fidelidade visual ao Figma.

## Estrutura, limitações e próximos passos

| Pasta | Conteúdo |
| --- | --- |
| [src/app](src/app) | Rotas, layout, busca e API simulada |
| [src/components](src/components) | Cabeçalho, rodapé, botões e perguntas expansíveis |
| [src/styles](src/styles) | Tokens, tema e registro de estilos |
| [src/mocks](src/mocks) e [src/services](src/services) | Perfis fictícios e leitura assíncrona |
| [src/test](src/test) | Configuração da suíte e apoio ao axe. Os testes ficam junto aos módulos |
| [docs](docs) | Requisitos, decisões, roteiros e evidências |

1. Comparar as [capturas com a marca](docs/evidencias/marca) lado a lado com referências autorizadas do Figma a 360, 768 e 1280 px.
2. Após autorização para publicar a revisão da marca, conferir a CI e o deploy do novo commit e repetir a jornada e o Lighthouse na URL pública.
3. Conferir o contraste renderizado no navegador e investigar a variação de desempenho do Início no Lighthouse desktop. Acompanhar os tempos da suíte na CI e reavaliar a atualização do ESLint 9 quando os plugins de React e acessibilidade admitirem a próxima versão.
