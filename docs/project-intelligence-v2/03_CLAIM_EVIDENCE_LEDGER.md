# AgendaPets — Claim Evidence Ledger (V2)

This is the **single source of truth** for all professional claims.

Every assertion that could appear in a CV, portfolio, LinkedIn, or interview must have a row in this ledger with a traceable status.

---

## Claim Matrix

| ID | Claim | Primary Source | Verification Method | Status | Confidence | Professional Use Allowed |
|----|-------|----------------|---------------------|--------|------------|--------------------------|
| C001 | JWT authentication implemented with Spring Security | `JwtUtil.java`, `JwtAuthenticationFilter.java`, `SecurityConfig.java` | Code review + build | `VERIFICADO_EN_CODIGO` | HIGH | ✅ Yes — with team attribution |
| C002 | Draft reservation state machine (BORRADOR → CONFIRMADA) | `Reserva.java:EstadoReserva`, `ReservaService.guardarBorrador()`, `reservar.js` | Code review | `VERIFICADO_EN_CODIGO` | HIGH | ✅ Yes — strong product signal |
| C003 | Docker multi-stage build with non-root user | `Dockerfile` (lines 2-16) | File inspection | `VERIFICADO_EN_CODIGO` | HIGH | ✅ Yes |
| C004 | Monorepo created via git-filter-repo migration | Git history (monorepo migration commit) | Git log | `RESPALDADO_POR_GIT` | HIGH | ✅ Yes — demonstrates Git skill |
| C005 | Role-based access control with resource ownership checks | Service layer methods (`findByUsuario`, `@PreAuthorize`) | Code review | `VERIFICADO_EN_CODIGO` | HIGH | ✅ Yes |
| C006 | Production deployment via Cloudflare Tunnel | Documentation + `application.properties` | Document review | `DOCUMENTADO_NO_VERIFICADO` | MEDIUM | ⚠️ Only as “configured and documented”, not “currently live and verified” |
| C007 | Test coverage > 80% | Previous V1 documents | Maven test run (only context loader test found) | `CONTRADICCIÓN` | NONE | ❌ No — actual coverage <1% |
| C008 | “I designed the entire architecture” | No single-author evidence | Git history shows 5 contributors | `NO_HAY_EVIDENCIA` | NONE | ❌ No |
| C009 | “System serves real customers daily” | No usage metrics or logs found | Repository search | `NO_HAY_EVIDENCIA` | NONE | ❌ No |
| C010 | DDL auto-update used in production | `application.properties:13` | Direct file read | `VERIFICADO_EN_CODIGO` | HIGH | ✅ Yes — as acknowledged risk |
| C011 | JWT stored in localStorage | `apps/client/js/api.js:19`, `auth.js` | Code review | `VERIFICADO_EN_CODIGO` | HIGH | ✅ Yes — with security caveat |
| C012 | Connection pool max size = 5 | `application.properties:17` | Direct file read | `VERIFICADO_EN_CODIGO` | HIGH | ✅ Yes — as configuration fact |
| C013 | CI pipeline skips tests (`-DskipTests`) | `.github/workflows/ci.yml` | File inspection | `VERIFICADO_EN_CODIGO` | HIGH | ✅ Yes — as process observation |
| C014 | Individual contribution to draft workflow | Partial evidence in commits | Git blame + team size | `PENDIENTE_DE_CONFIRMACION` | MEDIUM | ⚠️ Requires candidate confirmation |
| C015 | Production monitoring beyond health check | No evidence found | Repository + config search | `NO_HAY_EVIDENCIA` | NONE | ❌ No |

---

## Contradictions Resolved

- **V1 documents claimed “high test coverage”** → Contradicted by actual Maven test execution showing only context loader test. Status changed to `CONTRADICCIÓN`. Correct statement: “Test coverage is minimal; only the Spring context loader test exists.”

- **V1 documents implied individual authorship** → Corrected to team attribution. All claims now carry “5-person bootcamp team” qualifier where appropriate.

---

## Usage Rule

Any claim appearing in `06_CAREER_STORY_AND_AUDIENCE_MAP.md` or future CV/portfolio materials **must** reference an ID from this ledger and respect the allowed professional use column.

This ledger is the authoritative record. All other documents are derived views.