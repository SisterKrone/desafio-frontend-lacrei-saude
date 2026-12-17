import {
  colors as c,
  space,
  type,
  breakpoint,
  size,
  radius,
  shadow,
} from "./tokens";
const solid = (background: string) => ({
  background,
  text: c.white,
  edge: background,
});
export const theme = {
  space,
  size,
  soft: c.soft,
  outline: c.hover,
  divider: c.soft,
  type,
  breakpoint,
  radius,
  shadow,
  art: { backdrop: c.soft, primary: c.pressed, secondary: c.accent },
  surface: c.white,
  subtle: c.subtle,
  focus: c.focus,
  text: {
    strong: c.pressed,
    heading: c.heading,
    body: c.body,
    muted: c.muted,
    accent: c.hover,
  },
  button: {
    solid: {
      default: solid(c.accent),
      hover: solid(c.hover),
      pressed: solid(c.pressed),
      focus: solid(c.accent),
      disabled: { background: c.disabled, text: c.muted, edge: c.disabled },
    },
    outline: {
      default: { background: c.white, text: c.accent, edge: c.accent },
      hover: { background: c.soft, text: c.pressed, edge: c.hover },
      pressed: { background: c.softPressed, text: c.pressed, edge: c.pressed },
      focus: { background: c.white, text: c.accent, edge: c.border },
      disabled: { background: c.white, text: c.muted, edge: c.disabled },
    },
  },
} as const;

type MarshaTheme = typeof theme;
declare module "styled-components" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- A extensão tipa o tema da biblioteca sem duplicar seus campos.
  export interface DefaultTheme extends MarshaTheme {}
}
