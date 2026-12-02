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
    intro: { prompt: "quem é o Arthur?", unit: "tokens" },
    agent: {
      title: "Pergunte ao meu agente",
      subtitle: "Ele busca a resposta nos dados deste site.",
      you: "Você perguntou",
      goTo: "Ir para a seção",
      pick: "Escolha uma pergunta",
    },
  },
  about: {
    title: "Quem sou",
    education: "Formação",
    languages: "Idiomas",
    lookingFor: "Busco vagas de",
    beyondCode: "Fora do código",
    hobbies: (games: string, animes: string) => `Jogos: ${games}. Animes: ${animes}.`,
    nextStep: "Próximo projeto pessoal",
  },
  experience: {
    title: "Trajetória",
    description: "Dois anos na Cielo, de agentes de IA e serviços em Python ao back-end Java em produção.",
  },
  projects: {
    title: "O que já construí",
    description: "Agentes de IA, sistemas full stack e apps que estão no ar.",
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
    title: "O que eu entrego",
    description: "Do modelo de linguagem ao banco de dados e à interface, com resultado medido sempre que possível.",
    stack: "Stack",
    stackHint: "Passe o mouse ou toque numa tecnologia para ver onde ela aparece.",
    usedIn: "Aparece em",
  },
  certifications: {
    title: "Cursos e certificados",
  },
  contact: {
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
    intro: { prompt: "who is Arthur?", unit: "tokens" },
    agent: {
      title: "Ask my agent",
      subtitle: "It looks the answer up in this site's data.",
      you: "You asked",
      goTo: "Go to section",
      pick: "Pick a question",
    },
  },
  about: {
    title: "Who I am",
    education: "Education",
    languages: "Languages",
    lookingFor: "Open to roles in",
    beyondCode: "Beyond code",
    hobbies: (games: string, animes: string) => `Games: ${games}. Anime: ${animes}.`,
    nextStep: "Next personal project",
  },
  experience: {
    title: "Career path",
    description: "Two years at Cielo, from AI agents and Python services to a production Java back end.",
  },
  projects: {
    title: "What I've built",
    description: "AI agents, full stack systems and apps that are live.",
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
    title: "What I deliver",
    description: "From the language model to the database and the interface, with measured results whenever possible.",
    stack: "Stack",
    stackHint: "Hover or tap a technology to see where it shows up.",
    usedIn: "Shows up in",
  },
  certifications: {
    title: "Courses and certificates",
  },
  contact: {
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
