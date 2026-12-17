"use client";

import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import styled, { css } from "styled-components";
import type { theme } from "../styles/theme";

type Variant = keyof typeof theme.button;
type ButtonProps = { variant?: Variant } & (
  | ({ href?: never } & Omit<ComponentPropsWithoutRef<"button">, "type">)
  | ({ href: string; disabled?: never } & Omit<
      ComponentPropsWithoutRef<"a">,
      "href"
    >)
);

function paint({
  background,
  text,
  edge,
}: {
  background: string;
  text: string;
  edge: string;
}) {
  return css`
    background: ${background};
    color: ${text};
    border-color: ${edge};
  `;
}

const Control = styled.button<{ $variant: Variant }>`
  ${({ theme, $variant }) => {
    const { type, space, radius, shadow } = theme;
    const states = theme.button[$variant];
    return css`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: ${space.xxs};
      max-width: 100%;
      min-height: ${theme.size.control};
      padding-inline: calc(${space.lg} - ${space.hairline});
      border: ${space.hairline} solid;
      border-radius: ${radius.button};
      box-shadow: ${shadow.medium};
      font: ${type.bold} ${type.lead} / ${type.normal} ${type.family};
      text-align: center;
      text-decoration: none;
      overflow-wrap: anywhere;
      cursor: pointer;
      ${paint(states.default)}
      &:focus-visible {
        ${paint(states.focus)}
      }
      &:hover {
        ${paint(states.hover)}
      }
      &:active {
        ${paint(states.pressed)}
      }
      &:disabled {
        ${paint(states.disabled)} cursor:not-allowed;
        box-shadow: none;
      }
    `;
  }}
`;

export function Button({ variant = "solid", ...props }: ButtonProps) {
  if (typeof props.href === "string")
    return <Control as={Link} {...props} $variant={variant} />;
  return <Control {...props} type="button" $variant={variant} />;
}
