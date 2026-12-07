# AgendaPets — Fase 7: Flujo de Negocio Completo

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Reconstruir la ruta real del usuario de principio a fin desde la evidencia del código.

---

## 1. Journey Real del Cliente (End-to-End)

```text
[Descubrir / Landing]
       │
       ▼
[Elegir Servicios en Wizard] ── (GET /api/servicios)
       │
       ▼
[Registrar Mascota] ─────────── (Formulario en wizard)
       │
       ▼
[Seleccionar Fecha y Hora] ──── (GET /api/reservas/ocupadas)
       │
       ▼
[Autenticación / Registro] ──── (POST /registro ó POST /api/auth/login -> JWT)
       │
       ▼
[Confirmar Cita] ────────────── (POST /api/reservas -> 201 Created)
       │
       ├─────────────────────────────────┐
       ▼                                 ▼
[Consultar "Mis Citas"]          [Reprogramar / Cancelar]
(GET /api/reservas)              (PUT /api/reservas/{id} ó
                                  PATCH /api/reservas/{id}/estado)
```

---

## 2. Matriz Detallada de Pasos del Flujo de Negocio

| Paso | Actor | Acción Realizada | Estado Antes | Estado Después | Endpoint Invocado | Evento / Side Effect | Evidencia en Código | Estado del Flujo |
|---|---|---|---|---|---|---|---|---|
| **1. Descubrimiento** | Visitante | Ingresa a la landing page y revisa promociones y servicios. | Sin interacción | Interesado en agendar | Ninguno | Carga de navbar/footer asíncrono y contador promo | `index.html`, `promo.js` | IMPLEMENTADO |
| **2. Selección de Servicio** | Visitante / Cliente | Abre `reservar.html` y selecciona uno o varios tratamientos (ej. Baño + Corte). | Paso 1 wizard, sin selección | Total en COP acumulado dinámicamente | `GET /api/servicios` | Actualiza barra `reserva-pick` con valor consolidado | `reservar.js:40-50` | IMPLEMENTADO |
| **3. Datos de Mascota** | Visitante / Cliente | Completa nombre, especie (Perro/Gato), raza, tamaño y notas de temperamento. | Paso 2 wizard | Formulario validado | Ninguno (almacenado en memoria JS) | Campos validados en frontend | `reservar.js:29-32` | IMPLEMENTADO |
| **4. Selección de Horario** | Visitante / Cliente | Escoge un día en el mini calendario y una hora libre (excluye ocupadas y domingos). | Paso 3 wizard | Fecha y hora seleccionadas | `GET /api/reservas/ocupadas` | Bloqueo de turnos ocupados y días no laborables | `reservar.js:52-82` | IMPLEMENTADO |
| **5. Autenticación On-The-Fly** | Visitante sin sesión | Al presionar "Confirmar", se despliega modal para crear cuenta o loguearse. | Sin sesión | Token JWT recibido y guardado en `localStorage` | `POST /registro` o `POST /api/auth/login` | Evento `agenda:sesion`, chip de usuario actualizado en navbar | `auth.js:269-307` | IMPLEMENTADO |
| **6. Creación de Reserva** | Cliente autenticado | Se envía payload completo de la cita a la API. | Reserva inexistente | Registro persistido en PostgreSQL con estado `PENDIENTE` | `POST /api/reservas` | SweetAlert de éxito y redirección a `index.html` | `reservar.js:213-231` | IMPLEMENTADO |
| **7. Consulta de Turnos** | Cliente autenticado | Ingresa a `citas-usuario.html` para verificar su reserva. | No visualizado | Lista de citas ordenadas cronológicamente con badge de estado | `GET /api/reservas` | Filtrado automático por email del token en backend | `citas.js:16-52` | IMPLEMENTADO |
| **8. Cancelación Autónoma** | Cliente autenticado | Hace clic en "Cancelar cita" y confirma en el modal. | Reserva `PENDIENTE` o `CONFIRMADA` | Reserva en estado `CANCELADA` | `PATCH /api/reservas/{id}/estado` | La cita desaparece de la vista activa y libera el turno | `citas.js:303-350` | IMPLEMENTADO |
| **9. Reprogramación** | Cliente autenticado | Hace clic en "Reprogramar" en una tarjeta de cita. | Fecha antigua | Cita redirigida a `reservar.html?reprogramar=<id>` con nuevo horario | `PUT /api/reservas/{id}` | Actualización de fecha/hora en BD | `reservar.js:310-374` | IMPLEMENTADO |
| **10. Notificación por Correo** | Sistema | Enviar correo de confirmación de reserva al cliente. | Cita creada | Correo en bandeja de entrada | Ninguno | **No existe emisor de correo en backend** | `server/documentacion.md:1219` | DISEÑADO PERO AUSENTE |
| **11. Pago en Línea** | Cliente | Pagar con tarjeta o pasarela digital el valor del servicio. | Cita sin pagar | Cita pagada | Ninguno | **No existe pasarela de pago (pago es en local)** | Código general | DISEÑADO PERO AUSENTE |
| **12. Gestión de Catálogo** | Administrador | Inicia sesión como admin y crea/edita precios en `/VAdmin/mis-servicios.html`. | Catálogo anterior | Catálogo actualizado para todos los clientes | `POST`/`PUT`/`DELETE /api/servicios` | Reflejo inmediato en el wizard de reserva | `admin.js:18-54` | IMPLEMENTADO |
| **13. Monitoreo en Dashboard** | Administrador | Ver ingresos del día, gráficas y citas en tiempo real en `/VAdmin/dashboard.html`. | Desconocido | Métricas actualizadas | Ninguno | **La pantalla es una maqueta HTML no conectada** | `VAdmin/dashboard.html` | DISEÑADO PERO AUSENTE |

---

## 3. Clasificación de Cobertura de Flujos

- **Flujos Completamente Implementados y Operativos (100%):**
  - Registro y login de clientes.
  - Catálogo y selección dinámica de servicios con cálculo de totales.
  - Bloqueo de turnos ocupados y fechas pasadas.
  - Persistencia de citas vinculadas al cliente autenticado.
  - Consulta de turnos en "Mis citas".
  - Cancelación y reprogramación de reservas por parte del cliente.
  - Administración de servicios y precios por parte del administrador.

- **Flujos Parcialmente Implementados:**
  - Configuración del negocio (`mi-info.html`): el formulario existe y guarda en el navegador, pero el endpoint del backend `/api/negocio` no es invocado.

- **Flujos Ausentes / Roadmap:**
  - Pagos digitales.
  - Notificaciones por correo electrónico transaccional o SMS/WhatsApp.
  - Panel analítico/dashboard en tiempo real para el administrador.
