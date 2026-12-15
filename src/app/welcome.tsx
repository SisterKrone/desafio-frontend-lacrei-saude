"use client";

import styled, { css } from "styled-components";

export const Welcome = styled.main`
  ${({ theme }) => {
    const { text, type, space, subtle, surface, art, breakpoint } = theme;
    return css`
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-content: center;
      align-items: center;
      justify-content: center;
      min-height: 100svh;
      gap: ${space.lg};
      padding: ${space.xxl} ${space.md};
      background: linear-gradient(${subtle}, ${surface});
      text-align: center;

      p,
      h1 {
        margin: 0;
      }
      div {
        text-wrap: balance;
        justify-self: center;
        font-size: ${type.lead};
      }
      div > p:first-child {
        color: ${text.accent};
        font-weight: ${type.bold};
      }
      h1 {
        font-size: ${type.title};
        line-height: ${type.tight};
        color: ${text.heading};
        margin-block: ${space.sm};
        text-wrap: balance;
      }
      svg {
        width: min(60%, 20rem);
        justify-self: center;
        color: ${art.backdrop};
      }
      .embrace {
        fill: ${art.primary};
      }
      .companion {
        fill: ${art.secondary};
      }
      .heart {
        fill: ${surface};
      }
      > p {
        grid-column: 1/-1;
        color: ${text.muted};
        font-size: ${type.small};
      }
      @media (min-width: ${breakpoint.tablet}) {
        grid-template-columns: minmax(0, 30rem) minmax(0, 20rem);
        text-align: left;
        svg {
          width: 100%;
        }
      }
      @media (min-width: ${breakpoint.desktop}) {
        gap: ${space.section};
        h1 {
          font-size: ${type.display};
        }
      }
    `;
  }}
`;
