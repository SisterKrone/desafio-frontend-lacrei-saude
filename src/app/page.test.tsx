import userEvent from "@testing-library/user-event";
import { render, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";
import { expectNoAxeViolations } from "../test/axe";
import { Consultation } from "./consultation";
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
  expect(home.getByText(/Lacrei Saúde quer tornar/)).toBeVisible();
  expect(home.getByText(/demonstração.*não oficial/i)).toBeVisible();
});

test("não apresenta violações detectáveis pelo axe no conteúdo principal", async () => {
  const { container } = renderHome();
  await expectNoAxeViolations(container);
});

test("oferece acesso direto à busca", () => {
  const { container } = renderHome();
  expect(
    within(container).getByRole("link", { name: "Buscar atendimento" }),
  ).toHaveAttribute("href", "/atendimento");
});

test.each(["Enter", "Clique"])(
  "%s leva o foco ao título da missão fora da sequência de Tab",
  async (action) => {
    window.history.replaceState(null, "", "/");
    const user = userEvent.setup();
    const home = within(renderHome().container);
    const link = home.getByRole("link", { name: "Conhecer nossa missão" });
    expect(link).toHaveAttribute("href", "#missao");
    if (action === "Enter") {
      link.focus();
      await user.keyboard("{Enter}");
    } else {
      await user.click(link);
    }
    const title = home.getByRole("heading", { level: 2, name: "Nossa missão" });
    const section = home.getByRole("region", { name: "Nossa missão" });
    expect(section).toHaveAttribute("id", "missao");
    expect(section).toHaveAttribute("aria-labelledby", title.id);
    expect(section).toContainElement(title);
    expect(window.location.hash).toBe("#missao");
    expect(title).toHaveFocus();
    expect(title.tabIndex).toBe(-1);
  },
);

test("explica os princípios e os três passos da busca antes das dúvidas", async () => {
  const user = userEvent.setup();
  const { container } = renderHome();
  const home = within(container);
  for (const name of ["Acolhimento", "Segurança", "Respeito"]) {
    expect(home.getByRole("heading", { name })).toBeVisible();
  }
  const steps = home.getByRole("list", { name: "Como buscar atendimento" });
  expect(steps.tagName).toBe("OL");
  expect(within(steps).getAllByRole("listitem")).toHaveLength(3);
  const questions = home.getAllByRole("button", { expanded: false });
  expect(questions).toHaveLength(4);
  await user.click(
    home.getByRole("button", { name: "Posso marcar uma consulta?" }),
  );
  expect(home.getByText(/horários são ilustrativos/i)).toBeVisible();
  await expectNoAxeViolations(container);
});

test("reserva espaço para a ilustração decorativa sem anunciá-la", () => {
  const { container } = render(<Consultation />);
  const illustration = container.firstElementChild;
  expect(illustration).toHaveAttribute(
    "width",
    expect.stringMatching(/^[1-9]\d*$/),
  );
  expect(illustration).toHaveAttribute(
    "height",
    expect.stringMatching(/^[1-9]\d*$/),
  );
  expect(illustration).toHaveAttribute("aria-hidden", "true");
});
