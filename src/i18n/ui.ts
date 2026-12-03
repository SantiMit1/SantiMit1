import { site } from '../data/site';

export type Locale = 'es' | 'en';

export interface UiCopy {
  skip: string;
  nav: { label: string; about: string; projects: string; contact: string };
  hero: {
    eyebrow: string;
    lead: string;
    paragraph: string;
    links: { github: string; email: string };
  };
  about: {
    title: string;
    p1: string;
    p2: string;
    nowLabel: string;
    now: string;
    toolsLabel: string;
    tools: string;
  };
  projects: {
    title: string;
    count: string;
    labels: {
      status: string;
      metric: string;
      stack: string;
      repo: string;
      demo: string;
      npm: string;
      archived: string;
    };
  };
  contact: {
    title: string;
    lead: string;
    email: string;
    github: string;
    back: string;
  };
  footer: string;
}

export const ui: Record<Locale, UiCopy> = {
  es: {
    skip: 'Saltar al contenido',
    nav: { label: 'Principal', about: 'Sobre mí', projects: 'Proyectos', contact: 'Contacto' },
    hero: {
      eyebrow: `Desarrollador · ${site.location.es}`,
      lead: 'Predigo peleas, juego al molino y compongo lo-fi.',
      paragraph:
        'Modelos predictivos, sistemas y experimentos de audio. Código abierto y, cuando se puede, una demo para probar.',
      links: { github: 'GitHub', email: 'Email' },
    },
    about: {
      title: 'Sobre mí',
      p1: `Soy Santiago, desarrollador en ${site.location.es}. Trabajo en modelos predictivos, sistemas y experimentos de audio: desde un ensemble que predice peleas de UFC hasta un servidor que enruta SQL entre dos bases.`,
      p2: 'Me gusta entender cómo funcionan las cosas por dentro y construir herramientas que se puedan usar. Casi todo lo que hago termina en un repositorio público; cuando tiene sentido, también en una demo.',
      nowLabel: 'Ahora',
      now: 'Modelos de fútbol, música generativa y algún experimento de sistemas.',
      toolsLabel: 'Herramientas',
      tools: 'Python, Java, TypeScript, Astro, PostgreSQL, Firebird, Docker.',
    },
    projects: {
      title: 'Proyectos',
      count: '07',
      labels: {
        status: 'Estado',
        metric: 'Dato',
        stack: 'Stack',
        repo: 'Repositorio',
        demo: 'Demo',
        npm: 'npm',
        archived: 'Archivado',
      },
    },
    contact: {
      title: 'Contacto',
      lead: '¿Tenés una idea, una pregunta o un proyecto en mente? Escribime.',
      email: 'Escribime',
      github: 'GitHub',
      back: 'Volver arriba',
    },
    footer: `${site.location.es} · 2026`,
  },
  en: {
    skip: 'Skip to content',
    nav: { label: 'Main', about: 'About', projects: 'Projects', contact: 'Contact' },
    hero: {
      eyebrow: `Developer · ${site.location.en}`,
      lead: "I predict fights, play Nine Men's Morris, and compose lo-fi.",
      paragraph:
        "Predictive models, systems, and audio experiments. Open source, and a demo whenever there's something to try.",
      links: { github: 'GitHub', email: 'Email' },
    },
    about: {
      title: 'About',
      p1: `I'm Santiago, a developer based in ${site.location.en}. I work on predictive models, systems, and audio experiments: from an ensemble that predicts UFC fights to a server that routes SQL between two databases.`,
      p2: 'I like understanding how things work inside and building tools people can actually use. Most of what I make ends up in a public repository; when it makes sense, in a demo too.',
      nowLabel: 'Now',
      now: 'Football models, generative music, and the occasional systems experiment.',
      toolsLabel: 'Tools',
      tools: 'Python, Java, TypeScript, Astro, PostgreSQL, Firebird, Docker.',
    },
    projects: {
      title: 'Projects',
      count: '07',
      labels: {
        status: 'Status',
        metric: 'Fact',
        stack: 'Stack',
        repo: 'Repository',
        demo: 'Demo',
        npm: 'npm',
        archived: 'Archived',
      },
    },
    contact: {
      title: 'Contact',
      lead: 'Got an idea, a question, or a project in mind? Get in touch.',
      email: 'Email me',
      github: 'GitHub',
      back: 'Back to top',
    },
    footer: `${site.location.en} · 2026`,
  },
};
