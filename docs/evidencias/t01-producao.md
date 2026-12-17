# Primeira publicação · 15/12/2026

A [Home provisória](https://desafio-frontend-lacrei-saude.vercel.app/) recebeu HTTP 200 sem login. A branch remota main apontava para [28f36db](https://github.com/SisterKrone/desafio-frontend-lacrei-saude/commit/28f36db0e5ad11687610df7ebe51f4684fb42645). O conteúdo de main e o primeiro bloco de estilos da resposta pública coincidiram com o build local. A comparação não consultou os metadados internos da Vercel.

O [workflow Qualidade](https://github.com/SisterKrone/desafio-frontend-lacrei-saude/actions/runs/49504729274) terminou com sucesso no push dessa revisão. O job check concluiu instalação com lockfile congelado, lint, verificação de tipos, testes e build.

## Renderização e acessibilidade

O curl encontrou 1325 bytes de CSS do styled-components antes do conteúdo principal. A inspeção no Chrome 159.0.8154.59 verificou Nunito carregada, título, layout e largura. Nenhum erro de hidratação foi observado. Com JavaScript ligado, o axe-core 4.14.1 não encontrou violações nos dois tamanhos.

| Tela | Título | Rolagem horizontal | Capturas com e sem JS |
| --- | --- | --- | --- |
| [375 × 800](t01-375.png) | 32 px | Ausente | Idênticas ao build local |
| [1280 × 800](t01-1280.png) | 48 px | Ausente | Idênticas ao build local |

A igualdade foi verificada por SHA-256 contra as [referências locais](t01-ssr.txt). Resultados limitados à página provisória. Repetir nas duas rotas após a implementação.

## Lighthouse 13.8.0

Três execuções por perfil em produção, com Chrome iniciado pelo Playwright e Lighthouse pela API Node. Notas de 0 a 100. Medianas calculadas separadamente por perfil e categoria.

| Perfil | Performance | Mediana | Acessibilidade | Mediana |
| --- | --- | ---: | --- | ---: |
| mobile | 99, 100, 99 | 99 | 100, 100, 100 | 100 |
| desktop | 77, 100, 100 | 100 | 100, 100, 100 | 100 |

[Relatórios originais em HTML e JSON](t01-lighthouse.zip). Os resultados ainda não incluem a busca, o menu ou as demais interações previstas.

A primeira execução desktop ficou abaixo de 80. O tempo total de bloqueio medido foi de 500 ms nessa execução e 0 ms nas duas seguintes. A mediana atende à meta. A causa da variação não foi isolada.
