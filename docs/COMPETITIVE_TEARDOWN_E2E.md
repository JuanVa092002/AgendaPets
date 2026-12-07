# Competitive Reverse-Engineering E2E: Mi Veterinaria & OkVet

> **Audited Live:** `2026-12-07` (Read-only inspection in browser)
> **Purpose:** Complete end-to-end (E2E) product, UX/UI, module, submodule, field, and monetization blueprint of **Mi Veterinaria** (`miveterinaria.pro/inicio`) and **OkVet** (`sys.okvet.co/Dashboard`) so **AgendaPets** can win the **Peluquería de Mascotas** vertical first and later expand into a **General Pet & Veterinary Operating System** without inheriting legacy UI debt.

---

## Part 1 — Mi Veterinaria (`https://miveterinaria.pro/inicio`)

### 1.1 Shell, Tech & Visual System
- **Architecture:** Single-Page App (`TanStack Router` + Tailwind CSS). All navigation happens on `/inicio` via internal state without updating the browser URL (breaks deep-linking, browser Back/Forward, and multi-tab workflows).
- **Layout (`1280×800`):**
  - **Fixed Left Sidebar (`256px`):** Brand logo at top, **13 top-level modules** (`<nav aria-label="Módulos de la clínica">`), clinic switcher at bottom (`VetCare`).
  - **Top Bar (`66px`):** Completely empty on desktop (wasted vertical space; no global search, no `Cmd+K`, no quick-create CTA, no notifications).
  - **Main Canvas (`1009px`):** `H1` + descriptive subtitle + contextual action bar + cards/tables.
- **Visual System:**
  - Background: soft lavender-gray (`#F8F7FC`), cards `#FFFFFF` (`rounded-2xl` / `16–20px`, `shadow-dashboard`).
  - Primary: Vibrant Purple (`#7C3AED`) for active sidebar pill, primary buttons, and avatars; soft lavender fill for secondary CTAs.
  - Semantic: WhatsApp/Success green (`border-success text-success`) on `Recordar cita`, `WhatsApp`, `Pedir al proveedor`, and pulsing `"Pendiente"` sidebar dots.
  - Typography: `Plus Jakarta Sans`, `Outfit`, `Figtree`, `Inter`, `Space Grotesk`, `DM Sans`.

### 1.2 Complete Module-by-Module Breakdown (13 Modules)

1. **`Inicio` (Daily Triage Dashboard)**
   - **Citas de hoy:** List of today's appointments with 1-click `Recordar cita` (opens `api.whatsapp.com/send` pre-filled).
   - **Citas de la semana:** Weekly appointment summary.
   - **Recordatorios para enviar hoy:** Due reminders with `WhatsApp` + `Marcar como realizado`.
   - **Productos con bajo stock:** Low-inventory alerts (`stock <= mínimo`) with 1-click `Pedir al proveedor` via WhatsApp.
   - **Ingresos:** Revenue summary with date-range selector.
   - **Miembros del Equipo:** Quick availability toggles per staff member.

2. **`Agenda`**
   - Views: `Día` / `Semana` / `Mes`, navigation `< Hoy >`.
   - Time grid: `7:00 AM–9:00 PM` with color-coded service blocks (e.g., blue `Consulta general`, purple `Desparasitación`). *Note: At `1280px` weekly view, Sunday column overflows horizontally.*
   - Primary CTA: `+ Ingresar una cita manual`.
   - **Modal `Detalle de la cita`:** Pet, service, date/time, owner, mobile, status (`Programada`), duration (`30 min`), assigned professional (`Pedro Ejemplo`), actions: `Recordar cita` (WhatsApp), `Editar`, `Eliminar cita`.

3. **`Dueños`**
   - Directory table with search, `+ Nuevo Dueño`, and `Subir varios` (bulk upload).
   - **Detail Modal:** Divided into 3 sub-cards: `DUEÑO` (contact info), `MASCOTAS` (linked pets), `DOCUMENTOS` (signed/pending docs).

4. **`Mascotas`**
   - Patient table with search by name, `+ Nueva Mascota`, `Subir varios`.
   - Shows linked owner and next scheduled appointment; opens detail modal.

