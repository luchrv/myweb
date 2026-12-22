# Proposal

## Why

El sitio actual (una tarjeta de contacto de 57 líneas) comunica mal la experiencia profesional y no responde a la pregunta que se hacen clientes independientes y reclutadores internacionales: qué puede aportar Evers Rivero y por qué contactarlo. La propuesta visual de Folio (ThemeWagon) da una dirección moderna y minimalista, pero es una plantilla HTML con contenido ficticio y Tailwind Play CDN, no apta para producción tal cual.

## What Changes

- Migrar el sitio de HTML plano a **Astro** con generación estática (SSG), manteniendo el mismo repositorio y el despliegue en Dokploy.
- Portar la plantilla **Folio** (Tailwind CSS + Alpine.js) a componentes y layouts Astro, con Tailwind compilado en build (sin Play CDN).
- Reemplazar todo el contenido ficticio del template (nombre, bio, métricas, proyectos Novu/Finlo/Orea, testimonios, blog) por contenido real o eliminar la sección si no existe contenido real. **BREAKING** para el contenido visible del sitio; la URL y el dominio no cambian.
- Conservar la identidad: dominio canónico `luchrv.dev`, crédito obligatorio a Laurent Begey / ThemeWagon en el footer, y páginas legales existentes.
- Añadir SEO por página: canonical, Open Graph, JSON-LD `Person`, sitemap y `robots.txt`; avatar auto-hospedado en `public/`.
- Respetar privacidad: el consentimiento de cookies solo se muestra cuando hay cookies no esenciales y Google Analytics solo se carga tras aceptar.
- Actualizar el `Dockerfile` a build multi-stage (`node` build → `nginx:alpine` sirviendo `dist/`).
- Decisiones de contenido pendientes de confirmar con el usuario (no bloquean el scaffolding del change, sí la implementación): proyectos reales a mostrar, años de experiencia confirmados (el sitio actual dice 18), idioma del sitio (inglés principal para ambas audiencias), formulario de contacto y política de analytics/cookies.

## Capabilities

### New Capabilities

- `portfolio-content`: contenido y secciones del sitio (hero, expertise, stack, proyectos destacados, about, contacto) con reglas de veracidad: nunca mostrar proyectos, métricas o testimonios inventados; las secciones sin contenido real se omiten.
- `site-experience`: navegación, modo claro/oscuro persistente, responsive mobile-first, movimiento reducido y accesibilidad WCAG 2.2 AA.
- `site-seo`: metadata por página, datos estructurados `Person`, sitemap, `robots.txt` y activos sociales auto-hospedados.
- `privacy-consent`: gestión del banner de cookies y carga condicionada de analytics, preservando las páginas de política de cookies y privacidad.

### Modified Capabilities

Ninguna (no existen specs previas en `openspec/specs/`).

## Impact

- **Código**: se introduce `src/` (layouts, components, content collections, pages, styles) y `public/`; `index.html`, `assets/` y `nginx.conf` se sustituyen o adaptan; `Dockerfile` pasa a multi-stage; `package.json` y dependencias de Astro/Tailwind.
- **Infraestructura**: Dokploy sigue conectado a `github.com/luchrv/myweb`, rama `main`, puerto 80; cambia solo el build de la imagen.
- **Contenido y legal**: revisión del texto del hero, bio y stack; traducción o conservación de `police_cookies.html` y `police_privacy.html`; decisión sobre Google Analytics (`G-87R5B38JX4`).
- **Sin cambios** de dominio, DNS ni URL raíz.
