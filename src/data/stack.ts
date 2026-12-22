/**
 * ============================================================================
 *  STACK TECNOLÓGICO (bloque `const stackTecnologico = { ... }`)
 * ============================================================================
 *  Para agregar o quitar tecnologías o grupos, edita solo las listas de abajo:
 *  - Los números de línea del editor se calculan automáticamente.
 *  - Para `icon`, usa el nombre del icono en `simple-icons` (prefijo `si` +
 *    nombre en PascalCase, ej: `'siPython'`, `'siNodedotjs'`, `'siRedis'`,
 *    `'siLinux'`, `'siAmazonwebservices'`, etc.).
 *    Busca nombres exactos en https://simpleicons.org
 *  - También existe `'vscode'` como icono especial integrado.
 *  - Si omites `icon`, la etiqueta igual se muestra sin error.
 *  - Colores disponibles: 'blue' | 'green' | 'pink' | 'yellow' | 'mauve' | 'peach' | 'teal'
 */

export type BadgeColor =
  | 'blue'
  | 'green'
  | 'pink'
  | 'yellow'
  | 'mauve'
  | 'peach'
  | 'teal';

export interface StackItem {
  name: string;
  color: BadgeColor;
  /** Nombre del export en `simple-icons` (ej. 'siDocker') o 'vscode'. */
  icon?: string;
}

export interface StackGroup {
  label: {
    es: string;
    en: string;
  };
  comment?: {
    es: string;
    en: string;
  };
  items: StackItem[];
}

export const stackGroups: StackGroup[] = [
  {
    label: { es: 'portfolio:', en: 'portfolio:' },
    comment: {
      es: '// Stack utilizado en este sitio',
      en: '// Built with these technologies',
    },
    items: [
      { name: 'Astro', icon: 'siAstro', color: 'peach' },
      { name: 'Tailwind CSS', icon: 'siTailwindcss', color: 'teal' },
      { name: 'TypeScript', icon: 'siTypescript', color: 'blue' },
    ],
  },
  {
    label: { es: 'frontend:', en: 'frontend:' },
    items: [
      { name: 'React', icon: 'siReact', color: 'blue' },
      { name: 'Next.js', icon: 'siNextdotjs', color: 'blue' },
    ],
  },
  {
    label: { es: 'backend:', en: 'backend:' },
    items: [
      { name: 'Go', icon: 'siGo', color: 'teal' },
      { name: 'NestJS', icon: 'siNestjs', color: 'pink' },
      { name: 'Prisma', icon: 'siPrisma', color: 'teal' },
      { name: 'Kotlin', icon: 'siKotlin', color: 'mauve' },
      { name: 'PHP', icon: 'siPhp', color: 'mauve' },
      { name: 'MySQL', icon: 'siMysql', color: 'yellow' },
      { name: 'PostgreSQL', icon: 'siPostgresql', color: 'blue' },
    ],
  },
  {
    label: { es: 'mobile:', en: 'mobile:' },
    items: [
      { name: 'Flutter', icon: 'siFlutter', color: 'blue' },
      { name: 'React Native', icon: 'siReact', color: 'teal' },
    ],
  },
  {
    label: { es: 'herramientas:', en: 'tools:' },
    items: [
      { name: 'GitHub', icon: 'siGithub', color: 'mauve' },
      { name: 'Git', icon: 'siGit', color: 'peach' },
      { name: 'Docker', icon: 'siDocker', color: 'blue' },
      { name: 'VS Code', icon: 'vscode', color: 'blue' },
    ],
  },

  /*
   * Plantilla para agregar un nuevo grupo (descomenta y edita):
   * {
   *   label: { es: 'cloud:', en: 'cloud:' },
   *   items: [
   *     { name: 'Linux', icon: 'siLinux', color: 'yellow' },
   *     { name: 'Vercel', icon: 'siVercel', color: 'blue' },
   *   ],
   * },
   */
];
