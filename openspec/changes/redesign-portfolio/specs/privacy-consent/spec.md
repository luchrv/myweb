# Spec Delta

## Purpose

Define cómo el sitio gestiona el consentimiento de cookies y la carga de herramientas de analítica, garantizando que no se instalen cookies no esenciales sin permiso y que las políticas legales sigan disponibles.

## ADDED Requirements

### Requirement: Banner solo cuando hay cookies no esenciales
El sitio SHALL mostrar un banner de consentimiento únicamente cuando exista al menos una cookie o herramienta no esencial configurada (por ejemplo Google Analytics); si no hay ninguna, el banner MUST NOT mostrarse.

#### Scenario: Sin herramientas no esenciales configuradas
- **WHEN** el sitio se despliega sin analítica ni cookies no esenciales
- **THEN** el visitante no ve ningún banner de cookies

### Requirement: Analítica condicionada al consentimiento
Ningún script de analítica (incluido `gtag.js` de Google Analytics) SHALL cargarse ni ejecutarse antes de que el visitante acepte explícitamente las cookies no esenciales.

#### Scenario: Primera visita sin decisión previa
- **WHEN** un visitante carga el sitio por primera vez sin haber decidido sobre las cookies no esenciales
- **THEN** no se realiza ninguna petición a `googletagmanager.com` ni se crean cookies de analítica antes de la aceptación

#### Scenario: Visitante acepta las cookies
- **WHEN** el visitante acepta las cookies no esenciales
- **THEN** la analítica se carga y la decisión queda persistida para visitas posteriores

### Requirement: Decisión de consentimiento reversible
El banner SHALL ofrecer opciones claras para aceptar y rechazar cookies no esenciales, persistir la elección del visitante y permitir cambiarla posteriormente desde un enlace accesible en el footer.

#### Scenario: Visitante rechaza las cookies
- **WHEN** el visitante rechaza las cookies no esenciales
- **THEN** el banner se cierra sin cargar analítica y la decisión se recuerda en visitas posteriores

#### Scenario: Visitante revoca su aceptación
- **WHEN** un visitante que había aceptado abre el enlace de preferencias de cookies del footer y rechaza
- **THEN** la analítica deja de cargarse en las siguientes páginas y el estado se actualiza

### Requirement: Políticas enlazadas desde el consentimiento
El banner y el footer SHALL enlazar a la política de privacidad y la política de cookies vigentes, que describirán con exactitud las herramientas y cookies realmente utilizadas.

#### Scenario: Visitante consulta las políticas desde el footer
- **WHEN** el visitante activa el enlace de política de cookies o privacidad
- **THEN** llega a una página legal disponible que refleja las herramientas reales del sitio
