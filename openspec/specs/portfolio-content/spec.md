# portfolio-content

## Purpose

Define el contenido visible y las secciones del portfolio personal para comunicar la experiencia y especialización de Evers Rivero con contenido veraz y sin material de plantilla ficticio.

## Requirements

### Requirement: Hero de presentación profesional
El sitio SHALL mostrar en la página de inicio un hero con el nombre del titular, su rol/especialización, una propuesta de valor breve y una llamada a la acción principal hacia contacto, visible sin scroll horizontal en móvil y escritorio.

#### Scenario: Visitante carga la página de inicio
- **WHEN** un visitante abre la raíz del sitio en móvil o escritorio
- **THEN** ve el nombre "Evers Rivero", su rol/especialización, la propuesta de valor y un CTA de contacto
- **AND** no aparece la identidad ficticia de la plantilla ("Eliott") ni texto de relleno

### Requirement: Áreas de especialización
El sitio SHALL agrupar las capacidades profesionales en áreas temáticas con una descripción breve cada una, sin barras de progreso ni porcentajes de dominio.

#### Scenario: Visitante revisa la sección de especialidades
- **WHEN** el visitante navega a la sección de especialidades
- **THEN** ve áreas agrupadas (por ejemplo Product Engineering, Cloud Architecture, Intelligent Automation) con descripciones concisas

### Requirement: Stack tecnológico agrupado
El sitio SHALL listar las tecnologías representativas agrupadas por categoría (backend, frontend, bases de datos, cloud/DevOps u otras que aplique).

#### Scenario: Visitante revisa el stack
- **WHEN** el visitante consulta la sección de stack
- **THEN** las tecnologías se muestran en etiquetas agrupadas por categoría

### Requirement: Proyectos destacados solo con contenido real
La sección de proyectos destacados SHALL mostrar únicamente proyectos reales y verificables con nombre, descripción, problema/solución y tecnologías; si no hay proyectos reales disponibles, la sección MUST omitirse por completo.

#### Scenario: Existen proyectos reales
- **WHEN** el sitio se publica con al menos un proyecto real en la colección de contenido
- **THEN** cada proyecto muestra su nombre, descripción y tecnologías, y un enlace solo si existe una URL pública válida

#### Scenario: No existen proyectos reales
- **WHEN** el sitio se publica sin proyectos reales
- **THEN** la sección de proyectos no se renderiza
- **AND** no aparecen proyectos de ejemplo como Novu, Finlo u Orea

### Requirement: About y prueba social verificables
La biografía SHALL reflejar la trayectoria real y los años de experiencia confirmados; los testimonios, métricas o reseñas MUST omitirse salvo que sean reales y verificables.

#### Scenario: No hay testimonios reales
- **WHEN** el contenido no incluye testimonios reales
- **THEN** no se renderiza la sección de reseñas y no se muestran métricas inventadas como "28% de conversión"

### Requirement: Canales de contacto directos
El sitio SHALL ofrecer contacto por correo (`luchrv@gmail.com`), GitHub y LinkedIn, con un CTA visible al final de la página; un formulario de contacto solo SHALL mostrarse si existe un endpoint funcional y protección antispam.

#### Scenario: Visitante quiere contactar
- **WHEN** el visitante usa el CTA de contacto
- **THEN** puede abrir el correo, el perfil de GitHub o LinkedIn del titular mediante enlaces válidos

#### Scenario: Formulario sin backend
- **WHEN** no existe un endpoint funcional de recepción de mensajes
- **THEN** el formulario no se muestra y el contacto se resuelve con `mailto:` y enlaces sociales

### Requirement: Idioma del contenido coherente
Todo el contenido principal SHALL estar redactado en un único idioma coherente y el atributo `lang` del documento MUST coincidir con ese idioma.

#### Scenario: Visitante inspecciona el idioma
- **WHEN** se renderiza cualquier página pública
- **THEN** el atributo `lang` coincide con el idioma del contenido visible de esa página

### Requirement: Sin contenido ficticio de la plantilla en producción
El build de producción MUST NOT contener el nombre "Eliott", texto lorem ipsum, reseñas ficticias, artículos de blog inventados ni enlaces a cuentas de demostración de la plantilla.

#### Scenario: Auditoría del build
- **WHEN** se inspecciona el HTML generado en `dist/`
- **THEN** no aparecen cadenas de contenido ficticio de la plantilla ni enlaces a perfiles de demo y quedan los enlaces reales del titular
