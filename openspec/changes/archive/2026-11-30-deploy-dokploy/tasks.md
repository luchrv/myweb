# Tasks

## 1. Archivos de despliegue

- [x] Crear `Dockerfile` (`nginx:alpine`, `COPY` de estáticos + `nginx.conf`, `EXPOSE 80`).
- [x] Crear `.dockerignore` (`.git`, `.atl/`, `.claude/`, `.opencode/`, `openspec/`, `README.md`).
- [x] Crear `nginx.conf` (gzip, caché `/assets/`, charset UTF-8, 404).

## 2. Corrección de dominio

- [x] En `index.html`: `og:url` → `https://luchrv.dev`.
- [x] En `index.html`: `canonical` → `https://luchrv.dev`.

## 3. Robots

- [x] Renombrar `robot.txt` → `robots.txt`.
- [x] Quitar la línea `Sitemap:` inválida.

## 4. Verificación

- [x] `docker build` local sin errores; `docker run -p 8080:80` sirve las 3 páginas.
- [x] `openspec validate deploy-dokploy` sin errores.
- [x] Configurar Dokploy (Application, source GitHub, Dockerfile, puerto 80, dominio `luchrv.dev`).
