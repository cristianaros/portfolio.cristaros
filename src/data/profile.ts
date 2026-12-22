/**
 * ============================================================================
 *  PERFIL Y TEXTOS GENERALES DEL PORTFOLIO
 * ============================================================================
 *  Edita este archivo para cambiar tu nombre, bio, correo, CV, redes sociales,
 *  textos de la terminal, barra de estado o información del sitio (SEO).
 *
 *  Al guardar y hacer `git push origin portfolio-2026`, Vercel actualiza
 *  https://www.cristianaros.dev/ automáticamente.
 */

export interface BilingualText {
  es: string;
  en: string;
}

/**
 * Un fragmento de la descripción principal.
 * Si agregas `highlight: 'accent'` o `'green'`, el texto sale resaltado en color.
 */
export interface BioSegment {
  text: string;
  highlight?: 'accent' | 'green';
}

export interface SocialLink {
  label: BilingualText;
  href: string;
  ariaLabel?: BilingualText;
  icon: 'cv' | 'email' | 'linkedin' | 'github' | 'external';
  primary?: boolean;
  /** Solo para descargas (por ejemplo el CV en public/cv.pdf). */
  download?: string;
}

export interface TerminalLine {
  prompt?: string;
  command?: string;
  highlight?: BilingualText;
  output?: BilingualText;
  success?: boolean;
  link?: string;
}

export const profile = {
  /** Nombre mostrado en el título principal y metadatos. */
  name: 'Cristian Aros',

  /** Versión mostrada en el panel de Configuración -> Acerca de. */
  version: 'Portfolio V1.2',

  /** Título de la pestaña del navegador y metadatos SEO. */
  seo: {
    defaultTitle: 'Cristian Aros | FullStack Developer',
    ogTitle: 'Portfolio | Cristian Aros',
    description: {
      es: 'Portfolio profesional de Cristian Aros — Ingeniero Civil Informático y Desarrollador de Software',
      en: "Cristian Aros's portfolio — computer engineering and software development",
    },
    ogDescription: {
      es: 'Portfolio profesional simulando Visual Studio Code — Ingeniero Civil Informático y Desarrollador Full Stack.',
      en: 'Professional VS Code-inspired portfolio by Cristian Aros, a full-stack developer.',
    },
    siteUrl: 'https://www.cristianaros.dev',
  },

  /** Textos de la portada (README.md). */
  hero: {
    comment: {
      es: '// Vista Previa del Componente',
      en: '// Component preview',
    },
    greeting: {
      es: 'Reclutador',
      en: 'Recruiter',
    },
    intro: {
      es: 'Hola, soy',
      en: "Hi, I'm",
    },
    bio: {
      es: [
        { text: 'Soy un ' },
        { text: 'Ingeniero Civil Informático', highlight: 'accent' },
        { text: ' enfocado en construir aplicaciones web modernas y escalables. Mi experiencia en ' },
        { text: 'desarrollo full stack', highlight: 'green' },
        {
          text: ' abarca la arquitectura web, las interfaces dinámicas con React, TypeScript, HTML y CSS, los servicios backend con Node.js y las soluciones en la nube con Amazon Web Services (AWS).',
        },
      ] satisfies BioSegment[],
      en: [
        { text: 'I am a ' },
        { text: 'Computer Engineering professional', highlight: 'accent' },
        { text: ' focused on building modern, scalable web applications. My experience in ' },
        { text: 'full-stack development', highlight: 'green' },
        {
          text: ' spans web architecture, dynamic interfaces with React, TypeScript, HTML, and CSS, backend services with Node.js, and cloud solutions using Amazon Web Services (AWS).',
        },
      ] satisfies BioSegment[],
    },
  },

  /**
   * Botones de acción en la portada.
   * Para agregar otro enlace (por ejemplo X, YouTube, Portafolio antiguo),
   * copia un bloque y usa `icon: 'external'`.
   * Para cambiar tu CV, reemplaza `public/cv.pdf` y ajusta `download` si lo necesitas.
   */
  links: [
    {
      label: { es: 'Descargar CV', en: 'Download CV' },
      href: '/cv.pdf',
      download: 'CristianAros_CV_DesarrolladorSoftwareJunior.pdf',
      icon: 'cv',
      primary: true,
    },
    {
      label: { es: 'Contactar', en: 'Contact me' },
      href: 'mailto:cristian.aros2001@gmail.com',
      icon: 'email',
    },
    {
      label: { es: 'LinkedIn', en: 'LinkedIn' },
      href: 'https://www.linkedin.com/in/cristian-aros-019671299/',
      ariaLabel: {
        es: 'LinkedIn de Cristian Aros (se abre en una pestaña nueva)',
        en: "Cristian Aros's LinkedIn (opens in a new tab)",
      },
      icon: 'linkedin',
    },
    {
      label: { es: 'GitHub', en: 'GitHub' },
      href: 'https://github.com/cristianaros',
      ariaLabel: {
        es: 'GitHub de Cristian Aros (se abre en una pestaña nueva)',
        en: "Cristian Aros's GitHub (opens in a new tab)",
      },
      icon: 'github',
    },
  ] satisfies SocialLink[],

  /** Barra de estado inferior estilo VS Code. */
  statusBar: {
    branch: 'portfolio-cristianaros',
    stackLabel: 'Astro + TS',
  },

  /** Líneas decorativas de la terminal inferior. */
  terminal: {
    prompt: '~/portfolio',
    lines: [
      {
        prompt: '~/portfolio',
        command: 'git checkout ',
        highlight: {
          es: 'feature/portfolio-cristianaros',
          en: 'feature/new-design',
        },
      },
      {
        output: {
          es: "Cambiado a rama 'feature/portfolio-cristianaros'",
          en: "Switched to branch 'feature/new-design'",
        },
      },
      {
        prompt: '~/portfolio',
        command: 'npm run build',
      },
      {
        success: true,
        output: {
          es: 'Listo en 24ms',
          en: 'Ready in 24ms',
        },
      },
      {
        output: {
          es: 'NETWORK:',
          en: 'NETWORK:',
        },
        link: 'https://www.cristianaros.dev/',
      },
    ] satisfies TerminalLine[],
  },
};
