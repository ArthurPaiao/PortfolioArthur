import { tr, type Locale, type Localized } from "@/i18n/locales";

export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  result?: string;
  status?: string;
  /** Passo a passo curto de como o projeto funciona, mostrado como um mini estudo de caso. */
  steps?: string[];
  icon: "heart-pulse" | "bot" | "layout" | "landmark" | "shopping-cart" | "dumbbell" | "search" | "server";
  githubUrl?: string;
  demoUrl?: string;
  /** Screenshot em /public (ex.: "/projects/srm.png"). Sem imagem, o card mostra uma prévia ilustrativa. */
  image?: string;
  /** Layout da prévia ilustrativa usada quando não há imagem. */
  preview: "list" | "dashboard" | "chat" | "site" | "map";
  /** Ocupa duas colunas no bento grid. A ordem do array define o encaixe das linhas. */
  featured?: boolean;
};

// Campos de texto aceitam uma versão por idioma; o resto é comum aos dois
type ProjectData = Omit<Project, "title" | "description" | "stack" | "result" | "status" | "steps"> & {
  title: string | Localized;
  description: Localized;
  stack: string[] | Localized<string[]>;
  result?: Localized;
  status?: Localized;
  steps?: Localized<string[]>;
};

// A ordem define o encaixe do bento grid (3 colunas): cada card largo (featured) vem seguido de um card simples.
export const projects: ProjectData[] = [
  {
    slug: "agente-atendimento",
    title: { pt: "Agente de Atendimento com Tool Calling", en: "Customer Service Agent with Tool Calling" },
    description: {
      pt: "Agente de IA para uma loja de instrumentos musicais, feito em Python puro, sem framework de agentes, para o case de AI Engineer da Artefact. O modelo decide sozinho quando consultar produtos, pedidos ou o manual de políticas, e as regras de preço, frete e devolução ficam em código testado, não no prompt.",
      en: "AI agent for a musical instrument store, built in plain Python with no agent framework, for Artefact's AI Engineer case. The model decides on its own when to look up products, orders or the policy manual, and the pricing, shipping and return rules live in tested code, not in the prompt.",
    },
    steps: {
      pt: [
        "Lê a pergunta do cliente e escolhe entre 7 ferramentas",
        "Busca no manual de políticas com BM25",
        "Confere a identidade antes de mostrar um pedido",
        "Responde com o dado da ferramenta ou passa para um humano",
      ],
      en: [
        "Reads the customer's question and picks one of 7 tools",
        "Searches the policy manual with BM25",
        "Checks identity before showing an order",
        "Answers with the tool's data or hands off to a human",
      ],
    },
    stack: ["Python", "LLM", "Tool calling", "Gemini API", "BM25", "pytest"],
    result: { pt: "141 testes automatizados, sem rede", en: "141 automated tests, no network needed" },
    icon: "bot",
    preview: "chat",
    githubUrl: "https://github.com/ArthurPaiao/Desafio_tecnico_Artefact",
    featured: true,
  },
  {
    slug: "forja",
    title: "Forja",
    description: {
      pt: "App web instalável para registrar treino, dieta e medidas em ciclos de 12 semanas, com contas e dados salvos na nuvem. Uso no dia a dia, no celular.",
      en: "Installable web app to log workouts, diet and body measurements in 12-week cycles, with accounts and data saved in the cloud. I use it every day on my phone.",
    },
    stack: ["JavaScript", "PWA", "HTML/CSS", "Vercel"],
    status: { pt: "No ar", en: "Live" },
    icon: "dumbbell",
    preview: "site",
    image: "/projects/forja.png",
    demoUrl: "https://meu-forja.vercel.app",
  },
  {
    slug: "srm-credit-engine",
    title: { pt: "SRM Credit Engine — Desafio Técnico", en: "SRM Credit Engine — Technical Challenge" },
    description: {
      pt: "Sistema full stack de precificação e liquidação de recebíveis para um FIDC, em BRL e USD, com precisão decimal e liquidação idempotente. API REST em Spring Boot com PostgreSQL e Flyway, motor de cálculo com Strategy, controle de concorrência com locks transacionais, importação CSV, liquidação em lote e front-end em React + TypeScript + Material UI.",
      en: "Full stack system for pricing and settling receivables for a FIDC (a Brazilian receivables fund), in BRL and USD, with decimal precision and idempotent settlement. Spring Boot REST API with PostgreSQL and Flyway, a pricing engine built on the Strategy pattern, concurrency control with transactional locks, CSV import, batch settlement and a React + TypeScript + Material UI front end.",
    },
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "React", "TypeScript", "Material UI", "Docker", "Testcontainers"],
    result: {
      pt: "152 testes automatizados (120 back-end + 32 front-end)",
      en: "152 automated tests (120 back end + 32 front end)",
    },
    icon: "landmark",
    preview: "dashboard",
    githubUrl: "https://github.com/ArthurPaiao/Desafio_tecnico_SRM",
    featured: true,
  },
  {
    slug: "carteira-apostas",
    title: { pt: "Processador de Apostas — Desafio Técnico", en: "Wagering Processor — Technical Challenge" },
    description: {
      pt: "Serviço de carteira que recebe operações de provedores de jogos por HTTP e por fila SQS e mantém saldo, ledger imutável e idempotência mesmo com mensagens duplicadas, fora de ordem ou em várias instâncias.",
      en: "Wallet service that receives game provider operations over HTTP and an SQS queue and keeps the balance, an immutable ledger and idempotency even with duplicated, out-of-order messages or several instances.",
    },
    stack: ["TypeScript", "NestJS", "Bun", "PostgreSQL", "AWS SQS", "Zod"],
    result: { pt: "255 testes (unidade + integração)", en: "255 tests (unit + integration)" },
    icon: "server",
    preview: "dashboard",
    githubUrl: "https://github.com/ArthurPaiao/JungleGaming_Desafio_Backend",
  },
  {
    slug: "comparador-supermercados",
    title: { pt: "Comparador de Preços de Supermercados", en: "Supermarket Price Comparator" },
    description: {
      pt: "Plataforma que encontra o menor preço entre ofertas verificadas de supermercados em Mogi das Cruzes, por localização e raio de busca. Monorepo TypeScript com API em Fastify, contratos validados com Zod, coletores de dados com proteção contra SSRF, regras de negócio puras (dinheiro em centavos, GTIN, unidades, ranking) e PostgreSQL com migrações versionadas.",
      en: "Platform that finds the lowest price among verified supermarket offers in Mogi das Cruzes, by location and search radius. TypeScript monorepo with a Fastify API, Zod-validated contracts, data collectors with SSRF protection, pure business rules (money in cents, GTIN, units, ranking) and PostgreSQL with versioned migrations.",
    },
    stack: ["TypeScript", "Node.js", "Fastify", "React", "PostgreSQL", "Zod", "Vitest", "Docker"],
    result: {
      pt: "164 testes automatizados (unidade e integração)",
      en: "164 automated tests (unit and integration)",
    },
    status: { pt: "MVP local", en: "Local MVP" },
    icon: "shopping-cart",
    preview: "list",
    featured: true,
  },
  {
    slug: "jobhunter",
    title: "Jobhunter",
    description: {
      pt: "Agentes que buscam vagas júnior em vários sites, acompanham as candidaturas pelo Gmail e avisam pelo Telegram. Rodam sozinhos no GitHub Actions, com dados no Supabase e dashboard na Vercel.",
      en: "Agents that search several job sites for junior roles, track applications through Gmail and send alerts on Telegram. They run on their own in GitHub Actions, with data in Supabase and a dashboard on Vercel.",
    },
    stack: {
      pt: ["Python", "Agentes de IA", "GitHub Actions", "Supabase", "Telegram API"],
      en: ["Python", "AI agents", "GitHub Actions", "Supabase", "Telegram API"],
    },
    status: { pt: "Em uso", en: "In use" },
    icon: "search",
    preview: "dashboard",
  },
  {
    slug: "portfolio",
    title: { pt: "Portfólio Pessoal", en: "Personal Portfolio" },
    description: {
      pt: "Este site: Next.js (App Router) e TypeScript, em português e inglês, com componentes orientados a dados, tema dia e noite em pixel art, animações com Framer Motion e formulário de contato.",
      en: "This site: Next.js (App Router) and TypeScript, in Portuguese and English, with data-driven components, a pixel art day and night theme, Framer Motion animations and a contact form.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    icon: "layout",
    preview: "site",
    githubUrl: "https://github.com/ArthurPaiao/PortfolioArthur",
    demoUrl: "https://arthurpaiao-dev.vercel.app",
  },
  {
    slug: "fila-triagem-hospitalar",
    title: { pt: "CareCheck — Triagem Hospitalar", en: "CareCheck — Hospital Triage" },
    description: {
      pt: "Aplicação em Java para gerenciar filas de triagem e reduzir o tempo de espera, modelada com orientação a objetos e estruturas de dados.",
      en: "Java application that manages triage queues to cut waiting times, modeled with object-oriented programming and data structures.",
    },
    stack: {
      pt: ["Java", "POO", "Estruturas de Dados"],
      en: ["Java", "OOP", "Data Structures"],
    },
    icon: "heart-pulse",
    preview: "list",
    githubUrl: "https://github.com/ArthurPaiao/CareCheck-Project",
  },
];

export function getProjects(locale: Locale): Project[] {
  return projects.map((proj) => ({
    ...proj,
    title: tr(proj.title, locale),
    description: tr(proj.description, locale),
    stack: tr(proj.stack, locale),
    result: proj.result && tr(proj.result, locale),
    status: proj.status && tr(proj.status, locale),
    steps: proj.steps && tr(proj.steps, locale),
  }));
}
