# AgendaPets — Fases 3 y 5: Rutas Frontend y Endpoints Backend

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Inventariar de forma exhaustiva cada superficie web del cliente y cada endpoint REST del servidor.

---

## 1. Inventario de Rutas y Superficies Frontend (Fase 3)

| Ruta / Archivo | Rol / Usuario | Propósito de la Pantalla | API Backend Usada | Estado | Evidencia |
|---|---|---|---|---|---|
| `/` ó `index.html` | Público / Todos | Landing page institucional, propuesta de valor, social proof, contador de promo y llamado a la acción principal. | Ninguna directa (carga navbar y footer asíncronos con sesión local). | VERIFICADO | `client/index.html:1-411` |
| `home.html` | Público | Redirección inmediata a `index.html`. | Ninguna | VERIFICADO | `client/home.html:5` |
| `reservar.html` | Público / Cliente | Wizard interactivo de 4 pasos para crear o reprogramar una cita de grooming. | `GET /api/servicios`<br>`GET /api/reservas/ocupadas`<br>`POST /api/reservas`<br>`PUT /api/reservas/{id}` | VERIFICADO | `client/reservar.html:1-175`, `client/js/reservar.js:1-404` |
| `citas-usuario.html` | Cliente (`CLIENTE`) | Vista "Mis citas": listado de reservas activas del cliente, opción de cancelar y acceso a reprogramación. | `GET /api/reservas`<br>`PATCH /api/reservas/{id}/estado` | VERIFICADO | `client/citas-usuario.html:1-125`, `client/js/citas.js:1-401` |
| `iniciarSesion.html` | Público / Admin | Vista dedicada de login con pestañas para "Cliente" y "Administrador". | `POST /api/auth/login` | VERIFICADO | `client/iniciarSesion.html:1-115`, `client/js/iniciarSesion.js:1-110` |
| `sobre-nosotros.html` | Público | Historia de la peluquería, valores de marca y carrusel de miembros del equipo. | Ninguna directa | VERIFICADO | `client/sobre-nosotros.html:1-420`, `client/js/team-carousel.js:1-80` |
| `contacto.html` | Público | Información de sede, horarios y formulario de contacto. | Servicio externo Formspree (`POST https://formspree.io/f/mgoggjbr`) | VERIFICADO | `client/contacto.html:1-350`, `client/js/contacto.js:29` |
| `VAdmin/mis-servicios.html` | Administrador (`ADMIN`) | CRUD completo de servicios: crear, editar, alternar visibilidad y eliminar tratamientos. | `GET /api/servicios`<br>`POST /api/servicios`<br>`PUT /api/servicios/{id}`<br>`DELETE /api/servicios/{id}` | VERIFICADO | `client/VAdmin/mis-servicios.html:1-180`, `client/js/admin.js:1-337` |
| `VAdmin/mi-info.html` | Administrador (`ADMIN`) | Configuración de datos de contacto y nombre del establecimiento comercial. | **Ninguna** (Persiste en `localStorage` con clave `info_negocio`). | CONTRADICTORIO / PARCIAL | `client/VAdmin/mi-info.html:1-200`, `client/js/mi-info.js:1-90` |
| `VAdmin/dashboard.html` | Administrador (`ADMIN`) | Maqueta visual de historial de citas, métricas diarias y tarjetas de seguimiento. | **Ninguna** (Es una maqueta HTML con datos estáticos de Valentina Rios y Luna). | NO IMPLEMENTADO / MAQUETA | `client/VAdmin/dashboard.html:1-251` |

---

## 2. Detalle de Pantallas Principales del Frontend

### Pantalla 1: Wizard de Reserva (`reservar.html`)
- **Acción principal:** Agendar una cita de peluquería para una mascota seleccionando fecha y hora.
- **Acciones secundarias:** Cambiar de mes, alternar vista de semana, filtrar horas mañana/tarde, editar pasos previos desde el resumen.
- **Flujo de pasos:**
  1. *Servicios:* Tarjetas interactivas con checkbox múltiple, precio e icono (`icono()`).
  2. *Mascota:* Formulario de nombre, tipo (Perro/Gato), raza, tamaño (Pequeño, Mediano, Grande), notas especiales.
  3. *Fecha y Hora:* Mini calendario mensual con días pasados deshabilitados + selector de franja horaria filtrando horas de `GET /api/reservas/ocupadas`.
  4. *Confirmación:* Resumen estructurado. Si el usuario no tiene sesión activa, se despliega el modal `AgendaAuth.abrir({intent:"confirm"})` que registra o inicia sesión sin perder los datos del formulario.