5. **`Historial Clínico`**
   - **Master-detail layout:** Searchable pet list on the left; chronological medical timeline on the right.
   - Supports image attachments, `Descargar historial clínico` (PDF export), and `+ Nuevo registro`.
   - *Limitation:* Simple text + attachment timeline; lacks structured vitals, weight charts, prescriptions, or lab/hospitalization workflows.

6. **`Inventario`**
   - **3 Sub-tabs:** `Productos · N con stock bajo`, `Movimientos`, `Proveedores`.
   - Category filter + actions: `Exportar`, `Nuevo producto`, `Subir varios productos`, `+ Venta`.

7. **`Ingresos`** *(sidebar badge: pulsing green `"Pendiente"`)*
   - Date filters: `Hoy`, `Esta semana`, `Este mes`, `Personalizado`.
   - **3 KPIs** + two sections:
     - `Ingresos por servicios`: Appointments created in `Agenda` appear here as **pending** until explicitly `Confirmar` or `Cancelar` (prevents inflated revenue from no-shows).
     - `Ingresos por productos`: Direct product sales + `Nueva venta`.

8. **`Recordatorios`** *(sidebar badge: pulsing green `"Pendiente"`)*
   - **3 Sub-tabs:** `Para enviar hoy`, `Próximos`, `Retrasados`.
   - Supports individual or general reminder creation, manual WhatsApp send, and `Marcar como realizado`.

9. **`Equipo`**
   - Staff cards showing role, `Activo` badge, working days (`LMXJVSD`), and phone number.

10. **`Documentos`**
    - Digital signature templates: `Ficha de ingreso`, `Consentimiento informado`, `Autorización de procedimiento`.
    - Section: `Documentos enviados y diligenciados`.

11. **`Reportes`**
    - `Desde` / `Hasta` date filter + `Descargar reporte PDF`.
    - **5 KPIs** + **6 rankings/breakdowns** (top services, products, professionals).

12. **`Agendamiento`**
    - Displays the clinic's public self-booking URL for pet owners.
    - *Copy bug:* References *"Configuración"* while the sidebar module is named **`Cuenta`**.

13. **`Cuenta`** (6 Vertical Sub-Tabs)
    - `Clínica`: Business profile.
    - `Servicios`: Catalog with duration, price (COP), assigned professional, and calendar color.
    - `Horarios`: Monday–Sunday operating hours.
    - `Mensajes`: Visual template editor with clickable **dynamic variable chips** and live preview for `Recordatorio de servicio`, `Mensaje de cita`, `Pedido a proveedor`.
    - `Plan y pagos`: Subscription status (`Mi Veterinaria Pro`, 30-day trial).
    - `Sugerencias`: Feedback form.

---

## Part 2 — OkVet (`https://sys.okvet.co/Dashboard`)

### 2.1 Shell, Tech & Visual System
- **Architecture:** Classic **Metronic / Bootstrap** multi-page web app with a **2-level horizontal navigation** (no permanent left sidebar).
- **Header Utilities:**
  - Brand + Clinic Name & ID (`VetCate · ID: 29457`).
  - `Acceder a Academy` CTA + `OkVetPro` badge (`/Veterinaria/Suscripción`).
  - Changelog/Updates (red badge `3`), Language selector (`es`), Notification bell, User dropdown (`Programa de referidos`, `Invita y gana`, `Notificaciones Push Sí/No`, `Centro de Ayuda`, `Actualizaciones de OkVet`, `Perfil`, `Configuración de la veterinaria`, `Planes y suscripciones`, `Cerrar sesión`).
  - Floating bottom-right `Chat interno`.
- **Visual System:**
  - Background: `#F5F8FA` / `#F3F6F9`, cards `#FFFFFF` (`border-radius: 8–12px`).
  - Primary: Indigo/Royal Blue (`#5D69F4` / `#3E97FF`), pastel soft buttons (`bg-light-primary`), dark teal banners (`#003B46`), success green (`#47BE7D`), amber plan-gate banners.
  - **UI Debt:** 3 visual eras coexist; heavy **DataTables** (`10/25/50/100`, horizontal scroll on 13–30 column tables); slow white CSS preloader; contrast bug on `/Administración/PlanesSalud` (dark text on `#003B46` banner).

