# Design

## Context

Ver `proposal.md` para la motivación. El estado actual que condiciona el diseño:

- Sitio 100% estático: `index.html` (tarjeta de contacto), `assets/css/styles.css`, `assets/js/base.js`, páginas legales sueltas y `Dockerfile` de una sola etapa (`FROM nginx:alpine` + `COPY .`).
- Dokploy despliega desde `github.com/luchrv/myweb`, rama `main`, build Dockerfile, puerto 80. Dominio canónico `luchrv.dev`.
- La plantilla Folio es HTML multipágina + Alpine.js + Tailwind Play CDN, con licencia gratuita que exige mantener el crédito en el footer.
- El banner de cookies actual y Google Analytics (`G-87R5B38JX4`) se cargan siempre; no existe consentimiento real previo.
- El avatar y el favicon se sirven desde `avatars3.githubusercontent.com`.

## Goals / Non-Goals

**Goals:**

- Generar un sitio estático rápido y indexable con Astro y componentes reutilizables, con la estética de Folio adaptada a la identidad de Evers Rivero.
- Que el contenido sea veraz y fácil de editar (proyectos en content collections, datos del perfil en un único lugar).
- Cumplir SEO, accesibilidad WCAG 2.2 AA y consentimiento de cookies real.
- Mantener el mismo repo y el despliegue en Dokploy con un build reproducible.

**Non-Goals:**

- Backend propio, base de datos, autenticación o panel de administración.
- Blog o CMS en esta iteración (la estructura queda lista para añadirlo, sin contenido ficticio).
- Internacionalización automática multi-idioma; se decide un idioma principal coherente.
- Rediseño de las páginas legales más allá de su traducción o adaptación mínima al nuevo layout.

## Decisions

### D1. Astro con salida estática (SSG) y componentes `.astro`

Astro genera HTML en build y no envía framework al cliente. Layouts y componentes reutilizan el markup de Folio (las clases Tailwind se portan tal cual).

- Alternativas: Next.js (sobredimensionado, requiere runtime Node o export estático con más ceremonia); HTML plano (sin build, pero duplica header/footer en cada página y complica SEO por página y content collections).

### D2. Tailwind compilado en build + tokens de Folio

Se sustituye la Play CDN por Tailwind compilado con el integrador oficial de Astro. Los tokens de Folio (`accent: #FF6B2B`, fuentes display/body PT Sans y DM Sans) se definen como tokens del proyecto. Las fuentes se auto-hospedan con Fontsource para evitar peticiones a Google Fonts.

- Alternativa: mantener `cdn.tailwindcss.com` — descartado: sin purga, compila en el navegador y emite advertencias de producción.
- Riesgo de purga: evitar clases construidas dinámicamente en tiempo de ejecución.

### D3. JavaScript mínimo propio en lugar de Alpine.js

Las interacciones del template (toggle de tema, menú móvil, reveal on scroll, consentimiento) se implementan con un script pequeño en el layout, sin dependencia en runtime. Así se controlan teclado (Escape), `aria-expanded`, persistencia de tema sin parpadeo y `prefers-reduced-motion` de forma explícita.

- Alternativa: mantener Alpine.js (vía npm, no CDN) para reutilizar el `app()` del template. Es viable, pero añade una dependencia para ~4 comportamientos simples y requiere el mismo trabajo de accesibilidad.

### D4. Contenido tipado: `src/data/site.ts` + content collection de proyectos

- `src/data/site.ts`: identidad, rol, propuesta de valor, áreas de especialización, categorías de stack, enlaces de contacto y flags (analítica, disponibilidad).
- `src/content/projects/`: proyectos reales como MDX/Markdown con schema Zod (nombre, resumen, problema/solución, tecnologías, URL opcional).
- La sección de proyectos se renderiza solo si la colección tiene entradas publicadas; reseñas y blog no se renderizan en v1.

Esto hace imposible publicar la sección con datos de demo sin darse cuenta y centraliza las ediciones de texto.

### D5. Layout base con SEO y datos estructurados

`BaseLayout.astro` recibe `title`, `description`, `canonical` e `image` por página y emite metaetiquetas, Open Graph, canonical absoluto en `https://luchrv.dev` y JSON-LD `Person` en la home. `@astrojs/sitemap` genera el sitemap y `public/robots.txt` apunta a su URL absoluta. Avatar, favicon y `og-image` viven en `public/` y se optimizan con `astro:assets` cuando aplique.

### D6. Consentimiento de cookies propio y condicionado