- **Modo reprogramar (`?reprogramar=<id>`):** Carga la reserva existente vía `AgendaApi.reservas()`, precarga mascota y servicios, y permite seleccionar un nuevo horario enviando `PUT /api/reservas/{id}`.

### Pantalla 2: Mis Citas (`citas-usuario.html`)
- **Acción principal:** Supervisar turnos agendados y su estado (`PENDIENTE`, `CONFIRMADA`, `COMPLETADA`).
- **Acciones secundarias:**
  - Cancelar cita: Dispara SweetAlert de confirmación y llama `PATCH /api/reservas/{id}/estado` con `{"estado":"CANCELADA"}`.
  - Reprogramar cita: Redirige a `reservar.html?reprogramar=<id>`.
- **Estados:**
  - *No logueado:* Muestra mensaje *"Inicia sesión para consultar tus citas"* con botón para abrir modal de auth.
  - *Sin citas:* Muestra estado vacío ilustrado (*"No tienes citas"*).
  - *Error de carga:* Notificación de fallo de conexión con la API.

### Pantalla 3: Catálogo Admin (`VAdmin/mis-servicios.html`)
- **Acción principal:** Crear o actualizar servicios de peluquería en la base de datos.
- **Acciones secundarias:** Ocultar/mostrar servicio (campo `visible`), eliminar servicio con confirmación SweetAlert.
- **Protección de acceso:** Función autoejecutable `protegerAdmin()` al inicio de `admin.js` que verifica que la sesión local tenga `rol === "admin"`. El backend a su vez rechaza peticiones sin token JWT con `ROLE_ADMIN`.

---

## 3. Inventario Completo de Endpoints Backend (Fase 5)

