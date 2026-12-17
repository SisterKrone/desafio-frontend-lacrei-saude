"use client";
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styled from "styled-components";
import { Brand, frame, routes, SiteLink } from "./site-links";

const Banner = styled.header`
  background: linear-gradient(
    ${({ theme }) => theme.subtle},
    ${({ theme }) => theme.surface}
  );
`;
const Bar = styled.div`
  ${frame}
  display:grid;
  align-items: center;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: ${({ theme }) => theme.space.xxs};
  padding-block: ${({ theme }) => theme.space.md};
  > a {
    justify-self: start;
  }
`;
const Skip = styled.a`
  position: absolute;
  inset: ${({ theme }) => theme.space.xxs} auto auto
    ${({ theme }) => theme.space.xxs};
  padding: ${({ theme }) => theme.space.xs};
  color: ${({ theme }) => theme.text.strong};
  background: ${({ theme }) => theme.surface};
  &:not(:focus) {
    clip-path: inset(50%);
    pointer-events: none;
  }
`;
const Toggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space.xxs};
  min-height: ${({ theme }) => theme.size.control};
  padding-inline: ${({ theme }) => theme.space.xs};
  border: ${({ theme }) => theme.space.hairline} solid;
  border-radius: ${({ theme }) => theme.radius.button};
  color: ${({ theme }) => theme.text.accent};
  background: ${({ theme }) => theme.surface};
  font: inherit;
  font-weight: ${({ theme }) => theme.type.bold};
  cursor: pointer;
  &:hover,
  &[aria-expanded="true"] {
    background: ${({ theme }) => theme.soft};
    color: ${({ theme }) => theme.text.strong};
  }
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) {
    display: none;
  }
`;
const Navigation = styled.nav<{ $open: boolean }>`
  grid-column: 1/-1;
  display: ${({ $open }) => ($open ? "flex" : "none")};
  flex-direction: column;
  align-items: flex-start;
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) {
    display: flex;
    grid-column: 2;
    align-items: center;
    flex-direction: row;
    gap: ${({ theme }) => theme.space.md};
    min-height: ${({ theme }) => theme.size.control};
  }
`;

function HeaderBar({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  return (
    <Banner
      onBlur={({ currentTarget, relatedTarget }) => {
        if (relatedTarget && !currentTarget.contains(relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          close();
          const button = trigger.current;
          if (button && getComputedStyle(button).display !== "none")
            button.focus();
        }
      }}
    >
      <Skip href="#conteudo" onClick={close}>
        Pular para o conteúdo
      </Skip>
      <Bar>
        <Brand onClick={close} />
        <Toggle
          ref={trigger}
          type="button"
          aria-expanded={open}
          aria-controls="principal"
          onClick={() => setOpen(!open)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path
              d={open ? "M4 4l12 12M4 16L16 4" : "M2 4h16M2 10h16M2 16h16"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Menu
        </Toggle>
        <Navigation id="principal" aria-label="Principal" $open={open}>
          {routes.map(({ href, label }) => (
            <SiteLink
              key={href}
              href={href}
              onClick={close}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </SiteLink>
          ))}
        </Navigation>
      </Bar>
    </Banner>
  );
}
export function Header() {
  const pathname = usePathname();
  return <HeaderBar key={pathname} pathname={pathname} />;
}
