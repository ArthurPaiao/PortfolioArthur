// Textos da interface (títulos de seção, botões, rótulos). O conteúdo em si fica em src/data.
import type { Locale } from "./locales";

const pt = {
  meta: {
    title: "Arthur Gomes Paião | AI Engineer e Desenvolvedor Full Stack",
    description:
      "Portfólio de Arthur Gomes Paião — AI Engineer e Desenvolvedor Full Stack. Agentes de IA com LLMs e tool calling em Python, back-end em Java e Spring Boot e front-end em React e TypeScript. Formação em Engenharia de Software em dez/2026.",
    ogDescription: "AI Engineer e Desenvolvedor Full Stack. Python, LLMs, Java, Spring Boot, React e TypeScript.",
    twitterDescription: "AI Engineer e Desenvolvedor Full Stack.",
    applicationName: "Portfólio Arthur Paião",
    keywords: ["AI Engineer", "Engenheiro de IA", "Desenvolvedor Full Stack", "Engenharia de Software", "Portfólio", "São Paulo"],
  },
  nav: {
    links: {
      sobre: "Sobre",
      experiencia: "Experiência",
      projetos: "Projetos",
      competencias: "Competências",
      certificacoes: "Certificações",
    },
    contact: "Contato",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    switchLanguage: "Read in English",
  },
  theme: { label: "Alternar entre tema claro e escuro", title: "Tema claro/escuro" },
  hero: {
    downloadCv: "Baixar currículo",
    viewProjects: "Ver projetos",
    trace: {
      title: "agente de atendimento",
      file: "examples/01-promocao-e-pix.md",
      user: "cliente",
      tool: "ferramenta",
      agent: "agente",
      question: "Quanto custa o violão Crafter HT-100?",
      answer:
        "Está saindo por R$ 1.967,18, com 18% de desconto sobre R$ 2.399,00. Como já está em promoção, o desconto de PIX não acumula.",
      note: "Trecho real do repositório. O preço e a regra do PIX vêm de código testado, não do prompt.",
      replay: "Rodar de novo",
    },
  },
  about: {
    eyebrow: "Sobre",
    title: "Quem sou",
    education: "Formação",
    languages: "Idiomas",
    lookingFor: "Busco vagas de",
    beyondCode: "Fora do código",
    hobbies: (games: string, animes: string) => `Jogos: ${games}. Animes: ${animes}.`,
    nextStep: "Próximo projeto pessoal",
  },
  experience: {
    eyebrow: "Experiência",
    title: "Trajetória",
    description: "Dois anos na Cielo, de agentes de IA e serviços em Python ao back-end Java em produção.",
  },
  projects: {
    eyebrow: "Projetos",
    title: "O que já construí",
    description: "Agentes de IA, sistemas full stack e apps no ar, sempre com testes de verdade.",
    featured: "Destaque",
    howItWorks: "Como funciona",
    code: "Código",
    live: "Ver online",
    moreOnGithub: "Mais projetos e estudos no GitHub",
    illustrative: "prévia ilustrativa",
    screenshotAlt: (title: string) => `Captura de tela do projeto ${title}`,
    illustrativeAlt: (title: string) => `Prévia ilustrativa da interface do projeto ${title}`,
  },
  skills: {
    eyebrow: "Competências",
    title: "O que eu entrego",
    description: "Do modelo de linguagem ao banco de dados e à interface, com resultado medido sempre que possível.",
    stack: "Stack",
  },
  certifications: {
    eyebrow: "Certificações",
    title: "Cursos e certificados",
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos conversar?",
    description: "Aberto a oportunidades como AI Engineer, Desenvolvedor Full Stack ou Back-end.",
    formTitle: "Mande uma mensagem",
    name: "Nome",
    namePlaceholder: "Seu nome",
    email: "Email",
    emailPlaceholder: "seu@email.com",
    message: "Mensagem",
    messagePlaceholder: "Sobre a vaga ou o projeto",
    send: "Enviar mensagem",
    sent: "Mensagem enviada. Obrigado!",
    error: "Algo deu errado. Tenta de novo ou manda um email direto.",
  },
  footer: { builtWith: "Feito com Next.js e TypeScript", backToTop: "Voltar ao topo" },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  meta: {
    title: "Arthur Gomes Paião | AI Engineer and Full Stack Developer",
    description:
      "Portfolio of Arthur Gomes Paião — AI Engineer and Full Stack Developer. AI agents with LLMs and tool calling in Python, Java and Spring Boot on the back end, React and TypeScript on the front end. Graduating in Software Engineering in Dec 2026.",
    ogDescription: "AI Engineer and Full Stack Developer. Python, LLMs, Java, Spring Boot, React and TypeScript.",
    twitterDescription: "AI Engineer and Full Stack Developer.",
    applicationName: "Arthur Paião Portfolio",
    keywords: ["AI Engineer", "Full Stack Developer", "Software Engineering", "Portfolio", "São Paulo", "Brazil"],
  },
  nav: {
    links: {
      sobre: "About",
      experiencia: "Experience",
      projetos: "Projects",
      competencias: "Skills",
      certificacoes: "Certifications",
    },
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLanguage: "Ler em português",
  },
  theme: { label: "Toggle between light and dark theme", title: "Light/dark theme" },
  hero: {
    downloadCv: "Download résumé (PT)",
    viewProjects: "See projects",
    trace: {
      title: "customer service agent",
      file: "examples/01-promocao-e-pix.md",
      user: "customer",
      tool: "tool",
      agent: "agent",
      question: "How much is the Crafter HT-100 guitar?",
      answer:
        "It's R$ 1,967.18, 18% off the R$ 2,399.00 list price. Since it's already on sale, the PIX discount doesn't stack.",
      note: "A real run from the repository, translated from Portuguese. The price and the PIX rule come from tested code, not from the prompt.",
      replay: "Run again",
    },
  },
  about: {
    eyebrow: "About",
    title: "Who I am",
    education: "Education",
    languages: "Languages",
    lookingFor: "Open to roles in",
    beyondCode: "Beyond code",
    hobbies: (games: string, animes: string) => `Games: ${games}. Anime: ${animes}.`,
    nextStep: "Next personal project",
  },
  experience: {
    eyebrow: "Experience",
    title: "Career path",
    description: "Two years at Cielo, from AI agents and Python services to a production Java back end.",
  },
  projects: {
    eyebrow: "Projects",
    title: "What I've built",
    description: "AI agents, full stack systems and live apps, always with real tests.",
    featured: "Featured",
    howItWorks: "How it works",
    code: "Code",
    live: "Live demo",
    moreOnGithub: "More projects and studies on GitHub",
    illustrative: "illustrative preview",
    screenshotAlt: (title: string) => `Screenshot of the ${title} project`,
    illustrativeAlt: (title: string) => `Illustrative preview of the ${title} interface`,
  },
  skills: {
    eyebrow: "Skills",
    title: "What I deliver",
    description: "From the language model to the database and the interface, with measured results whenever possible.",
    stack: "Stack",
  },
  certifications: {
    eyebrow: "Certifications",
    title: "Courses and certificates",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk",
    description: "Open to opportunities as an AI Engineer, Full Stack Developer or Back-end Developer.",
    formTitle: "Send a message",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@email.com",
    message: "Message",
    messagePlaceholder: "About the role or the project",
    send: "Send message",
    sent: "Message sent. Thank you!",
    error: "Something went wrong. Try again or email me directly.",
  },
  footer: { builtWith: "Built with Next.js and TypeScript", backToTop: "Back to top" },
};

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
