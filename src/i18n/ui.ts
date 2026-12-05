import { site } from '../data/site';

export type Locale = 'es' | 'en';

export interface UiCopy {
  skip: string;
  nav: { label: string; about: string; projects: string; contact: string };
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
  contact: {
    title: string;
    lead: string;
    github: string;
    linkedin: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
    };
  };
  footer: string;
}

export const ui: Record<Locale, UiCopy> = {
  es: {
    skip: 'Saltar al contenido',
    nav: { label: 'Principal', about: 'Sobre mí', projects: 'Proyectos', contact: 'Contacto' },
    hero: {
      eyebrow: `Dev · ${site.location.es}`,
      lead: 'A veces programo.',
      paragraph:
        'Acá está lo que hice y lo que fui aprendiendo.',
      links: { github: 'GitHub', linkedin: 'LinkedIn' },
    },
    about: {
      title: 'Sobre mí',
      p1: `No tengo un método muy serio: agarro una idea, la doy vueltas y la llevo hasta que algo funcione. Si no funciona, la dejo y paso a otra cosa.`,
      p2: 'Lo que hay acá son proyectos que hice por mi cuenta, sin cliente ni apuro. Algunos quedaron prolijos; otros están para abrirlos, probarlos y ver qué pasa.',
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
    contact: {
      title: 'Contacto',
      lead: '¿Tenés una idea o un proyecto en mente? Escribime.',
      form: {
        name: 'Nombre',
        namePlaceholder: 'Tu nombre',
        email: 'Email',
        emailPlaceholder: 'tu@email.com',
        message: 'Mensaje',
        messagePlaceholder: 'Contame qué tenés en mente…',
        submit: 'Enviar',
        sending: 'Enviando…',
        success: '¡Listo! Recibí tu mensaje y te respondo pronto.',
        error: 'No se pudo enviar. Probá de nuevo en un rato.',
      },
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    footer: `${site.location.es} · ${new Date().getFullYear()}`,
  },
  en: {
    skip: 'Skip to content',
    nav: { label: 'Main', about: 'About', projects: 'Projects', contact: 'Contact' },
    hero: {
      eyebrow: `Developer · ${site.location.en}`,
      lead: "Sometimes I code.",
      paragraph:
        "Here's what I did and what I learned.",
      links: { github: 'GitHub', linkedin: 'LinkedIn' },
    },
    about: {
      title: 'About',
      p1: `I don't have a very serious method: I take an idea, kick it around, and keep going until something works. If it doesn't, I drop it and move on.`,
      p2: "What you'll find here are projects I built on my own, with no client and no rush. Some came out clean; others are just there to open, try, and see what happens.",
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
    contact: {
      title: 'Contact',
      lead: 'Got an idea or a project in mind? Get in touch.',
      form: {
        name: 'Name',
        namePlaceholder: 'Your name',
        email: 'Email',
        emailPlaceholder: 'you@email.com',
        message: 'Message',
        messagePlaceholder: 'Tell me what you have in mind…',
        submit: 'Send',
        sending: 'Sending…',
        success: 'Done! I got your message and will reply soon.',
        error: 'Could not send. Please try again later.',
      },
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    footer: `${site.location.en} · ${new Date().getFullYear()}`,
  },
};
