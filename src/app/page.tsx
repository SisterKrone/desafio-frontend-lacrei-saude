import type { Metadata } from "next";
import { Button } from "../components/button";
import { Accordion } from "../components/accordion";
import {
  Welcome,
  MissionLink,
  Section,
  Principles,
  Steps,
  Questions,
} from "./welcome";
import { Consultation } from "./consultation";

export const metadata: Metadata = {
  title: "Início | Desafio Lacrei Saúde",
};

const principles = [
  {
    title: "Acolhimento",
    description:
      "Ter espaço para falar sobre sua saúde e contar o que você precisa, no seu tempo.",
    icon: "M16 27C13 24 3 18 3 11a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 7-10 13-13 16ZM10 15h3l2-4 3 8 2-4h3",
  },
  {
    title: "Segurança",
    description:
      "Saber o que esperar do atendimento e escolher com quem compartilhar sua história.",
    icon: "M16 2Q10 6 4 7v8Q5 25 16 30Q27 25 28 15V7Q22 6 16 2ZM10 15l4 4 8-8",
  },
  {
    title: "Respeito",
    description:
      "Ouvir seu nome e seus pronomes e ter sua identidade reconhecida em cada conversa.",
    icon: "M3 12a9 9 0 0 1 18 0 9 9 0 0 1-9 9l-4-1-5 2 1-6Z M23 12a9 9 0 0 1 5 13l1 5-6-2q-7 2-11-4 M8 12h8 M12 8v8",
  },
];

const questions = [
  {
    question: "Para quem é a Lacrei Saúde?",
    answer:
      "A Lacrei Saúde aproxima pessoas LGBTQIAPN+ de profissionais que respeitam a diversidade de identidades de gênero e orientações sexuais.",
  },
  {
    question: "Preciso criar uma conta?",
    answer:
      "Você pode fazer a busca sem cadastro. O que você digita fica apenas no seu navegador durante a consulta à lista.",
  },
  {
    question: "Como encontro atendimento online?",
    answer:
      "Na busca, escolha Online no filtro de modalidade. Você também pode selecionar uma especialidade para refinar os resultados.",
  },
  {
    question: "Posso marcar uma consulta?",
    answer:
      "Não. Os perfis são fictícios e os horários são ilustrativos. Esta demonstração termina na consulta aos detalhes de cada perfil.",
  },
];

export default function Home() {
  return (
    <>
      <Welcome aria-labelledby="boas-vindas">
        <div>
          <h1 id="boas-vindas">
            Cuidado que respeita <span>quem você é.</span>
          </h1>
          <p>
            Encontre profissionais de saúde que acolhem a comunidade LGBTQIAPN+
            e respeitam sua identidade.
          </p>
          <div>
            <Button href="/atendimento">Buscar atendimento</Button>
            <MissionLink />
          </div>
          <small>Demonstração não oficial com perfis fictícios.</small>
        </div>
        <Consultation />
      </Welcome>
      <Principles>
        <Section id="missao" aria-labelledby="titulo-missao">
          <h2 id="titulo-missao" tabIndex={-1}>
            Nossa missão
          </h2>
          <p>
            A Lacrei Saúde quer tornar o acesso à saúde mais inclusivo para
            pessoas LGBTQIAPN+.
          </p>
          <div>
            {principles.map(({ title, description, icon }) => (
              <div key={title}>
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <path
                    d={icon}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </Section>
      </Principles>
      <Section>
        <h2 id="passos">Como buscar atendimento</h2>
        <Steps aria-labelledby="passos">
          <li>
            <h3>Faça uma busca</h3>Digite o nome de um profissional ou uma
            especialidade, como Psicologia.
          </li>
          <li>
            <h3>Filtre os resultados</h3>Combine a especialidade com a
            modalidade que você prefere, presencial ou online.
          </li>
          <li>
            <h3>Confira os detalhes</h3>Abra o perfil para conhecer as formas de
            atendimento e os horários de exemplo.
          </li>
        </Steps>
      </Section>
      <Questions>
        <h2>Perguntas frequentes</h2>
        <div>
          <Accordion items={questions} />
        </div>
      </Questions>
    </>
  );
}