### 2.2 Complete Module-by-Module Breakdown (10 Top-Level Menus)

1. **`IA (Alia)`** (`/OkVetIA`)
   - Conversational AI assistant with left history sidebar (`Todas`, `Hoy`, `Ayer`, `Esta semana`), search bar, `Conectar asistentes de IA`, and suggested prompts.

2. **`Dashboard`** (`/Dashboard`)
   - **Top KPI Pills (with `↗` external links):** `Propietarios vinculados (En el periodo)`, `Mascotas registradas (En el periodo)`, `El rating de tu veterinaria es` (0–5 stars).
   - **Date Filter:** `Mes en curso`, `Mes pasado`, `Año actual`, `Año pasado`, `Rango personalizado` + automatic prior-period comparison.
   - **Blurred Financial Block** (locked behind *"activar el módulo de ventas e inventario"* → `Ir a configuración`): `Total de ventas Resumen` (% variation, pre-tax base, prior period) + `Cumplimiento de ventas` (donut: Meta vs. Ventas vs. Restante + `Configurar metas`).
   - **3-Column Operational Analytics Grid:** `Totales por servicio` (donut + progress bars), `Totales por especialidad`, `Distribución por especie`, `Tipos de seguimiento`, `Comparativo de servicios` (current vs. prior bar chart), `Promedio de pacientes diarios`, `Top procedimientos del periodo`.

3. **`Administración`** (`#menu_admin`)
   - `Configuración de la veterinaria` (`/Administración/Veterinaria/29457` → forces **5-step Wizard** `/Wizard/29457` if incomplete).
   - `Usuarios` (`/Administración/Usuarios`).
   - `Propietarios` (`/Administración/Propietarios/29457`) — 13-column DataTable, *no create button here*.
   - `Planes de salud y servicios` (`/Administración/PlanesSalud`) — recurring memberships/packages by species, duration, included services, auto-coverage, and expiry alerts.
   - `Planes y suscripción` (`/Veterinaria/Suscripción`).
   - `Variables` (`#menu_config`): `Vacunas`, `Hospitalizaciones`, `Cirugías/procedimientos`, `Plantillas de fórmulas médicas`, `Pruebas de laboratorio`, `Consultorios`, `Formatos de documentos`.

4. **`Agenda`** (`#menu_calendar`)
   - `Agenda general` (`/Agenda`), `Agenda personal` (`/AgendaPersonal`), `Disponibilidad / Programador` (`/Agenda/Disponibilidad`).
   - Gated behind *"Te presentamos OkVet Calendar"* splash screen highlighting **automated Email, SMS, and WhatsApp reminders**.

5. **`Consultorio`** (`/Consulta`)
   - Operational hub to search/create owners, pets, and clinical/service records.
   - **`Buscar en OkVet` (`/Consulta?buscar=1`):** Cross-clinic network lookup to link owners already registered in OkVet / **App OkPet** without re-typing data.
   - **`+ Registrar propietario` Modal (14+ fields):** `Identificación`, `Móvil/WhatsApp`, `Nombre`, `Email` (`No tiene` checkbox), `Teléfono fijo`, `Dirección`, `Ciudad`, `Localidad`, `Contacto autorizado`, `Teléfono alternativo`, `Expedición`, `¿Cómo nos encontró?` + **Habeas Data** consent checkbox unlocking `Canales de comunicación autorizados` (`Email`, `SMS`, `WhatsApp`).

6. **`Ventas`** (`/HabilitarVentas`)
   - Starred in nav; gated behind mandatory **5-step Wizard** (*Bienvenida, Ubicación, Regional, Horario y servicios, Facturación*).

7. **`Hosp./Amb.`** (`/Hospitalizaciones`)
   - Inpatient/outpatient tracking + `Entregar turno` handoff button (write-gated to `OkVet Pro`).

8. **`Solicitudes`** (`#menu_pending`)
   - `Historias clínicas` (`/HistoriasClínicas/Solicitudes`)
   - `Agendamientos` (`/Agenda?pending=1`)
   - `Órdenes pendientes` (`/Ordenes/Solicitudes`) — filters: `Imagen diagnóstica`, `Cirugía/procedimiento`, `Prueba/Examen`, `Hospitalización`, `Consulta`
   - `Solicitudes de firma` (`/Solicitudes/Firmas`)

