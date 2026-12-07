# AgendaPets — North Star Architecture, Competitive Reverse-Engineering & IDE Handoff

> **Last updated:** 2026-12-07
> **Business Model (Confirmed):** **Option A — B2B SaaS Grooming OS** for pet grooming salons & spa studios in Colombia and LATAM.
> **Target Standard:** World-class Silicon Valley SaaS UX/UI — built to displace legacy clinical-first software (`OkVet`, `Mi Veterinaria`) in the grooming vertical.
> **Full E2E Competitive Reference:** See [docs/COMPETITIVE_TEARDOWN_E2E.md](./COMPETITIVE_TEARDOWN_E2E.md) for the complete module-by-module, field-by-field teardown of Mi Veterinaria and OkVet, plus the 3-stage expansion roadmap to a General Pet & Veterinary OS.

---

## 1. North Star & Category Positioning

### Why AgendaPets Wins This Vertical
Competitors like **OkVet** (`sys.okvet.co`) and **Mi Veterinaria** (`miveterinaria.pro`) are **clinical-first veterinary ERPs** where grooming ("Peluquería y spa") is buried as an afterthought inside medical forms or exportable CSVs.

**AgendaPets is a Grooming-First Operating System:**
- **Zero clinical bloat:** No hospitalization, surgery, or lab-order clutter in the primary workspace.
- **Built around the real salon floor:** Reception → Bath → Drying → Styling/Cut → Ready for Pickup, with 1-click WhatsApp notifications.
- **Price & time intelligence:** Grooming services depend on **species, size, coat type, and breed**, not flat 15-minute medical slots.
- **Self-serve 24/7 booking (`reservar.html`):** Doubles as an interactive live product demo for salon owners and the actual customer booking link.

---

## 1.5 B2B Business Model & Migration Trajectory (From → To)

### B2B2C Product Architecture
- **Paying Customer (B2B):** Pet grooming salons & spa studios in Colombia and LATAM (later expanding to veterinary clinics & pet hotels).
- **End User (B2C via Salon Link):** Pet owners who book online 24/7 through each salon's public booking flow (`reservar.html`, which on the marketing site serves as **`Demo reserva`**).
- **Single B2B Narrative Rule:** Every public surface (`index.html`, `iniciarSesion.html`, `sobre-nosotros.html`, `contacto.html`, `navbar.html`, `footer.html`) speaks **exclusively to salon owners** (`Software para peluquerías`, `Empieza gratis →`, zero B2C single-salon copy like *"Chapinero"* or *"nuestra peluquería"*).

### Migration Trajectory (`Legacy B2C Single-Salon` → `B2B SaaS Grooming OS` → `General Pet & Vet OS`)

| Dimension | Legacy Origin (Where We Came From) | Current / Target B2B Migration (Where We Are Going) |
|---|---|---|
| **Positioning** | Single local pet grooming salon website | **B2B SaaS Grooming OS** for salons in Colombia/LATAM, scaling to General Pet & Vet OS |
| **Navbar & Auth** | Duplicate `Iniciar sesión` modal + `Empieza gratis` + `?role=admin` | **Single primary CTA** (`Empieza gratis →`), distraction-free `iniciarSesion.html`, `Peluquería` default |
| **Booking Flow (`reservar.html`)** | B2C checkout for one salon | **Interactive `Demo reserva`** on marketing site + white-label 24/7 booking link for each B2B salon |
| **Admin Panel (`VAdmin`)** | Basic CRUD (`dashboard`, `mis-servicios`, `mi-info`) | **Grooming OS Command Center** (Live Salon Kanban, 1-click WhatsApp, Agenda→Ingresos, Packages, `Cmd+K`) |
| **Backend (`apps/server`)** | Single-tenant Spring Boot prototype | **Multi-tenant B2B SaaS** (per-salon catalog, hours, WhatsApp templates, grooming cards, packages) |

