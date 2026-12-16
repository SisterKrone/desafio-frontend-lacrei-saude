import { expect, test } from "vitest";
import { theme } from "./theme";

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((index) => {
    const c = parseInt(hex.slice(index, index + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
}

function contrast(a: string, b: string) {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

test("mantém o contraste do texto nos dois extremos do gradiente e no fundo branco", () => {
  for (const color of Object.values(theme.text)) {
    for (const background of [theme.surface, theme.subtle]) {
      expect(
        contrast(color, background),
        color + " sobre " + background,
      ).toBeGreaterThanOrEqual(4.5);
    }
  }
});

test("mantém legíveis os selos e o menu aberto ou sob o ponteiro", () => {
  expect(contrast(theme.text.strong, theme.soft)).toBeGreaterThanOrEqual(4.5);
});

test("distingue o foco e as bordas dos campos dos fundos da página e dos filtros", () => {
  for (const background of [theme.surface, theme.subtle]) {
    expect(contrast(theme.focus, background)).toBeGreaterThanOrEqual(3);
    expect(contrast(theme.outline, background)).toBeGreaterThanOrEqual(3);
  }
});

test("preserva o contraste dos rótulos e indicadores dos botões do Marsha", () => {
  for (const group of Object.values(theme.button)) {
    for (const [state, colors] of Object.entries(group)) {
      expect(
        contrast(colors.text, colors.background),
        state,
      ).toBeGreaterThanOrEqual(4.5);
      if (state !== "disabled") {
        for (const background of [theme.surface, theme.subtle]) {
          expect(
            contrast(colors.edge, background),
            state + " sobre " + background,
          ).toBeGreaterThanOrEqual(3);
        }
      }
    }
  }
});

test("distingue a borda do botão contornado do fundo interno quando habilitado", () => {
  for (const [state, colors] of Object.entries(theme.button.outline)) {
    if (state !== "disabled") {
      expect(
        contrast(colors.edge, colors.background),
        state,
      ).toBeGreaterThanOrEqual(3);
    }
  }
});
