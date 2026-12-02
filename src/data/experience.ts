import { tr, type Locale, type Localized } from "@/i18n/locales";

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  /** Emprego atual: destaca o checkpoint e o selo "Missão ativa". */
  current?: boolean;
  bullets: { text: string; highlight?: string }[];
  stack?: string[];
};

type ExperienceData = Omit<ExperienceItem, "role" | "period" | "bullets" | "stack"> & {
  role: Localized;
  period: Localized;
  stack?: (string | Localized)[];
  bullets: { text: Localized; highlight?: string | Localized }[];
};

export const experience: ExperienceData[] = [
  {
    role: {
      pt: "Estagiário em Desenvolvimento de Software Java — Cancelamento",
      en: "Java Software Development Intern — Cancellations",
    },
    company: "Cielo",
    period: { pt: "Set/2026 — Nov/2026", en: "Sep 2026 — Nov 2026" },
    bullets: [
      {
        text: {
          pt: "Mantive o código do projeto de cancelamento em Java 21 e 25 com Spring Boot: revisão de código, remoção de classes sem uso e atualização de dependências.",
          en: "Maintained the cancellations project code in Java 21 and 25 with Spring Boot: code reviews, removal of unused classes and dependency updates.",
        },
        highlight: "Java 21 · 25",
      },
      {
        text: {
          pt: "Escrevi testes unitários com Mockito no padrão AAA e apliquei SOLID nas refatorações.",
          en: "Wrote unit tests with Mockito following the AAA pattern and applied SOLID in refactorings.",
        },
      },
      {
        text: {
          pt: "Trabalhei no back-end de uma API REST bancária sobre Oracle, cobrindo o fluxo completo do dinheiro.",
          en: "Worked on the back end of a banking REST API on Oracle, covering the full flow of money.",
        },
      },
    ],
    stack: ["Java", "Spring Boot", "Mockito", "Oracle", { pt: "APIs REST", en: "REST APIs" }, "Angular"],
  },
  {
    role: { pt: "Estagiário — Intercâmbio e Fee", en: "Intern — Interchange & Fees" },
    company: "Cielo",
    period: { pt: "Nov/2025 — Ago/2026", en: "Nov 2025 — Aug 2026" },
    bullets: [
      {
        text: {
          pt: "Construí o Guru, agente de IA em Copilot Studio integrado ao Teams e ao SharePoint, em produção no time.",
          en: "Built Guru, an AI agent in Copilot Studio integrated with Teams and SharePoint, in production on the team.",
        },
        highlight: { pt: "Agente de IA", en: "AI agent" },
      },
      {
        text: {
          pt: "Criei um serviço em Python que consulta CNPJs inativos por API e alimenta o motor do MCC Fit.",
          en: "Built a Python service that checks inactive company IDs (CNPJ) through an API and feeds the MCC Fit engine.",
        },
      },
      {
        text: {
          pt: "Automatizei em Python a produção de materiais para a ABECS.",
          en: "Automated the production of materials for ABECS with Python.",
        },
        highlight: { pt: "-40% tempo", en: "-40% time" },
      },
      {
        text: {
          pt: "Escrevi a consulta SQL que mapeou lacunas entre subadquirentes e levou à recuperação de valores.",
          en: "Wrote the SQL query that mapped gaps between sub-acquirers and led to recovered amounts.",
        },
      },
    ],
    stack: ["Python", "Copilot Studio", "SQL", "AWS"],
  },
  {
    role: { pt: "Estagiário — Relacionamento com Bandeiras", en: "Intern — Card Network Relations" },
    company: "Cielo",
    period: { pt: "Nov/2024 — Nov/2025", en: "Nov 2024 — Nov 2025" },
    bullets: [
      {
        text: {
          pt: "Construí os dashboards da área, que até então não tinha nenhum: os KPIs do time num lugar só, usados para apoiar as decisões.",
          en: "Built the team's dashboards, which it didn't have before: the team's KPIs in one place, used to support decisions.",
        },
      },
      {
        text: {
          pt: "Criei um bot em Power Automate integrado ao Outlook que acabou com a distribuição manual de boletins.",
          en: "Built a Power Automate bot integrated with Outlook that ended the manual distribution of newsletters.",
        },
        highlight: { pt: "-10h/semana", en: "-10h/week" },
      },
      {
        text: {
          pt: "Troquei 2 processos obsoletos por soluções low-code.",
          en: "Replaced 2 outdated processes with low-code solutions.",
        },
        highlight: { pt: "-25% tempo", en: "-25% time" },
      },
    ],
    stack: ["Power Automate", "Low-code"],
  },
  {
    role: { pt: "Jovem Aprendiz — Talent Acquisition", en: "Apprentice — Talent Acquisition" },
    company: "Johnson & Johnson",
    period: { pt: "Set/2023 — Out/2024", en: "Sep 2023 — Oct 2024" },
    bullets: [
      {
        text: {
          pt: "Apoiei de ponta a ponta o programa de estágio no ciclo que contratou 40 estagiários.",
          en: "Supported the internship program end to end in the cycle that hired 40 interns.",
        },
        highlight: { pt: "40 contratados", en: "40 hires" },
      },
      {
        text: {
          pt: "Automatizei planilhas e processos manuais no Excel.",
          en: "Automated spreadsheets and manual processes in Excel.",
        },
        highlight: { pt: "-50% tempo", en: "-50% time" },
      },
    ],
  },
];

export function getExperience(locale: Locale): ExperienceItem[] {
  return experience.map((job) => ({
    ...job,
    role: tr(job.role, locale),
    period: tr(job.period, locale),
    stack: job.stack?.map((item) => tr(item, locale)),
    bullets: job.bullets.map((b) => ({
      text: tr(b.text, locale),
      highlight: b.highlight && tr(b.highlight, locale),
    })),
  }));
}
