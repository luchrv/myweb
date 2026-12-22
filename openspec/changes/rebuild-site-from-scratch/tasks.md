# Tasks

## 1. Respaldo y línea base

- [x] 1.1 Crear el tag `pre-rebuild` sobre el HEAD actual; verificación: `git tag --list` muestra `pre-rebuild` apuntando al último commit y `git rev-parse pre-rebuild` coincide con `HEAD`
- [x] 1.2 Capturar la línea base fuera del repo (capturas de pantalla claro/oscuro/móvil, HTML de metadata/JSON-LD y rutas públicas) y confirmar que existe `~/Pictures/perfil.jpg`; verificación: los archivos de línea base existen en el directorio temporal y la foto fuente está disponible

## 2. Borrado y scaffold nuevo

- [x] 2.1 Eliminar del repo la implementación actual (`src/`, `public/`, `astro.config.mjs`, `package.json`, `package-lock.json`, `tsconfig.json`, `Dockerfile`, `nginx.conf`, `.dockerignore`, `README.md`) sin tocar `openspec/` ni el tag `pre-rebuild`; verificación: `git status` solo muestra eliminaciones y `openspec/specs/` sigue intacto
- [x] 2.2 Crear desde cero el proyecto Astro 7 + Tailwind 4 + Fontsource + `@astrojs/sitemap` y el `.gitignore`; verificación: `npm install` y `npm run build` generan `dist/index.html` sin referencias a `cdn.tailwindcss.com` ni a `fonts.googleapis.com`
- [x] 2.3 Generar desde cero los activos visuales a partir de `~/Pictures/perfil.jpg` (avatar optimizado, `public/favicon.svg` y `public/og-image.png` 1200×630); verificación: los archivos existen, la OG image mide 1200×630 y no hay URLs de avatares externos

## 3. Contenido y estructura

- [x] 3.1 Crear la fuente de datos tipada del perfil (identidad, hero, expertise, stack, about/experiencia, contacto, analytics) y la content collection `projects` con schema Zod; verificación: `npm run build` pasa con la colección vacía y los valores coinciden con la línea base
- [x] 3.2 Implementar desde cero el layout base, header y footer con navegación, skip link, selector de tema, menú móvil y crédito obligatorio a Laurent Begey / ThemeWagon; verificación: el primer Tab enfoca el skip link, el crédito es visible y los enlaces legales existen
- [x] 3.3 Implementar desde cero Hero, Expertise, Stack, About, Contact y la sección condicional Work; verificación: las secciones se renderizan con los textos de la línea base, no hay overflow horizontal a 320px, no hay formulario y Work se omite sin proyectos

## 4. Experiencia, SEO y privacidad

- [x] 4.1 Implementar tema claro/oscuro persistente, menú móvil accesible, scrollspy y reveals como mejora progresiva; verificación con Playwright: el tema sobrevive recarga, primera visita sigue al sistema, Escape cierra el menú y devuelve el foco, contenido visible sin JS y sin animación con `prefers-reduced-motion`
- [x] 4.2 Implementar metadata única por página, canonical en `https://luchrv.dev`, Open Graph, JSON-LD `Person`, sitemap y `robots.txt`; verificación: el HTML contiene las etiquetas y URLs absolutas, el JSON-LD parsea con `Person` y los perfiles reales, `/robots.txt` y el sitemap responden y son válidos
- [x] 4.3 Implementar `/police_privacy.html` y `/police_cookies.html` en inglés, enlazadas desde banner y footer, describiendo las herramientas reales; verificación: ambas rutas responden 200, tienen `lang="en"` y su contenido coincide con GA y `consent-v1`
- [x] 4.4 Implementar el banner de consentimiento y la carga condicionada de GA (`consent-v1`); verificación con Playwright: sin peticiones a `googletagmanager.com` antes de aceptar, carga tras aceptar, ninguna tras rechazar, el enlace del footer reabre el banner y sin analítica activa no aparece el banner
- [x] 4.5 Ejecutar auditoría axe WCAG 2.2 AA sobre home en claro y oscuro y ambas páginas legales; verificación: cero violaciones en todas las ejecuciones

## 5. Despliegue y documentación

- [x] 5.1 Reescribir `Dockerfile` multi-stage, `nginx.conf`, `.dockerignore` y `README.md`; verificación: `docker build` y `docker run -p 8080:80` sirven `/`, `/police_cookies.html`, `/police_privacy.html`, `/robots.txt` y `/sitemap-index.xml` con 200, y los comandos documentados funcionan
- [x] 5.2 Auditar `dist/` sobre el build local; verificación: `npm run build` y `npm run preview` sirven todas las páginas sin enlaces rotos, cero coincidencias de contenido ficticio de Folio o activos externos de demo, y sin archivos huérfanos

## 6. Integración, despliegue y cierre

- [x] 6.1 Ejecutar la batería completa de verificación local contra `astro preview` y comparar con la línea base; verificación: todos los checks de contenido, SEO, consentimiento, tema, menú, accesibilidad y Docker pasan y no hay diferencias visibles respecto a la línea base
- [ ] 6.2 Validar las specs principales y el change; verificación: `openspec validate --specs --strict` y `openspec validate rebuild-site-from-scratch --strict` pasan sin errores
- [x] 6.3 Hacer commit y push a `main`, esperar el deploy de Dokploy y verificar producción en `https://luchrv.dev`; verificación: el deployment queda `done`, la home y legales responden 200 con canonical `luchrv.dev`, el avatar/OG nuevos se sirven y las comprobaciones de consentimiento y axe pasan en producción

## Workflow follow-up

- Archivar el change cuando el despliegue esté verificado y la revisión requerida esté satisfecha.
- Comprobar el resultado archivado y actualizar el estado del repositorio.
