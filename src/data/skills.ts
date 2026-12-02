import { tr, type Locale, type Localized } from "@/i18n/locales";

export type SkillGroup = {
  title: string;
  icon: "bot" | "code" | "monitor" | "server" | "database" | "git-branch";
  items: string[];
};

export type SkillHighlight = {
  title: string;
  description: string;
  result: string;
  tags: string[];
  icon: "bot" | "server" | "monitor" | "flask";
};

// Nomes de tecnologia ficam iguais; só termos em português ganham tradução
type Item = string | Localized;

const skillGroupData: { title: string | Localized; icon: SkillGroup["icon"]; items: Item[] }[] = [
  {
    title: { pt: "IA & LLMs", en: "AI & LLMs" },
    icon: "bot",
    items: [
      "LLMs",
      "Tool calling",
      "RAG",
      { pt: "Agentes de IA", en: "AI agents" },
      { pt: "Engenharia de prompt", en: "Prompt engineering" },
      "Gemini API",
      "BM25",
      "Copilot Studio",
    ],
  },
  {
    title: { pt: "Linguagens", en: "Languages" },
    icon: "code",
    items: ["Python", "Java", "TypeScript", "JavaScript", "SQL"],
  },
  {
    title: "Front-end",
    icon: "monitor",
    items: ["React", "Next.js", "Angular", "Vite", "Material UI", "Tailwind CSS", "Framer Motion", "HTML", "CSS"],
  },
  {
    title: "Back-end",
    icon: "server",
    items: [
      "Spring Boot",
      "JPA/Hibernate",
      "Node.js",
      "NestJS",
      "Fastify",
      "Zod",
      { pt: "APIs REST", en: "REST APIs" },
      "JWT",
      "OAuth2",
    ],
  },
  {
    title: { pt: "Banco de Dados & Cloud", en: "Databases & Cloud" },
    icon: "database",
    items: ["PostgreSQL", "Oracle", "Supabase", "Flyway", "Docker", "AWS", "GitHub Actions", "Vercel"],
  },
  {
    title: { pt: "Engenharia & Práticas", en: "Engineering & Practices" },
    icon: "git-branch",
    items: [
      "Git/GitHub",
      "Code Review",
      { pt: "Refatoração", en: "Refactoring" },
      { pt: "Testes automatizados", en: "Automated testing" },
      "JUnit",
      "Mockito",
      "pytest",
      "Testcontainers",
      "Vitest",
      { pt: "POO", en: "OOP" },
      "Design Patterns",
      { pt: "Arquitetura de Software", en: "Software Architecture" },
      "Scrum",
    ],
  },
];

const skillHighlightData: (Omit<SkillHighlight, "title" | "description" | "result"> & {
  title: string | Localized;
  description: Localized;
  result: Localized;
})[] = [
  {
    title: { pt: "Agentes de IA", en: "AI Agents" },
    description: {
      pt: "Agentes que chamam ferramentas de verdade, com regra de negócio em código testado e busca em documentos para responder com fonte.",
      en: "Agents that call real tools, with business rules in tested code and document search so answers come with a source.",
    },
    result: {
      pt: "Guru: agente de IA que tirava dúvidas do time na Cielo",
      en: "Guru: an AI agent that answered a Cielo team's questions",
    },
    tags: ["Python", "LLMs", "Tool calling", "RAG"],
    icon: "bot",
  },
  {
    title: "Back-end & APIs",
    description: {
      pt: "APIs REST com Spring Boot e JPA, autenticação via JWT/OAuth2, filas e aplicações em contêiner com Docker.",
      en: "REST APIs with Spring Boot and JPA, JWT/OAuth2 authentication, queues and containerized applications with Docker.",
    },
    result: {
      pt: "Dois anos em pagamentos na Cielo",
      en: "Two years in payments at Cielo",
    },
    tags: ["Java", "Spring Boot", "Docker"],
    icon: "server",
  },
  {
    title: { pt: "Front-end Moderno", en: "Modern Front-end" },
    description: {
      pt: "Interfaces responsivas, acessíveis e animadas com React, Next.js, TypeScript e Tailwind CSS.",
      en: "Responsive, accessible and animated interfaces with React, Next.js, TypeScript and Tailwind CSS.",
    },
    result: { pt: "Este portfólio: Next.js 16 + TypeScript", en: "This portfolio: Next.js 16 + TypeScript" },
    tags: ["React", "Next.js", "TypeScript"],
    icon: "monitor",
  },
  {
    title: { pt: "Testes & Qualidade", en: "Testing & Quality" },
    description: {
      pt: "Testes de unidade e integração desde o começo, revisão de código e refatoração com SOLID.",
      en: "Unit and integration tests from day one, code review and refactoring with SOLID.",
    },
    result: {
      pt: "164 testes no comparador de preços",
      en: "164 tests in the price comparator",
    },
    tags: ["JUnit", "Mockito", "Vitest"],
    icon: "flask",
  },
];

export function getSkillGroups(locale: Locale): SkillGroup[] {
  return skillGroupData.map((group) => ({
    ...group,
    title: tr(group.title, locale),
    items: group.items.map((item) => tr(item, locale)),
  }));
}

export function getSkillHighlights(locale: Locale): SkillHighlight[] {
  return skillHighlightData.map((skill) => ({
    ...skill,
    title: tr(skill.title, locale),
    description: tr(skill.description, locale),
    result: tr(skill.result, locale),
  }));
}
