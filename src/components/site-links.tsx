"use client";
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

// TODO: substituir o texto pela marca oficial quando os arquivos forem disponibilizados.
const Wordmark = styled(SiteLink)`
  font-size: ${({ theme }) => theme.type.subtitle};
  line-height: ${({ theme }) => theme.type.tight};
`;

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Wordmark href="/" onClick={onClick}>
      Lacrei Saúde
    </Wordmark>
  );
}
