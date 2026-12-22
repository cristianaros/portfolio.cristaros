<div align="center">

# Portfolio — Cristian Aros

### Ingeniero Civil Informático & Desarrollador Full Stack

Un portfolio interactivo diseñado como un **IDE (Visual Studio Code)**, construido con **Astro 5**, **TypeScript** y **TailwindCSS** (0 KB de React en el navegador).

[![Astro](https://img.shields.io/badge/Astro-5-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

**Producción:** https://www.cristianaros.dev/

</div>

---

## Cómo editar tu portfolio (sin tocar la interfaz)

Todo el contenido editable está concentrado en la carpeta **`src/data/`**. Cada archivo tiene comentarios en español y una plantilla lista para copiar y pegar.

| Qué quieres cambiar | Archivo a editar |
| :--- | :--- |
| Nombre, bio, saludo, correo, redes, botones, terminal, barra de estado o SEO | [`src/data/profile.ts`](src/data/profile.ts) |
| Tecnologías y grupos del bloque `stackTecnologico` | [`src/data/stack.ts`](src/data/stack.ts) |
| Proyectos, descripciones, links y categorías (los filtros se generan solos) | [`src/data/projects.ts`](src/data/projects.ts) |
| Trabajos, prácticas y proyectos destacados | [`src/data/experience.ts`](src/data/experience.ts) |
| Tu currículum descargable | Reemplaza `public/cv.pdf` |

### Agregar un proyecto
1. Abre `src/data/projects.ts`.
2. Descomenta o copia la plantilla al final de `projects` y llena tus datos.
3. Si usas una categoría nueva (por ejemplo `'AI'`), el filtro aparece automáticamente.

### Agregar una tecnología o grupo
1. Abre `src/data/stack.ts`.
2. Agrega un objeto `{ name: 'Python', icon: 'siPython', color: 'yellow' }` en el grupo que quieras (o agrega un grupo nuevo).
3. Busca nombres de iconos en https://simpleicons.org (formato `si` + nombre en PascalCase). Los números de línea del editor se actualizan solos.

### Agregar una experiencia
1. Abre `src/data/experience.ts`.
2. Copia la plantilla al principio de `experience` para que aparezca primero en la línea de tiempo.

### Publicar cambios
```bash
git add .
git commit -m "chore: actualizar contenido del portfolio"
git push origin portfolio-2026
```
Vercel recompila y publica automáticamente en https://www.cristianaros.dev/.

---

## Estructura del Proyecto

```text
public/
├── cv.pdf                       # Currículum descargable
└── favicon.svg
src/
├── data/                        # <-- TODO TU CONTENIDO EDITABLE
│   ├── profile.ts               # Perfil, bio, enlaces, SEO, terminal, barra de estado
│   ├── stack.ts                 # Stack tecnológico (iconos resueltos al compilar)
│   ├── projects.ts              # Galería de proyectos y categorías
│   └── experience.ts            # Experiencia laboral y prácticas
├── components/
│   ├── Hero.astro               # Portada (LCP inmediato)
│   ├── CodeBlock.astro          # Bloque stackTecnologico con SVGs estáticos
│   ├── ProjectGallery.astro     # Galería y filtros ligeros en TS
│   ├── Experience.astro         # Línea de tiempo de experiencia
│   ├── SettingsPanel.astro      # Panel de configuración (tema, fuente, terminal)
│   └── Terminal.astro           # Terminal decorativa persistente
├── layouts/
│   └── IDELayout.astro          # Layout IDE, tema/idioma sin FOUC y navegación
├── pages/
│   ├── index.astro              # README.md
│   ├── proyectos.astro          # proyectos.json
│   ├── experiencia.astro        # experiencia.md (ES)
│   └── experience.astro         # experience.md (EN)
└── styles/
    └── global.css               # Temas, fuentes autoalojadas y utilidades
```

---

## Desarrollo local

```bash
# Instalar dependencias
pnpm install

# Servidor de desarrollo
pnpm run dev

# Build de producción
pnpm run build

# Previsualizar la build de producción
pnpm run preview
```

---

## Características

- **Velocidad instantánea:** Astro 5 estático con **0 KB de React**, CSS inline, fuentes `JetBrains Mono Variable` autoalojadas con `preload` y prefetch inmediato de pestañas.
- **Idiomas ES / EN sin recarga:** Cambio instantáneo en portada y proyectos, y rutas dedicadas `/experiencia` y `/experience`.
- **Panel de configuración persistente:** Tema oscuro (Catppuccin Mocha) / claro (Cuarzo), tamaño de fuente (`10–24px`), números de línea y visibilidad de la terminal.
- **Responsive y accesible:** Cajón móvil, trampa de foco con teclado, etiquetas ARIA bilingües y respeto por `prefers-reduced-motion`.

---

## English Guide — How to Edit Your Portfolio

All editable content lives in **`src/data/`**. Every file includes inline comments and a ready-to-copy template, and all changes support both **Spanish (`es`)** and **English (`en`)** with zero extra client JS.

| What to update | File |
| :--- | :--- |
| Name, bio (with highlighted keywords), greeting, CV, email, social links, SEO, terminal, and status bar | [`src/data/profile.ts`](src/data/profile.ts) |
| Tech stack groups and badges (`simple-icons` key such as `'siPython'`; line numbers update automatically) | [`src/data/stack.ts`](src/data/stack.ts) |
| Projects, ES/EN descriptions, links, and categories (filters are generated automatically) | [`src/data/projects.ts`](src/data/projects.ts) |
| Jobs, internships, and featured projects | [`src/data/experience.ts`](src/data/experience.ts) |
| Downloadable résumé / CV | Replace `public/cv.pdf` |

### Publish changes to production
```bash
git add .
git commit -m "chore: update portfolio content"
git push origin portfolio-2026
```
Vercel automatically rebuilds and deploys to https://www.cristianaros.dev/.

## Licencia / License

Uso personal / Personal use © 2026 Cristian Aros.
