"use client";
import { useId, useState } from "react";
import styled from "styled-components";

type Item = { question: string; answer: string };

const Entry = styled.div`
  border-bottom: ${({ theme }) => theme.space.hairline} solid
    ${({ theme }) => theme.divider};
  h3 {
    margin: 0;
  }
  button {
    width: 100%;
    min-height: ${({ theme }) => theme.size.target};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${({ theme }) => theme.space.sm};
    padding: ${({ theme }) => theme.space.md} 0;
    border: 0;
    background: transparent;
    text-align: left;
    color: ${({ theme }) => theme.text.heading};
    font: inherit;
    font-size: ${({ theme }) => theme.type.lead};
    cursor: pointer;
  }
  button:hover,
  button[aria-expanded="true"],
  svg {
    color: ${({ theme }) => theme.text.accent};
  }
  svg {
    flex: none;
  }
  p {
    margin: 0;
    padding-bottom: ${({ theme }) => theme.space.md};
  }
`;
function Question({ question, answer }: Item) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <Entry>
      <h3>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-controls={id}
          aria-expanded={open}
        >
          {question}
          <svg width="24" height="24" aria-hidden="true" viewBox="0 0 24 24">
            <path
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              d={open ? "M4 12h16" : "M4 12h16M12 4v16"}
            />
          </svg>
        </button>
      </h3>
      <p id={id} hidden={!open}>
        {answer}
      </p>
    </Entry>
  );
}
export function Accordion({ items }: { items: Item[] }) {
  return items.map((item) => <Question key={item.question} {...item} />);
}
