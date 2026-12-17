import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { test, expect } from "vitest";
import { expectNoAxeViolations } from "../test/axe";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";
import { Footer } from "./footer";

test("identifica a demonstração, a missão e os caminhos de navegação", async () => {
  const { container } = render(
    <ThemeProvider theme={theme}>
      <Footer />
    </ThemeProvider>,
  );
  const footer = within(screen.getByRole("contentinfo"));
  const brand = footer.getByRole("link", { name: "Lacrei Saúde" });
  expect(brand).toHaveAttribute("href", "/");
  expect(within(brand).getByAltText("")).toBeVisible();
  expect(footer.getByRole("link", { name: "Início" })).toHaveAttribute(
    "href",
    "/",
  );
  expect(
    footer.getByRole("link", { name: "Buscar atendimento" }),
  ).toHaveAttribute("href", "/atendimento");
  expect(footer.getByText(/demonstração não oficial/i)).toBeVisible();
  expect(footer.getByText(/LGBTQIAPN\+/)).toBeVisible();
  expect(footer.getByText(/© \d{4}/)).toBeVisible();
  const user = userEvent.setup();
  for (const name of ["Lacrei Saúde", "Início", "Buscar atendimento"]) {
    await user.tab();
    expect(footer.getByRole("link", { name })).toHaveFocus();
  }
  await expectNoAxeViolations(container);
});
