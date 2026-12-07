# AGENDA PETS — MASTER EVIDENCE LEDGER & ASSET INDEX

Este archivo consolida todas las afirmaciones verificadas del proyecto AgendaPets y su mapeo hacia activos profesionales para el candidato **Juan Carlos Pastas Valencia** (`JuanVa092002`).

## Master Ledger

| ID | Claim / Afirmación | Categoría | Evidencia Concreta en Repositorio | Archivo Fuente / Commits | Nivel de Confianza | Uso Público Aprobado |
|---|---|---|---|---|---|---|
| **LED-01** | API REST en Spring Boot 3.3.4 (Java 17) estructurada en capas desacopladas | Backend | Arquitectura Controller-Service-Repository, DTOs y persistencia JPA | `apps/server/pom.xml`, paquete `controller/`, `service/` | **VERIFIED** | ✅ Sí |
| **LED-02** | Seguridad perimetral stateless con JWT (HMAC-SHA256) y RBAC | Seguridad | Filtro interceptor `JwtAuthenticationFilter`, BCrypt en contraseñas | `SecurityConfig.java`, `JwtUtil.java` | **VERIFIED** | ✅ Sí |
| **LED-03** | Persistencia de reservas en borrador (`BORRADOR -> CONFIRMADA`) | Producto | Enum `EstadoReserva`, métodos en `ReservaService` y UI de cliente | `ReservaService.java:132`, `reservar.js` | **VERIFIED** | ✅ Sí |
| **LED-04** | Pantalla de revisión interactiva con snapshots de estado | Frontend | Componente modular con tarjetas clickeables y restauración de datos | `reservar.js:115`, commit `4c7adcf` | **VERIFIED** | ✅ Sí |
| **LED-05** | Pipeline CD en Bash con cerrojos de kernel (`flock`) y rollback | DevOps | Exclusión mutua, guardado de tags `rollback-*` y captura de señales | `scripts/deploy-production.sh` | **VERIFIED** | ✅ Sí |
| **LED-06** | Contenedorización multi-stage en Docker con usuario no-root | Plataforma | Imagen optimizada ejecutando bajo `appuser:10001` | `apps/server/Dockerfile` | **VERIFIED** | ✅ Sí |
| **LED-07** | Red Docker Bridge privada (`proovian_edge`) con Cloudflare Tunnels | Networking | Topología Zero-Trust con resolución DNS interna y cero puertos abiertos | `compose.prod.yml`, named tunnel | **VERIFIED** | ✅ Sí |
| **LED-08** | Runner autoalojado de GitHub Actions persistente en systemd | CI/CD | Servicio Linux `actions.runner.*` activo en background en Ubuntu | `/etc/wsl.conf`, daemon runner | **VERIFIED** | ✅ Sí |
| **LED-09** | Migración atómica a Monorepo preservando historial | Git Tooling | Fusión de árboles desacoplados usando `git-filter-repo` | Commits `f579fc9`, `3cd879e` | **CORROBORATED** | ✅ Sí |
| **LED-10** | Cálculo y consolidación financiera autorizada en servidor | Seguridad / Negocio | El total de servicios se procesa en el backend con `BigDecimal` | `ReservaService.java:mapToResponseDTO()` | **VERIFIED** | ✅ Sí |
| **LED-11** | Arquitectura con Zero-Downtime garantizado | Conectividad | El contenedor se recrea antes de que Spring termine el boot | Scripts de deploy y Docker compose | **FALSE** | ❌ NO (Riesgo en entrevista) |
| **LED-12** | Suite de pruebas unitarias exhaustiva (>80% cobertura) | Testing | Solo existe el test básico de contexto; CI corre con `-DskipTests` | `ci.yml:32`, `AgendapetsApplicationTests.java` | **FALSE** | ❌ NO (Riesgo en entrevista) |
| **LED-13** | Tracción comercial de miles de usuarios en producción | Negocio | No hay registros de analítica ni facturación | Inspección del workspace | **UNKNOWN** | ❌ NO (Evitar) |

## Documentos Generados en esta Auditoría

- [AGENDA_PETS_INTELLIGENCE_DOSSIER.md](file:///wsl.localhost/Ubuntu/home/juanc/proovian/apps/AgendaPets/docs/forensic_audit/AGENDA_PETS_INTELLIGENCE_DOSSIER.md)
- [AGENDA_PETS_EVIDENCE_LEDGER.md](file:///wsl.localhost/Ubuntu/home/juanc/proovian/apps/AgendaPets/docs/forensic_audit/AGENDA_PETS_EVIDENCE_LEDGER.md)

