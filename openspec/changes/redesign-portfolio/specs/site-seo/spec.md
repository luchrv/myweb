# Spec Delta

## Purpose

Define cómo el sitio se presenta a buscadores y redes sociales para que luchrv.dev sea indexable, compartible y atribuible correctamente a Evers Rivero.

## ADDED Requirements

### Requirement: Metadata única por página
Cada página pública SHALL incluir `title`, meta `description` únicos, URL canónica absoluta en `https://luchrv.dev`, y etiquetas Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`).

#### Scenario: Página compartida en redes
- **WHEN** una página se comparte mediante Open Graph
- **THEN** la vista previa muestra su título, descripción e imagen absoluta servida desde `luchrv.dev`
- **AND** la URL canónica apunta al dominio `luchrv.dev`

### Requirement: Datos estructurados Person
La página de inicio SHALL incluir JSON-LD válido de tipo `Person` con el nombre, rol profesional, URL del sitio y perfiles públicos verificados (GitHub y LinkedIn).

#### Scenario: Buscador analiza la página de inicio
- **WHEN** un rastreador o validador lee el JSON-LD de la página de inicio
- **THEN** encuentra un objeto `Person` válido con nombre "Evers Rivero" y `sameAs` con los perfiles reales

### Requirement: Sitemap y robots accesibles
El sitio SHALL exponer un sitemap XML con todas las páginas públicas y un `robots.txt` que permita el rastreo y referencie la URL absoluta del sitemap en `luchrv.dev`.

#### Scenario: Rastreador consulta robots.txt
- **WHEN** un rastreador solicita `/robots.txt`
- **THEN** recibe un archivo válido con la directiva `Sitemap:` apuntando al sitemap en `https://luchrv.dev`

#### Scenario: Rastreador consulta el sitemap
- **WHEN** un rastreador solicita el sitemap declarado
- **THEN** obtiene un XML válido con las URLs públicas del sitio

### Requirement: Activos sociales auto-hospedados
El avatar, el favicon y la imagen Open Graph SHALL servirse desde el propio dominio `luchrv.dev` y MUST NOT depender de `avatars.githubusercontent.com` ni de dominios de terceros.

#### Scenario: Página sin imágenes externas de identidad
- **WHEN** se inspecciona el HTML y los activos de producción
- **THEN** el avatar, favicon y la imagen OG tienen origen en `luchrv.dev` y no existe ninguna referencia a `avatars3.githubusercontent.com`

### Requirement: URLs existentes preservadas
Las URLs públicas de las políticas (`/police_cookies.html` y `/police_privacy.html`) SHALL seguir siendo accesibles tras el cambio, ya sea en la misma ruta o mediante redirección permanente.

#### Scenario: Visitante abre la política de cookies antigua
- **WHEN** un visitante solicita `/police_cookies.html`
- **THEN** la política de cookies carga correctamente con estado 200 o se redirige de forma permanente a su nueva ubicación
