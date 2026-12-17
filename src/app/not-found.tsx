import type { Metadata } from "next";
import { Button } from "../components/button";
import { Message } from "./message";

export const metadata: Metadata = {
  title: "Página não encontrada | Desafio Lacrei Saúde",
};

export default function NotFound() {
  return (
    <Message>
      <h1>Página não encontrada</h1>
      <p>Confira o endereço ou volte ao início para encontrar atendimento.</p>
      <Button href="/">Voltar ao início</Button>
    </Message>
  );
}
