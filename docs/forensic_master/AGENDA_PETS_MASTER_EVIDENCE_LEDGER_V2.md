# AGENDA PETS — MASTER EVIDENCE LEDGER (V2 FORENSIC AUDIT)

| ID | Claim / Afirmación | Categoría | Evidencia Primaria Verificada | Fuente / Commits | Clasificación de Autoría | Nivel de Confianza | ¿Apta para Uso Público? |
|---|---|---|---|---|---|---|---|
| **M-01** | API RESTful en Spring Boot 3.3.4 (Java 17) con persistencia relacional en Neon PostgreSQL | Backend | `pom.xml`, controladores y repositorios en capas desacopladas | `apps/server/pom.xml` | Collaborative / Maintained | **VERIFIED** | ✅ Sí |
| **M-02** | Seguridad perimetral stateless con JWT (HMAC-SHA256) y RBAC (`CLIENTE`, `ADMIN`) | Seguridad | Filtro `JwtAuthenticationFilter`, BCrypt, `SecurityConfig` | `SecurityConfig.java` | Integrated & Co-authored | **VERIFIED** | ✅ Sí |
| **M-03** | Máquina de estados de reservas con estado persistido `BORRADOR` | Producto | Enum `EstadoReserva`, métodos en `ReservaService` | `ReservaService.java:132` | Collaborative (Carol + Juan) | **CORROBORATED** | ✅ Sí |
| **M-04** | Pantalla de revisión interactiva con snapshots de estado en cliente | Frontend / UX | Tarjetas modulares clickeables, `guardarSnapshot()` | `reservar.js:105`, commit `4c7adcf` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **M-05** | Cliente HTTP centralizado (`AgendaApi`) con auto-inyección de token Bearer | Frontend | Wrapper `fetch` con manejo de errores 401/403 | `apps/client/js/api.js`, commit `bf1ad80` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **M-06** | Arquitectura modular de CSS basada en Design Tokens (`tokens.css`) | Frontend | Hojas de estilo desacopladas en componentes y páginas | `apps/client/css/tokens.css`, commit `2eae080` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **M-07** | Pipeline CD en Bash con cerrojos de kernel (`flock`), health probes y rollback | DevOps / SRE | Script con trampas `ERR`, tags de rollback y sondeo | `scripts/deploy-production.sh:5-56` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **M-08** | Despliegue seguro desde worktrees efímeros (`git worktree add`) | Tooling / CD | Puente de despliegue con preservación de `.env` (600) | `scripts/deploy-from-worktree.sh` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **M-09** | Contenedorización multi-stage Docker con usuario no-root (`appuser:10001`) | Plataforma | Dockerfile con separación de build y runtime | `apps/server/Dockerfile:1-16` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **M-10** | Exposición pública Zero-Trust con Cloudflare Named Tunnels (QUIC) | Networking | Ingress a hostnames `*.proovian.dpdns.org`, cero puertos | `/home/juanc/proovian/infra/edge/compose.yml` | **Architected & Operated** | **VERIFIED** | ✅ Sí |
| **M-11** | Runner autoalojado de GitHub Actions persistente como servicio systemd | CI/CD | Demonio `actions.runner.*` activo en background en Ubuntu | `/etc/wsl.conf`, `systemctl status` | **Configured & Operated** | **VERIFIED** | ✅ Sí |
| **M-12** | Unificación atómica a Monorepo preservando historial con `git-filter-repo` | Git Tooling | Fusión de repositorios con historial íntegro | Commits `f579fc9` y `3cd879e` | **Individually Implemented** | **CORROBORATED** | ✅ Sí |
| **M-13** | Sanitización dinámica de logs en shell mediante expresiones regulares (`sed`) | Seguridad | Anonimización de passwords y tokens en salida de consola | `scripts/deploy-production.sh:35-42` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **M-14** | Despliegue con Zero-Downtime y 100% de disponibilidad continua | Conectividad | El contenedor se recrea antes de que la JVM inicie | Inspección de script y boot JVM | N/A | **FALSE** | ❌ NO (Riesgo en entrevista) |
| **M-15** | Alta cobertura de pruebas automatizadas (>80%) en CI | Calidad | CI ejecuta tests, pero la suite solo tiene 1 test básico | `ci.yml`, `AgendapetsApplicationTests.java` | N/A | **FALSE** | ❌ NO (Riesgo en entrevista) |
| **M-16** | Tracción comercial de miles de usuarios en producción | Negocio | No hay registros de analítica ni facturación | Inspección del workspace | N/A | **UNKNOWN** | ❌ NO (Evitar) |

