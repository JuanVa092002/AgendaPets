# AgendaPets — Fase 12: Performance y Observabilidad

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Auditar telemetría, tiempos de respuesta, caching, optimizaciones de rendimiento y logging.

---

## 1. Matriz de Capacidades de Observabilidad

| Capacidad | Estado | Evidencia / Ubicación | Observaciones |
|---|---|---|---|
| **Health Check Endpoint** | EXISTENTE | `server/.../controller/HealthController.java` | Endpoints `/health` y `/api/health` devuelven JSON `{"status":"ok","service":"agendapets-api"}` en HTTP 200. |
| **Logging de Aplicación** | EXISTENTE | Standard Spring Boot / Slf4j / Logback | Salida a `stdout` en consola de Docker/Render. En `application-prod.properties`, el log SQL de Hibernate se reduce a `warn`. |
| **Error Tracking (Sentry / Bugsnag)** | NO ENCONTRADO | `pom.xml`, `package.json` | No hay agente de rastreo de excepciones en producción. |
| **Métricas y Telemetría (Micrometer / Prometheus)** | NO ENCONTRADO | `pom.xml` | `spring-boot-starter-actuator` no está incluido en las dependencias. |
| **Tracing Distribuido (Zipkin / OpenTelemetry)** | NO ENCONTRADO | `pom.xml` | No hay trazabilidad de llamadas distribuidas. |
| **Analytics Frontend (Google Analytics / Plausible)** | NO ENCONTRADO | `client/index.html` | No existen tags de seguimiento analítico web. |
| **Panel de Métricas del Negocio** | PARCIAL / MOCK | `client/VAdmin/dashboard.html` | Existe la vista con tarjetas visuales, pero los números están cableados en HTML estático sin consumir la API. |

---

## 2. Auditoría de Rendimiento y Latencia

### 2.1 El Fenómeno de "Cold Start" en Render Free Tier
- **Comportamiento observado y documentado:** Al operar en el plan Free de Render, el contenedor entra en suspensión profunda tras 15 minutos sin recibir tráfico HTTP entrante.
- **Impacto directo en UX:** Cuando un usuario entra a `https://agenda-pets-pi.vercel.app` después de un lapso de inactividad, la primera petición (ej. carga de catálogo o login) tarda entre **60 y 90 segundos** en responder mientras Render arranca el contenedor Docker y la JVM de Spring Boot levanta el contexto y conecta a Neon.
- **Manejo en Frontend:** Si el usuario interactúa antes de que la API despierte, `api.js` captura un error de red y muestra: *"No se pudo conectar con el servidor. Inténtalo de nuevo."*

### 2.2 Base de Datos y Pool de Conexiones
- **Conexión Directa:** En `server/despliegue-produccion.md:92-95` se documentó la decisión acertada de conectarse al host directo de Neon (`ep-old-moon-aynusiem.c-5.us-east-2.aws.neon.tech`) evitando el hostname `-pooler` (PgBouncer de Neon) para evitar conflictos con el pool interno de HikariCP.
- **Ajuste de Suspensión en Neon:** La base de datos tiene configurado `suspend_timeout_seconds: 0` para evitar que Neon duerma simultáneamente con Render.
- **Parámetros Hikari:** `maximum-pool-size=5`, `idle-timeout=60000 ms`, `connection-timeout=30000 ms`, `connection-test-query=SELECT 1`.

### 2.3 Paginación e Índices
- **Paginación en Backend:** NO IMPLEMENTADA. `findAll()` se invoca directamente en usuarios, mascotas, servicios y reservas. Para un volumen moderado funciona adecuadamente, pero a gran escala requiere migrar a `Pageable` de Spring Data.
- **Índices en BD:** Clave primaria en cada tabla y restricción UNIQUE en `usuarios(correo)`. Sin índices compuestos en `reservas(fecha, hora)` ni `mascotas(usuario_id)`.

### 2.4 Optimización de Assets Frontend
- **HTML / CSS / JS:** Archivos planos sin minificar (sin Terser/Uglify ni CSS nano). Carga rápida debido a su escaso peso combinado (< 150 KB).
- **Imágenes:** Imágenes locales en `assets/` y hotlinks externos de Unsplash con parámetros de optimización (`q=80&w=1160&auto=format&fit=crop`). Atributo `fetchpriority="high"` aplicado en el hero de `index.html`.
