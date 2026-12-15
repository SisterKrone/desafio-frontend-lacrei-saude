import { expect } from "vitest";
import { axe } from "vitest-axe";

export async function expectNoAxeViolations(container: HTMLElement) {
  // O jsdom não mede contraste. O teste do tema cobre os pares e o navegador valida a página.
  const results = await axe(container, {
    rules: { "color-contrast": { enabled: false } },
  });
  expect(results.violations).toEqual([]);
}
