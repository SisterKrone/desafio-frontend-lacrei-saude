# Desafio Front-end Lacrei Saúde

Projeto de demonstração em desenvolvimento. Este não é um site oficial da Lacrei Saúde.

[Abrir a demonstração na Vercel](https://desafio-frontend-lacrei-saude.vercel.app/) · [Evidências da primeira publicação](docs/evidencias/t01-producao.md)

Em 15/12/2026, a Home provisória da revisão `28f36db` obteve medianas de 99 em performance mobile e 100 em desktop. A mediana de acessibilidade foi 100 nos dois perfis. A primeira execução desktop registrou 77 em performance. A validação será repetida nas duas páginas completas.

## Desenvolvimento local

Use Node.js 24 e pnpm 10.12.4. Na raiz do projeto, rode `pnpm install --frozen-lockfile` e `pnpm dev`. Abra [localhost:3000](http://localhost:3000). A página inicial provisória não exige variáveis de ambiente.

Para validar a base, execute `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`. Use `pnpm start` após o build para conferir a versão de produção.

Os [critérios de aceite](docs/desafio/ENUNCIADO.md) orientam as próximas fases. A suíte inicial cobre a página provisória e o contraste dos tokens. Use `pnpm test:watch` durante o desenvolvimento ou `pnpm test:coverage` para gerar o relatório local. O GitHub Actions está configurado para executar lint, tipos, testes e build em pushes e pull requests. A primeira publicação passou na CI. As páginas completas e a auditoria final ainda estão pendentes. Em 16/12/2026, a pessoa responsável pelo desafio [testou com NVDA no Windows](docs/evidencias/t06-nvda.md) e não relatou problemas.

O ESLint 9 está fora de suporte. Os plugins eslint-plugin-react e eslint-plugin-jsx-a11y usados por eslint-config-next 16.5.1 declaram compatibilidade até a série 9. Reavalie a atualização quando ambos aceitarem a próxima versão.

## Identidade visual

O [levantamento do Marsha](docs/desafio/MARSHA.md) reúne as referências de cores, tipografia e componentes. Como o guia desativa a exportação e a cópia, o cabeçalho e o rodapé usarão provisoriamente “Lacrei Saúde” em texto, com link para a página inicial.

**TODO** — Substituir o texto pela marca oficial quando os arquivos autorizados estiverem disponíveis, preservando o nome acessível do link.
