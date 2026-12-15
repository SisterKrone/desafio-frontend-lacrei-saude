import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";
import { axe } from "vitest-axe";
import Home from "./page";

function renderHome() {
  return render(
    <ThemeProvider theme={theme}>
      <Home />
    </ThemeProvider>,
  );
}

test("exibe título de acolhimento, marca e aviso de demonstração", () => {
  renderHome();
  const home = within(screen.getByRole("main"));
  expect(home.getByRole("heading", { level: 1 })).toHaveTextContent(/cuidado/i);
  expect(home.getByText(/Lacrei Saúde/)).toBeVisible();
  expect(home.getByText(/demonstração.*não oficial/i)).toBeVisible();
});

test("não apresenta violações detectáveis pelo axe no conteúdo principal", async () => {
  const { container } = renderHome();
  // O jsdom não mede contraste. O teste do tema cobre os pares e o navegador valida a página.
  const results = await axe(container, {
    rules: { "color-contrast": { enabled: false } },
  });
  expect(results.violations).toEqual([]);
});
