# Lighthouse na URL pública

Em 16/12/2026, entre 22h26 e 22h28 (Brasília), as duas rotas públicas atingiram as metas de desempenho e acessibilidade nos dois perfis. A medição corresponde à versão com a marca em texto, [7cf7eda](https://github.com/SisterKrone/desafio-frontend-lacrei-saude/commit/7cf7eda). A [jornada pública](./t09-jornada.md) reúne os links da implantação e da CI.

| Rota | Perfil | Desempenho (1, 2, 3) | Mediana | Acessibilidade (1, 2, 3) | Mediana |
| --- | --- | --- | ---: | --- | ---: |
| [Início](https://desafio-frontend-lacrei-saude.vercel.app/) | Mobile | 99, 100, 99 | 99 | 100, 100, 100 | 100 |
| [Início](https://desafio-frontend-lacrei-saude.vercel.app/) | Desktop | 100, 100, 100 | 100 | 100, 100, 100 | 100 |
| [Atendimento](https://desafio-frontend-lacrei-saude.vercel.app/atendimento) | Mobile | 97, 94, 97 | 97 | 100, 100, 100 | 100 |
| [Atendimento](https://desafio-frontend-lacrei-saude.vercel.app/atendimento) | Desktop | 99, 99, 99 | 99 | 100, 100, 100 | 100 |

## Método e conferência

O Lighthouse 13.8.0 executou três navegações consecutivas por combinação de rota e perfil no Chrome 159 em modo headless, com o perfil móvel padrão e a configuração desktop do Lighthouse. Ambos usaram simulação de rede e CPU. As categorias selecionadas foram Performance e Accessibility. Para cada categoria, rota e perfil, a mediana é o valor central das três notas em ordem crescente, na escala de 0 a 100.

[Baixar os 12 pares HTML e JSON da URL pública](./t09-lighthouse.zip). Os nomes seguem o padrão `rota-perfil-execução`, com `home` para a raiz e `atendimento` para a busca. Cada HTML contém os mesmos dados do JSON correspondente. As 12 execuções terminaram na URL solicitada, com o perfil esperado, sem erros de execução ou avisos do Lighthouse.

Os resultados de laboratório podem variar com a rede e o equipamento. A nota automática de acessibilidade não comprova a experiência com leitor de tela. Uma nova publicação requer outra medição para atribuir resultados à nova versão.
