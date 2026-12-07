# AgendaPets — Executive Truth Brief (V2)

> **Generated**: 2026-10-13  
> **Classification**: Evidence-based audit (V2)  
> **Status**: Source of truth for career evidence

---

## What is AgendaPets?

AgendaPets is a **pet grooming reservation platform** built as a monorepo. It allows pet owners to register, manage their pets, browse grooming services, and create reservations (including draft reservations). Administrators can manage the service catalog, view all reservations, and configure business information.

**Core Problem**: Replace manual phone-based appointment booking for small pet grooming businesses with a self-service web application.

---

## Functional Reality (VERIFIED IN CODE)

| Feature | Status | Evidence |
|---------|--------|----------|
| User registration + JWT auth | Implemented | `AuthController.java`, `JwtUtil.java` |
| Pet CRUD (user-scoped) | Implemented | `MascotaController.java`, ownership checks in service |
| Service catalog (admin-managed) | Implemented | `ServicioController.java`, RBAC |
| Reservation with draft state | Implemented | `ReservaService.java:guardarBorrador()`, `EstadoReserva.BORRADOR` |
| Admin dashboard | Implemented | Multiple admin views + stats |
| Business info + dynamic hours | Implemented | `NegocioInfo.java` + JSON field |
| Docker multi-stage build | Implemented | `Dockerfile` |
| GitHub Actions CI | Implemented | `.github/workflows/ci.yml` |

**Not implemented / unverified**:
- Automated tests beyond context loader
- Database migrations (Flyway/Liquibase)
- Production monitoring beyond `/actuator/health`
- Load testing or performance measurements

---

## Architecture Summary

- **Backend**: Spring Boot 3.3.4 (Java 17), Spring Security + JWT, JPA/Hibernate, PostgreSQL, HikariCP (max-pool=5)
- **Frontend**: Static HTML + vanilla JavaScript + Bootstrap 5.3 (no build step)
- **Auth**: Stateless JWT stored in `localStorage` (XSS risk identified)
- **Deployment**: Docker (multi-stage, non-root user) + Cloudflare Tunnel (documented, not live-verified in this audit)
- **Database**: Hibernate DDL auto-update (production risk)

---

## Key Technical Complexity

The most sophisticated implemented mechanism is the **draft reservation workflow** (`BORRADOR → CONFIRMADA` state machine) that coordinates frontend and backend to prevent data loss during the booking process.

---

## Major Risks (Confirmed)

1. `spring.jpa.hibernate.ddl-auto=update` in production
2. JWT in `localStorage` (XSS exposure)
3. Connection pool limited to 5
4. Test coverage <1% (only context loader test exists)
5. CI pipeline skips tests (`-DskipTests`)

---

## Professional Evidence (What Can Be Defended)

- Backend API design with proper layering and DTOs
- JWT authentication + role-based access control with resource ownership checks
- Draft reservation state machine (product-aware engineering)
- Docker multi-stage build with security hardening
- Monorepo migration using `git-filter-repo` (Git expertise)

---

## What Cannot Be Claimed (No Evidence)

- Number of users, reservations, or active customers
- Production uptime, latency, or scalability
- Individual authorship of specific modules (5-person bootcamp team)
- Business metrics (conversion, retention, revenue impact)
- Product-market fit or customer validation interviews

---

## Verdict

**Proven**:
- A working full-stack reservation system with authentication, authorization, and a non-trivial draft workflow exists and can be built/reproduced locally.

**Implemented but unproven**:
- Production readiness, security hardening, test coverage, operational maturity.

**Unknown**:
- Real-world usage, performance under load, individual contribution boundaries, commercial traction.

This brief is the single source of truth for all subsequent documents in this V2 dossier. All claims in other files must trace back to this document or primary repository evidence.