- `src/components/CookieBanner.astro` + módulo de consentimiento con clave versionada en `localStorage` (`consent-v1`: `accepted` | `rejected`).
- Si `site.analytics.enabled` es `false`, no hay banner ni scripts de analítica.
- Si está activo, GA no se inyecta hasta que el visitante acepta; rechazar es una opción equivalente; el footer incluye un enlace para reabrir preferencias y revocar.
- Las páginas `police_cookies.html` y `police_privacy.html` conservan su ruta pública (se generan desde `src/pages/` o se sirven desde `public/`) y se enlazan desde banner y footer.

- Alternativa: eliminar Google Analytics y el banner (analítica sin cookies o sin analítica). Es la opción más simple y queda soportada por el mismo diseño cambiando el flag; la decisión se recoge en Open Questions.

### D7. Dockerfile multi-stage

Etapa 1 `node:22-alpine`: instalar dependencias y `npm run build` → `dist/`. Etapa 2 `nginx:alpine`: copiar `nginx.conf` y `dist/` a `/usr/share/nginx/html`. Se actualiza `.dockerignore` (`node_modules`, `dist`, `.git`, tooling). Dokploy no cambia: mismo repo, rama y puerto 80.

### D8. Crédito de plantilla en el footer

Se conserva la atribución a Laurent Begey y ThemeWagon exigida por la licencia gratuita, junto al copyright de Evers Rivero.

## Risks / Trade-offs

- **Licencia de la plantilla** → el crédito es obligatorio en la versión gratuita; no eliminarlo del layout (comprobar antes de fusionar).
- **Contenido pendiente** (proyectos, años de experiencia, idioma, formulario) → el layout oculta secciones sin datos reales; no se publica hasta completar `src/data/site.ts` y, si aplica, la colección de proyectos. Se marcan como tareas bloqueantes en `tasks.md`.
- **Diferencia de plegado entre Play CDN y Tailwind compilado** → revisar visualmente todas las secciones y páginas legales tras compilar; usar safelist solo si es imprescindible.
- **Compatibilidad con la plantilla al portar Alpine → vanilla** → los reveals deben mostrarse por defecto sin JS; añadir una clase `js` antes de ocultar elementos para no romper la vista sin JavaScript.
- **Pérdida de SEO por cambio de estructura** → conservar rutas legales, canonical en `luchrv.dev`, sitemap y `og:*`; verificar con validador de JSON-LD.
- **Banner de cookies y GA** → si se mantiene GA, probar que ninguna petición a `googletagmanager.com` ocurre antes de aceptar; si se elimina GA, retirar el banner y actualizar las políticas legales.
- **Imagen Docker más larga de construir** → multi-stage descarta Node de la imagen final; el runtime sigue siendo nginx alpine.

## Migration Plan

1. Crear un tag o rama de respaldo de la versión actual (por ejemplo `pre-redesign`) antes de tocar la raíz.
2. Implementar el proyecto Astro en el mismo repositorio, en una rama de trabajo.
3. Verificar build local (`npm run build` + preview) y las páginas legales en sus rutas.
4. Fusionar a `main`; Dokploy reconstruye la imagen desde el Dockerfile multi-stage y despliega.
5. Rollback: revertir el commit de fusión y redeploy en Dokploy (o redesplegar el tag anterior).

## Open Questions

Ninguna. Decisiones confirmadas con el usuario:

- **Proyectos:** se omite la sección Work en v1 hasta tener proyectos reales verificables. La content collection queda lista y vacía.
- **Años de experiencia:** **20+ años**. Confirmado desde el perfil de LinkedIn: headline "+20 años" y primera etapa profesional en diciembre 2004.
- **Rol y datos de perfil:** Arquitecto de Software Senior / Full Stack Developer; stack de LinkedIn y del sitio (Go, NestJS, TypeScript, Angular, PHP, Node.js, React, Kubernetes, Docker, MySQL, PostgreSQL, MongoDB, SQL Server, Flutter, PKI, etc.); empresas: Amaris Consulting, Freyresoft, Telecomunicaciones & Tracker, Corporación 4RS, INPSASEL.
- **Idioma:** inglés como idioma principal en todo el sitio, `lang="en"`, con `/police_cookies.html` y `/police_privacy.html` traducidas al inglés en sus mismas rutas.
- **Analytics y cookies:** se mantiene Google Analytics (`G-87R5B38JX4`) con consentimiento real (banner condicionado, aceptar/rechazar, carga solo tras aceptar, revocación desde el footer).
- **Formulario de contacto:** no se incluye en v1; contacto vía `mailto:luchrv@gmail.com`, GitHub y LinkedIn. El correo público confirmado es `luchrv@gmail.com`.
