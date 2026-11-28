export const site = {
  name: "Francisco Mejía",
  fullName: "Francisco Josué Mejía Sirias",
  handle: "HorusWolf",
  role: {
    es: "Ingeniero en Computación",
    en: "Computer Engineer",
  },
  location: {
    es: "Managua, Nicaragua",
    en: "Managua, Nicaragua",
  },
  email: "josuemejiafs17@gmail.com",
  github: "https://github.com/HorusWolf",
  linkedin: "https://www.linkedin.com/in/francisco-mejia-sirias",
  url: "https://francisco-mejia.dev",
  availability: {
    es: "Disponible para roles full-stack y proyectos freelance",
    en: "Available for full-stack roles and freelance projects",
  },
  bio: {
    es: "Ingeniero en Computación (UNI) con experiencia construyendo aplicaciones web de principio a fin. Trabajo con TypeScript, React, Next.js, Node.js y PostgreSQL, con base en análisis de datos e IA aplicada.",
    en: "Computer Engineer (UNI) with experience building web applications end to end. I work with TypeScript, React, Next.js, Node.js and PostgreSQL, with a foundation in data analysis and applied AI.",
  },
} as const;

export const socials = [
  { label: "GitHub", href: site.github, handle: "@HorusWolf" },
  { label: "LinkedIn", href: site.linkedin, handle: "in/francisco-mejia-sirias" },
  { label: "Email", href: `mailto:${site.email}`, handle: site.email },
] as const;

export const projectLinks = {
  matricula: {
    // El sistema es privado. Se deja vacío a propósito: el caso de estudio no
    // promete una demo que no existe.
    demo: "",
    repo: "",
  },
  cupo: {
    // URL provisional de Vercel. Cambiar por https://cupo.francisco-mejia.dev
    // en cuanto el dominio esté registrado y verificado.
    demo: "https://cupo-pi-opal.vercel.app",
    repo: "https://github.com/HorusWolf/portafolio/tree/main/cupo",
  },
  "radar-nica": {
    // URL provisional de Vercel. Cambiar por https://datos.francisco-mejia.dev.
    demo: "https://radar-nica.vercel.app",
    repo: "https://github.com/HorusWolf/portafolio/tree/main/radar-nica",
  },
  acta: {
    // URL provisional de Vercel. Cambiar por https://ia.francisco-mejia.dev.
    demo: "https://acta-theta.vercel.app",
    repo: "https://github.com/HorusWolf/portafolio/tree/main/acta",
  },
} as const;
