import { tr, type Locale, type Localized } from "@/i18n/locales";

// Perguntas do agente do topo. As respostas são escritas à mão a partir dos dados do próprio site
// (experience.ts, projects.ts, skills.ts); se algo mudar lá, atualize aqui também.
type QuestionData = {
  id: string;
  question: Localized;
  tool: string;
  answer: Localized;
  /** id da seção para onde o agente leva quem clicar em "Ir para a seção" */
  section: string;
};

const questions: QuestionData[] = [
  {
    id: "now",
    question: { pt: "O que você faz hoje?", en: "What are you doing now?" },
    tool: 'get_experience({"latest": true})',
    answer: {
      pt: "Até novembro fui estagiário de desenvolvimento na Cielo, no back-end Java com Spring Boot. Termino Engenharia de Software em dezembro e procuro vaga de AI Engineer ou Full Stack.",
      en: "Until November I was a software development intern at Cielo, on the Java and Spring Boot back end. I graduate in Software Engineering in December and I'm looking for an AI Engineer or Full Stack role.",
    },
    section: "experiencia",
  },
  {
    id: "ai",
    question: { pt: "Mostra um projeto de IA", en: "Show me an AI project" },
    tool: 'search_projects({"topic": "ai"})',
    answer: {
      pt: "O agente de atendimento de uma loja de instrumentos, em Python puro. Ele escolhe entre 7 ferramentas para consultar produtos e pedidos, e as regras de preço ficam em código com 141 testes.",
      en: "A customer service agent for a musical instrument store, in plain Python. It picks one of 7 tools to look up products and orders, and the pricing rules live in code with 141 tests.",
    },
    section: "projetos",
  },
  {
    id: "stack",
    question: { pt: "Qual é a sua stack?", en: "What's your stack?" },
    tool: "get_skills()",
    answer: {
      pt: "Python e LLMs nos agentes, Java com Spring Boot no back-end, React e Next.js com TypeScript no front, e PostgreSQL com Docker por baixo.",
      en: "Python and LLMs for agents, Java with Spring Boot on the back end, React and Next.js with TypeScript on the front end, and PostgreSQL with Docker underneath.",
    },
    section: "competencias",
  },
  {
    id: "contact",
    question: { pt: "Como falo com você?", en: "How do I reach you?" },
    tool: "get_contact()",
    answer: {
      pt: "Pelo formulário no fim da página, por e-mail ou pelo LinkedIn. O currículo em PDF está no botão ao lado.",
      en: "Through the form at the bottom of the page, by email or on LinkedIn. My résumé PDF is on the button next to this.",
    },
    section: "contato",
  },
];

export type AgentQuestion = Omit<QuestionData, "question" | "answer"> & { question: string; answer: string };

export function getAgentQuestions(locale: Locale): AgentQuestion[] {
  return questions.map((q) => ({ ...q, question: tr(q.question, locale), answer: tr(q.answer, locale) }));
}