| Método | Ruta | Auth Requerida | Rol Mínimo | Propósito | Request Body | Response Body | Tests en Código | Estado |
|---|---|---|---|---|---|---|---|---|
| `GET` | `/health` / `/api/health` | No | Público | Healthcheck para Render y monitoreo | Ninguno | `{"status":"ok","service":"agendapets-api"}` | No | VERIFICADO |
| `POST` | `/api/auth/login` | No | Público | Autenticar usuario y emitir token JWT | `{"correo":"...", "contrasena":"..."}` (acepta alias `email`/`password`) | `AuthResponseDTO` (token, usuarioId, nombre, correo, rol) | No (auditado HTTP) | VERIFICADO |
| `POST` | `/registro` / `/api/usuarios/registro` | No | Público | Registrar nuevo usuario cliente | `{"nombre":"...", "correo":"...", "contrasena":"..."}` | `UsuarioResponseDTO` (rol asignado siempre CLIENTE) | No (auditado HTTP) | VERIFICADO |
| `GET` | `/api/servicios` / `/servicios` | No | Público | Listar servicios (filtra `visible=true` si no es ADMIN) | Ninguno | `List<ServicioResponseDTO>` | No (auditado HTTP) | VERIFICADO |
| `GET` | `/api/servicios/{id}` | No | Público | Obtener detalle de un servicio por su ID | Ninguno | `ServicioResponseDTO` | No (auditado HTTP) | VERIFICADO |
| `POST` | `/api/servicios` | Sí (JWT) | `ADMIN` | Crear nuevo tratamiento en el catálogo | `ServicioRequestDTO` (nombre, descripcion, precio, duracion) | `ServicioResponseDTO` (201 Created) | No (auditado HTTP) | VERIFICADO |
| `PUT` | `/api/servicios/{id}` | Sí (JWT) | `ADMIN` | Actualizar datos o visibilidad de un servicio | `ServicioRequestDTO` | `ServicioResponseDTO` (200 OK) | No (auditado HTTP) | VERIFICADO |
| `DELETE` | `/api/servicios/{id}` | Sí (JWT) | `ADMIN` | Eliminar servicio del catálogo | Ninguno | `{"mensaje":"Servicio eliminado correctamente."}` | No (auditado HTTP) | VERIFICADO |
| `GET` | `/api/reservas/ocupadas` | No | Público | Listar franjas horarias ocupadas sin exponer datos personales | Ninguno | `List<Map<id, fecha, hora>>` | No (auditado HTTP) | VERIFICADO |
| `GET` | `/api/reservas` | Sí (JWT) | `CLIENTE` / `ADMIN` | Listar reservas (ADMIN ve todas, CLIENTE solo las suyas) | Params: `?correo=` o `?usuarioId=` | `List<ReservaResponseDTO>` | No (auditado HTTP) | VERIFICADO |
| `GET` | `/api/reservas/{id}` | Sí (JWT) | `CLIENTE` / `ADMIN` | Consultar reserva por ID con validación de dueño | Ninguno | `ReservaResponseDTO` (403 si es de otro) | No (auditado HTTP) | VERIFICADO |
| `POST` | `/api/reservas` | Sí (JWT) | `CLIENTE` / `ADMIN` | Crear reserva asociando mascota y servicios | `ReservaRequestDTO` (fecha, hora, mascota, servicios) | `ReservaResponseDTO` (201 Created) | No (auditado HTTP) | VERIFICADO |
| `PUT` | `/api/reservas/{id}` | Sí (JWT) | `CLIENTE` / `ADMIN` | Reprogramar fecha/hora o servicios de la reserva | `ReservaRequestDTO` | `ReservaResponseDTO` (200 OK) | No (auditado HTTP) | VERIFICADO |
| `PATCH` | `/api/reservas/{id}/estado` | Sí (JWT) | `CLIENTE` / `ADMIN` | Modificar estado de la reserva (ej. CANCELADA) | `{"estado":"CANCELADA"}` | `ReservaResponseDTO` (200 OK) | No (auditado HTTP) | VERIFICADO |
| `DELETE` | `/api/reservas/{id}` | Sí (JWT) | `ADMIN` | Eliminar definitivamente una reserva | Ninguno | `{"mensaje":"Reserva eliminada/cancelada..."}` | No (auditado HTTP) | VERIFICADO |
| `GET` | `/api/mascotas` | Sí (JWT) | `CLIENTE` / `ADMIN` | Listar mascotas (ADMIN ve todas, CLIENTE solo las suyas) | Params: `?correo=` o `?usuarioId=` | `List<MascotaResponseDTO>` | No (auditado HTTP) | VERIFICADO |
| `GET` | `/api/mascotas/{id}` | Sí (JWT) | `CLIENTE` / `ADMIN` | Obtener mascota por ID con validación de dueño | Ninguno | `MascotaResponseDTO` | No (auditado HTTP) | VERIFICADO |
| `POST` | `/api/mascotas` | Sí (JWT) | `CLIENTE` / `ADMIN` | Registrar nueva mascota | `MascotaRequestDTO` (nombre, raza, tipo, tamano, notas) | `MascotaResponseDTO` (201 Created) | No (auditado HTTP) | VERIFICADO |
| `PUT` | `/api/mascotas/{id}` | Sí (JWT) | `CLIENTE` / `ADMIN` | Actualizar datos de una mascota propia | `MascotaRequestDTO` | `MascotaResponseDTO` (200 OK) | No (auditado HTTP) | VERIFICADO |
| `DELETE` | `/api/mascotas/{id}` | Sí (JWT) | `ADMIN` | Eliminar mascota del sistema | Ninguno | `{"mensaje":"Mascota eliminada correctamente."}` | No (auditado HTTP) | VERIFICADO |
| `GET` | `/api/usuarios` | Sí (JWT) | `ADMIN` | Listar todos los usuarios del sistema | Ninguno | `List<UsuarioResponseDTO>` | No (auditado HTTP) | VERIFICADO |
| `GET` | `/api/usuarios/{id}` | Sí (JWT) | `ADMIN` | Obtener usuario por ID | Ninguno | `UsuarioResponseDTO` | No (auditado HTTP) | VERIFICADO |
| `PUT` | `/api/usuarios/{id}` | Sí (JWT) | `ADMIN` | Modificar usuario existente | `UsuarioRequestDTO` | `UsuarioResponseDTO` | No (auditado HTTP) | VERIFICADO |
| `DELETE` | `/api/usuarios/{id}` | Sí (JWT) | `ADMIN` | Dar de baja a un usuario | Ninguno | `{"mensaje":"Usuario eliminado correctamente."}` | No (auditado HTTP) | VERIFICADO |
| `GET` | `/api/negocio` | No | Público | Obtener información de contacto del establecimiento | Ninguno | `NegocioInfo` (nombre, correo, direccion, telefono) | No | VERIFICADO |
| `PUT` | `/api/negocio` | Sí (JWT) | `ADMIN` | Actualizar información del establecimiento | `NegocioInfoRequestDTO` | `NegocioInfo` | No | VERIFICADO |

---

## 4. Patrones de Comunicación y Protocolos

- **Tipo de API:** REST / JSON síncrono sobre HTTP/1.1 y HTTP/2 (TLS provisto por Render y Vercel).
- **GraphQL:** NO ENCONTRADO.
- **WebSockets / SSE:** NO ENCONTRADO (las citas se refrescan por recarga o navegación).
- **Webhooks entrantes:** NO ENCONTRADO.
- **Idempotencia:** No se implementan cabeceras `Idempotency-Key` en creación de citas.
- **Rate Limiting:** No existe rate limiter a nivel de aplicación (sin Bucket4j ni Redis).
