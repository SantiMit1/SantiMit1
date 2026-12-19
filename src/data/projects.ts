export type Locale = "es" | "en";
export type ProjectStatus = "active" | "archived";

export interface ProjectCopy {
  title: string;
  tagline: string;
  metric?: string;
  note?: string;
}

export interface Project {
  slug: string;
  stack: string[];
  status?: ProjectStatus;
  links: { repo: string; demo?: string; npm?: string };
  es: ProjectCopy;
  en: ProjectCopy;
}

export const projects: Project[] = [
  {
    slug: "ufc",
    stack: ["Python"],
    links: {
      repo: "https://github.com/SantiMit1/ufc",
      demo: "https://ufc-rosy.vercel.app",
    },
    es: {
      title: "UFC Fight Predictor",
      tagline: "Un ensemble que predice peleas de UFC.",
      metric: "65% precisión, 0.7 AUC",
      note: "Stacking (LightGBM, XGBoost y regresión logística) con features cronológicas sin lookahead, calibración de probabilidades y explicaciones SHAP.",
    },
    en: {
      title: "UFC Fight Predictor",
      tagline: "An ensemble that predicts UFC fights.",
      metric: "65% accuracy, 0.7 AUC",
      note: "Stacking (LightGBM, XGBoost and logistic regression) with leak-free chronological features, probability calibration and SHAP explanations.",
    },
  },
  {
    slug: "prediccion-mundial-2026",
    stack: ["Python"],
    links: { repo: "https://github.com/SantiMit1/prediccion-mundial-2026", demo: "https://santimit1.github.io/prediccion-mundial-2026/" },
    es: {
      title: "Predicción Mundial 2026",
      tagline: "Predije resultados del mundial usando Poisson",
      metric: "71/100 aciertos 1X2 en el backtest",
      note: "Sobre 100 partidos reales del Mundial, con empate cuando |Δλ| ≤ 0.25. En el test general, 59.3% de accuracy 1X2.",
    },
    en: {
      title: "2026 World Cup Prediction",
      tagline: "I predicted World Cup results using Poisson",
      metric: "71/100 correct 1X2 picks in the backtest",
      note: "Over 100 real World Cup matches, with a draw when |Δλ| ≤ 0.25. On the general test set, 59.3% 1X2 accuracy.",
    },
  },
  {
    slug: "juego-del-molino",
    stack: ["Java", "Swing", "RMI"],
    links: { repo: "https://github.com/SantiMit1/poo-juego-del-molino" },
    es: {
      title: "Juego del Molino",
      tagline: "El clásico de tablero, con MVC, Observer y RMI.",
      note: "Proyecto Academico para la materia de Programación Orientada a Objetos",
    },
    en: {
      title: "Nine Men's Morris",
      tagline: "The classic board game, built with MVC, Observer, and RMI.",
      note: "Academic Project for the Object-Oriented Programming course",
    },
  },
  {
    slug: "lofi",
    stack: ["JavaScript", "Web Audio API"],
    links: {
      repo: "https://github.com/SantiMit1/lofi",
      demo: "https://santimit1.github.io/lofi/",
    },
    es: {
      title: "LoFi Gen",
      tagline: "Música generativa sin samples, con cadenas de Markov.",
      note: "32 compases por canción, cero samples",
    },
    en: {
      title: "LoFi Gen",
      tagline: "Sample-free generative music with Markov chains.",
      note: "32 bars per track, zero samples",
    },
  },
  {
    slug: "analizador-sintactico",
    stack: ["Java", "JFlex", "CUP"],
    links: { repo: "https://github.com/SantiMit1/analizador-sintactico" },
    es: {
      title: "Analizador Sintáctico",
      tagline:
        "Un analizador léxico y sintáctico para un lenguaje propio, con JFlex y CUP.",
      note: "Lexer, parser y tabla de símbolos. Proyecto academico para la materia de Teoria de la Computación.",
    },
    en: {
      title: "Syntax Analyzer",
      tagline:
        "A lexer and parser for a language of my own, with JFlex and CUP.",
      note: "Lexer, parser, and symbol table . Academic project for the Theory of Computation course.",
    },
  },
  {
    slug: "servidor-switch",
    stack: ["Java", "PostgreSQL", "Firebird", "Docker"],
    status: "active",
    links: { repo: "https://github.com/SantiMit1/servidor-switch" },
    es: {
      title: "Servidor Switch",
      tagline: "Un gateway TCP que enruta SQL entre PostgreSQL y Firebird.",
      note: "Proyecto academico para la materia de Bases de Datos Distribuidas",
    },
    en: {
      title: "Switch Server",
      tagline: "A TCP gateway that routes SQL between PostgreSQL and Firebird.",
      note: "Academic project for the Distributed Databases course",
    },
  },
  {
    slug: "tailwind-tooltip",
    stack: ["JavaScript", "Tailwind", "npm"],
    status: "archived",
    links: {
      repo: "https://github.com/SantiMit1/tailwind-tooltip",
      demo: "https://tailwind-tooltip.vercel.app",
      npm: "https://www.npmjs.com/package/tailwind-tooltip",
    },
    es: {
      title: "tailwind-tooltip",
      tagline: "Un plugin de tooltips para Tailwind. Archivado.",
      metric: "+1k descargas",
      note: "Compatible con Tailwind 3; jamas migrado a v4.",
    },
    en: {
      title: "tailwind-tooltip",
      tagline: "A Tailwind tooltip plugin. Archived.",
      metric: "+1k downloads",
      note: "Built for Tailwind 3; never migrated to v4.",
    },
  },
];
