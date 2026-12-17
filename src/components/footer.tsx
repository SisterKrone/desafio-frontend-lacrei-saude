"use client";
import styled from "styled-components";
import { Brand, frame, routes, SiteLink } from "./site-links";

const Base = styled.footer`
  ${frame}
  border-top:thin solid ${({ theme }) => theme.divider};
  padding-block: ${({ theme }) => theme.space.md};
  display: grid;
  gap: ${({ theme }) => theme.space.md};
  p {
    margin: 0;
  }
  nav {
    display: grid;
    justify-items: start;
    gap: ${({ theme }) => theme.space.xxs};
  }
  small {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: ${({ theme }) => theme.space.xxs};
    color: ${({ theme }) => theme.text.muted};
    font-size: ${({ theme }) => theme.type.small};
    border-top: thin solid ${({ theme }) => theme.divider};
    padding-top: ${({ theme }) => theme.space.md};
    grid-column: 1/-1;
  }
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) {
    grid-template-columns: minmax(0, 1fr) auto;
    p {
      max-width: 48ch;
    }
  }
`;

export function Footer() {
  return (
    <Base>
      <div>
        <Brand />
        <p>
          A Lacrei Saúde aproxima a comunidade LGBTQIAPN+ de profissionais de
          saúde que acolhem e respeitam cada identidade.
        </p>
      </div>
      <nav aria-label="Rodapé">
        {routes.map(({ href, label }) => (
          <SiteLink key={href} href={href}>
            {label}
          </SiteLink>
        ))}
      </nav>
      <small>
        <span>© {new Date().getFullYear()} · Desafio Lacrei Saúde</span>
        <span>Demonstração não oficial. Perfis e horários fictícios.</span>
      </small>
    </Base>
  );
}