### Page-by-Page Migration Status
- **Done (Verified at `http://localhost:4173`):** `index.html`, `reservar.html`, `iniciarSesion.html`, `components/navbar.html`, `components/footer.html`, `css/tokens.css`, `css/base.css`, `js/auth.js`.
- **Next — Phase P0:** `VAdmin/dashboard.html`, `VAdmin/mis-servicios.html`, `VAdmin/mi-info.html`, `css/pages/admin.page.css`.
- **Pending — Phase P1:** `citas-usuario.html`, `sobre-nosotros.html`, `contacto.html`.
- **Pending — Phases P2–P3:** Multi-tenant Spring Boot APIs, Grooming Kanban states, Bath Packages, DIAN invoicing, AI Grooming Copilot.

---

## 2. Empirical Competitive Reverse-Engineering (`OkVet` & `Mi Veterinaria`)

Both platforms were audited live in-browser on `2026-12-07` (`miveterinaria.pro/inicio` and `sys.okvet.co/Dashboard`).

### Module-by-Module Translation Matrix (Clinical ERP → Disruptive Grooming OS)

| # | OkVet (`sys.okvet.co`) | Mi Veterinaria (`miveterinaria.pro`) | AgendaPets Grooming OS (Our Disruptive Standard) |
|---|---|---|---|
| **1. Dashboard** | 3 KPI pills + date filter + blurred sales cards behind setup wizard + 3-col analytics | Daily triage (`Citas de hoy`, `Recordatorios`, `Bajo stock`, `Equipo`) | **Actionable Salon Command Center:** Today's appointments, live grooming floor count, pending confirmations, 1-click WhatsApp reminders, and real-time revenue. |
| **2. Sala en Vivo (Disruptor)** | *Does not exist* (buried in `Consultorio`) | *Does not exist* | **Live Grooming Kanban:** `Recepción → Baño → Secado → Corte → Listo para recoger` with elapsed timer and 1-click **"Tu mascota está lista" WhatsApp** button. |
| **3. Agenda** | Behind "Comenzar" splash screen; `Agenda general` / `Personal` / `Disponibilidad` | Day/Week/Month grid (`7AM–9PM`), horizontal overflow at `1280px` | **Station & Groomer Calendar:** Clean Day/Week view by groomer/station, zero overflow, plus shareable public booking link (`reservar.html`). |
| **4. Clientes & Mascotas** | Split between `Administración > Propietarios` (13-col table, no create btn) and `Consultorio` (14+ field modal) + Habeas Data | Separate `Dueños` + `Mascotas` + `Historial Clínico` | **Unified Client & Pet Profile:** Owner + pets + **Grooming Card** (temperament, coat type, allergies, **Before/After photos**, **Rabies vaccine expiry alert**, Habeas Data channel consent). |
| **5. Servicios & Tarifas** | Buried in setup wizard | `Cuenta > Servicios` (flat price, duration, color, assigned pro) | **Smart Grooming Catalog:** Base price + duration + size/coat modifiers (`Pequeño / Mediano / Grande`), visible both in `VAdmin` and `reservar.html`. |
| **6. Paquetes & Membresías** | `PlanesSalud` (species, duration, included services, expiry alerts) | *Does not exist* | **Bath & Spa Packages:** Recurring monthly bath plans / 4-session packs with automatic session deduction and renewal reminders. |
| **7. Caja & Ingresos** | `HabilitarVentas` gated behind mandatory 5-step wizard | `Ingresos` bridges Agenda → Cash (`Confirmar / Cancelar` before counting COP) | **Frictionless Cash & Reconciliation:** Appointments flow into `Ingresos` as pending until `Confirmar / Cancelar`, preventing inflated revenue from no-shows. |
| **8. Recordatorios & WhatsApp** | Paid add-on quotas (25–50 WhatsApp/mo) | Pragmatic `api.whatsapp.com/send` deep links + visual template variables | **Zero-Cost WhatsApp-First Engine:** Pre-filled `api.whatsapp.com/send` templates with dynamic variables (`{cliente}`, `{mascota}`, `{hora}`, `{link_reserva}`) + future Cloud API upgrade. |
| **9. Equipo** | `Usuarios` table | `Equipo` cards with role, `Activo` badge, `LMXJVSD` schedule | **Groomer Roster & Commissions:** Availability (`LMXJVSD`), assigned appointments, and service commission tracking. |
| **10. IA & Búsqueda** | `Alia IA` (`/OkVetIA`) chat + history | Empty `66px` top bar, no global search | **Global `Cmd+K` Command Search** across pets/owners/appointments + future **Grooming Copilot** (daily briefing, no-show risk, rebooking drafts). |

