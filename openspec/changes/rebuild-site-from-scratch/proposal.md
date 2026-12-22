# Proposal

## Why

El sitio actual funciona y está desplegado, pero se pide una reescritura técnica completa desde cero en Astro usando la plantilla Folio como referencia, conservando el mismo diseño, contenido y comportamiento observable. Rehacer la implementación desde cero permite validar que el sitio puede reproducirse con código y estructura nuevos sin arrastrar la implementación anterior, usando las specs ya aprobadas como contrato de equivalencia.

## What Changes

- **BREAKING** (interno, no visible): se reemplaza la implementación Astro actual (layout, componentes, estilos, datos, content collection, páginas legales y scripts) por una nueva escrita desde cero, tomando la plantilla Folio y las specs vigentes como referencia.
- **BREAKING** (interno): se reconstruyen los archivos de proyecto y despliegue (`package.json`, configuración de Astro/Tailwind, `Dockerfile`, `nginx.conf`, `.dockerignore`, `README.md`) desde cero.
- Sin cambios visibles: se conservan secciones, textos, datos de perfil/experiencia/stack, contacto, idioma inglés, estética y tokens visuales, tema claro/oscuro, responsive, accesibilidad WCAG 2.2 AA, SEO/Open Graph/JSON-LD/sitemap/robots, consentimiento de cookies con GA condicionado, páginas legales en sus mismas rutas, y el despliegue en Dokploy con el mismo dominio.
- Se crea un respaldo de la implementación actual (tag/rama `pre-rebuild`) antes de eliminarla, para permitir rollback.
- Las 4 capabilities ya sincronizadas (`portfolio-content`, `site-experience`, `site-seo`, `privacy-consent`) no cambian: son el contrato de aceptación para verificar equivalencia.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

Ninguna. No hay cambios a nivel de comportamiento externo; por eso `.openspec.yaml` declara `skip_specs: true` y las specs principales existentes en `openspec/specs/` se usan como criterio de verificación sin modificarse.

## Impact

- **Código**: se borra y reescribe toda la implementación del sitio bajo `src/`, `public/`, configuración raíz (`package.json`, `astro.config.mjs`, `tsconfig.json`), `src/content.config.ts`, `src/content/projects/` y `src/assets/`.
- **Despliegue**: se reescriben `Dockerfile`, `nginx.conf`, `.dockerignore` y `README.md`; Dokploy sigue en `github.com/luchrv/myweb`, rama `main`, build tipo Dockerfile, puerto 80 y dominio `luchrv.dev`.
- **Datos y contenido**: mismos valores reales de `site.ts` y mismas páginas legales; ningún cambio de contenido ni de URLs.
- **Activos**: se parte de la foto `~/Pictures/perfil.jpg` (o el equivalente actual en `src/assets/`) y se vuelven a generar avatar optimizado, favicon y `og-image.png`.
- **Especificaciones**: `openspec/specs/` no se modifica; las specs existentes siguen siendo la referencia de comportamiento.
