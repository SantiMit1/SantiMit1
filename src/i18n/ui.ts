import { site } from '../data/site';

export type Locale = 'es' | 'en';

export interface UiCopy {
  skip: string;
  nav: { label: string; about: string; projects: string };
  hero: {
    eyebrow: string;
    lead: string;
    paragraph: string;
    links: { github: string; linkedin: string };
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
  footer: string;
}

export const ui: Record<Locale, UiCopy> = {
  es: {
    skip: 'Saltar al contenido',
    nav: { label: 'Principal', about: 'Sobre mí', projects: 'Proyectos' },
    hero: {
      eyebrow: `Dev · ${site.location.es}`,
      lead: 'A veces codeo.',
      paragraph:
        'Acá está lo que hice y lo que fui aprendiendo.',
      links: { github: 'GitHub', linkedin: 'LinkedIn' },
    },
    about: {
      title: 'Sobre mí',
      p1: `No tengo un método muy serio: agarro una idea, la doy vueltas y la llevo hasta que algo funcione. Si me aburro, la dejo y paso a otra cosa.`,
      p2: 'Lo que hay acá son proyectos que hice por mi cuenta, sin cliente ni apuro. Algunos quedaron prolijos, otros no tanto, pero funcionan',
      nowLabel: 'Ahora',
      now: '',
      toolsLabel: 'Herramientas',
      tools: 'Python, Java, Javascript, React',
    },
    projects: {
      title: 'Proyectos',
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
    footer: `${site.location.es} · ${new Date().getFullYear()}`,
  },
  en: {
    skip: 'Skip to content',
    nav: { label: 'Main', about: 'About', projects: 'Projects' },
    hero: {
      eyebrow: `Developer · ${site.location.en}`,
      lead: "Sometimes I code.",
      paragraph:
        "Here's what I did and what I learned.",
      links: { github: 'GitHub', linkedin: 'LinkedIn' },
    },
    about: {
      title: 'About',
      p1: `I don't have a very serious method: I take an idea, kick it around, and keep going until something works. If I get bored, I leave it and move on to something else.`,
      p2: "What you'll find here are projects I built on my own, with no client and no rush. Some came out clean and polished, others not so much, but they work.",
      nowLabel: 'Now',
      now: '',
      toolsLabel: 'Tools',
      tools: 'Python, Java, Javascript, React',
    },
    projects: {
      title: 'Projects',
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
    footer: `${site.location.en} · ${new Date().getFullYear()}`,
  },
};
