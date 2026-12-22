# Tasks

## 1. Decisiones y preparación

- [x] 1.1 Resolver con el usuario las Open Questions de `design.md` (proyectos reales, años de experiencia confirmados, idioma, GA/cookies, formulario) y registrar las respuestas; verificación: no queda ninguna pregunta abierta que cambie el alcance del build
- [x] 1.2 Crear un tag o rama de respaldo de la versión actual del sitio; verificación: `git tag --list` o `git branch --list` muestra `pre-redesign` apuntando al último commit
- [x] 1.3 Inicializar el proyecto Astro con Tailwind compilado en build y fuentes auto-hospedadas; verificación: `npm run build` genera `dist/index.html` sin referencias a `cdn.tailwindcss.com` ni a `fonts.googleapis.com`
- [x] 1.4 Convertir el `Dockerfile` a multi-stage (`node:22-alpine` build → `nginx:alpine` con `dist/`) y actualizar `.dockerignore` y `nginx.conf`; verificación: `docker build` y `docker run -p 8080:80` sirven el sitio en `http://localhost:8080`

## 2. Contenido y datos

- [x] 2.1 Crear `src/data/site.ts` con identidad, rol, propuesta de valor, áreas de especialización, stack agrupado, enlaces de contacto y flags de analítica/disponibilidad, usando datos reales confirmados; verificación: la home renderiza esos datos y el build no contiene "Eliott" ni lorem ipsum
- [x] 2.2 Definir la content collection `projects` con schema Zod (nombre, resumen, problema/solución, tecnologías, URL opcional); verificación: `npm run build` pasa con la colección vacía
- [x] 2.3 Publicar los proyectos reales decididos o, si no hay ninguno, omitir la sección Work; verificación: la sección solo aparece si hay entradas y cada tarjeta muestra sus datos y enlace válido

## 3. Layout, componentes y experiencia

- [x] 3.1 Portar el layout base, header y footer de Folio con navegación, enlace "saltar al contenido" y crédito obligatorio a Laurent Begey / ThemeWagon; verificación: el primer Tab enfoca el skip link y el crédito es visible en el footer
- [x] 3.2 Implementar Hero, Expertise, Stack, About y Contact con la estética de Folio; verificación: en 320px y escritorio no hay scroll horizontal y todas las secciones son legibles
- [x] 3.3 Implementar el toggle claro/oscuro con persistencia, respeto a `prefers-color-scheme` y sin destello al recargar; verificación: la preferencia sobrevive una recarga y la primera visita sigue el tema del sistema
- [x] 3.4 Implementar el menú móvil accesible por teclado con `aria-expanded` y cierre con Escape devolviendo el foco; verificación: recorrido manual con Tab y Escape
- [x] 3.5 Implementar reveals como mejora progresiva respetando `prefers-reduced-motion`; verificación: con JavaScript deshabilitado todo el contenido es visible y con movimiento reducido no hay animaciones
- [x] 3.6 Resolver contacto según la decisión: `mailto:` + GitHub + LinkedIn, o formulario con endpoint y antispam si se aprobó; verificación: los enlaces abren los destinos correctos y no hay formulario sin backend
- [x] 3.7 Ejecutar auditoría de accesibilidad (axe/Lighthouse) sobre las páginas públicas; verificación: sin violaciones de contraste, foco, nombres accesibles ni landmarks

## 4. SEO y activos

- [x] 4.1 Añadir metadata única por página (title, description, canonical absoluto en `luchrv.dev`) y Open Graph en el layout; verificación: el HTML de cada página contiene las etiquetas y URLs absolutas correctas
- [x] 4.2 Añadir JSON-LD `Person` en la home con nombre, rol, URL y `sameAs` de GitHub y LinkedIn reales; verificación: el JSON-LD valida y contiene los perfiles reales
- [x] 4.3 Generar sitemap con `@astrojs/sitemap` y `robots.txt` con la directiva `Sitemap:` absoluta; verificación: `/sitemap-index.xml` y `/robots.txt` responden y son válidos
- [x] 4.4 Auto-hospedar avatar, favicon e imagen Open Graph en `public/` (optimizados) y eliminar toda referencia a `avatars3.githubusercontent.com`; verificación: el grep sobre `dist/` no encuentra el dominio de GitHub avatars
- [x] 4.5 Conservar `/police_cookies.html` y `/police_privacy.html` accesibles y enlazadas desde banner y footer; verificación: ambas rutas responden 200 y reflejan las herramientas reales del sitio
- [x] 4.6 Auditar `dist/` en busca de contenido ficticio de Folio (Eliott, lorem ipsum, Novu/Finlo/Orea, reseñas, blog, enlaces demo); verificación: cero coincidencias y enlaces solo a perfiles reales

## 5. Privacidad y consentimiento

- [x] 5.1 Implementar `CookieBanner` y módulo de consentimiento (`consent-v1` en `localStorage`) condicionados por el flag de analítica; verificación: con analítica desactivada no aparece el banner
- [x] 5.2 Implementar aceptar/rechazar/persistir/revocar desde el footer y la carga de GA solo tras aceptar; verificación: en DevTools no hay peticiones a `googletagmanager.com` antes de aceptar y sí después, y rechazar no carga nada
- [x] 5.3 Actualizar las páginas legales y sus enlaces para describir las cookies y herramientas reales; verificación: el contenido legal coincide con lo que el sitio carga realmente

## 6. Integración, documentación y despliegue

- [x] 6.1 Actualizar `README.md` con comandos de desarrollo, build y notas de despliegue; verificación: los comandos documentados funcionan tal cual se describen
- [x] 6.2 Limpiar los artefactos del sitio anterior (`index.html`, `assets/`) que ya no se usen y verificar build + preview completos; verificación: `npm run build` y `npm run preview` sirven todas las páginas sin enlaces rotos y sin archivos huérfanos en `dist/`
- [x] 6.3 Verificar la validación OpenSpec del change; verificación: `openspec validate redesign-portfolio --strict` pasa sin errores
- [ ] 6.4 Fusionar a `main` y verificar el despliegue en Dokploy; verificación: `https://luchrv.dev` responde 200 con canonical `luchrv.dev`, sin contenido ficticio, y las páginas legales accesibles

## Workflow follow-up

- Archivar el change cuando el despliegue esté verificado y la revisión requerida esté satisfecha.
- Comprobar el resultado archivado y actualizar el estado del repositorio.
