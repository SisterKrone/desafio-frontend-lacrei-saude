import { expectNoAxeViolations } from "../../test/axe";
import { StrictMode } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";
import { test, expect, afterEach, vi } from "vitest";
import { theme } from "../../styles/theme";
import { GET } from "../api/profissionais/route";
import Attendance from "./page";

afterEach(() => {
  vi.unstubAllGlobals();
});

function openSearch(request = vi.fn(GET)) {
  vi.stubGlobal("fetch", request);
  const user = userEvent.setup();
  const { container } = render(
    <StrictMode>
      <ThemeProvider theme={theme}>
        <Attendance />
      </ThemeProvider>
    </StrictMode>,
  );
  return { container, user, request };
}

test("distingue a espera dos dez perfis e identifica os dados fictícios", async () => {
  const { request } = openSearch();
  expect(
    screen.getByText(/Profissionais fictícios, dados de demonstração/),
  ).toBeVisible();
  expect(
    screen.getByRole("region", { name: "Resultados", busy: true }),
  ).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent(/Carregando/);
  await screen.findByText("10 profissionais encontrados");
  expect(
    screen.getByRole("region", { name: "Resultados", busy: false }),
  ).toBeVisible();
  const items = within(
    screen.getByRole("list", { name: "Profissionais" }),
  ).getAllByRole("listitem");
  expect(items).toHaveLength(10);
  for (const label of [
    "Lívia Duarte",
    "Psicologia",
    "Online",
    "Recife, PE",
    "ela/dela",
    "Libras",
    "Nome social",
  ])
    expect(items[0]).toHaveTextContent(label);
  expect(request).toHaveBeenCalledExactlyOnceWith("/api/profissionais");
});
test("combina filtros locais, mantém a ordem e restaura a lista sem enviar a busca", async () => {
  const { user, request } = openSearch();
  await screen.findByText("10 profissionais encontrados");
  const term = screen.getByRole("searchbox", { name: "Nome ou especialidade" });
  const mode = screen.getByRole("combobox", { name: "Modalidade" });
  const specialty = screen.getByRole("combobox", { name: "Especialidade" });
  const status = screen.getByRole("status");
  await user.type(term, "  liVi  {Enter}");
  expect(term).toHaveFocus();
  expect(status).toHaveTextContent("1 profissional encontrado");
  expect(screen.getByText("Lívia Duarte")).toBeVisible();
  await user.clear(term);
  await user.type(term, " PSICO ");
  expect(status).toHaveTextContent("2 profissionais encontrados");
  expect(
    screen
      .getAllByRole("heading", { level: 2 })
      .map((title) => title.textContent),
  ).toEqual(["Lívia Duarte", "André Torres"]);
  await user.selectOptions(mode, "Online");
  expect(status).toHaveTextContent("1 profissional encontrado");
  expect(screen.getByText("Lívia Duarte")).toBeVisible();
  await user.selectOptions(specialty, "Nutrição");
  expect(status).toHaveTextContent("Nenhum profissional encontrado");
  expect(screen.queryByRole("list")).not.toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Limpar filtros" }));
  expect(term).toHaveFocus();
  for (const field of [term, mode, specialty]) expect(field).toHaveValue("");
  expect(status).toHaveTextContent("10 profissionais encontrados");
  expect(request).toHaveBeenCalledExactlyOnceWith("/api/profissionais");
});
test("mantém a busca após falha e só repete a leitura por solicitação", async () => {
  const request = vi
    .fn(GET)
    .mockRejectedValueOnce(new TypeError("offline"))
    .mockResolvedValueOnce(new Response(null, { status: 503 }));
  const { user } = openSearch(request);
  await screen.findByRole("button", { name: "Tentar novamente" });
  expect(screen.getByRole("status")).toHaveTextContent(
    "Não foi possível carregar",
  );
  const term = screen.getByRole("searchbox");
  await user.type(term, "livia");
  expect(request).toHaveBeenCalledTimes(1);
  await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
  expect(request).toHaveBeenCalledTimes(2);
  await user.click(
    await screen.findByRole("button", { name: "Tentar novamente" }),
  );
  expect(await screen.findByText("Lívia Duarte")).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent(
    "1 profissional encontrado",
  );
  expect(term).toHaveFocus();
  expect(request).toHaveBeenCalledTimes(3);
});

test("abre e fecha detalhes pelo teclado sem perder o foco", async () => {
  const { user } = openSearch();
  const trigger = await screen.findByRole("button", {
    name: /Ver detalhes.*Lívia Duarte/,
    expanded: false,
  });
  const panel = document.getElementById(trigger.getAttribute("aria-controls")!);
  expect(panel).not.toBeVisible();
  screen.getByRole("button", { name: "Limpar filtros" }).focus();
  await user.tab();
  expect(trigger).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(panel).toBeVisible();
  expect(panel).toHaveTextContent("Horários ilustrativos");
  expect(panel).toHaveTextContent("Terças, das 9h às 12h");
  expect(panel).toHaveTextContent("Psicoterapia individual por videochamada.");
  await user.keyboard(" ");
  expect(trigger).toHaveFocus();
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(panel).not.toBeVisible();
});

test("passa no axe com os detalhes de uma profissional abertos", async () => {
  const { user, container } = openSearch();
  const trigger = await screen.findByRole("button", {
    name: /Ver detalhes.*Lívia Duarte/,
    expanded: false,
  });
  await user.click(trigger);
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  const panel = document.getElementById(trigger.getAttribute("aria-controls")!);
  expect(panel).toBeVisible();
  await expectNoAxeViolations(container);
}, 15_000);
