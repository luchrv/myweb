# Design

## Context

Ver `proposal.md` para la motivación. El sitio actual está desplegado en `https://luchrv.dev` con Astro 7 y Tailwind 4, y su comportamiento está descrito por las specs principales en `openspec/specs/` (`portfolio-content`, `site-experience`, `site-seo`, `privacy-consent`). La plantilla de referencia es Folio (ThemeWagon), cuyo crédito en el footer es obligatorio.

La reescritura es de implementación, no de producto: el resultado visible y observable debe ser equivalente al actual. Existe el tag histórico `pre-redesign` (apunta al sitio antiguo anterior a Astro), pero no una protección para la implementación Astro actual.

## Goals / Non-Goals

**Goals:**

- Reconstruir el sitio desde cero en Astro con una base de código nueva, limpia y escrita de nuevo, usando Folio como referencia visual y las specs como contrato de comportamiento.
- Demostrar equivalencia funcional, visual y de accesibilidad antes y después del despliegue.
- Dejar un punto de rollback (`pre-rebuild`) de la versión actual.

**Non-Goals:**

- Cambiar el diseño, la paleta, la tipografía, las secciones, los textos, el idioma o las URLs.
- Añadir proyectos a Work, blog, reseñas, formulario de contacto o nuevas integraciones.
- Cambiar de framework, de dominio o de configuración de Dokploy.
- Modificar las specs principales ni abrir un nuevo change de producto.

## Decisions

### D1. Clean-room sobre Astro + Tailwind 4

Se mantiene Astro en modo estático, Tailwind 4 vía plugin de Vite y fuentes auto-hospedadas con Fontsource. Se instalan las dependencias desde cero y se reescriben `package.json`, `astro.config.mjs`, `tsconfig.json` y todos los archivos de `src/`, `public/` y configuración de despliegue sin copiar la implementación anterior.

- Referencias permitidas: la plantilla Folio (HTML/estilos/JS) para la dirección visual, los valores de contenido real ya aprobados y las specs.
- Alternativa: editar el código actual → descartada, contradice el objetivo de construir de cero.

### D2. Estructura nueva orientada a secciones y contenido

Organización nueva y explícita: capa de contenido tipada (datos del perfil, expertise, stack, about/experiencia y contacto), colección `projects` con schema Zod vacía, layout base para SEO/tema/scripts, componentes de sección y páginas legales. El comportamiento de cada pieza se deriva de las specs existentes, no de la implementación anterior.

### D3. Mismos tokens visuales validados

Se conserva la dirección visual de Folio: tipografías PT Sans (display) y DM Sans (body), estética zinc claro/oscuro, acento naranja con dos niveles (`accent` para texto según tema y `brand` para superficies sólidas con texto blanco), de modo que el contraste WCAG 2.2 AA medido siga pasando en claro, oscuro y páginas legales.

### D4. JavaScript propio mínimo y consentimiento condicionado

Sin Alpine.js ni dependencias de runtime para UI: menú móvil accesible, toggle de tema con persistencia y sin destello, scrollspy/reveals como mejora progresiva y banner de consentimiento con `consent-v1` en `localStorage`. Google Analytics solo se inyecta tras aceptación explícita; rechazar es equivalente y el footer permite cambiar la decisión. Si la analítica está desactivada, no hay banner.

### D5. SEO y activos regenerados

Cada página emite metadata única, canonical absoluto en `https://luchrv.dev`, Open Graph y JSON-LD `Person` en la home. Sitemap con `@astrojs/sitemap` y `robots.txt` generado con la URL absoluta del sitemap. Avatar optimizado con `astro:assets` desde `~/Pictures/perfil.jpg`, favicon y `og-image.png` (1200×630) regenerados desde cero.

### D6. Despliegue reproducible

`Dockerfile` multi-stage (`node:22-alpine` build → `nginx:alpine` con `dist/`), `nginx.conf` con gzip, cabeceras de seguridad, caché de assets y soporte de rutas `.html`; `.dockerignore` y `README.md` reescritos. Dokploy permanece con build tipo Dockerfile, rama `main`, puerto 80.

### D7. Estrategia de verificación de equivalencia

Antes de borrar la implementación actual se toma una línea base fuera del repo (capturas claro/oscuro/móvil, HTML de metas/JSON-LD y comprobaciones automatizadas). Después de reescribir se ejecuta de nuevo una batería equivalente: build, comprobaciones de contenido/SEO/consentimiento/tema/menú/sin JS/reduced-motion, auditorías axe WCAG 2.2 AA en claro/oscuro y legales, build y prueba local de Docker, y verificación sobre `https://luchrv.dev` tras el deploy.

## Risks / Trade-offs

- **Deriva visual o de contenido al reescribir** → línea base con capturas y checks automatizados antes de borrar; comparar resultados después y ajustar hasta equivalencia.
- **Regresión de accesibilidad o contraste** → conservar tokens ya validados y re-ejecutar axe en todas las páginas y temas antes de desplegar.
- **Regresión de consentimiento o carga de analytics** → pruebas de red que verifican cero peticiones a `googletagmanager.com` antes de aceptar, carga tras aceptar y nula tras rechazar.
- **Pérdida de crédito de licencia o de activos** → el crédito a Laurent Begey / ThemeWagon está exigido por las specs y se verifica; la foto fuente se toma de `~/Pictures/perfil.jpg` y se confirma antes de borrar.
- **Pérdida de rollback** → crear el tag `pre-rebuild` sobre el commit actual antes de cualquier borrado y no reutilizar `pre-redesign`.
- **Deploy lento o fallido en Dokploy** → las imágenes base ya están cacheadas en el VPS y el build type es Dockerfile; verificar logs y estado de la app tras el push.

## Migration Plan

1. Crear tag `pre-rebuild` sobre el HEAD actual y guardar la línea base de verificación fuera del repo.
2. Eliminar la implementación actual del repo (código, config, assets y páginas) sin tocar `openspec/` ni el tag de respaldo.
3. Construir el proyecto Astro nuevo desde cero e implementar todas las secciones, páginas legales, SEO, consentimiento y despliegue.
4. Ejecutar la batería completa de verificación local y comparar contra la línea base; corregir diferencias.
5. Commit y push a `main`; Dokploy reconstruye y despliega; verificar producción (200, canonical, contenido, legales, consentimiento, axe).
6. Rollback: revertir el commit de la reescritura o redesplegar el commit marcado por `pre-rebuild`.

## Open Questions

Ninguna. Decisiones confirmadas con el usuario: nuevo change en este repo, reescritura completa en Astro, resultado visible y comportamiento idénticos al sitio actual.
