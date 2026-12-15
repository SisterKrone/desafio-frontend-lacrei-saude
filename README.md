# Desafio Front-end Lacrei Saúde

Projeto de demonstração em desenvolvimento. Este não é um site oficial da Lacrei Saúde.

## Desenvolvimento local

Use Node.js 24 e pnpm 10.12.4. Na raiz do projeto, rode `pnpm install --frozen-lockfile` e `pnpm dev`. Abra [localhost:3000](http://localhost:3000). A página inicial provisória não exige variáveis de ambiente.

Para validar a base, execute `pnpm lint`, `pnpm typecheck` e `pnpm build`. Use `pnpm start` após o build para conferir a versão de produção.

Os [critérios de aceite](docs/desafio/ENUNCIADO.md) orientam as próximas fases. Testes de componentes, auditorias, validação com leitor de tela e publicação ainda estão pendentes.

O ESLint 9 está fora de suporte. Os plugins eslint-plugin-react e eslint-plugin-jsx-a11y usados por eslint-config-next 16.5.1 declaram compatibilidade até a série 9. Reavalie a atualização quando ambos aceitarem a próxima versão.

## Identidade visual

O [levantamento do Marsha](docs/desafio/MARSHA.md) reúne as referências de cores, tipografia e componentes. Como o guia desativa a exportação e a cópia, o cabeçalho e o rodapé usarão provisoriamente “Lacrei Saúde” em texto, com link para a página inicial.

**TODO** — Substituir o texto pela marca oficial quando os arquivos autorizados estiverem disponíveis, preservando o nome acessível do link.
