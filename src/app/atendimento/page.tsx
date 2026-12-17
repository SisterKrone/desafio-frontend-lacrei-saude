import type { Metadata } from "next";
import { ProfessionalSearch } from "./professional-search";

export const metadata: Metadata = {
  title: "Buscar atendimento | Desafio Lacrei Saúde",
};

export default function Attendance() {
  return <ProfessionalSearch />;
}
