# AGENDA PETS — CURRENT STATE AUDIT (POST-HEAD & LIVE HOST STATE)

> **Fecha de Auditoría**: 2026-11-01  
> **Clasificación de Evidencia**: 100% Verificado en Host / Código / Git Status  
> **HEAD de Git**: `1cc3b0accbc094a9cb2c3dd365e1d29af7f6a18f` (Rama `main`)

---

## 1. Estado Exacto del Árbol de Trabajo (Working Tree Status)

La inspección con `git status --short --branch` y `git diff HEAD` demuestra que el proyecto ha seguido evolucionando localmente después del último commit registrado:

### A. Archivos Trackeados con Modificaciones sin Commitear (Dirty Tracked Files)

| Archivo | Tipo de Cambio | Subtecnología / Subsistema | Propósito Técnico | Afecta Producción | Atribución |
|---|---|---|---|---|---|
| `.github/workflows/deploy-pc.yml` | **Modificado** (Desbloqueo de CD) | CI/CD / GitHub Actions | Desbloquea el job `deploy` que estaba en `if: false`. Invoca `scripts/deploy-from-worktree.sh $DEPLOY_SHA` en el runner autoalojado `agenda-pets-pc` y añade el paso de publicación automática a **Firebase Hosting** (`agenda-petss`). | **SÍ (Crítico)** | **OWNER-CONFIRMED** (Juan Carlos) |
| `apps/client/js/config.js` | **Modificado** (Enrutamiento de API) | Frontend / Red | Cambia la URL remota de la API: pasa del servicio legacy en Render (`https://agendapets-api.onrender.com`) al dominio oficial de producción sobre Cloudflare Tunnel: `https://api-agendapets.proovian.dpdns.org`. | **SÍ (Crítico)** | **OWNER-CONFIRMED** (Juan Carlos) |
| `.gitignore` | **Modificado** (Higiene de seguridad) | Git / Seguridad | Añade la exclusión de `technical_brief/private/` para evitar que documentación con rutas absolutas locales del host o topologías privadas se publiquen en GitHub. | No directo | **OWNER-CONFIRMED** (Juan Carlos) |
| `apps/server/documentacion.md` | **Modificado** (Sanitización de docs) | Documentación | Reemplaza tokens JWT reales de ejemplo por `"TOKEN_DE_EJEMPLO"` en los payloads de respuesta de login de la documentación. | No | **OWNER-CONFIRMED** (Juan Carlos) |

### B. Archivos No Trackeados (Untracked Files) de Plataforma y Documentación

- `firebase.json` y `.firebaserc`: Configuración declarativa para el despliegue del frontend estático en Firebase Hosting (`agendapets` y `agenda-pets`).
- `technical_brief/` (`public/` y `private/`): Paquete técnico formal que incluye el `informe_tecnico_agendapets.pdf` (1 página ejecutiva), scripts en Python de renderizado Playwright, diagramas PlantUML (`.puml`) y diagramas generados (`.png`) de SDLC, Red, Arquitectura y Flujo de Citas.
- `docs/platform-local.md`, `docs/deploy-pc.md`, `docs/self-hosted-runner.md`: Manuales operativos del entorno local WSL2 y el runner.

---

## 2. Reconciliación del Enigma de Testing en CI/CD

El informe previo (V1/V2) contenía una contradicción respecto a la ejecución de pruebas. La inspección forense actual del código **resuelve definitivamente esta discrepancia**:

1. **En GitHub Actions (`.github/workflows/ci.yml:28-32`):**
   - Paso 1: `./mvnw -B test` -> **SÍ SE EJECUTAN LOS TESTS.** Utiliza el perfil de prueba embebido en `apps/server/src/test/resources/application.properties` con base de datos **H2 en memoria** (`jdbc:h2:mem:agendapets_test;MODE=PostgreSQL`).
   - Paso 2: `./mvnw -B -DskipTests package` -> El flag `-DskipTests` se utiliza **únicamente en el paso de empaquetado final (JAR)** para evitar compilar y re-ejecutar la suite dos veces, ya que se corrió exitosamente en el paso anterior.
   - *Veredicto:* La afirmación anterior de que "CI no ejecuta pruebas" era un error de interpretación de la línea de `package`. **CI sí corre las pruebas de Maven en cada push.**
2. **En el Host Local (`scripts/deploy-production.sh:76`):**
   - El script repite `mvnw -B test` localmente antes de construir la imagen Docker en el host.
   - *Limitación Real:* Aunque el pipeline ejecuta los tests, la suite consiste actualmente en el test de contexto de Spring (`AgendapetsApplicationTests.java`). Por ende, hay validación de build e integración de contexto Spring, pero la cobertura de pruebas unitarias sobre lógica de negocio sigue siendo mínima (<1%).

