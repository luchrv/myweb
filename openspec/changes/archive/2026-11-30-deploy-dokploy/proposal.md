# Proposal

## Why

El sitio (portfolio estático de LuChrV) no tiene un despliegue reproducible ni versionado: hoy se publica a mano y no existe `Dockerfile` ni configuración para Dokploy. Aprovechando que Dokploy ya está disponible como plataforma, se define el despliegue dentro del propio repositorio. De paso se corrigen dos inconsistencias de configuración: el dominio canónico está dividido entre `luchrv.dev` y `luchrv.com`, y el archivo de robots está mal nombrado.

## What Changes

- Se agrega `Dockerfile` basado en `nginx:alpine` para servir el sitio estático.
- Se agrega `.dockerignore` para excluir del build `.git/` y las carpetas de tooling (`.atl/`, `.claude/`, `.opencode/`, `openspec/`).
- Se agrega `nginx.conf` mínimo: gzip, caché de `/assets/`, charset UTF-8 y página 404.
- Se corrige el dominio canónico en `index.html`: `og:url` y `canonical` pasan de `https://luchrv.com` a `https://luchrv.dev`.
- Se renombra `robot.txt` → `robots.txt` y se quita la línea `Sitemap:` inválida (apuntaba al home).
- Los archivos `index.html` vacíos de `assets/` se conservan intactos: son guardas anti directory-listing (commit `ab05567`).

## Capabilities

### New Capabilities

Ninguna. Este cambio es tooling de despliegue + corrección de configuración, sin cambio de comportamiento a nivel de especificación (`skip_specs: true`).

### Modified Capabilities

Ninguna.

## Impact

- `index.html` — corrección de `og:url` y `canonical` (2 líneas).
- `robot.txt` → `robots.txt` — renombrado y limpieza de `Sitemap:`.
- Archivos nuevos de despliegue: `Dockerfile`, `.dockerignore`, `nginx.conf`.
- Sin cambios de dependencias ni de runtime (sitio 100% estático, sin build).
- Infraestructura: Dokploy conectado a `github.com/luchrv/myweb`, rama `main`, build tipo Dockerfile, puerto 80.
