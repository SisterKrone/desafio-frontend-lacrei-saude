import { Message } from "../message";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buscar atendimento | Desafio Lacrei Saúde",
};

export default function Attendance() {
  return (
    <Message>
      <h1>Buscar atendimento</h1>
      <p>Profissionais fictícios, dados de demonstração.</p>
    </Message>
  );
}
