# Manter contraste de texto nas interações

O [levantamento do Marsha](../desafio/MARSHA.md) revelou dois pares abaixo da meta de 4,5 para texto. Preservaremos as cores originais nos tokens e mudaremos a combinação apenas nos contextos abaixo.

- No hover do botão contornado, usar #014C37 em #B2DFD0 para elevar o contraste de 3,81 para 6,87. Usar #007756 na borda para atingir 3,81 contra o interior e 5,57 contra branco.
- Para texto verde diretamente no gradiente do cabeçalho, usar #007756. No extremo #F5FFFB, a razão sobe de 4,43 para 5,45. Em branco, o par padrão #018762 e #FFFFFF já alcança 4,52.

Os [cálculos](../evidencias/contraste-marsha.md) usam cores opacas. Verificar os componentes após a implementação, inclusive foco, zoom e estados interativos.
