export const colors = {
  white: "#FFFFFF",
  subtle: "#F5FFFB",
  heading: "#131313",
  body: "#2D2D2D",
  muted: "#515151",
  disabled: "#CFCFCF",
  accent: "#018762",
  hover: "#007756",
  pressed: "#014C37",
  soft: "#B2DFD0",
  softPressed: "#80CAB1",
  border: "#29A480",
  focus: "#28588A",
} as const;

export const space = {
  hairline: "2px",
  tiny: "0.25rem",
  xxs: "0.5rem",
  xs: "0.75rem",
  sm: "1rem",
  md: "1.5rem",
  lg: "2rem",
  xl: "2.5rem",
  xxl: "3rem",
  section: "4rem",
  wide: "6rem",
} as const;
export const type = {
  family: "var(--font-nunito), sans-serif",
  regular: 400,
  bold: 700,
  small: "0.875rem",
  base: "1rem",
  lead: "1.125rem",
  subtitle: "1.5rem",
  headline: "2.5rem",
  title: "2rem",
  display: "3rem",
  tight: 1.2,
  normal: 1.5,
} as const;
export const breakpoint = {
  tablet: "600px",
  desktop: "1024px",
  wide: "1200px",
} as const;
export const radius = { button: "8px", focus: "12px" } as const;
export const shadow = { medium: "0 5px 10px 0 rgb(0 0 0 / 30%)" } as const;

export const size = {
  container: "1116px",
  target: "44px",
  control: "3rem",
} as const;
