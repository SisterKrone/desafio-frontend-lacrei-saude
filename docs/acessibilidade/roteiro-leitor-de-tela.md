# Roteiro do NVDA no Windows

A pessoa responsável pelo desafio confirmou o [ensaio com NVDA no Windows em 16/12/2026](../evidencias/t06-nvda.md). O relato foi geral, sem resultados por etapa. Os anúncios abaixo são esperados. A ordem das palavras pode variar conforme o navegador e a configuração do NVDA.

## Preparação

1. Na raiz do projeto, com as dependências instaladas, rode `pnpm build` e, se passar, `pnpm start -H 127.0.0.1`. Se o pnpm estiver indisponível, use `npm.cmd run build` e depois `npm.cmd run start -- -H 127.0.0.1`. Deixe o terminal aberto.
2. Inicie o NVDA e abra [a página inicial local](http://127.0.0.1:3000/). Faça o percurso com a janela maximizada. Repita com a janela estreita ou aumente o zoom com Ctrl e + até aparecer “Menu”. Essa segunda rodada testa o layout móvel no Windows.
3. Use Tab para avançar e Shift+Tab para voltar. No modo de navegação, use D para regiões, H para títulos e as setas para ler texto. NVDA+Espaço alterna entre navegação e foco para digitar. Use NVDA+Tab para conferir o foco e NVDA+T para ouvir o título da janela. A tecla NVDA costuma ser Insert.

## Nas duas páginas

1. Abra cada endereço em uma nova aba. No primeiro Tab da página, espere o link “Pular para o conteúdo”. Pressione Enter e confira o foco na área principal. O Tab seguinte chega ao link “Buscar atendimento” no início ou ao campo “Nome ou especialidade” na busca.
2. Reabra a página e percorra o cabeçalho sem ativar o salto. Após o link “Lacrei Saúde”, se aparecer o botão “Menu”, abra-o com Enter. Confira a navegação “Principal” com os links “Início” e “Buscar atendimento”. O link da rota aberta deve indicar página atual.
3. No layout móvel, recarregue a página e percorra o cabeçalho de novo. Após a marca, espere o botão “Menu” recolhido. Tab deve pular os links ocultos. Volte com Shift+Tab, abra com Enter e confira o estado expandido. Avance até um link e pressione Esc. O foco deve voltar ao botão recolhido. Reabra com Espaço e escolha a outra página com Enter. Confira o novo título e o menu fechado.
4. Confira a leitura em português do Brasil, o cabeçalho, o conteúdo principal e o rodapé. Na navegação “Rodapé”, confira os dois links e leia em seguida o aviso “Demonstração não oficial. Perfis e horários fictícios.”

## Início — `/`

1. Confirme “Início | Desafio Lacrei Saúde” e um único título de nível 1, “Cuidado que respeita quem você é.”
2. No conteúdo, passe por “Buscar atendimento” e ative o link “Conhecer nossa missão” com Enter. Confira o foco em “Nossa missão”, nível 2. Leia os títulos de nível 3 “Acolhimento”, “Segurança” e “Respeito”. Em “Como buscar atendimento”, espere uma lista de três passos.
3. Em “Perguntas frequentes”, percorra quatro perguntas de nível 3. Em “Para quem é a Lacrei Saúde?”, espere um botão recolhido. Abra com Espaço e confira o estado expandido e o foco no botão. Leia a resposta com a seta para baixo. Volte ao botão e feche com Enter. Confira se a resposta saiu da leitura. Repita nas demais perguntas.
4. Ative o link “Buscar atendimento” no rodapé. Confira o título da busca. Use Alt+Seta esquerda para voltar e Alt+Seta direita para avançar novamente.

## Buscar atendimento — [`/atendimento`](http://127.0.0.1:3000/atendimento)

1. Confira “Buscar atendimento | Desafio Lacrei Saúde”, o título “Buscar atendimento” de nível 1, o aviso de dados fictícios e a região de pesquisa “Profissionais”. Ao carregar, pode aparecer “Carregando profissionais…”. Confira “10 profissionais encontrados” e a lista “Profissionais” na região “Resultados”.
2. Em “Nome ou especialidade”, campo de busca, digite `psicologia`. Aguarde “2 profissionais encontrados”. Com Tab, passe pela caixa de combinação “Especialidade”, mantendo “Todas”. Em “Modalidade”, selecione “Online” com Alt+Seta para baixo, setas e Enter. Aguarde “1 profissional encontrado”. A cada mudança, o status deve anunciar o total sem tirar o foco do controle usado.
3. Volte com Shift+Tab até “Especialidade” e escolha “Nutrição”. Espere “Nenhum profissional encontrado”. Leia a orientação para tentar outro nome ou limpar os filtros. Ative o botão “Limpar filtros” com Espaço. Espere foco no campo vazio, ambas as opções em “Todas” e o anúncio de 10 profissionais.
4. Na lista, confira “Lívia Duarte”, nível 2, Psicologia, ela/dela, Online e Recife, PE. Ative “Ver detalhes de Lívia Duarte”, botão recolhido, com Enter. Espere “Fechar detalhes de Lívia Duarte”, expandido, com foco no mesmo botão. Leia “Horários ilustrativos” e “Forma de atendimento”, nível 3, com seus textos. Volte ao botão e pressione Espaço. Confira o estado recolhido e a ausência desses detalhes na leitura.
5. Se houver falha no carregamento, espere “Não foi possível carregar os perfis. Verifique sua conexão.” Após restabelecer a conexão, ative “Tentar novamente” com Enter. Confira foco em “Nome ou especialidade” e ouça o resultado da nova tentativa. Se a falha não ocorrer, registre esse passo como não realizado.

## Registro de novas execuções

Registre apenas o que foi ouvido e observado em `docs/evidencias/`. Use uma linha por etapa e layout. Omita nomes de participantes, contatos e outros dados pessoais.

- Data, função da pessoa responsável, versões do Windows, NVDA e navegador — preencher após o ensaio.
- Página e etapa | layout | teclas | anúncio e foco observados | passou, falhou ou não realizado | observações

Ao terminar, restaure o zoom com Ctrl+0 se o alterou e encerre o servidor no terminal com Ctrl+C.
