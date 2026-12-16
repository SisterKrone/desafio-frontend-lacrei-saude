import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";
import { expectNoAxeViolations } from "../test/axe";
import { Accordion } from "./accordion";

test("Enter abre a resposta associada e Espaço fecha sem perder o foco", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <ThemeProvider theme={theme}>
      <Accordion
        items={[
          {
            question: "Preciso de cadastro?",
            answer: "Basta acessar a busca.",
          },
          { question: "Os horários são reais?", answer: "São ilustrativos." },
        ]}
      />
    </ThemeProvider>,
  );
  const trigger = screen.getByRole("button", {
    name: "Preciso de cadastro?",
    expanded: false,
  });
  const answer = screen.getByText("Basta acessar a busca.");
  expect(answer).not.toBeVisible();
  expect(trigger).toHaveAttribute("aria-controls", answer.id);
  await expectNoAxeViolations(container);
  await user.tab();
  await user.keyboard("{Enter}");
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(trigger).toHaveFocus();
  expect(answer).toBeVisible();
  expect(screen.getByText("São ilustrativos.")).not.toBeVisible();
  await expectNoAxeViolations(container);
  await user.keyboard(" ");
  expect(trigger).toHaveFocus();
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(answer).not.toBeVisible();
});
