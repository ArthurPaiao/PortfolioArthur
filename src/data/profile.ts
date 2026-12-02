import { tr, type Locale } from "@/i18n/locales";
import { projects } from "./projects";

// Dados que não mudam com o idioma (links, nome, URL do site)
export const profile = {
  name: "Arthur Gomes Paião",
  email: "paiao2057@gmail.com",
  github: "https://github.com/ArthurPaiao",
  linkedin: "https://www.linkedin.com/in/arthurpaiao/",
  siteUrl: "https://arthurpaiao-dev.vercel.app",
  // Coloque a foto em /public (ex.: /public/profile.jpg) e troque null pelo caminho "/profile.jpg"
  photo: null as string | null,
};

const languages = [
  { name: { pt: "Português", en: "Portuguese" }, level: { pt: "Nativo", en: "Native" } },
  { name: { pt: "Espanhol", en: "Spanish" }, level: { pt: "Avançado", en: "Advanced" } },
  { name: { pt: "Inglês", en: "English" }, level: { pt: "Avançado", en: "Advanced" } },
];

const localized = {
  role: { pt: "AI Engineer e Desenvolvedor Full Stack", en: "AI Engineer and Full Stack Developer" },
  currentPosition: {
    pt: "Aberto a vagas de AI Engineer e Full Stack",
    en: "Open to AI Engineer and Full Stack roles",
  },
  location: { pt: "São Paulo, SP", en: "São Paulo, Brazil" },
  summary: {
    pt: "Construo agentes de IA que usam ferramentas de verdade e o software full stack em volta deles: Python e LLMs nos agentes, Java com Spring Boot no back-end e React com TypeScript no front. Me formo em Engenharia de Software em dezembro de 2026.",
    en: "I build AI agents that use real tools, and the full stack software around them: Python and LLMs for the agents, Java with Spring Boot on the back end and React with TypeScript on the front end. I graduate in Software Engineering in December 2026.",
  },
  about: {
    pt: [
      "Estou no último ano de Engenharia de Software na São Judas e passei dois anos na Cielo, empresa de meios de pagamento. No último trecho, de setembro a novembro de 2026, fui estagiário de desenvolvimento no time do projeto de cancelamento: Java 21 e 25 com Spring Boot, testes com Mockito, banco Oracle e revisão de código dos colegas.",
      "Antes disso, no time de Intercâmbio e Fee, construí o Guru, um agente de IA em Copilot Studio que o time usa no Teams, e serviços em Python que tiravam trabalho manual da equipe. Foi ali que peguei gosto por IA que dá para auditar: a regra de negócio fica em código testado, o modelo decide quando chamar cada ferramenta e toda decisão aparece no histórico.",
    ],
    en: [
      "I'm in my final year of Software Engineering at São Judas, and I spent two years at Cielo, a Brazilian payments company. In the last stretch, from September to November 2026, I was a software development intern on the cancellations project team: Java 21 and 25 with Spring Boot, Mockito tests, an Oracle database and code reviews for my teammates.",
      "Before that, on the Interchange & Fees team, I built Guru, an AI agent in Copilot Studio that the team uses in Teams, plus Python services that took manual work off the team. That's where I got hooked on AI you can audit: business rules live in tested code, the model decides when to call each tool, and every decision shows up in the history.",
    ],
  },
  education: {
    course: { pt: "Bacharelado em Engenharia de Software", en: "Bachelor's in Software Engineering" },
    school: "Universidade São Judas Tadeu (USJT)",
    period: { pt: "2023 — Dez/2026 (previsto)", en: "2023 — Dec 2026 (expected)" },
  },
  statLabels: {
    experience: { pt: "Anos em pagamentos", en: "Years in payments" },
    agentTests: { pt: "Testes no agente de IA", en: "Tests in the AI agent" },
    languages: { pt: "Idiomas", en: "Languages" },
    projects: { pt: "Projetos", en: "Projects" },
  },
};

export function getProfile(locale: Locale) {
  const langs = languages.map((lang) => ({ name: tr(lang.name, locale), level: tr(lang.level, locale) }));
  const label = (key: keyof typeof localized.statLabels) => tr(localized.statLabels[key], locale);

  return {
    ...profile,
    role: tr(localized.role, locale),
    currentPosition: tr(localized.currentPosition, locale),
    location: tr(localized.location, locale),
    summary: tr(localized.summary, locale),
    about: tr(localized.about, locale),
    education: {
      course: tr(localized.education.course, locale),
      school: localized.education.school,
      period: tr(localized.education.period, locale),
    },
    languages: langs,
    lookingFor: ["AI Engineer", "Full Stack", "Back-end"],
    // Contagens derivadas das listas para não saírem de sincronia com o conteúdo
    stats: [
      { value: "2+", label: label("experience") },
      { value: "141", label: label("agentTests") },
      {
        value: String(langs.length),
        label: label("languages"),
        detail: langs.map((lang) => `${lang.name} (${lang.level.toLowerCase()})`).join(", "),
      },
      { value: String(projects.length), label: label("projects") },
    ] as { value: string; label: string; detail?: string }[],
  };
}
