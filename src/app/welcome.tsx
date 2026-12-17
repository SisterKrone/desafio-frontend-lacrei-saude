"use client";
import styled, { css } from "styled-components";
import { Button } from "../components/button";
import { frame } from "../components/site-links";
import { theme } from "../styles/theme";

const { space, type, breakpoint, text, subtle, divider } = theme;

export function MissionLink() {
  return (
    <Button
      href="#missao"
      variant="outline"
      onClick={(event) => {
        if (
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        const section = document.getElementById("missao");
        const heading = document.getElementById("titulo-missao");
        if (!section || !heading) return;
        event.preventDefault();
        const { hash } = event.currentTarget;
        if (window.location.hash !== hash)
          window.history.pushState(null, "", hash);
        section.scrollIntoView?.({ behavior: "instant" });
        heading.focus({ preventScroll: true });
      }}
    >
      Conhecer nossa missão
    </Button>
  );
}

export const Welcome = styled.section`
  ${frame}
  display:grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: ${space.lg};
  padding-block: ${space.lg} ${space.xxl};
  h1 {
    margin: 0;
    color: ${text.heading};
    font-size: ${type.headline};
    line-height: ${type.tight};
    text-wrap: balance;
  }
  span {
    color: ${text.accent};
    display: block;
  }
  p {
    margin: ${space.sm} 0 ${space.lg};
    max-width: 43ch;
    font-size: ${type.lead};
  }
  div div {
    display: flex;
    flex-wrap: wrap;
    gap: ${space.sm};
  }
  a {
    flex: 1 1 auto;
    min-width: 0;
  }
  small {
    display: block;
    margin-top: ${space.md};
    font-size: ${type.small};
    color: ${text.muted};
  }
  svg {
    width: 100%;
    height: auto;
    justify-self: center;
  }
  @media (min-width: ${breakpoint.tablet}) {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    padding-block: ${space.xxl} ${space.section};
    div div {
      max-width: max-content;
    }
  }
  @media (min-width: ${breakpoint.desktop}) {
    grid-template-columns: minmax(0, 1.13fr) minmax(0, 1fr);
    h1 {
      font-size: ${type.display};
    }
    a {
      flex-grow: 0;
    }
  }
`;

export const Section = styled.section`
  ${frame}
  padding-block:${space.xxl};
  h2,
  h3 {
    margin: 0;
    color: ${text.heading};
    line-height: ${type.tight};
  }
  h2 {
    font-size: ${type.title};
    scroll-margin-top: ${space.md};
  }
  h3 {
    font-size: ${type.subtitle};
  }
  p {
    margin: ${space.xs} 0 0;
  }
  @media (min-width: ${breakpoint.desktop}) {
    padding-block: ${space.section};
    h2 {
      font-size: ${type.headline};
    }
  }
`;

const columns = css`
  display: grid;
  gap: ${space.lg};
  margin-top: ${space.xl};
  @media (min-width: ${breakpoint.tablet}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  @media (min-width: ${breakpoint.desktop}) {
    gap: ${space.section};
  }
`;

export const Principles = styled.div`
  background: ${subtle};
  section > p {
    font-size: ${type.lead};
    max-width: 58ch;
  }
  section > div {
    ${columns}
  }
  svg {
    display: block;
    color: ${text.accent};
    margin-bottom: ${space.sm};
  }
`;

export const Steps = styled.ol`
  ${columns}
  padding:0;
  margin-bottom: 0;
  list-style-position: inside;
  li::marker {
    color: ${text.accent};
    font-size: ${type.title};
    font-weight: ${type.bold};
  }
  h3 {
    margin: ${space.xxs} 0 ${space.xs};
  }
`;

export const Questions = styled(Section)`
  display: grid;
  gap: ${space.md};
  border-top: ${space.hairline} solid ${divider};
  @media (min-width: ${breakpoint.desktop}) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
  }
`;
