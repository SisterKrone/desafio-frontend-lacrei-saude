# Usar o Marsha como fonte dos valores visuais

O cabeçalho, o rodapé e os botões precisam corresponder às variantes do Marsha. Centralizamos os valores de referência em `tokens.ts` e suas aplicações em `theme.ts` para evitar divergências entre componentes. Se uma combinação falhar no contraste AA, registraremos a substituição por outra combinação do próprio sistema.
