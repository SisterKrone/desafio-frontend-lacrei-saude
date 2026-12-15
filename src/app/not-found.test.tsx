import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";
import NotFound from "./not-found";

test("oferece um caminho de volta ao início em endereços inválidos", () => {
  render(
    <ThemeProvider theme={theme}>
      <NotFound />
    </ThemeProvider>,
  );
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Página não encontrada",
  );
  expect(
    screen.getByRole("link", { name: "Voltar ao início" }),
  ).toHaveAttribute("href", "/");
});
