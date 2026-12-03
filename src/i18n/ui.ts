import { site } from '../data/site';

export type Locale = 'es' | 'en';

export interface UiCopy {
  skip: string;
  nav: { label: string; about: string; projects: string; contact: string };
  hero: {
    eyebrow: string;
    lead: string;
    paragraph: string;
    links: { github: string; email: string, linkedin: string};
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
      eyebrow: `Desarrollador · ${site.location.es}`,
      lead: 'Lorem ipsum dolor sit amet',
      paragraph:
        'Desarrollador y estudiante avanzado de Sistemas de Información. Acá está lo que hice y lo que fui aprendiendo.',
      links: { github: 'GitHub', email: 'Email', linkedin: 'LinkedIn' },
    },
    about: {
      title: 'Sobre mí',
      p1: `lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`,
      p2: 'lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      nowLabel: 'Ahora',
      now: 'Modelos de fútbol, música generativa y algún experimento de sistemas.',
      toolsLabel: 'Herramientas',
      tools: 'Python, Java, Javascript, SQL',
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
      lead: '¿Tenés una idea, una pregunta o un proyecto en mente? Escribime.',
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
      linkedin: 'LinkedIn'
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
      links: { github: 'GitHub', email: 'Email', linkedin: 'LinkedIn' },
    },
    about: {
      title: 'About',
      p1: `lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`,
      p2: 'lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      nowLabel: 'Now',
      now: 'Football models, generative music, and the occasional systems experiment.',
      toolsLabel: 'Tools',
      tools: 'Python, Java, Javascript, SQL',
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
      lead: 'Got an idea, a question, or a project in mind? Get in touch.',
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
    footer: `${site.location.en} · 2026`,
  },
};
