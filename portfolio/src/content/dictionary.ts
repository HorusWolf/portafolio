import type { Locale } from "./types";

const es = {
  meta: {
    title: "Francisco Mejía — Ingeniero en Computación",
    description:
      "Portafolio de Francisco Mejía, ingeniero en computación en Managua, Nicaragua. Aplicaciones web full-stack con TypeScript, Next.js, Node.js y PostgreSQL.",
    ogAlt: "Francisco Mejía — Ingeniero en Computación",
  },
  nav: {
    work: "Proyectos",
    about: "Sobre mí",
    experience: "Experiencia",
    contact: "Contacto",
    cv: "CV",
    menu: "Menú",
    close: "Cerrar",
    skip: "Saltar al contenido",
    language: "English",
    languageShort: "EN",
  },
  hero: {
    kicker: "Portafolio · 2026",
    headlineTop: "Software que",
    headlineAccent: "resuelve",
    headlineBottom: "problemas reales.",
    intro:
      "Diseño y construyo aplicaciones web de principio a fin: del modelo de datos a la interfaz, del despliegue al mantenimiento. Me importa el código legible, la seguridad y que la cosa funcione.",
    primaryCta: "Ver proyectos",
    secondaryCta: "Hablemos",
    availability: "Disponible para roles full-stack",
    stats: [
      { value: "4+", label: "años construyendo software" },
      { value: "6", label: "sprints liderados" },
      { value: "100%", label: "infraestructura gratuita" },
    ],
    scroll: "Desplázate",
  },
  marquee: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Python",
    "Django",
    "SQL Server",
    "Power BI",
    "Docker",
    "GitHub Actions",
  ],
  work: {
    kicker: "01 — Trabajo seleccionado",
    title: "Cuatro proyectos, cuatro problemas distintos.",
    intro:
      "Un sistema en producción para un colegio, un SaaS multi-tenant, un explorador de datos abiertos y un asistente con recuperación aumentada. Cada caso documenta el problema, las decisiones y lo que aprendí.",
    all: "Ver todos los proyectos",
    read: "Leer caso de estudio",
    index: "Índice",
    archive: {
      kicker: "Archivo · 2026",
      title: "Todo el trabajo, en un solo lugar.",
      intro:
        "Cuatro proyectos con su caso de estudio completo: el problema, las decisiones técnicas, lo que funcionó y lo que no. Sin capturas decorativas ni métricas inventadas.",
    },
  },
  status: {
    live: "En producción",
    building: "En construcción",
    "case-study": "Caso de estudio",
    "open-source": "Código abierto",
  },
  about: {
    kicker: "02 — Sobre mí",
    title: "Ingeniero por formación, artesano del producto por elección.",
    paragraphs: [
      "Soy egresado de Ingeniería en Computación de la Universidad Nacional de Ingeniería (UNI), en Managua. Empecé en soporte tecnológico digitalizando procesos que vivían en papel, pasé por un entorno corporativo en GBM Nicaragua y hoy trabajo de forma independiente construyendo productos web completos.",
      "Mi forma de trabajar es simple: entender el problema antes de escribir código, modelar bien los datos, y entregar en incrementos que se puedan usar. He liderado un equipo de dos desarrolladores bajo Scrum durante seis sprints, y he desplegado sistemas reales con presupuesto de infraestructura cero.",
      "Fuera del código me interesa la analítica de datos y la IA aplicada con criterio: modelos que resuelven algo concreto, con evaluación y sin humo.",
    ],
    principlesTitle: "Cómo trabajo",
    principles: [
      {
        title: "Problema antes que stack",
        text: "Elijo la herramienta por el contexto: restricciones de presupuesto, equipo, mantenimiento y tiempo. No al revés.",
      },
      {
        title: "Datos bien modelados",
        text: "Un esquema claro y restricciones en la base de datos evitan la mayoría de los bugs de negocio.",
      },
      {
        title: "Seguridad desde el diseño",
        text: "Validación en los límites, autorización por recurso y OWASP Top 10 como lista de revisión, no como parche.",
      },
      {
        title: "Entregar y medir",
        text: "Cada incremento sale desplegado, con pruebas y con una forma de saber si funciona.",
      },
    ],
    stackTitle: "Herramientas",
    certsTitle: "Certificaciones",
    certs: [
      {
        name: "Associate Data Analyst",
        issuer: "DataCamp",
        detail: "SQL, Python, análisis exploratorio, visualización y comunicación de datos.",
      },
      {
        name: "SQL Associate",
        issuer: "DataCamp",
        detail: "Joins, agregaciones, diseño y normalización de bases de datos en PostgreSQL.",
      },
      {
        name: "Python Data Associate",
        issuer: "DataCamp",
        detail: "Gestión, limpieza, validación y visualización de datos con Python.",
      },
      {
        name: "Getting Started with Generative AI",
        issuer: "IBM SkillsBuild",
        detail: "Fundamentos de IA generativa, ética y uso de modelos de lenguaje.",
      },
    ],
  },
  experience: {
    kicker: "03 — Trayectoria",
    title: "Dónde he trabajado.",
    educationTitle: "Formación",
    education: {
      title: "Ingeniería en Computación",
      place: "Universidad Nacional de Ingeniería (UNI)",
      period: "2018 — 2022",
    },
    roles: [
      {
        role: "Desarrollador Freelance",
        company: "Independiente",
        period: "Sep 2025 — Actualidad",
        summary:
          "Aplicaciones web y landing pages a medida para pequeños negocios, con foco en rendimiento y seguridad.",
        bullets: [
          "Desarrollo full-stack con Next.js, React, Node.js/Express y PostgreSQL.",
          "APIs REST, autenticación y modelado de datos para flujos de negocio reales.",
          "Dashboards en Power BI para seguimiento de inventario y ventas.",
          "Despliegue continuo con Git, GitHub y Vercel.",
        ],
      },
      {
        role: "Soporte Tecnológico",
        company: "LUBMAR",
        period: "Ago 2024 — Jul 2025",
        summary:
          "Digitalización de procesos operativos de un negocio de lubricantes y accesorios automotrices.",
        bullets: [
          "Hojas de control digitales en Excel para inventario y ventas.",
          "Estructuración de información que se gestionaba de forma manual.",
          "Acompañamiento al equipo en el uso de las nuevas herramientas.",
        ],
      },
      {
        role: "Pasantía — Desarrollador Full Stack",
        company: "GBM Nicaragua",
        period: "Oct 2023 — Abr 2024",
        summary:
          "Desarrollo de interfaces y APIs dentro de un entorno corporativo, con Scrum como marco de trabajo.",
        bullets: [
          "Interfaces dinámicas con React y APIs RESTful con Python/Django.",
          "Participación en iniciativas de ciberseguridad e inteligencia artificial.",
          "Colaboración en equipo bajo metodologías ágiles.",
        ],
      },
    ],
  },
  contact: {
    kicker: "04 — Contacto",
    title: "¿Construimos algo?",
    lede: "Estoy abierto a roles full-stack, proyectos freelance y colaboraciones. Si tienes un problema concreto, escríbeme y te respondo en menos de 48 horas.",
    emailCta: "Escríbeme",
    copy: "Copiar correo",
    copied: "Copiado",
    formTitle: "O déjame un mensaje",
    name: "Nombre",
    email: "Correo",
    message: "Mensaje",
    namePlaceholder: "Tu nombre",
    emailPlaceholder: "tu@correo.com",
    messagePlaceholder: "Cuéntame qué necesitas construir…",
    send: "Enviar mensaje",
    sending: "Enviando…",
    success: "Mensaje recibido. Te respondo pronto.",
    error: "No se pudo enviar. Escríbeme directo por correo.",
    invalid: "Revisa los campos marcados.",
    privacy: "Tus datos solo se usan para responderte. Nada de listas de correo.",
  },
  footer: {
    built: "Diseñado y construido por Francisco Mejía.",
    stack: "Next.js · TypeScript · Tailwind CSS",
    rights: "Managua, Nicaragua",
    top: "Volver arriba",
    source: "Código de este sitio",
    tagline: "Diseño y construyo productos web completos, con foco en datos y seguridad.",
  },
  cv: {
    title: "Currículum",
    download: "Descargar PDF",
    print: "Imprimir / Guardar PDF",
    summary: "Perfil",
    skills: "Habilidades técnicas",
    experience: "Experiencia profesional",
    projects: "Proyectos",
    education: "Formación",
    certs: "Certificaciones",
    languages: "Idiomas",
    languageList: "Español (nativo), Inglés (B1)",
  },
  study: {
    back: "Todos los proyectos",
    overview: "Resumen",
    role: "Rol",
    year: "Año",
    stack: "Stack",
    status: "Estado",
    demo: "Ver demo",
    repo: "Ver código",
    soon: "Demo en camino",
    challenge: "El problema",
    learnings: "Lo que aprendí",
    next: "Siguiente proyecto",
    meta: "Ficha técnica",
    building: "Este proyecto está en construcción. El caso documenta las decisiones tomadas hasta hoy.",
  },
  notFound: {
    title: "Esta página no existe.",
    lede: "Puede que el enlace haya cambiado o que el proyecto todavía no esté publicado.",
    cta: "Volver al inicio",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: "Francisco Mejía — Computer Engineer",
    description:
      "Portfolio of Francisco Mejía, computer engineer based in Managua, Nicaragua. Full-stack web applications with TypeScript, Next.js, Node.js and PostgreSQL.",
    ogAlt: "Francisco Mejía — Computer Engineer",
  },
  nav: {
    work: "Work",
    about: "About",
    experience: "Experience",
    contact: "Contact",
    cv: "Résumé",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    language: "Español",
    languageShort: "ES",
  },
  hero: {
    kicker: "Portfolio · 2026",
    headlineTop: "Software that",
    headlineAccent: "solves",
    headlineBottom: "real problems.",
    intro:
      "I design and build web applications end to end: from the data model to the interface, from deployment to maintenance. I care about readable code, security, and shipping things that actually work.",
    primaryCta: "See the work",
    secondaryCta: "Let's talk",
    availability: "Open to full-stack roles",
    stats: [
      { value: "4+", label: "years building software" },
      { value: "6", label: "sprints led" },
      { value: "100%", label: "free-tier infrastructure" },
    ],
    scroll: "Scroll",
  },
  marquee: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Python",
    "Django",
    "SQL Server",
    "Power BI",
    "Docker",
    "GitHub Actions",
  ],
  work: {
    kicker: "01 — Selected work",
    title: "Four projects, four different problems.",
    intro:
      "A production system for a school, a multi-tenant SaaS, an open-data explorer, and a retrieval-augmented assistant. Each case documents the problem, the decisions, and what I learned.",
    all: "View all projects",
    read: "Read case study",
    index: "Index",
    archive: {
      kicker: "Archive · 2026",
      title: "All the work, in one place.",
      intro:
        "Four projects with a full case study: the problem, the technical decisions, what worked and what didn't. No decorative screenshots, no invented metrics.",
    },
  },
  status: {
    live: "In production",
    building: "In progress",
    "case-study": "Case study",
    "open-source": "Open source",
  },
  about: {
    kicker: "02 — About",
    title: "Engineer by training, product craftsman by choice.",
    paragraphs: [
      "I hold a degree in Computer Engineering from Universidad Nacional de Ingeniería (UNI) in Managua. I started in technical support digitizing paper-based processes, spent time in a corporate environment at GBM Nicaragua, and now work independently building complete web products.",
      "My approach is simple: understand the problem before writing code, model the data properly, and ship in increments people can use. I led a two-developer team under Scrum for six sprints and deployed real systems with a zero-dollar infrastructure budget.",
      "Beyond code, I care about data analytics and applied AI with judgment: models that solve something concrete, evaluated properly, no hype.",
    ],
    principlesTitle: "How I work",
    principles: [
      {
        title: "Problem before stack",
        text: "I pick tools based on context: budget, team, maintenance, and time constraints. Never the other way around.",
      },
      {
        title: "Well-modelled data",
        text: "A clear schema and database-level constraints prevent most business-logic bugs.",
      },
      {
        title: "Security by design",
        text: "Validation at the boundaries, per-resource authorization, and OWASP Top 10 as a review checklist, not a patch.",
      },
      {
        title: "Ship and measure",
        text: "Every increment goes out deployed, tested, and with a way to know whether it works.",
      },
    ],
    stackTitle: "Toolkit",
    certsTitle: "Certifications",
    certs: [
      {
        name: "Associate Data Analyst",
        issuer: "DataCamp",
        detail: "SQL, Python, exploratory analysis, visualization and data communication.",
      },
      {
        name: "SQL Associate",
        issuer: "DataCamp",
        detail: "Joins, aggregations, database design and normalization in PostgreSQL.",
      },
      {
        name: "Python Data Associate",
        issuer: "DataCamp",
        detail: "Data management, cleaning, validation and visualization with Python.",
      },
      {
        name: "Getting Started with Generative AI",
        issuer: "IBM SkillsBuild",
        detail: "Generative AI fundamentals, ethics, and language model usage.",
      },
    ],
  },
  experience: {
    kicker: "03 — Track record",
    title: "Where I've worked.",
    educationTitle: "Education",
    education: {
      title: "Computer Engineering",
      place: "Universidad Nacional de Ingeniería (UNI)",
      period: "2018 — 2022",
    },
    roles: [
      {
        role: "Freelance Developer",
        company: "Independent",
        period: "Sep 2025 — Present",
        summary:
          "Custom web applications and landing pages for small businesses, focused on performance and security.",
        bullets: [
          "Full-stack development with Next.js, React, Node.js/Express and PostgreSQL.",
          "REST APIs, authentication and data modelling for real business workflows.",
          "Power BI dashboards for inventory and sales tracking.",
          "Continuous deployment with Git, GitHub and Vercel.",
        ],
      },
      {
        role: "Technology Support",
        company: "LUBMAR",
        period: "Aug 2024 — Jul 2025",
        summary:
          "Digitized operational processes for an automotive lubricants and accessories business.",
        bullets: [
          "Digital control sheets in Excel for inventory and sales.",
          "Structured business information previously managed on paper.",
          "Supported the team in adopting the new tools.",
        ],
      },
      {
        role: "Full Stack Developer Intern",
        company: "GBM Nicaragua",
        period: "Oct 2023 — Apr 2024",
        summary:
          "Built interfaces and APIs inside a corporate environment, working under Scrum.",
        bullets: [
          "Dynamic React interfaces and RESTful APIs with Python/Django.",
          "Contributed to cybersecurity and artificial intelligence initiatives.",
          "Collaborated in an agile team.",
        ],
      },
    ],
  },
  contact: {
    kicker: "04 — Contact",
    title: "Shall we build something?",
    lede: "I'm open to full-stack roles, freelance projects and collaborations. If you have a concrete problem, write to me and I'll reply within 48 hours.",
    emailCta: "Email me",
    copy: "Copy email",
    copied: "Copied",
    formTitle: "Or leave me a message",
    name: "Name",
    email: "Email",
    message: "Message",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@email.com",
    messagePlaceholder: "Tell me what you need to build…",
    send: "Send message",
    sending: "Sending…",
    success: "Message received. I'll get back to you soon.",
    error: "Couldn't send it. Email me directly instead.",
    invalid: "Check the highlighted fields.",
    privacy: "Your details are only used to reply. No mailing lists.",
  },
  footer: {
    built: "Designed and built by Francisco Mejía.",
    stack: "Next.js · TypeScript · Tailwind CSS",
    rights: "Managua, Nicaragua",
    top: "Back to top",
    source: "Source for this site",
    tagline: "I design and build complete web products, focused on data and security.",
  },
  cv: {
    title: "Résumé",
    download: "Download PDF",
    print: "Print / Save as PDF",
    summary: "Profile",
    skills: "Technical skills",
    experience: "Professional experience",
    projects: "Projects",
    education: "Education",
    certs: "Certifications",
    languages: "Languages",
    languageList: "Spanish (native), English (B1)",
  },
  study: {
    back: "All projects",
    overview: "Overview",
    role: "Role",
    year: "Year",
    stack: "Stack",
    status: "Status",
    demo: "View demo",
    repo: "View code",
    soon: "Demo coming soon",
    challenge: "The problem",
    learnings: "What I learned",
    next: "Next project",
    meta: "Fact sheet",
    building: "This project is in progress. The case study documents the decisions made so far.",
  },
  notFound: {
    title: "This page doesn't exist.",
    lede: "The link may have changed, or the project hasn't been published yet.",
    cta: "Back home",
  },
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export const skills = {
  frontend: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  backend: ["Node.js", "Express", "Python", "Django", "REST APIs", "JWT"],
  data: ["PostgreSQL", "SQL Server", "Sequelize", "Pandas", "NumPy", "Power BI"],
  ai: ["LLMs", "RAG", "Prompt engineering", "AI ethics"],
  cloud: ["Git", "GitHub Actions", "Vercel", "Render", "Neon", "Supabase", "Linux", "Docker"],
  security: ["OWASP Top 10", "AuthN / AuthZ", "Input validation", "Rate limiting"],
} as const;
