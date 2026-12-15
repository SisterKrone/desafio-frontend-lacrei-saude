import type { Metadata } from "next";
import { Welcome } from "./welcome";

export const metadata: Metadata = {
  title: "Início | Desafio Lacrei Saúde",
};

export default function Home() {
  return (
    <Welcome id="conteudo">
      <div>
        <p>Lacrei Saúde</p>
        <h1>Cuidado e respeito por quem você é.</h1>
        <p>Toda pessoa merece se sentir segura ao buscar atendimento.</p>
      </div>
      <svg viewBox="0 0 320 300" aria-hidden="true" focusable="false">
        <circle cx="160" cy="150" r="140" fill="currentColor" />
        <g className="embrace">
          <circle cx="108" cy="100" r="32" />
          <path d="M41 217Q46 137 105 137C155 137 151 210 224 187Q198 246 126 255Q68 252 41 217Z" />
        </g>
        <g className="companion">
          <circle cx="209" cy="86" r="35" />
          <path d="M167 169C191 101 266 112 279 201Q254 255 177 272Q144 277 119 264C203 262 238 194 228 175Q197 193 167 169Z" />
        </g>
        <path
          className="heart"
          d="M151 131C102 96 142 78 151 98C162 78 199 96 151 131Z"
        />
      </svg>
      <p>Projeto de demonstração não oficial em desenvolvimento.</p>
    </Welcome>
  );
}
