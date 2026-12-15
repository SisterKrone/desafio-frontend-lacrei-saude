# Requisitos obrigatórios (enunciado + critérios de aceite)

Na Fase 0, salve esta seção em `docs/desafio/ENUNCIADO.md`. Ela é a fonte da verdade do projeto.

1. **Duas páginas web com roteamento funcional.** Fluxo navegável e coerente com o propósito da Lacrei Saúde: Home de acolhimento e missão + página de busca ou detalhes de atendimento.
   - *Aceite:* rotas `/` e `/atendimento` ligadas por `next/link`, funcionando por teclado e pelo histórico do navegador; `not-found` acessível com link de volta; `<title>` e um `<h1>` próprios por página.
2. **Header e Footer personalizados**, com a identidade visual da Lacrei Saúde, seguindo o Marsha Design System.
   - *Aceite:* ambos no `layout` raiz (aparecem nas duas páginas), construídos a partir dos frames do Marsha; menu mobile acessível.
3. **Três botões interativos** com ações reais (navegação ou interação na interface) e foco em acessibilidade.
   - *Aceite:* (a) "Buscar atendimento" leva a `/atendimento`; (b) "Conhecer nossa missão" rola até `#missao` e move o foco para o título da seção; (c) "Limpar filtros" e/ou "Ver detalhes" (disclosure) na página 2. Navegação é `<a>`/`next/link`; ação de interface é `<button type="button">`. Pelo menos dois `<button>` nativos. Cada ação tem teste.
4. **Fidelidade ao Guia de Estilo** (cores, tipografia, espaçamentos e componentes), implementada no código.
   - *Aceite:* nenhum valor solto de cor, fonte ou espaço fora de `tokens.ts` e `theme.ts`; componentes com variantes e estados (hover, focus-visible, active, disabled) como no Marsha; comparação lado a lado com o Figma em 360, 768 e 1280 px, com prints em `docs/evidencias/fidelidade/`. Se um par de cores do Marsha não passar no contraste AA, não altere a cor da marca: use outra combinação do próprio sistema e registre em ADR.
5. **Responsividade impecável, mobile-first.** Adaptação consistente a mobile, tablet e desktop.
   - *Aceite:* o CSS base é o mobile; só `@media (min-width)` para tablet e desktop; validado em 320, 375, 768, 1024 e 1440 px; sem rolagem horizontal; alvos de toque com pelo menos 44 px.
6. **Acessibilidade como pilar técnico.** HTML semântico e navegação por teclado; ARIA quando necessário; contraste WCAG AA; nota mínima 90 em Acessibilidade no Lighthouse; teste básico com leitor de tela (NVDA ou VoiceOver).
   - *Aceite:* axe sem violações nas duas páginas; Lighthouse ≥ 90 em mobile e desktop (meta interna ≥ 95); roteiro de leitor de tela entregue e executado por mim, ou o README diz "não realizado".
7. **Performance mínima garantida.** Lazy load de imagens e assets (ex.: `next/image`), bundle otimizado, nota mínima 80 em Performance no Lighthouse.
   - *Aceite:* meta interna ≥ 90 no mobile, medida no build de produção e na URL pública; toda imagem raster por `next/image`; fonte por `next/font`; bundle analisado.
8. **Tecnologias obrigatórias.** Next.js (App Router ou Pages Router) + TypeScript + Styled-Components. Com App Router, configure o `StyledComponentsRegistry` para renderização SSR sem quebra de estilo.
   - *Aceite:* `next build` limpo; o HTML inicial (via `curl`) já traz as regras de estilo (`<style data-styled...>`); sem flash de conteúdo sem estilo.
9. **Testes unitários.** No mínimo três componentes (Jest ou Vitest + React Testing Library): navegação (botões ou links), Header ou Footer, e algum componente de conteúdo interativo. Têm de rodar por comando.
   - *Aceite:* alvo de cinco: Header, Footer, Button, ProfessionalSearch e Accordion; `pnpm test` verde; saída salva em `docs/evidencias/testes.txt`.
10. **Deploy da aplicação** em ambiente público (Vercel ou Cloudflare Pages), com o link no README.
    - *Aceite:* URL pública funcionando; Lighthouse rodado nela, com evidência.
11. **Documentação no README** (estrutura na seção "README" abaixo).
12. **Bônus recomendado: mock de integração com API simulada** (JSON local ou MSW).
    - *Aceite:* JSON local + serviço assíncrono tipado + Route Handler estático; estados de carregamento e vazio.