9. **`Marketing`** (`/Marketing`)
   - Email campaign builder (write-gated to `OkVet Pro`).

10. **`Informes`** (`#menu_report`)
    - `Dashboard clásico` (`/Informes/Dashboard`) — legacy mint banner, star ratings, pending counters, 17-form stacked bar chart.
    - **18 Exportables:** `Consultas`, `Vacunaciones`, `Fórmulas médicas`, `Desparasitaciones`, `Hospitalizaciones/ambulatorios`, `Cirugías/procedimientos`, `Órdenes`, `Exámenes de laboratorio`, `Imágenes diagnósticas`, **`Peluquería y spa`** (`/Informes/Exportable/Spa`), **`Guardería`** (`/Informes/Exportable/Kindergarten`), `Seguimientos`, `Documentos`, `Remisiones`, `Citas`, `Tareas pendientes`, `Mensajes al propietario`, `Datos generales`.
      - **`Peluquería y spa` exact fields:** `Fecha y hora`, `Servicios`, `Observaciones`, **`Foto antes`**, **`Foto después`**, `Próxima cita`, **`Vacunación antirrábica vigente`**, plus full Pet (`Temperamento`, `Raza`, `Peso`, `Color`, `Comida`) & Owner fields.
    - **9 Premium Reports:** `Agenda`, `Gestión de usuarios`, `Gestión de órdenes`, `Hospitalización/Ambulatorio`, `Sala de espera`, `Clientes inactivos`, `Calificaciones`, `Uso de recursos`, `Dashboard de ventas`.
    - **Planes de salud:** `Afiliados`, `Vencimientos`.
    - **Direct:** `Propietarios`, `Mascotas`, `Histórico de registros`, `Última gestión`.

### 2.3 OkVet Monetization & Quotas (`/Veterinaria/Suscripción`)
- **Gratis:** 50 citas/mo, 50 emails/mo, 50 receipts, 50k AI tokens, 2 MB max file.
- **OkVet One (1 user, 20.970 COP/mo w/ 70% off):** 20 records/mo, 25 SMS, 25 WhatsApp, 100 emails, 75k AI tokens.
- **OkVet Pro (39.900 COP/mo w/ 70% off):** DIAN electronic invoicing, Hosp./Amb., Marketing, 3000+ citas, 50 SMS, 50 WhatsApp, 3000 emails, 150k AI tokens + rechargeable add-on packs.

---

## Part 3 — Strategic E2E Roadmap: Grooming-First OS → General Pet & Veterinary OS

To displace both competitors, **AgendaPets** will expand in **3 modular stages** using a single unified **Luminous Pine** (`Geist` + `Geist Mono`) shell with real URLs, `Cmd+K` global search, and zero setup-wizard deadlocks:

1. **Stage 1 — Grooming OS (Immediate Wedge / `VAdmin` P0):**
   - `Dashboard` (Triage + Live Grooming Kanban `Recepción → Baño → Secado → Corte → Listo para recoger` + 1-click WhatsApp), `Agenda` (by station/groomer + `reservar.html`), `Clientes & Mascotas` (Grooming Card + Before/After photos + Rabies alert + Habeas Data), `Servicios & Paquetes` (size/coat pricing + monthly bath packs), `Ingresos` (Agenda→Cash `Confirmar/Cancelar`), `Recordatorios` (zero-cost WhatsApp templates), `Equipo`, `Configuración`.
2. **Stage 2 — Pet Care Expansion (Modular Feature Flags):**
   - `Guardería / Hotel` (check-in/out, feeding/medication schedule), `Inventario & POS` (retail pet shop + low-stock WhatsApp supplier orders), `Documentos & Firmas` (digital consent forms), `Reportes PDF/Excel`.
3. **Stage 3 — Full Veterinary & Ecosystem OS:**
   - `Historial Clínico` (structured vitals, vaccines, deworming, prescriptions, labs), `Hospitalización & Turnos`, `Red AgendaPets` (cross-salon/clinic owner lookup), `Facturación Electrónica DIAN`, and `Copiloto IA` (rebooking, no-show prediction, morning briefing).
