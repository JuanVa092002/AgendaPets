# AgendaPets — Contribution & Engineering Decisions (V2)

> **Classification**: Historical and attribution audit  
> **Source of truth**: Git history + code + `03_CLAIM_EVIDENCE_LEDGER.md`

---

## Git History Summary (Non-Destructive Analysis)

- Total contributors visible: 5 (Generation Bootcamp team)
- Dominant contributors by commit count (approximate):
  - DiegoRojas25 (~57 commits)
  - CarolPinerosTrujillo (~51 commits) — frontend + draft feature signals
  - JuanVa092002 (~28 commits) — repository owner, deployment focus
  - ValeriaDiaz (~20 commits)
  - JuanCamiloAcevedoH (~4 commits)
- Monorepo migration commit exists (git-filter-repo used to merge original frontend and backend repositories)
- Feature evolution visible: draft reservations, responsive admin panel, business hours configuration, statistics

**Important**: Commit count ≠ technical leadership or sole authorship. All claims of individual contribution require candidate confirmation.

---

## Key Engineering Decisions (With Evidence)

### Decision 1: Monorepo Structure
- **Context**: Original separate repos for frontend and backend.
- **Decision**: Merged into single monorepo.
- **Evidence**: Git history shows migration commit; current folder structure.
- **Trade-off**: Simplified atomic changes and deployment vs larger repository size.
- **Attribution**: Unknown — could be team decision or individual proposal.

### Decision 2: JWT + Spring Security (Stateless Auth)
- **Context**: Need for role-based protected API.
- **Decision**: JWT with HMAC-SHA256 + BCrypt + Spring Security filter chain.
- **Evidence**: `JwtUtil.java`, `JwtAuthenticationFilter.java`, `SecurityConfig.java`.
- **Trade-off**: Stateless scaling vs token revocation difficulty and `localStorage` XSS exposure.
- **Alternative not chosen**: Session-based auth or OAuth2 (not evident in code).

### Decision 3: Draft Reservation State Machine
- **Context**: Users may start booking and leave mid-process.
- **Decision**: Explicit `BORRADOR` state with dedicated save/confirm endpoints and frontend support.
- **Evidence**: `Reserva.java`, `ReservaService.guardarBorrador()`, `reservar.js`.
- **Value**: Shows product thinking beyond pure CRUD.
- **Attribution**: Partial evidence points to CarolPinerosTrujillo commits; requires confirmation.

### Decision 4: Hibernate DDL auto-update in Production Path
- **Context**: Fast iteration during bootcamp.
- **Decision**: `spring.jpa.hibernate.ddl-auto=update` (default in properties).
- **Evidence**: `application.properties:13`.
- **Risk**: Unversioned schema changes; no rollback path.
- **Retrospective note**: Reasonable for early development; not recommended for sustained production.

### Decision 5: Static Frontend (No Build Step)
- **Context**: Rapid UI development with limited frontend tooling experience.
- **Decision**: Pure HTML + vanilla JS + Bootstrap.
- **Evidence**: Folder structure, absence of webpack/vite, `vercel.json`.
- **Trade-off**: Zero build complexity vs lack of modern tooling, tree-shaking, type safety.
- **Consequence**: Easy deployment but harder to scale frontend complexity.

---

## Attribution Limits

- No single developer can be automatically credited as “architect” or “tech lead” based on commit count alone.
- All five contributors participated; merges and shared work make precise per-file ownership difficult without candidate testimony.
- Draft reservation workflow and responsive admin panel show the strongest individual signals but still require confirmation.

**Safe formulation for interviews**:
“I contributed to the draft reservation workflow and the authentication layer within a five-person team. I can walk through the state machine implementation and the JWT filter chain.”

---

## Open Attribution Questions

1. Which specific modules or features did you personally design and implement?
2. Who proposed the monorepo migration?
3. Who was primarily responsible for the draft reservation feature?
4. Were there any architectural decisions made by consensus vs individual initiative?

These questions must be answered by the candidate before any first-person authorship claims are published.