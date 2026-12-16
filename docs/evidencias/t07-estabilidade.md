# T07 — Estabilidade da suíte

Na cópia limpa de `26a5a16`, a instalação com `pnpm install --frozen-lockfile`, o lint, a verificação de tipos e o build passaram antes da separação do teste de acessibilidade.

Com a suíte concorrente, a verificação pelo axe com os detalhes da profissional abertos chegou a 5.654 ms, acima dos 5.000 ms padrão. A suíte agora usa até dois workers. A verificação pelo axe ficou em um teste separado e só ele tem limite de 15.000 ms. Os testes de interação mantêm o limite padrão.

## Validação após o ajuste

Duas execuções consecutivas de `pnpm test` passaram. Também repetimos `pnpm lint` e `pnpm typecheck` com sucesso. O comando `pnpm build` também passou após o ajuste final e pré-renderizou as duas páginas.

### Saída resumida sem caminhos locais

```text
pnpm test (1) — Vitest 4.1.12
 Test Files  9 passed (9)
      Tests  25 passed (25)
   Duration  32.29s

pnpm test (2) — Vitest 4.1.12
 Test Files  9 passed (9)
      Tests  25 passed (25)
   Duration  28.85s

pnpm lint — código de saída 0
> eslint .

pnpm typecheck — código de saída 0
> next typegen && tsc --noEmit
✓ Types generated successfully
```

O jsdom emitiu o mesmo aviso nas duas execuções. A avaliação do contraste renderizado continua pendente de validação no navegador.

```text
Not implemented: HTMLCanvasElement's getContext() method: without installing the canvas npm package
```
