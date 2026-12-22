# Spec Delta

## Purpose

Define la experiencia de navegación, apariencia y accesibilidad del sitio para que cualquier visitante, en cualquier dispositivo y con cualquier capacidad, pueda consumir el contenido cómodamente.

## ADDED Requirements

### Requirement: Diseño responsive mobile-first
El sitio SHALL adaptarse desde 320px de ancho en adelante sin scroll horizontal ni contenido cortado, manteniendo legibilidad y jerarquía tipográfica en móvil, tablet y escritorio.

#### Scenario: Visitante en móvil estrecho
- **WHEN** un visitante abre cualquier página con 320px de ancho
- **THEN** el contenido se refluye sin scroll horizontal y todos los controles son utilizables

### Requirement: Navegación principal accesible
El sitio SHALL incluir un header con navegación hacia las secciones principales y un enlace "saltar al contenido" como primer elemento enfocable; el menú móvil MUST ser operable por teclado, exponer `aria-expanded` y cerrarse con Escape.

#### Scenario: Navegación por teclado
- **WHEN** un usuario pulsa Tab desde el inicio de la página
- **THEN** el primer foco visible es el enlace para saltar al contenido principal

#### Scenario: Cerrar menú móvil con teclado
- **WHEN** el menú móvil está abierto y el usuario pulsa Escape
- **THEN** el menú se cierra y el foco vuelve al botón que lo abrió

### Requirement: Modo claro y oscuro persistente
El sitio SHALL ofrecer un selector de tema claro/oscuro que por defecto respeta `prefers-color-scheme`, persiste la elección del visitante en `localStorage` y no muestra un destello del tema incorrecto al cargar.

#### Scenario: Visitante cambia de tema
- **WHEN** el visitante selecciona el tema oscuro y recarga la página
- **THEN** la página carga directamente en tema oscuro sin parpadeo del tema claro

#### Scenario: Primera visita
- **WHEN** el visitante llega sin preferencia guardada y su sistema usa tema claro
- **THEN** el sitio se muestra en tema claro

### Requirement: Soporte de movimiento reducido
El sitio SHALL respetar `prefers-reduced-motion: reduce` desactivando o reduciendo animaciones de reveal, transiciones y desplazamientos decorativos.

#### Scenario: Usuario con movimiento reducido
- **WHEN** el sistema operativo del visitante solicita movimiento reducido
- **THEN** las animaciones de aparición y transiciones decorativas no se reproducen y el contenido se muestra visible

### Requirement: Contenido visible sin JavaScript
El contenido principal SHALL ser visible aunque JavaScript no se ejecute o falle; los efectos de reveal y mejoras interactivas MUST comportarse como mejora progresiva.

#### Scenario: Navegador sin JavaScript
- **WHEN** un visitante carga el sitio con JavaScript deshabilitado
- **THEN** todas las secciones y enlaces son visibles y utilizables, sin elementos ocultos por clases de animación

### Requirement: Accesibilidad WCAG 2.2 AA
El sitio SHALL cumplir WCAG 2.2 nivel AA: estructura semántica con landmarks, texto alternativo en imágenes (incluido el avatar), foco visible, contraste suficiente y controles con nombre accesible.

#### Scenario: Auditoría de accesibilidad
- **WHEN** se ejecuta una auditoría automatizada de accesibilidad sobre las páginas públicas
- **THEN** no se reportan violaciones de contraste, foco, nombres accesibles ni estructura semántica