---

## 3. Current State & Completed Work (Verified in Browser at `http://localhost:4173`)

### Architecture & File Inventory
- **Design System & Research:**
  - `DESIGN.md` — Canonical Design System & Landing v2 specification.
  - `docs/project-intelligence-v2/00_RESUMEN_EJECUTIVO_VERDAD.md` — Product truth rules (no invented metrics/prices).
- **Core Tokens & Base:**
  - `apps/client/css/tokens.css` — Google Fonts (`Geist`, `Geist Mono`, `Instrument Serif` italic) + `--font-sans`, `--font-mono`, `--font-serif`.
  - `apps/client/css/base.css` — Global font enforcement, `:focus-visible`, `prefers-reduced-motion`.
- **Global Chrome:**
  - `apps/client/components/navbar.html` & `apps/client/css/components/navbar.css` — 3-zone frosted glass navbar (`Software para peluquerías`, `Inicio · Demo reserva · Sobre nosotros · Contáctanos`, single primary CTA `Empieza gratis →` pointing to `iniciarSesion.html?mode=register`).
  - `apps/client/components/footer.html` & `apps/client/css/components/footer.css` — Deep Pine `#122B22` architectural 4-column hairline footer with monumental wordmark.
  - `apps/client/js/nav-footer.js` (`?v=5`) & `apps/client/js/mi-info.js` (`?v=4`).
- **Public Marketing Landing (`index.html`):**
  - `apps/client/index.html`, `apps/client/css/pages/landing.css`, `apps/client/js/landing.js` — "Bosque Ultra" B2B SaaS landing with 2D flow-field canvas Hero, 4-tab Product Showcase, scroll-scrubbed transformation, dual marquees, sticky-nav platform showcase, isometric SVG ecosystem, 5-panel glass accordion, B2B dashboard preview, guarantees, sticky FAQ, and floating conversion dock.
- **Interactive Booking Demo (`reservar.html`):**
  - `apps/client/reservar.html`, `apps/client/css/pages/reservar.page.css`, `apps/client/js/reservar.js` — 4-step Booking Studio 2.0 with 2-column service bento grid, Deep Pine sticky live ticket (`#reserva-ticket`), tactile choice pills, airy weekly calendar with demo occupied slots, offline demo fallback when `:8080` is down, and Step 4 direct edit-and-return.
- **Distraction-Free Auth Studio (`iniciarSesion.html`):**
  - `apps/client/iniciarSesion.html`, `apps/client/css/pages/login.page.css` (`?v=5`), `apps/client/js/iniciarSesion.js` (`?v=7`), `apps/client/js/auth.js` (`?v=7`), `apps/client/css/components/auth.css` (`?v=5`).
  - Minimalist topbar (`AgendaPets` + `Volver al inicio`), single-form view with bottom toggle (`¿Aún no usas AgendaPets? Empieza gratis` / `¿Ya tienes cuenta? Inicia sesión`), `Peluquería` (`Entra a tu panel`) default on login, and **offline demo login fallback** for `admin@agendapets.com` / `Admin123` when `:8080` is offline.

### Non-Negotiable Design & Copy Rules
1. **Zero Black (`#000`, `#0C0D0B`):** Always use **Deep Pine `#122B22`** and **Pine Surface `#18382C`**.
2. **Luminous Pine 60-30-10 Palette:**
   - 60% Light: `#FFFFFF`, `#F7FAF8` (Luminous Mist), `#EAF2EE` (Soft Mint).
   - 30% Dark: `#122B22` (Deep Pine), `#18382C` (Pine Surface), `#4A635A` (Muted Pine).
   - 10% Accent: `#1E6B52` (Emerald, hover `#16523E`), `#6EE7B7` (Mint Glow).
3. **Typography:** `Geist` (`--font-sans`), `Geist Mono` (`--font-mono`), `Instrument Serif` italic (`--font-serif`, max 1 word on marketing H1; **zero serif in `VAdmin`**).
4. **Copy:** Natural Colombian Spanish only. Zero Anglicisms (`Grooming`, `Seniors`, `scroll`), zero engineering jargon, zero emojis in UI chrome, zero invented metrics.
5. **Cache-busting:** Always bump `?v=N` on modified CSS/JS links in HTML files.

