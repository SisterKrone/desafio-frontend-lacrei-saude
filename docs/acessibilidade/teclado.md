# Percurso por teclado e axe no Chrome

Em 16/12/2026, a automação com Playwright Core executou o build de produção local da revisão `16b2447` no Chrome 159.0.8154.107 sem interface gráfica, com movimento reduzido e janelas de 1280 × 900 e 375 × 900 px. O [registro de foco, estrutura, estados e auditorias](../evidencias/t06-browser.json) contém os resultados observados.

As interações usaram o teclado do navegador, sem mouse nem chamadas de foco pelo teste. Para cada alvo registrado, o elemento ativo correspondeu ao esperado, interceptou a janela na vertical e apresentou contorno computado de 2 px. Isso não comprova que cada borda do contorno esteja inteiramente visível. Voltar e avançar usaram os comandos de histórico do Playwright.

## Início e navegação

- Em 1280 px, Tab alcançou “Pular para o conteúdo” primeiro. Enter deslocou o foco para `main#conteudo`. Dois Tabs passaram por “Buscar atendimento” e “Conhecer nossa missão”. Enter atualizou o fragmento para `#missao` e focou o h2 “Nossa missão”.
- Em cada uma das quatro perguntas, Tab alcançou o botão, Espaço abriu a resposta, Enter fechou e outro Enter reabriu. A visibilidade do painel correspondeu a `aria-expanded`. Da marca no rodapé, Shift+Tab voltou à última pergunta. A sequência seguinte passou pela marca e pelos dois links do rodapé. Enter em “Buscar atendimento” abriu a busca.
- Em outra visita, Tab percorreu o atalho, a marca, “Início”, “Buscar atendimento” do cabeçalho e o link homônimo do conteúdo. Enter neste último abriu a busca.
- Em 375 px, Tab passou pelo atalho, pela marca e por “Menu”, chegando à busca no conteúdo sem entrar na navegação fechada. Shift+Tab voltou ao botão. Espaço abriu o menu, Tab chegou a “Início” e Esc fechou o painel e devolveu o foco ao botão. Enter reabriu, dois Tabs chegaram a “Buscar atendimento” e Enter mudou de rota e fechou o menu. Voltar recuperou a Home e avançar recuperou a busca. Na busca, abrir o menu com Enter e ativar “Início” também funcionou.
- Em `/inexistente` (HTTP 404), Tab, Enter, Tab e Enter pularam o cabeçalho e acionaram “Voltar ao início”.

Nas duas rotas válidas, o documento indicou pt-BR, título próprio, um h1 e títulos sem saltos de nível. Havia um cabeçalho, um conteúdo principal e um rodapé. As navegações tinham nomes “Principal” e “Rodapé”. O link com `aria-current="page"` no cabeçalho acompanhou a rota.

## Atendimento

1. Em 1280 px, Tab, Enter e Tab levaram ao campo “Nome ou especialidade”. Digitar `CLIN` manteve o foco e reduziu o total de dez para dois. Tab e seta para baixo selecionaram Clínica geral. Repetir a sequência escolheu Online e restou Alex Ribeiro.
2. Tab e Enter em “Limpar filtros” devolveram o foco ao campo e restauraram os dez perfis. Digitar `zzzz` produziu “Nenhum profissional encontrado”. Três Tabs e Espaço limparam a busca.
3. Após os dois seletores e “Limpar filtros”, Tab e Enter abriram os detalhes dos dez perfis em sequência. Cada botão manteve o foco, mudou de nome e indicou a expansão do painel correspondente. Espaço fechou o último.
4. Em 375 px, o teste reteve a primeira resposta de `/api/profissionais` e observou “Carregando profissionais…”. Com o foco no campo, simulou HTTP 503. O status informou a falha e o campo manteve o foco. Quatro Tabs alcançaram “Tentar novamente”. Enter devolveu o foco ao campo e a resposta real da API local restaurou os dez perfis sem deslocá-lo.

## Auditoria de página inteira

O axe-core 4.14.1 rodou com as regras padrão, incluindo contraste, em 11 estados. Houve **zero violações**. Na Home, foram avaliados o estado inicial, as perguntas expandidas e o menu aberto. Na busca, foram avaliados os dois tamanhos de janela, menu aberto, lista vazia, dez detalhes expandidos, carregamento, falha e recuperação.

A única regra inconclusiva foi `color-contrast` na marca e nos links sobre o gradiente do cabeçalho. Pela luminância relativa das cores opacas dos [tokens](../../src/styles/tokens.ts), o texto #007756 atingiu 5,45 sobre #F5FFFB e 5,57 sobre branco. O link atual em #014C37 atingiu 9,85 e 10,05, respectivamente. O extremo mais escuro do fundo já supera a meta de 4,5 para as duas cores de texto.

A execução verificou mudanças no DOM. Os anúncios do NVDA no Windows e a aparência do painel nativo dos seletores seguem sem validação humana.
