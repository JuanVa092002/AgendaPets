# AGENDA PETS — TEAM INTEGRATION ANALYSIS (THE 5 INTEGRATION STORIES)

> **Propósito**: Reconstruir técnicamente cómo Juan Carlos Pastas unificó los módulos desarrollados de forma aislada por los otros 4 integrantes del equipo para consolidar un producto operativo de extremo a extremo.

---

### Historia de Integración 1: La Unificación del Monorepo con Preservación Histórica
- **Qué existía antes:** El equipo trabajaba en dos repositorios completamente separados en GitHub: `AgendaPets/AgendaPets` (Frontend estático) y `AgendaPets/Backend_AgendaPets` (API Java). Esto provocaba desalineación continua de contratos REST y obligaba a despliegues descoordinados.
- **Qué estaba roto / desconectado:** Imposibilidad de correr pipelines de integración continua unificados; cambios en los DTOs de Java rompían silenciosamente las llamadas en JavaScript.
- **Acción Técnica de Juan Carlos:**
  - Ejecutó una reescritura de árboles de Git usando `git-filter-repo` para encapsular el historial del frontend en `apps/client` y el del backend en `apps/server`.
  - Fusionó ambos grafos acíclicos dirigidos mediante `git merge --allow-unrelated-histories` (commits `f579fc9` y `3cd879e`).
- **Archivos / Interfaces Afectadas:** Raíz del proyecto, `.gitignore`, unificación de submódulos en un solo árbol de control de versiones.
- **Resultado Operativo:** Un único repositorio atómico donde un commit puede mutar el backend y actualizar el cliente simultáneamente.

---

### Historia de Integración 2: Conexión del Frontend Estático a la API REST Autenticada con JWT
- **Qué existía antes:** El frontend funcionaba con mocks en memoria, objetos en `localStorage` no validados y datos ficticios. En paralelo, el backend tenía endpoints protegidos con Spring Security que rechazaban peticiones por falta de cabeceras.
- **Qué estaba roto / desconectado:** Los botones de "Reservar", "Iniciar Sesión" y el dashboard administrativo arrojaban errores de red o CORS al interactuar con el backend desplegado.
- **Acción Técnica de Juan Carlos (Commit `bf1ad80`):**
  - Diseñó el módulo `apps/client/js/api.js` (`AgendaApi`), creando un wrapper de `fetch` que inyecta automáticamente la cabecera `Authorization: Bearer <token>`.
  - Diseñó `apps/client/js/config.js` para alternar limpiamente entre `http://localhost:8080` y el endpoint remoto de producción.
  - Refactorizó `admin.js`, `citas.js` y `reservar.js` para consumir la API real.
- **Resultado Operativo:** El flujo completo de autenticación y carga de reservas pasó a interactuar contra la base de datos real en Neon PostgreSQL.

---

### Historia de Integración 3: La Pantalla de Revisión Editable y Snapshots de Estado
- **Qué existía antes:** Carol Piñeros había agregado botones para persistir borradores, pero el usuario no tenía forma de validar sus datos consolidados antes de enviar la cita final. Si cometía un error en el paso 4, debía retroceder manualmente arriesgando perder los datos seleccionados.
- **Qué estaba roto / desconectado:** El paso final de reserva carecía de una interfaz de edición granular; el usuario no podía modificar la mascota sin desmarcar los servicios ya seleccionados.
- **Acción Técnica de Juan Carlos (Commit `4c7adcf`):**
  - Creó la pantalla de consolidación en tarjetas segmentadas (`resumen-cita` con tarjetas clickeables para Servicios, Mascota y Horario).
  - Implementó las funciones de snapshot en memoria (`guardarSnapshot()` y `restaurarSnapshot()`), permitiendo pausar la confirmación, abrir el modal de edición de una sección específica y volver sin mutar destructivamente el estado general.
- **Resultado Operativo:** Reducción drástica de la fricción en el funnel de agendamiento, permitiendo edición puntual y validación previa a la llamada REST de confirmación.

---

### Historia de Integración 4: Control de Acceso Basado en Roles (RBAC) y Redirección Dinámica
- **Qué existía antes:** Valeria Díaz y Juan Camilo Acevedo habían maquetado formularios de login y navbars estáticos, mientras Diego Rojas había maquetado las vistas del panel de administración (`VAdmin/`). No existía conexión entre el inicio de sesión y la visibilidad de los menús administrativos.
- **Qué estaba roto / desconectado:** Un cliente común podía ver enlaces al panel de administración o un administrador logueado no era redirigido a su consola de gestión.
- **Acción Técnica de Juan Carlos (Commits `4099d95`, `876dbca`, `d8a8572`):**
  - Conectó el payload del token JWT decodificado en `auth.js` para detectar los claims de rol (`ROLE_ADMIN` vs `ROLE_CLIENTE`).
  - Implementó guardas de redirección automática: si el usuario es `ADMIN`, el login lo envía a `VAdmin/dashboard.html`; si es `CLIENTE`, lo envía a `index.html` o a continuar su reserva activa.
  - Modificó dinámicamente el navbar para inyectar el botón de administración únicamente cuando la sesión posee privilegios de administrador.
- **Resultado Operativo:** Segregación completa de roles en la interfaz web respaldada por las reglas de seguridad de Spring Security.

---

### Historia de Integración 5: Modularización Arquitectónica de CSS y Design Tokens
- **Qué existía antes:** Cada desarrollador añadía estilos inline o en hojas de estilo desorganizadas (`styles.css`, `home.css`, `styles-admin.css`) con colisiones de selectores y colores inconsistentes.
- **Qué estaba roto / desconectado:** En dispositivos móviles los botones de continuar y borrador se desalineaban, los modales se desbordaban y los cambios de estilo en una página rompían componentes en otras.
- **Acción Técnica de Juan Carlos (Commit `2eae080`):**
  - Creó un sistema de tokens de diseño (`apps/client/css/tokens.css`) centralizando la paleta cromática, tipografías y espaciados.
  - Reestructuró el CSS en carpetas por responsabilidad: `css/components/` (auth, footer, navbar, team-carousel) y `css/pages/` (admin, citas, home, reservar, sobre-nosotros).
- **Resultado Operativo:** Estabilidad visual en todas las pantallas y eliminación de efectos secundarios colaterales en la interfaz.

