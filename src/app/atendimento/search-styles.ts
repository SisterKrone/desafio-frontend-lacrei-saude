import styled, { css } from "styled-components";

export const SearchPage = styled.div`
  ${({ theme: t }) => css`
    margin-inline: auto;
    width: min(calc(100% - 2 * ${t.space.md}), ${t.size.container});
    padding-block: ${t.space.md} ${t.space.section};
    h1,
    h2,
    h3,
    p {
      margin: 0;
    }
    h1,
    h2 {
      color: ${t.text.heading};
      line-height: ${t.type.tight};
    }
    h1 {
      font-size: ${t.type.title};
      margin-bottom: ${t.space.xxs};
    }
    svg {
      flex: none;
    }
    .notice {
      display: flex;
      gap: ${t.space.xxs};
      align-items: center;
      color: ${t.text.strong};
      font-size: ${t.type.small};
      margin-top: ${t.space.xxs};
    }
    [role="status"] {
      margin-block: ${t.space.md} ${t.space.sm};
      font-size: ${t.type.lead};
      font-weight: ${t.type.bold};
    }
    @media (min-width: ${t.breakpoint.tablet}) {
      padding-top: ${t.space.xl};
      h1 {
        font-size: ${t.type.headline};
      }
      h1 + p {
        font-size: ${t.type.lead};
      }
    }
  `}
`;

export const Filters = styled.form`
  ${({ theme: t }) => css`
    display: grid;
    align-items: end;
    gap: ${t.space.xs};
    background: ${t.subtle};
    border-radius: ${t.radius.focus};
    padding: ${t.space.sm};
    margin-top: ${t.space.md};
    label {
      font-weight: ${t.type.bold};
      min-width: 0;
      display: grid;
      gap: ${t.space.tiny};
      position: relative;
    }
    input,
    select {
      min-width: 0;
      width: 100%;
      min-height: ${t.size.control};
      background: ${t.surface};
      color: ${t.text.body};
      font: ${t.type.regular} ${t.type.base} / ${t.type.normal} ${t.type.family};
      border: thin solid ${t.outline};
      border-radius: ${t.radius.button};
      padding: ${t.space.xxs};
    }
    input {
      padding-left: ${t.space.xl};
    }
    input::placeholder {
      color: ${t.text.muted};
      opacity: 1;
    }
    svg {
      position: absolute;
      left: ${t.space.xs};
      bottom: calc(${t.size.control} / 2);
      transform: translateY(50%);
      color: ${t.text.accent};
    }
    @media (min-width: ${t.breakpoint.tablet}) {
      padding: ${t.space.md};
      gap: ${t.space.sm};
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    @media (min-width: ${t.breakpoint.desktop}) {
      grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr) minmax(
          0,
          1fr
        ) auto;
    }
  `}
`;

export const ProfileList = styled.ul`
  ${({ theme: t }) => css`
    display: grid;
    list-style: none;
    gap: ${t.space.sm};
    padding: 0;
    margin: 0;
    align-items: start;
    > div {
      min-height: calc(3 * ${t.space.wide});
      border-radius: ${t.radius.focus};
      background: linear-gradient(${t.subtle}, ${t.surface});
      border: thin solid ${t.divider};
    }
    @media (min-width: ${t.breakpoint.tablet}) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    @media (min-width: ${t.breakpoint.desktop}) {
      gap: ${t.space.md};
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  `}
`;

export const Card = styled.li`
  ${({ theme: t }) => css`
    display: grid;
    gap: ${t.space.sm};
    border: thin solid ${t.divider};
    border-radius: ${t.radius.focus};
    padding: ${t.space.sm};
    .identity,
    .facts,
    .badges,
    .facts span,
    .badges span {
      display: flex;
      align-items: center;
    }
    .identity {
      gap: ${t.space.xs};
    }
    .identity > span {
      display: grid;
      place-items: center;
      width: ${t.size.control};
      aspect-ratio: 1;
      flex: none;
      border-radius: 50%;
      background: ${t.soft};
      color: ${t.text.strong};
      font-size: ${t.type.lead};
      font-weight: ${t.type.bold};
    }
    h2 {
      font-size: ${t.type.lead};
    }
    h2 + p {
      color: ${t.text.accent};
      font-weight: ${t.type.bold};
    }
    .facts,
    .badges {
      flex-wrap: wrap;
      gap: ${t.space.xxs};
    }
    .facts span,
    .badges span {
      gap: ${t.space.tiny};
    }
    .facts {
      column-gap: ${t.space.sm};
    }
    .facts svg {
      color: ${t.text.accent};
    }
    .badges {
      font-size: ${t.type.small};
      color: ${t.text.strong};
    }
    .badges span {
      background: ${t.subtle};
      border-radius: ${t.radius.button};
      padding: ${t.space.tiny} ${t.space.xxs};
    }
    button {
      padding-inline: ${t.space.xxs};
    }
    button[aria-expanded="true"] svg {
      transform: rotate(180deg);
    }
    h3 {
      font-size: ${t.type.base};
      color: ${t.text.strong};
    }
    p + h3 {
      margin-top: ${t.space.xs};
    }
    @media (min-width: ${t.breakpoint.wide}) {
      padding: ${t.space.md};
      h2 {
        font-size: ${t.type.subtitle};
      }
    }
  `}
`;
