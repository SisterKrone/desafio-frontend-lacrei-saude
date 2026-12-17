# T09 · Verificação em produção do commit 63d537a

O [commit 63d537a](https://github.com/SisterKrone/desafio-frontend-lacrei-saude/commit/63d537a) passou na [CI do GitHub Actions](https://github.com/SisterKrone/desafio-frontend-lacrei-saude/actions/runs/49953423168). A [implantação na Vercel](https://vercel.com/sister-s-team/desafio-frontend-lacrei-saude/8KJ9of3BYRPZgQuphZjL76XBpGpe) recebeu o status “Deployment has completed”.

## Lighthouse na URL pública

Em 16/12/2026, das 22:48:41 às 22:50:25 (Brasília), as duas rotas atingiram medianas de pelo menos 90 em desempenho e 95 em acessibilidade nos dois perfis. Os horários correspondem ao início da primeira e da última coleta.

| Rota | Perfil | Desempenho (1, 2, 3) | Mediana | Acessibilidade (1, 2, 3) | Mediana |
| --- | --- | --- | ---: | --- | ---: |
| [Início](https://desafio-frontend-lacrei-saude.vercel.app/) | Mobile | 98, 100, 99 | 99 | 100, 100, 100 | 100 |
| [Início](https://desafio-frontend-lacrei-saude.vercel.app/) | Desktop | 100, 100, 100 | 100 | 100, 100, 100 | 100 |
| [Atendimento](https://desafio-frontend-lacrei-saude.vercel.app/atendimento) | Mobile | 99, 99, 97 | 99 | 100, 100, 100 | 100 |
| [Atendimento](https://desafio-frontend-lacrei-saude.vercel.app/atendimento) | Desktop | 99, 99, 99 | 99 | 100, 100, 100 | 100 |

O Lighthouse 13.8.0 executou três navegações por rota e perfil no Chrome 159.0.8154.107 em modo headless. Os relatórios identificam a versão como `HeadlessChrome/159.0.0.0`. Os perfis mobile padrão e desktop usaram simulação de rede e CPU. A mediana é a nota central após ordenar os três valores de cada categoria, na escala de 0 a 100.

[Baixar os 12 pares de relatórios HTML e JSON](./lighthouse-63d537a.zip). Os nomes seguem o padrão `rota-perfil-execução`, com `home` para o início e `atendimento` para a busca. Os dados incorporados em cada HTML coincidem com o JSON correspondente. As 12 execuções terminaram na URL solicitada, com o perfil esperado, sem erros nem avisos do Lighthouse.

As notas de laboratório podem variar com o equipamento e a rede. A auditoria automática de acessibilidade não substitui testes com leitor de tela.

## Jornada na URL pública

[https://desafio-frontend-lacrei-saude.vercel.app](https://desafio-frontend-lacrei-saude.vercel.app) · 16/12/2026, 22:49:49 (Brasília) · Chrome 159.0.8154.107 com Playwright, movimento reduzido.

- Acesso direto a `/` em 1280 × 900 px com HTTP 200, cabeçalho, rodapé e rota ativa. HTML recebido com CSS em `style[data-styled]` antes do conteúdo principal. Sem rolagem horizontal.
- Em 1280 px, os links da marca no cabeçalho e no rodapé têm nome acessível “Lacrei Saúde” e destino `/`. O favicon retornou HTTP 200 e corresponde ao arquivo do projeto. As imagens têm `alt=""`. As imagens carregaram no cabeçalho e no rodapé.
- Enter levou o foco ao título da missão e, pelo link de busca, abriu Atendimento. Voltar restaurou `/#missao` e Avançar exibiu os dez perfis em Atendimento.
- Acesso direto a `/atendimento` em 375 × 900 px com HTTP 200, cabeçalho, rodapé e rota ativa. HTML recebido com CSS em `style[data-styled]` antes do conteúdo principal. Sem rolagem horizontal.
- Em 375 px, os links da marca no cabeçalho e no rodapé têm nome acessível “Lacrei Saúde” e destino `/`. O favicon retornou HTTP 200 e corresponde ao arquivo do projeto. As imagens têm `alt=""`. O cabeçalho mostra apenas o texto da marca e a imagem carregou no rodapé.
- GET `/api/profissionais` retornou HTTP 200 e JSON com os dez perfis fictícios do arquivo de demonstração, na ordem esperada e com IDs distintos.
- A busca por ` CLIN ` preservou dois resultados após Enter. A primeira especialidade e a primeira modalidade reduziram a lista a um perfil. Enter abriu seus horários e formas de atendimento. Espaço fechou o painel. A busca por `zzzz` exibiu o estado vazio. Limpar filtros restaurou dez perfis e zerou os três campos. A interface fez uma única consulta à API nessa página.
- O menu móvel permitiu retornar ao início.
- As duas páginas apresentaram títulos de documento e títulos principais distintos. A jornada não registrou exceções de página nem erros de hidratação no console.
- A rota `/inexistente` retornou HTTP 404. O link no conteúdo principal levou de volta ao início por teclado.

A presença de CSS no HTML inicial foi verificada na resposta HTTP. Esta checagem não mede quadro a quadro a exibição dos estilos.

O favicon público é idêntico, byte a byte, a `src/app/favicon.ico`. Ambos têm SHA-256 `0a4b53c95c3dd3dde4449d30cf2e6e8294f10c3d0a17e2bda211de35cef048ca`.
