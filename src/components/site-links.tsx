"use client";
import Image from "next/image";
import Link from "next/link";
import styled, { css } from "styled-components";

export const routes = [
  { href: "/", label: "Início" },
  { href: "/atendimento", label: "Buscar atendimento" },
];

export const frame = css`
  width: calc(100% - 2 * ${({ theme }) => theme.space.md});
  max-width: ${({ theme }) => theme.size.container};
  margin-inline: auto;
`;

export const SiteLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-width: ${({ theme }) => theme.size.target};
  min-height: ${({ theme }) => theme.size.target};
  color: ${({ theme }) => theme.text.accent};
  font-weight: ${({ theme }) => theme.type.bold};
  text-decoration: none;
  text-underline-offset: ${({ theme }) => theme.space.tiny};
  &:hover,
  &[aria-current] {
    color: ${({ theme }) => theme.text.strong};
    text-decoration: underline;
    text-decoration-thickness: ${({ theme }) => theme.space.hairline};
  }
`;

const Wordmark = styled(SiteLink)`
  gap: ${({ theme }) => theme.space.xxs};
  font-size: ${({ theme }) => theme.type.lead};
  line-height: ${({ theme }) => theme.type.tight};
  img {
    width: ${({ theme }) => theme.space.lg};
    height: auto;
  }
  header & img {
    display: none;
  }
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) {
    font-size: ${({ theme }) => theme.type.subtitle};
    header & img {
      display: block;
    }
  }
  @media (min-width: ${({ theme }) => theme.breakpoint.desktop}) {
    footer & span span {
      display: block;
    }
    footer & img {
      width: ${({ theme }) => theme.space.section};
    }
  }
`;

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Wordmark href="/" onClick={onClick}>
      <Image src="/favicon.ico" alt="" width={100} height={81} unoptimized />
      <span>
        Lacrei <span>Saúde</span>
      </span>
    </Wordmark>
  );
}
