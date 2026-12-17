"use client";

import styled from "styled-components";
import { frame } from "../components/site-links";

export const Message = styled.div`
  ${frame}
  display:grid;
  justify-items: start;
  gap: ${({ theme }) => theme.space.md};
  padding-block: ${({ theme }) => theme.space.section};
  h1,
  p {
    margin: 0;
  }
  h1 {
    color: ${({ theme }) => theme.text.heading};
    line-height: ${({ theme }) => theme.type.tight};
    font-size: ${({ theme }) => theme.type.title};
  }
`;
