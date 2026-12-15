# Referências técnicas da busca de atendimento

## Next.js 16 e styled-components v6

Ative `compiler.styledComponents: true` em `next.config.ts`. No App Router, envolva os filhos do layout raiz com um registro de estilos marcado com `'use client'`. Mantenha o layout como componente de servidor. O registro coleta o CSS de componentes cliente durante a renderização no servidor. Confira a versão instalada antes de mudar essa integração. [Guia do Next.js](https://nextjs.org/docs/app/guides/css-in-js#styled-components) · [Compatibilidade por versão](https://styled-components.com/docs/advanced#nextjs)

Crie a folha com `useState(() => new ServerStyleSheet())`. No servidor, passe a instância para `StyleSheetManager`. Em cada chamada de `useServerInsertedHTML`, obtenha os estilos com `getStyleElement()`, limpe o bloco com `instance.clearTag()` e devolva os elementos coletados. No navegador, renderize os filhos diretamente. Para verificar o resultado, recarregue cada rota com JavaScript desativado e confira se os estilos iniciais aparecem. Depois reative o JavaScript e procure erros de hidratação. [Exemplo de registro e streaming do Next.js](https://nextjs.org/docs/app/guides/css-in-js#styled-components)

## Verificação manual da busca

- Associe um rótulo visível ao campo. Teste buscar, limpar e abrir resultados só com o teclado. Confira a ordem do foco, o indicador visível e se o cabeçalho deixa o controle focado à vista. [WCAG 2.2, rótulos](https://www.w3.org/TR/WCAG22/#labels-or-instructions), [teclado](https://www.w3.org/TR/WCAG22/#keyboard), [ordem](https://www.w3.org/TR/WCAG22/#focus-order), [foco visível](https://www.w3.org/TR/WCAG22/#focus-visible) e [foco desobstruído](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum)
- Mantenha uma região com `role="status"` e atualize seu texto após a busca. Confira com leitor de tela se a contagem ou a mensagem “Nenhum resultado” é anunciada sem mover o foco. [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- Confira contraste mínimo de 4,5∶1 para texto comum e 3∶1 para texto grande e elementos visuais necessários para identificar controles e estados. Teste a página a 320 px CSS sem rolagem horizontal. [Contraste de texto](https://www.w3.org/TR/WCAG22/#contrast-minimum), [contraste não textual](https://www.w3.org/TR/WCAG22/#non-text-contrast) e [refluxo](https://www.w3.org/TR/WCAG22/#reflow)
- Reserve **44 × 44 px CSS** para cada alvo de toque conforme o [enunciado](../desafio/ENUNCIADO.md). A WCAG 2.2 estabelece 24 × 24 px CSS no [critério AA 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), com exceções como espaçamento suficiente. Os 44 × 44 px correspondem ao [critério AAA 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html), que também prevê exceções.

## Lighthouse

Performance combina métricas com pesos diferentes e pode variar entre execuções. Acessibilidade pondera auditorias que passam ou falham por inteiro. Verificações manuais ficam fora da nota. Mantenha o teste de teclado e leitor de tela mesmo com nota 100. [Pontuação de Performance](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring) · [Pontuação de Acessibilidade](https://developer.chrome.com/docs/lighthouse/accessibility/scoring)

O [desafio](../desafio/ENUNCIADO.md) exige Acessibilidade ≥ 90 e Performance ≥ 80. As metas internas são ≥ 95 em Acessibilidade e ≥ 90 em Performance no mobile. Execute `pnpm build` e depois `pnpm start`. Em outro terminal PowerShell, rode o bloco abaixo na raiz do projeto. Repita com a URL pública sem barra final e troque `local` por `publica` para preservar os relatórios. [Servidor de produção](https://nextjs.org/docs/app/api-reference/cli/next#next-start-options) · [Opções da CLI do Lighthouse](https://github.com/GoogleChrome/lighthouse#cli-options)

```powershell
$base = 'http://localhost:3000'
$environment = 'local'
$routes = @{ home = '/'; atendimento = '/atendimento' }
foreach ($route in $routes.Keys) {
  foreach ($profileName in 'mobile', 'desktop') {
    $flags = @()
    if ($profileName -eq 'desktop') { $flags = @('--preset=desktop') }
    foreach ($run in 1..3) {
      $path = "docs/evidencias/$environment-$route-$profileName-$run"
      pnpm dlx lighthouse ($base + $routes[$route]) @flags --only-categories=performance,accessibility --output=html --output=json --output-path=$path
      if ($LASTEXITCODE -ne 0) { throw "Falha em $path" }
    }
  }
}
```

O protocolo do desafio pede três execuções por rota e perfil. Guarde os pares HTML e JSON. Para cada ambiente, rota, perfil e categoria, ordene as três notas e registre a central. Por exemplo, 84, 91 e 96 dão mediana 91. Anote também URL, data, commit e versões do Chrome e do Lighthouse.

## Preview e recuperação na Vercel

Com Git integrado, teste a branch de homologação em Preview. Confira as variáveis desse ambiente e o acesso em janela privada, pois a proteção pode exigir autenticação. Use o domínio público de produção para a medição final. [Ambientes e proteção de previews](https://vercel.com/docs/deployments/environments)

1. No painel do projeto, abra **Production Deployment → Instant Rollback**. Confira destino e domínios antes de confirmar. No Hobby, só é possível voltar à implantação anterior. No Pro e Enterprise, Owners, Members e Developers podem escolher qualquer implantação elegível ainda disponível. Uma preview que nunca recebeu domínio de produção é inelegível. [Elegibilidade e limites](https://vercel.com/docs/instant-rollback)
2. Pela CLI, use `vercel rollback <id-ou-url>` e acompanhe com `vercel rollback status`. Verifique as duas rotas e a busca no domínio público. A reversão reutiliza a implantação anterior com suas variáveis e deixa dados e serviços externos como estão. [CLI de rollback](https://vercel.com/docs/cli/rollback) · [Escopo da reversão](https://vercel.com/docs/instant-rollback)
3. Após a reversão, novos pushes deixam de atualizar automaticamente os domínios de produção. Valide a correção e promova a implantação escolhida com `vercel promote <id-ou-url>` para restaurar a atribuição automática. [Como desfazer a reversão](https://vercel.com/docs/cli/rollback#undo-a-rollback)