### Local Dev & Preview
- **Frontend static server:** `python -m http.server 4173 --directory apps/client` → `http://localhost:4173/`
- **Backend (Spring Boot):** `apps/server` on port `8080` (optional during UI work; offline demo fallbacks are active in `reservar.js` and `auth.js`).
- **Demo Admin Credentials:** `admin@agendapets.com` / `Admin123`

---

## 4. Phased Execution Roadmap (Next IDE / Session)

### Phase P0 — `VAdmin` Grooming OS Upgrade (Immediate Priority)
Upgrade `apps/client/VAdmin/` (`dashboard.html`, `mis-servicios.html`, `mi-info.html`, `css/pages/admin.page.css`) to Luminous Pine (`Geist` + `Geist Mono`, zero serif):
1. **Unified App Shell:** Fixed `240px` Deep Pine/Mist sidebar + compact topbar with `Cmd+K` global search + salon status + `+ Nueva cita` CTA.
2. **Dashboard (`dashboard.html`):**
   - Today's triage KPIs (`Citas hoy`, `En sala ahora`, `Por confirmar`, `Ingresos hoy`).
   - **Live Grooming Station Kanban** (`Recepción → Baño → Secado → Corte → Listo para recoger`) with 1-click **"Avisar por WhatsApp"** (`api.whatsapp.com/send`).
   - **Agenda → Ingresos Reconciliation** (`Confirmar` / `Cancelar` pending appointments).
3. **Catalog (`mis-servicios.html`):** Service cards/table with duration, base COP price, size modifiers, and active toggle.
4. **Salon Settings (`mi-info.html`):** Business info, `LMXJVSD` hours, WhatsApp message templates with variable chips, and copyable public booking link (`reservar.html`).
5. **Auth Guard:** Redirect unauthenticated `VAdmin` visits to `../iniciarSesion.html` (never `../index.html`).

### Phase P1 — Remaining Public Pages
- `apps/client/citas-usuario.html` (`css/pages/citas.page.css`): Remove clipart, apply Luminous Pine + `Geist`, fix mobile WhatsApp overlap.
- `apps/client/sobre-nosotros.html` & `apps/client/contacto.html`: Remove legacy yellow/orange gradients, fix broken dark map `<iframe>` and duplicate `<h1>` in `contacto.html`, align 100% to B2B SaaS narrative.

### Phase P2 — Backend (`apps/server`) & Data Model Extensions
- Extend Spring Boot entities & REST endpoints for:
  - Grooming station status (`RECEPCION`, `BANO`, `SECADO`, `CORTE`, `LISTO`, `ENTREGADO`).
  - Pet Grooming Card (`temperamento`, `tipo_manto`, `alergias`, `foto_antes_url`, `foto_despues_url`, `fecha_vacuna_rabia`, `habeas_data_whatsapp`).
  - Bath Packages / Memberships (`planes_bano`, session balance, expiry).
  - WhatsApp message templates per salon.

### Phase P3 — AI Grooming Copilot & Colombian DIAN
- **Grooming Copilot:** Daily morning salon briefing, automated rebooking suggestions for overdue pets, and no-show risk flags.
- **Electronic Invoicing (DIAN):** Optional add-on tier for Colombian salons.

---

## 5. Quick-Start Prompt for the Next IDE

> "Read `docs/NORTH_STAR_HANDOFF.md` and `DESIGN.md`. We are building **AgendaPets**, a B2B SaaS Grooming OS for pet grooming salons in Colombia using the Zero-Black Luminous Pine palette (`#122B22`, `#18382C`, `#1E6B52`, `#6EE7B7`, `#F7FAF8`, `#FFFFFF`) and `Geist` + `Geist Mono` (zero serif in admin). Start **Phase P0**: upgrade `apps/client/VAdmin/dashboard.html`, `mis-servicios.html`, `mi-info.html`, and `css/pages/admin.page.css` with the unified app shell, Live Grooming Station Kanban, 1-click WhatsApp notifications, and Agenda-to-Ingresos reconciliation, then verify live in the browser on `http://localhost:4173/VAdmin/dashboard.html`."
