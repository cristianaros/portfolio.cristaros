/**
 * ============================================================================
 *  EXPERIENCIA PROFESIONAL (experiencia.md / experience.md)
 * ============================================================================
 *  Para agregar un trabajo, práctica o proyecto destacado nuevo:
 *  Copia y pega un bloque al inicio de `experience` (para que salga primero
 *  en la línea de tiempo) o usa la plantilla comentada al final del archivo.
 */

export interface ExperienceEntry {
  period: { es: string; en: string };
  organization: string;
  organizationUrl?: string;
  organizationLinkLabel?: { es: string; en: string };
  role: { es: string; en: string };
  description: { es: string; en: string };
  areas?: { es: string[]; en: string[] };
  featuredProject?: {
    title: string;
    category: string;
    description: { es: string; en: string };
    areas: { es: string[]; en: string[] };
    url: string;
  };
}

export const experience: ExperienceEntry[] = [
  {
    period: { es: 'Julio 2026 – Vigente', en: 'July 2026 – Present' },
    organization: 'QuantSoft (QUANTUM SOFTWARE SYSTEMS SPA)',
    role: { es: 'Desarrollo de software', en: 'Software development' },
    description: {
      es: 'Trabajo en el diseño y desarrollo de soluciones de software en estas áreas:',
      en: 'I work on the design and development of software solutions in these areas:',
    },
    areas: {
      es: [
        'Protocolo de contexto modelo (MCP)',
        'Diseño de software',
        'Infraestructura de software',
        'Ingeniería web',
        'Desarrollo de API',
        'Redes neuronales',
        'Amazon Web Services (AWS)',
      ],
      en: [
        'Model Context Protocol (MCP)',
        'Software design',
        'Software infrastructure',
        'Web engineering',
        'API development',
        'Neural networks',
        'Amazon Web Services (AWS)',
      ],
    },
    featuredProject: {
      title: 'EyeQuant AI',
      category: 'SaaS',
      description: {
        es: 'Plataforma de análisis cuantitativo impulsada por IA que identifica señales de mercado en acciones, ETFs y criptomonedas mediante modelos evaluados fuera de muestra, para complementar el análisis de inversionistas y traders.',
        en: 'AI-powered quantitative analysis platform that identifies market signals in stocks, ETFs, and cryptocurrencies using out-of-sample evaluated models to support investors and traders.',
      },
      areas: {
        es: ['IA', 'Modelos cuantitativos', 'Acciones', 'ETFs', 'Criptomonedas'],
        en: ['AI', 'Quantitative models', 'Stocks', 'ETFs', 'Cryptocurrencies'],
      },
      url: 'https://www.eyequant.ai/',
    },
  },
  {
    period: { es: '2025 Diciembre - 2026 Febrero', en: 'December 2025 - February 2026' },
    organization: 'Electric Automatic Chile',
    organizationUrl: 'https://github.com/electricautomaticchile',
    organizationLinkLabel: { es: 'GitHub de la empresa', en: 'Company GitHub' },
    role: { es: 'Práctica profesional', en: 'Professional internship' },
    description: {
      es: 'Desarrollé una aplicación móvil multiplataforma con Flutter y Dart para visualizar consumo energético, gestionar facturas digitales y recibir notificaciones. Integré un backend con MongoDB.',
      en: 'Built a cross-platform Flutter and Dart app for energy usage, digital invoices, and notifications, connected to a MongoDB backend.',
    },
  },
  {
    period: { es: '2025', en: '2025' },
    organization: 'AgrH2infO',
    organizationUrl: 'https://upla.cl',
    organizationLinkLabel: { es: 'upla.cl', en: 'upla.cl' },
    role: { es: 'Práctica inicial universitaria', en: 'University internship' },
    description: {
      es: 'Desarrollé una plataforma web con Bootstrap 5 y JavaScript que integra Open-Meteo para mostrar datos meteorológicos en tiempo real.',
      en: 'Built a Bootstrap 5 and JavaScript web platform using Open-Meteo to display real-time weather data.',
    },
  },

  /*
   * Plantilla para agregar una nueva experiencia (descomenta y edita):
   * {
   *   period: { es: 'Enero 2027 – Actualidad', en: 'January 2027 – Present' },
   *   organization: 'Nombre de la empresa',
   *   organizationUrl: 'https://empresa.com',
   *   organizationLinkLabel: { es: 'Sitio web', en: 'Website' },
   *   role: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' },
   *   description: {
   *     es: 'Descripción breve de tu trabajo y logros.',
   *     en: 'Short description of your role and achievements.',
   *   },
   *   areas: {
   *     es: ['TypeScript', 'AWS'],
   *     en: ['TypeScript', 'AWS'],
   *   },
   * },
   */
];
