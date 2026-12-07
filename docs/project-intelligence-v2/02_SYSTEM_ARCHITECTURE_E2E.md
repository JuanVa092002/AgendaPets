# AgendaPets — System Architecture E2E (V2)

> **Classification**: Technical architecture audit with evidence references  
> **Source of truth**: Primary repository code + `00_EXECUTIVE_TRUTH_BRIEF.md`

---

## High-Level Architecture

**Monorepo** containing:
- `apps/server/` — Spring Boot 3.3.4 backend (Java 17)
- `apps/client/` — Static HTML + vanilla JavaScript frontend (no build step)

**Deployment model** (DOCUMENTED):
- Backend: Docker multi-stage build → Cloudflare Tunnel
- Frontend: Vercel / Cloudflare Pages / Firebase Hosting (config files exist)

---

## Backend Layering (VERIFIED IN CODE)

```
Controller → Service (with @Transactional) → Repository (JPA) → PostgreSQL
```

- **Controllers** (6): Auth, Usuario, Mascota, Servicio, Reserva, NegocioInfo, Health
- **Services**: Business logic + transaction boundaries
- **Repositories**: 5 JPA repositories
- **Models**: 7 JPA entities (Usuario, Mascota, Servicio, Reserva, NegocioInfo, etc.)
- **DTOs**: 10 request/response DTOs for API isolation

**Key Entity Relationships**:
- Usuario (1) — (N) Mascota
- Usuario (1) — (N) Reserva
- Reserva (M) — (N) Servicio via `reserva_servicio` join table
- NegocioInfo: singleton table with `horariosJson` (JSONB-like storage)

---

## Authentication & Authorization Flow (ANALYZED STATICALLY)

1. `POST /api/auth/login` → `AuthController` → `UsuarioService` validates credentials
2. BCrypt password check
3. `JwtUtil.generateToken()` creates JWT with claims: `userId`, `role`, `email`
4. JWT returned to client and stored in `localStorage` (`sesion` key)
5. `JwtAuthenticationFilter` intercepts requests, validates signature and expiration
6. Spring Security context populated with role
7. Service-layer ownership checks (e.g., `findByUsuario(usuario)`)

**Security Observations**:
- Stateless design (good for scaling)
- Secret key length validation (≥32 chars) — defensive code
- `localStorage` storage = XSS risk (documented vulnerability)

---

## Reservation Draft Workflow (Most Complex Implemented Feature)

**State Machine** (VERIFIED):
- `EstadoReserva`: BORRADOR → CONFIRMADA → CANCELADA

**Backend**:
- `ReservaService.guardarBorrador()` — creates reservation with `BORRADOR` state
- `ReservaService.confirmarReserva(Long id)` — validates current state == BORRADOR, then transitions to CONFIRMADA and calculates total price

**Frontend**:
- `reservar.js` handles draft save/load
- UI shows “Guardar borrador” button and section for pending drafts

This is a **non-trivial product-aware implementation** that coordinates frontend state, backend validation, and persistence.

---

## API Contracts (Examples)

All endpoints use DTOs. Example:
- `ReservaRequestDTO` → contains `mascotaId`, `servicioIds[]`, `fecha`, `hora`
- `ReservaResponseDTO` → includes `estado`, `precioTotal`, `mascota`, `servicios[]`

No OpenAPI/Swagger documentation found.

---

## Configuration & Secrets

- All sensitive values via environment variables (VERIFIED)
- `application.properties` uses `${VAR_NAME}` placeholders
- No hardcoded credentials in repository (VERIFIED via grep)

---

## What Was Analyzed vs What Was Executed

- **Static code analysis**: Full tracing of 5 major flows (auth, pets, services, reservations, business info)
- **Dynamic verification**: Maven build + test execution only (no E2E browser tests, no load tests)

All architecture claims above are `VERIFICADO_EN_CODIGO` unless explicitly marked otherwise.