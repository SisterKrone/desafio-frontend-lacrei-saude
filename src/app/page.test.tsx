import { render, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";
import { expectNoAxeViolations } from "../test/axe";
import Home from "./page";

function renderHome() {
  return render(
    <ThemeProvider theme={theme}>
      <Home />
    </ThemeProvider>,
  );
}

test("exibe título de acolhimento, marca e aviso de demonstração", () => {
  const { container } = renderHome();
  const home = within(container);
  expect(home.getByRole("heading", { level: 1 })).toHaveTextContent(/cuidado/i);
  expect(home.getByText(/Lacrei Saúde/)).toBeVisible();
  expect(home.getByText(/demonstração.*não oficial/i)).toBeVisible();
});

test("não apresenta violações detectáveis pelo axe no conteúdo principal", async () => {
  const { container } = renderHome();
  await expectNoAxeViolations(container);
});
