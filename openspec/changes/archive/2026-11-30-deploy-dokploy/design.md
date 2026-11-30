# Design

## Contexto

Sitio 100% estático (HTML + CSS + JS), sin framework ni paso de build. Dokploy despliega con Docker; para estáticos la vía más simple y predecible es un `Dockerfile` con nginx, frente a Nixpacks (que no detecta bien proyectos sin `package.json`).

## Decisión: Dockerfile + nginx

```
┌────────────── GitHub luchrv/myweb (main) ──────────────┐
│  Dockerfile (nginx:alpine)  →  imagen inmutable        │
│  COPY . /usr/share/nginx/html                          │
│  COPY nginx.conf /etc/nginx/conf.d/default.conf        │
└────────────────────────────────────────────────────────┘
        │  Dokploy: build + deploy
        ▼
   Traefik (proxy interno) → https://luchrv.dev
```

- `nginx.conf` mínimo: `gzip on`, caché larga para `/assets/`, `charset utf-8`, `error_page 404`.
- `.dockerignore`: `.git`, `.atl/`, `.claude/`, `.opencode/`, `openspec/`, `README.md`.
- Los `index.html` vacíos de `assets/` se copian: son inofensivos y preservan la intención anti-listing (redundante con `autoindex off` de nginx, pero no molesta).

## Decisión: dominio canónico `luchrv.dev`

- `index.html`: `og:url` (línea 15) y `canonical` (línea 19) → `https://luchrv.dev`.
- `og:image`, favicon y avatar apuntan a GitHub: sin cambios.

## Decisión: robots

- Renombrar `robot.txt` → `robots.txt` (los crawlers buscan `/robots.txt` literal).
- Eliminar `Sitemap: http://luchrv.dev` (no existe sitemap; apuntaba al home). Un `sitemap.xml` puede añadirse después si se quiere SEO completo.

## Fuera de alcance

- No se toca el contenido ni la maquetación del sitio.
- No se añade CI/CD propio: Dokploy ya cubre build + deploy desde el repositorio.
