import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { expectNoAxeViolations } from "../test/axe";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";
import { Header } from "./header";

vi.mock("next/navigation", () => ({ usePathname: () => "/atendimento" }));

test("pula a navegação, abre o menu e volta ao acionador com Esc", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <ThemeProvider theme={theme}>
      <Header />
    </ThemeProvider>,
  );
  await user.tab();
  const skip = screen.getByRole("link", { name: "Pular para o conteúdo" });
  expect(skip).toHaveFocus();
  expect(skip).toHaveAttribute("href", "#conteudo");
  await user.tab();
  const brand = screen.getByRole("link", { name: "Lacrei Saúde" });
  expect(brand).toHaveAttribute("href", "/");
  expect(within(brand).getByAltText("")).not.toBeVisible();
  expect(brand).toHaveFocus();
  await user.tab();
  const menu = screen.getByRole("button", { name: "Menu", expanded: false });
  expect(menu).toHaveFocus();
  expect(screen.queryByRole("navigation")).toBeNull();
  await user.keyboard("{Enter}");
  const nav = screen.getByRole("navigation", { name: "Principal" });
  expect(menu).toHaveAttribute("aria-controls", nav.id);
  expect(menu).toHaveAttribute("aria-expanded", "true");
  await user.tab();
  expect(within(nav).getByRole("link", { name: "Início" })).toHaveFocus();
  expect(within(nav).getByRole("link", { current: "page" })).toHaveAttribute(
    "href",
    "/atendimento",
  );
  await expectNoAxeViolations(container);
  await user.keyboard("{Escape}");
  expect(menu).toHaveFocus();
  expect(menu).toHaveAttribute("aria-expanded", "false");
  await user.keyboard(" ");
  expect(menu).toHaveAttribute("aria-expanded", "true");
  await user.click(menu);
  expect(menu).toHaveAttribute("aria-expanded", "false");
});
test("fecha o menu ao navegar ou sair do cabeçalho com Tab", async () => {
  const user = userEvent.setup();
  render(
    <ThemeProvider theme={theme}>
      <Header />
      <a href="#conteudo">Continuar</a>
    </ThemeProvider>,
  );
  const menu = screen.getByRole("button", { name: "Menu" });
  await user.click(menu);
  const home = screen.getByRole("link", { name: "Início" });
  home.addEventListener("click", (event) => event.preventDefault());
  await user.click(home);
  expect(menu).toHaveAttribute("aria-expanded", "false");
  await user.click(menu);
  await user.tab();
  await user.tab();
  await user.tab();
  expect(screen.getByRole("link", { name: "Continuar" })).toHaveFocus();
  expect(menu).toHaveAttribute("aria-expanded", "false");
});
