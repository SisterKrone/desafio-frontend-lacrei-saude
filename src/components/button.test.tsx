import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { expectNoAxeViolations } from "../test/axe";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";
import { Button } from "./button";

test("aciona o botão por clique, Enter e Espaço", async () => {
  const user = userEvent.setup();
  const action = vi.fn();
  const { container } = render(
    <ThemeProvider theme={theme}>
      <Button onClick={action}>Limpar filtros</Button>
    </ThemeProvider>,
  );
  const button = screen.getByRole("button", { name: "Limpar filtros" });
  expect(button).toHaveAttribute("type", "button");
  await user.tab();
  expect(button).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(action).toHaveBeenCalledTimes(1);
  await user.keyboard(" ");
  expect(action).toHaveBeenCalledTimes(2);
  await user.click(button);
  expect(action).toHaveBeenCalledTimes(3);
  await expectNoAxeViolations(container);
});

test("desabilitado, ignora o clique e deixa a navegação por Tab seguir até o link", async () => {
  const user = userEvent.setup();
  const action = vi.fn();
  const { container } = render(
    <ThemeProvider theme={theme}>
      <Button disabled onClick={action}>
        Limpar filtros
      </Button>
      <Button variant="outline" href="/atendimento">
        Buscar atendimento
      </Button>
    </ThemeProvider>,
  );
  const button = screen.getByRole("button");
  expect(button).toBeDisabled();
  await user.click(button);
  expect(action).not.toHaveBeenCalled();
  await user.tab();
  const link = screen.getByRole("link", { name: "Buscar atendimento" });
  expect(link).toHaveFocus();
  expect(link).toHaveAttribute("href", "/atendimento");
  await expectNoAxeViolations(container);
});
