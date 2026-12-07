# AgendaPets — Fase 1: Producto y Dominio de Negocio

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Determinar qué es realmente AgendaPets, quién lo usa y qué resuelve según la evidencia verificable.

---

## 1. Definición de Producto

**AgendaPets** es una plataforma web para la **reserva y gestión de turnos de peluquería canina y felina (*pet grooming*)**.

Permite a los propietarios de mascotas en Bogotá consultar un catálogo de servicios con precios y duraciones claras, seleccionar un horario disponible en tiempo real en un calendario interactivo, confirmar su cita con autenticación JWT, y gestionar o cancelar sus reservas de forma autónoma. Paralelamente, ofrece al administrador del establecimiento el control de su catálogo de servicios y precios.

---

## 2. Matriz de Preguntas de Dominio

| Pregunta | Respuesta Verificada | Evidencia Directa | Estado |
|---|---|---|---|
| **¿Qué problema resuelve?** | Elimina la fricción de agendar citas de peluquería de mascotas por teléfono o chat de WhatsApp; evita solapamiento de horarios y falta de transparencia en precios y duraciones de servicios. | `client/index.html:48-50` (*"sin estrés ni llamadas interminables"*), `client/readme.md:24`, `server/README.md:19` | VERIFICADO |
| **¿Quién lo usa?** | Propietarios de perros y gatos en Bogotá (Colombia), y administradores/peluqueros del local ("Huellitas"). | `client/index.html:49`, `client/js/reservar.js:29-32`, `server/config/DataInitializer.java:43-76` | VERIFICADO |
| **¿Quién es el comprador?** | El dueño o administrador de la veterinaria/peluquería canina ("Huellitas") que necesita ordenar su agenda y catálogo. | `server/config/DataInitializer.java:86-94`, `client/js/mi-info.js:3-8` | INFERIDO (modelo B2B/SaaS latente, operando como local único) |
| **¿Cuál es el flujo principal?** | Seleccionar servicio(s) → Ingresar datos de la mascota → Seleccionar fecha y hora libre en calendario → Iniciar sesión / Registrarse → Confirmar cita → Visualizar en "Mis citas". | `client/js/reservar.js:186-231`, `client/js/api.js:135-137`, `server/controller/ReservaController.java:56-70` | VERIFICADO |
| **¿Qué se puede demostrar en vivo?** | Catálogo con precios en COP; wizard de reserva de 4 pasos; bloqueo de horas ocupadas en tiempo real; login/registro modal con JWT; creación de reserva persistida en PostgreSQL; reprogramación y cancelación en "Mis citas"; CRUD de servicios en panel admin. | `client/js/reservar.js:40-98`, `client/js/citas.js:303-350`, `client/js/admin.js:18-38` | VERIFICADO |
| **¿Qué está incompleto o ausente?** | Pasarela de pagos online (no existe Stripe/MercadoPago/Wompi); notificaciones automáticas por correo/SMS/WhatsApp (ausentes en backend); dashboard de estadísticas del administrador (es solo maqueta visual estática); sincronización con Google Calendar. | `server/documentacion.md:1217-1246`, `client/VAdmin/dashboard.html:80-240` | VERIFICADO |

---

## 3. Personas y Roles

### 1. `CLIENTE` (Dueño de Mascota)
- **Perfil:** Persona con perro o gato que busca servicios de estética, higiene y bienestar para su mascota.
- **Acciones permitidas:**
  - Ver catálogo de servicios públicos y tarifas.
  - Ver disponibilidad de horarios libres sin ver nombres de terceros (`/api/reservas/ocupadas`).
  - Registrarse en el sistema (el backend le asigna forzosamente el rol `CLIENTE`).
  - Crear mascotas propias asociadas a su cuenta.
  - Agendar citas con sus mascotas.
  - Ver sus citas en la sección "Mis citas".
  - Reprogramar fecha y hora de sus citas.
  - Cancelar sus citas (mediante `PATCH /api/reservas/{id}/estado` con `"CANCELADA"`).
- **Restricciones verificadas:**
  - No puede ver ni modificar citas o mascotas de otros usuarios (ownership validado en `MascotaService` y `ReservaService`).
  - No puede crear, editar ni eliminar servicios del catálogo (recibe `403 Forbidden`).
  - No puede eliminar definitivamente registros de reservas (`DELETE` es solo `ADMIN`).

### 2. `ADMIN` (Administrador del Establecimiento / Peluquero)
- **Perfil:** Administrador o recepcionista del local comercial ("Huellitas" / AgendaPets).
- **Acciones permitidas:**
  - Crear, editar, alternar visibilidad (`visible: true/false`) y eliminar servicios de peluquería en `/VAdmin/mis-servicios.html`.
  - Ver todas las reservas y mascotas registradas en el sistema.
  - Gestionar datos de los usuarios.
- **Limitaciones actuales en código:**
  - La edición de datos del negocio (`mi-info.html`) se almacena en el `localStorage` del navegador y no impacta el backend.
  - El monitoreo de estadísticas en `dashboard.html` no consume la API.

---

## 4. Jobs to be Done (JTBD)

1. **Cuando** mi perro necesita corte de pelo o baño,  
   **quiero** ver las opciones, precios y turnos libres inmediatamente en mi teléfono o computador,  
   **para** asegurar la atención sin tener que esperar a que me respondan un mensaje o llamada.

2. **Cuando** surge un imprevisto y no puedo asistir al turno reservado,  
   **quiero** entrar a la web y cancelar o cambiar de día con un par de clics,  
   **para** liberar el turno y acomodarlo a mi horario sin penalización ni complicaciones.

3. **Cuando** gestiono una peluquería canina,  
   **quiero** actualizar los precios, duraciones y disponibilidad de mis servicios en un solo lugar,  
   **para** que los clientes reserven únicamente en horarios válidos y con tarifas actualizadas.

---

## 5. Entidad Central del Negocio

La entidad central del negocio es la **`Reserva` (Cita de Grooming)**:
- Conecta al cliente (`Usuario`) a través de su animal de compañía (`Mascota`).
- Agrupa uno o múltiples tratamientos (`Servicio`: baño, corte, uñas, oídos, spa).
- Define coordenadas temporales únicas (`fecha`, `hora`).
- Controla el ciclo de vida de atención (`estado`: PENDIENTE, CONFIRMADA, COMPLETADA, CANCELADA).
- Consolida el valor económico de la transacción (`precioTotal` en COP).

---

## 6. Modelo de Negocio

- **Monetización:** Cobro por servicio unitario o paquetes de servicios de pet grooming (ejemplos en catálogo semilla: Baño Básico $35.000 COP, Corte de Pelo $45.000 COP, Limpieza de Oídos $12.000 COP, Spa Completo $85.000 COP).
- **Modo de pago actual:** Pago en sitio / contraentrega (efectivo, transferencia o datáfono). En código **no existe pasarela de pago digital integrada**.
- **Tipo de software:** Actualmente configurado como aplicación web para un negocio específico ("Huellitas", Bogotá), con estructura de base de datos preparada para evolucionar a SaaS multi-local si se parametrizan sedes.
