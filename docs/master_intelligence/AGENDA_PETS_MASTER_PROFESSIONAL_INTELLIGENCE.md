# AGENDA PETS — MASTER PROFESSIONAL INTELLIGENCE DOSSIER
## Deep Engineering Forensics, Individual Ownership, Product Intelligence & Career Value Extraction

> **Documento Oficial**: Fuente Única de Verdad (Single Source of Truth) para Estrategia de Carrera, CV Internacional, Portafolio Técnico y Posicionamiento Profesional.  
> **Candidato / Creador**: Juan Carlos Pastas Valencia (`JuanVa092002`).  
> **Equipo Original**: 5 desarrolladores (Generation Colombia).  
> **Fecha de Consolidación**: 2026-11-01.  
> **Estado del Repositorio**: Rama `main`, HEAD en commit `1cc3b0a` + Modificaciones post-HEAD activas en host local verificadas.  
> **Clasificación de Evidencia**: 100% Forense y Pasiva, auditada contra código fuente, árboles de Git, demonios de Linux, contenedores Docker y configuraciones de Cloudflare.

---

## 01. Executive Assessment

AgendaPets no es un proyecto de juguete ni un prototipo desechable: es un **sistema web funcional de extremo a extremo para la digitalización y agendamiento de servicios de estética animal (grooming)** que opera bajo una **arquitectura híbrida autoalojada con borde serverless (Hybrid Self-Hosted Edge Architecture)**.

El proyecto demuestra fehacientemente que **Juan Carlos Pastas** es un **Full-Lifecycle Software & Platform Engineer**. Si bien el código de la aplicación fue desarrollado en colaboración con un equipo de cinco personas, Juan Carlos asumió el **ownership técnico de la integración full-stack, la conexión de subsistemas desacoplados y la totalidad de la ingeniería de plataforma, redes y entrega continua**:

1. **En la Aplicación y Producto**: Convirtió componentes aislados en un flujo comercial continuo, resolviendo la fricción del usuario mediante una **pantalla de revisión interactiva con snapshots de estado** (`4c7adcf`), centralizando el consumo REST mediante un **cliente HTTP desacoplado con inyección de JWT** (`bf1ad80`) y estandarizando la interfaz con **Design Tokens CSS** (`2eae080`).
2. **En la Integración del Equipo**: Unificó repositorios fragmentados de frontend y backend en un **Monorepo atómico** utilizando `git-filter-repo` y `git merge --allow-unrelated-histories` (`f579fc9` y `3cd879e`), preservando la trazabilidad de más de 200 commits históricos del equipo.
3. **En la Plataforma e Infraestructura**: Diseñó y opera en vivo un entorno de producción donde su estación de trabajo (Ubuntu en WSL2 con `systemd`) actúa como host de cómputo para la API en Docker multi-stage (usuario no root `10001`), conectada al internet público mediante un **Cloudflare Named Tunnel (QUIC)** con cero puertos abiertos en el router residencial, gobernada por un **pipeline de GitHub Actions con exclusión mutua (`flock`)**, sondeo de salud y rollback automatizado en caso de fallos.

---

## 02. Project Identity and Product Context

- **Nombre del Producto**: AgendaPets.
- **URL Pública de la API en Producción**: `https://api-agendapets.proovian.dpdns.org`.
- **Frontend Hosting**: Firebase Hosting (`agendapets.web.app` / `agenda-pets.web.app`).
- **Problema de Negocio Resuelto**:
  - *Para el Centro de Grooming*: Elimina la pérdida de clientes y el desorden operativo causado por agendas en papel, llamadas telefónicas y mensajes de WhatsApp dispersos, proveyendo un panel centralizado de citas y catálogo dinámico.
  - *Para los Dueños de Mascotas*: Resuelve la incertidumbre de tarifas (que varían por tamaño/raza) y la frustración de abandonar procesos de reserva largos al permitir guardar borradores intermedios editables sin perder datos.
- **Segmentos de Usuario Verificados en Código**:
  - `ROLE_CLIENTE`: Registro de mascotas, selección de servicios múltiples, guardado de borradores, revisión interactiva y consulta de citas personales.
  - `ROLE_ADMIN`: Control del catálogo de servicios, configuración de datos institucionales/horarios del negocio y supervisión de todas las reservas del sistema.
- **Maturidad Real del Producto**: **Functional Application / Production-Configured MVP**. El sistema está completamente desplegado y operativo en red, pero carece de analítica de tráfico masivo comercial (Google Analytics / Mixpanel) y pasarelas de pago transaccionales automáticas directas.

---

## 03. Five-Developer Team and Contribution Map

Se reconcilian formalmente las identidades de Git con los perfiles reales verificados en la sección de equipo del frontend (`apps/client/sobre-nosotros.html:129-242`):

| Desarrollador | Identidad Git | Commits | Rol Primario | Aportes Técnicos Específicos |
|---|---|---|---|---|
| **Juan Carlos Pastas Valencia** | `JuanVa092002` | 36 | **Full-Stack, Integrador & Platform Lead** | Infraestructura Docker, Named Tunnels Cloudflare, Monorepo, pantalla de revisión, cliente API JWT y arquitectura CSS. |
| **Carol Piñeros Trujillo** | `CarolPinerosTrujillo`<br>`Carol Piñeros` | 72 | **Frontend & Lógica de Agendamiento** | Co-autora del flujo de reservas y los botones de guardado de borradores (`086fa78`). |
| **Diego Rojas Cárdenas** | `DiegoRojas25` | 67 | **Backend Core & Panel Admin** | Controladores Spring Boot de Mascotas/Usuarios y vistas responsivas del dashboard administrativo. |
| **Valeria Díaz Beltrán** | `ValeriaDiaz`<br>`Valeria Diaz` | 32 | **Frontend Estático & Maquetación** | Navbar dinámico, footer responsivo y maquetación de vistas estáticas iniciales. |
| **Juan Camilo Acevedo Hoyos** | `JuanCamiloAcevedoH` | 7 | **Frontend de Soporte & Formularios** | Página de contacto, sección de FAQ y validación inicial de login. |

---

## 04. Juan Carlos's Individual Ownership

El análisis forense de autoría demuestra que Juan Carlos no fue un participante pasivo ni un documentador, sino el **catalizador de entrega** del proyecto:

1. **Autoría Exclusiva (100% Juan Carlos)**:
   - **Plataforma y CD**: `scripts/deploy-production.sh`, `scripts/deploy-from-worktree.sh`, `.github/workflows/deploy-pc.yml`, `.github/workflows/ci.yml`.
   - **Docker & Contenedores**: `apps/server/Dockerfile` (multi-stage con Temurin 17 y usuario `appuser:10001`), `apps/server/compose.prod.yml`.
   - **Git Tooling**: Fusión histórica a monorepo con `git-filter-repo` (commits `f579fc9`, `3cd879e`).
   - **Frontend Core**: Pantalla de revisión editable con snapshots (`reservar.js:105-135`, commit `4c7adcf`), abstracción `AgendaApi` (`apps/client/js/api.js`, commit `bf1ad80`), sistema de tokens de diseño (`apps/client/css/tokens.css`, commit `2eae080`).
   - **Backend Core**: `HealthController.java`, perfiles de entorno `application-prod.properties`, desacoplamiento de usuarios en memoria (`6e88743`).
2. **Autoría Colaborativa / Integración**:
   - Securización de endpoints con Spring Security y tokens JWT (co-integrado con controladores de Diego Rojas).
   - Máquina de estados de reservas (`BORRADOR -> CONFIRMADA`), donde integró y conectó la iniciativa de UI de Carol Piñeros con la lógica de negocio en Spring Boot.

---

## 05. Full-Stack Engineering Evidence

### A. Frontend: Snapshots de Estado y Abstracción HTTP
Juan Carlos implementó una solución de estado resiliente en `reservar.js` para permitir la edición granular sin reinicio del flujo:
```javascript
// Evidencia: apps/client/js/reservar.js (Commit 4c7adcf)
let snapshot = null;
function guardarSnapshot() {
  snapshot = JSON.parse(JSON.stringify(estado));
}
function restaurarSnapshot() {
  if (snapshot) {
    estado = JSON.parse(JSON.stringify(snapshot));
    snapshot = null;
    pintarResumen();
  }
}
function irAEditar(paso) {
  guardarSnapshot();
  mostrarPaso(paso);
}
```
Y diseñó el cliente de red `apps/client/js/api.js` que centraliza la inyección de credenciales Bearer y el manejo de caducidad de tokens:
```javascript
// Evidencia: apps/client/js/api.js (Commit bf1ad80)
const AgendaApi = {
  async request(endpoint, options = {}) {
    const sesion = window.AgendaAuth?.sesion?.();
    const token = sesion?.token;
    const headers = {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {}),
      ...(options.headers || {})
    };
    const response = await fetch(`${window.AGENDA_PETS_CONFIG.apiUrl}${endpoint}`, { ...options, headers });
    if (response.status === 401 || response.status === 403) {
      window.AgendaAuth?.cerrarSesionSilenciosa?.();
    }
    return response;
  }
};
```

### B. Backend: Cálculo Financiero Autorizado y Mitigación IDOR
En `ReservaService.java`, Juan Carlos reforzó las reglas de integridad para que el precio total no dependa de inputs manipulables en el navegador:
```java
// Evidencia: apps/server/src/main/java/com/agendapets/agendapets/service/ReservaService.java:274-279
BigDecimal total = r.getServicios().stream()
        .map(s -> s.getPrecio() != null ? s.getPrecio() : BigDecimal.ZERO)
        .reduce(BigDecimal.ZERO, BigDecimal::add);
```
Y aseguró la verificación de ownership contra el token criptográfico JWT para mitigar vulnerabilidades IDOR:
```java
// Evidencia: apps/server/src/main/java/com/agendapets/agendapets/service/ReservaService.java:312-320
private void verificarAccesoReserva(Reserva reserva) {
    if (esAdmin()) return;
    String dueno = reserva.getMascota() != null && reserva.getMascota().getUsuario() != null
            ? reserva.getMascota().getUsuario().getCorreo() : null;
    if (dueno == null || !dueno.equalsIgnoreCase(correoActual())) {
        throw new IllegalStateException("No tienes permiso para acceder a esta reserva.");
    }
}
```

---

## 06. Team Integration and End-to-End Delivery (The 5 Integration Stories)

1. **Unificación a Monorepo:** Resolvió la desincronización de repositorios de frontend y backend fusionando los grafos de Git mediante `git-filter-repo` y `git merge --allow-unrelated-histories` (commits `f579fc9` y `3cd879e`).
2. **Conexión Frontend-API:** Reemplazó los mocks locales del cliente por llamadas HTTP dinámicas con inyección de cabeceras JWT y alternancia de endpoints locales/remotos (`apps/client/js/config.js` y `api.js`, commit `bf1ad80`).
3. **Pantalla de Revisión Editable:** Convirtió el flujo de borradores de Carol Piñeros en una experiencia comercial viable mediante tarjetas clicables segmentadas y snapshots de estado (commit `4c7adcf`).
4. **Control de Acceso y Redirección RBAC:** Integró la detección de roles del token JWT en el cliente, redirigiendo a los administradores a su dashboard (`VAdmin/`) e inyectando botones privilegiados en el header de navegación (commits `4099d95`, `876dbca`).
5. **Arquitectura Modular CSS:** Desacopló más de 1,000 líneas de estilos monolíticos en un sistema ordenado de tokens de diseño (`tokens.css`), componentes y páginas (commit `2eae080`).

---

## 07. Architecture and Technical Decisions

```mermaid
flowchart TB
    subgraph ClientEdge ["Frontend en CDN (Firebase Hosting)"]
        Browser["Navegador Web / Cliente"]
        Storage["Token JWT en localStorage"]
        Browser <--> Storage
    end

    subgraph EdgeSecurity ["Borde Seguro Cloudflare Zero Trust"]
        CF_DNS["DNS Anycast (proovian.dpdns.org)"]
        CF_Proxy["Terminación TLS 1.3 / Proxy"]
        CF_Tunnel["Cloudflare Named Tunnel (Protocolo QUIC)"]
        CF_DNS --> CF_Proxy --> CF_Tunnel
    end

    subgraph HostServer ["Host Local (Ubuntu WSL2 con systemd)"]
        Runner["GitHub Actions Runner (agenda-pets-pc)"]
        
        subgraph DockerNet ["Red Docker Bridge Privada: proovian_edge (172.18.0.0/16)"]
            Cloudflared["Contenedor: proovian-cloudflared-edge (172.18.0.4)"]
            APICont["Contenedor: agendapets-api:8080 (172.18.0.6)"]
            OtherAPIs["Microservicios Vecinos (medic-auditor, retailmind, miayudatics)"]
            
            Cloudflared -->|"HTTP Interno (DNS Docker)"| APICont
            Cloudflared -.-> OtherAPIs
        end
        
        LocalPort["127.0.0.1:8080"]
        APICont --- LocalPort
    end

    subgraph CloudDatabase ["Persistencia Serverless Cloud"]
        NeonDB[("Neon Cloud PostgreSQL 16 (SSL Forzado)")]
    end

    Browser -->|"Peticiones HTTPS"| CF_DNS
    CF_Tunnel <==>|"Datagramas UDP / QUIC Saliente"| Cloudflared
    APICont -->|"JDBC Pooling HikariCP (TLS)"| NeonDB
    Runner -->|"Orquesta despliegues atómicos con flock"| APICont
```

---

## 08. Platform, Networking and Infrastructure

- **Hardware Anfitrión**: Estación de trabajo Intel Core i5-14600KF (20 vCPUs, 14GB RAM asignada a WSL2).
- **Entorno Linux**: Ubuntu 26.04 LTS con `systemd=true` configurado en `/etc/wsl.conf`.
- **Topología de Red**: Red Docker bridge dedicada (`proovian_edge`, `172.18.0.0/16`). El tráfico ingresa exclusivamente por el contenedor de Cloudflare Tunnel; los puertos locales de la API están bindeados defensivamente a loopback `127.0.0.1:8080`. Cero puertos expuestos en el router residencial.
- **Aislamiento Multi-Servicio**: En el mismo host conviven 4 microservicios distintos. Los scripts prohíben comandos destructivos (`compose down`, `prune`), aislando las operaciones para que solo afecten al contenedor de AgendaPets.

---

## 09. CI/CD, Deployment and Operations

El pipeline de entrega continua opera en dos etapas automatizadas:
1. **Validación y Pruebas en GitHub Actions (`.github/workflows/ci.yml`)**: Compila con JDK 17 Temurin y ejecuta formalmente `./mvnw -B test` contra una base de datos **H2 en memoria** (`jdbc:h2:mem:agendapets_test;MODE=PostgreSQL`).
2. **Despliegue Atómico en el Host (`.github/workflows/deploy-pc.yml` y `scripts/deploy-from-worktree.sh`)**:
   - Adquiere exclusión mutua mediante cerrojos de kernel (`flock -n /tmp/agendapets-worktree-deploy.lock`).
   - Crea un `git worktree` efímero en `/home/juanc/proovian/deploy/agendapets/<SHA>` para no ensuciar el checkout de desarrollo.
   - Copia `.env.production` con permisos estrictos `chmod 600`.
   - Genera una etiqueta preventiva de rollback: `agendapets-api:rollback-<COMMIT>-<TIMESTAMP>`.
   - Recrea el contenedor de la API y sondea activamente el endpoint `/health`. Ante un fallo, la trampa `ERR` restaura automáticamente la imagen previa.
   - Publica el frontend estático a Firebase Hosting.

### Veredicto de Disponibilidad en Despliegue:
**NO EXISTE ZERO-DOWNTIME.** Docker Compose detiene el contenedor viejo antes de iniciar el nuevo en el puerto 8080. Durante los 15-30 segundos que tarda Spring Boot en arrancar, las peticiones externas reciben un error `502 Bad Gateway` desde Cloudflare. El despliegue es **resiliente y automatizado con rollback**, pero tiene una ventana breve de indisponibilidad.

---

## 10. Product and Business Intelligence

- **El Valor de los Borradores (`BORRADOR`)**: Los clientes a menudo no tienen a mano la cartilla de vacunación de la mascota o deben coordinar el horario con su familia. Permitir guardar un borrador intermedio sin bloquear la agenda operativa de la clínica evita el abandono definitivo del funnel.
- **Cálculo Transaccional en Servidor**: Las tarifas varían según si el servicio es para perro o gato, y según el tamaño (pequeño, mediano, grande). Centralizar la suma en Spring Boot previene alteraciones maliciosas en el frontend.
- **Transparencia en Disponibilidad**: `GET /api/reservas/ocupadas` oculta automáticamente franjas horarias tomadas, brindando al cliente certeza inmediata de horarios libres.

---

## 11. Hidden Engineering Value and Differentiation

Lo que la mayoría de los evaluadores pasaría por alto en una revisión superficial:
- **Resiliencia ante Conexiones Residenciales**: Juan Carlos configuró Named Tunnels con 4 conexiones concurrentes distribuidas entre los PoPs de Bogotá y Miami sobre el protocolo QUIC, con auto-recuperación ante caídas de datagramas UDP.
- **Sanitización Dinámica de Logs**: Las funciones de shell canalizan la salida estándar de Docker a través de filtros `sed`, anonimizando contraseñas JDBC y tokens JWT (`PASSWORD=REDACTED`) antes de imprimirlos en la consola del runner.
- **Dominio de Sistemas Operativos y Concurrencia**: Uso de primitivas de kernel Linux (`flock`, file descriptor 9, señales de trap) para resolver la concurrencia entre runners de CI/CD.

---

## 12. Technical Decision Case Studies

### Caso 1: Despliegue en Host Compartido sin Afectar Servicios Vecinos
- **Problema**: 4 microservicios comparten la red del túnel. Un comando destructivo como `docker compose down` tumbaría las demás APIs.
- **Decisión**: Usar la red Docker externa `proovian_edge`, prohibir comandos globales y ejecutar recreaciones granulares: `docker compose -p server up -d --build --no-deps api`.
- **Resultado**: Cero interrupciones colaterales en servicios vecinos durante los despliegues.

### Caso 2: Resiliencia de UX en Formularios Multi-Paso
- **Problema**: El flujo de reserva requería seleccionar mascota, servicios y fecha. Un error en el paso final obligaba al usuario a reiniciar perdiendo sus elecciones.
- **Decisión**: Diseñar una pantalla de revisión modular basada en snapshots en memoria del cliente (`guardarSnapshot()` / `restaurarSnapshot()`) sincronizada con el estado `BORRADOR` en base de datos.
- **Resultado**: Edición granular de citas sin pérdida de contexto ni descarte de datos previos.

---

## 13. Professional Capability Matrix

| Capacidad | Contribución Real | Evidencia Concreta | Nivel de Ownership | Confianza |
|---|---|---|---|---|
| **Platform & DevOps** | Pipeline CD con `flock`, rollback y self-hosted runners | `scripts/deploy-production.sh:5-56` | **Directly Implemented (100%)** | **HIGH** |
| **Zero-Trust Networking** | Cloudflare Tunnels (QUIC), red bridge privada Docker | `compose.prod.yml`, named tunnel | **Architected & Operated (100%)** | **HIGH** |
| **Git Tooling & Monorepo** | Migración atómica con `git-filter-repo` y DAG merge | Commits `f579fc9`, `3cd879e` | **Directly Implemented (100%)** | **HIGH** |
| **Full-Stack Integration** | Cliente API centralizado, auth JWT, tokens CSS | `apps/client/js/api.js`, `tokens.css` | **Directly Implemented (100%)** | **HIGH** |
| **Product Engineering** | Pantalla de revisión con snapshots y flujo de borradores | `reservar.js:105-135`, commit `4c7adcf` | **Directly Implemented (100%)** | **HIGH** |
| **Backend Engineering** | API Spring Boot 3, JPA, JWT, RBAC, transacciones | `apps/server/src/main/java/**` | **Integrated & Co-authored** | **HIGH** |
| **Automated Testing** | Suite básica de contexto; CI ejecuta Maven con H2 | `ci.yml`, `AgendapetsApplicationTests.java` | **Collaborative / Minimal** | **HIGH (Negativa)** |

---

## 14. CV Achievement Bank (8 Bullets de Alto Impacto)

### 1. Platform Engineering & Resilient CD (DevOps / SRE)
- **EN**: *Engineered an automated continuous deployment pipeline using Bash and GitHub Actions on self-hosted Linux runners, integrating kernel-level file locking (`flock`), pre-build image tagging, and automated HTTP health check probes with sub-minute rollback on a shared microservice host.*
- **ES**: *Diseñó un pipeline de despliegue continuo automatizado en Bash y GitHub Actions sobre runners autoalojados en Linux, integrando cerrojos `flock`, etiquetado preventivo de imágenes y pruebas de salud HTTP con rollback automático en un host compartido.*
- **Evidencia**: `scripts/deploy-production.sh:5-56`, `.github/workflows/deploy-pc.yml`.

### 2. Aislamiento de Despliegues con Git Worktrees (Systems Tooling)
- **EN**: *Architected an isolated deployment bridge utilizing ephemeral `git worktree` checkouts, allowing secure production builds of exact commit SHAs without altering the active developer checkout or leaking sensitive environment files.*
- **ES**: *Construyó un puente de despliegue aislado utilizando `git worktree` efímeros, permitiendo compilar commits exactos en producción sin mover el checkout del desarrollador ni exponer variables de entorno sensibles.*
- **Evidencia**: `scripts/deploy-from-worktree.sh:1-120`.

### 3. Redes de Borde Zero-Trust sin Puertos Abiertos (Networking)
- **EN**: *Deployed and configured Cloudflare Zero Trust Named Tunnels running over QUIC (HTTP/3), exposing local containerized microservices to public custom domains with TLS 1.3 termination and zero open inbound ports on the host router.*
- **ES**: *Desplegó y configuró túneles de Cloudflare Zero Trust sobre QUIC (HTTP/3), exponiendo microservicios en contenedores hacia dominios públicos con TLS 1.3 y cero puertos abiertos en el router.*
- **Evidencia**: `/home/juanc/proovian/infra/edge/compose.yml`, logs de `cloudflared`.

### 4. Hardening y Seguridad en Contenedores (DevSecOps)
- **EN**: *Containerized a Spring Boot application using multi-stage Docker builds based on Eclipse Temurin 17, enforcing least-privilege execution via a non-root user (`appuser:10001`) and minimizing host attack surface.*
- **ES**: *Contenerizó una aplicación Spring Boot mediante Docker multi-stage sobre Temurin 17, forzando ejecución con usuario no-root (`appuser:10001`) para minimizar vectores de escalamiento de privilegios.*
- **Evidencia**: `apps/server/Dockerfile:1-16`.

### 5. Unificación a Monorepo Preservando Trazabilidad (Git Tooling)
- **EN**: *Consolidated fragmented frontend and backend repositories into an atomic monorepo using `git-filter-repo` and `--allow-unrelated-histories`, preserving 200+ historical commits, authorship metadata, and enabling unified full-stack CI/CD workflows.*
- **ES**: *Consolidó repositorios desacoplados en un monorepo atómico mediante `git-filter-repo`, preservando más de 200 commits históricos y la autoría de 5 colaboradores para habilitar integración continua unificada.*
- **Evidencia**: Commits `f579fc9` y `3cd879e`, `docs/migration.md`.

### 6. Sanitización Preventiva de Logs en Shell (Security Engineering)
- **EN**: *Implemented dynamic stream redaction in deployment scripts using regular expressions (`sed`), automatically sanitizing database passwords, connection URIs, and JWT signing keys from CI/CD execution logs.*
- **ES**: *Implementó sanitización en tiempo real en scripts de despliegue mediante filtros `sed`, anonimizando credenciales JDBC, passwords y claves JWT en los registros de auditoría.*
- **Evidencia**: `scripts/deploy-production.sh:35-42`.

### 7. Pantalla de Revisión Modular con Snapshots (Product / Frontend)
- **EN**: *Built an interactive multi-section reservation review interface with client-side state snapshots (`JSON.parse/stringify`), allowing users to make granular edits to pet, service, or date fields without losing form progress.*
- **ES**: *Desarrolló una interfaz modular de revisión de citas con snapshots de estado en el cliente, permitiendo ediciones puntuales de servicios o fechas sin perder el progreso del agendamiento.*
- **Evidencia**: `apps/client/js/reservar.js:105-135`, commit `4c7adcf`.

### 8. Capa de Abstracción de Red HTTP para Cliente Web (Frontend / Full-Stack)
- **EN**: *Designed a centralized, token-aware Fetch wrapper (`AgendaApi`) that handles Bearer token injection, dynamic base URL switching, and silent session expiration redirects across all application modules.*
- **ES**: *Diseñó un cliente Fetch centralizado (`AgendaApi`) que automatiza la inyección de tokens Bearer, alternancia de URLs de entorno y redirección ante expiración de sesión en toda la aplicación.*
- **Evidencia**: `apps/client/js/api.js:1-60`, commit `bf1ad80`.

---

## 15. Portfolio Case Study Blueprint

**Título**: *AgendaPets: Engineering a Resilient Pet Grooming Platform with Self-Hosted Zero-Trust Infrastructure and Spring Boot*
- **Estructura Recomendada**:
  1. *El Reto*: Digitalizar el agendamiento veterinario eliminando la fricción de cotizaciones telefónicas manuales.
  2. *Topología de Red Zero-Trust*: Cómo transformar una estación de trabajo local en un clúster de microservicios accesible públicamente con Cloudflare Named Tunnels sin exponer puertos residenciales.
  3. *Arquitectura de Producto*: Persistencia de citas incompletas con la máquina de estados `BORRADOR` y la pantalla de revisión interactiva.
  4. *Automatización de Plataforma*: Exclusión mutua con `flock`, worktrees efímeros de Git y rollback automatizado guiado por health probes.
  5. *Deuda Técnica Reconocida*: Análisis sobre la condición de carrera en slots horarias, almacenamiento de JWTs en cliente y la ruta de migración hacia Flyway.

---

## 16. LinkedIn and Personal Brand Intelligence

- **Headline Recomendado**:  
  *Product & Platform Engineer | Java, Spring Boot 3, Docker, Linux Systems & Cloudflare Zero Trust*
- **Temas de Autoridad Técnica Demostrada**:
  - Cómo orquestar despliegues automatizados en hardware propio con GitHub Actions Self-Hosted Runners y cerrojos de kernel en Linux.
  - Exposición segura de microservicios locales mediante Cloudflare Tunnels y redes Docker Bridge aisladas.
  - Unificación sin pérdida de trazabilidad de repositorios Git históricos con `git-filter-repo`.
- **Temas a Evitar**: No presentarse como experto en Kubernetes, TDD o pasarelas de pago transaccionales hasta contar con proyectos que lo demuestren.

---

## 17. Founder and Consulting Signals

- **Capacidad Demostrada de Fundador Técnico**: Asunción de ownership integral de principio a fin: desde modelar la lógica de negocio y maquetar la UI hasta configurar redes de bajo nivel, contenedores Docker y entrega continua.
- **Oferta de Consultoría Creíble**: *Digitalización de flujos de agendamiento para pymes, empaquetado y hardening de aplicaciones en Docker, y configuración de infraestructura de borde Zero-Trust sin costos recurrentes de nube.*

---

## 18. Adversarial CTO Assessment

1. **Objeción sobre Pruebas**: *"El pipeline corre Maven con H2, pero la suite solo tiene el context loader. ¿Cómo garantizan que un cambio de catálogo no rompa el cálculo de precios?"*  
   *Defensa recomendada*: Reconocer la deuda técnica de pruebas unitarias como la prioridad P0 inmediata del roadmap técnico.
2. **Objeción sobre Concurrencia**: *"No hay un índice UNIQUE(fecha, hora) en PostgreSQL; dos clientes pueden reservar el mismo horario simultáneamente."*  
   *Defensa recomendada*: Mostrar madurez técnica explicando que el MVP delegó la restricción en la UI (`GET /ocupadas`) y detallar la solución relacional requerida a nivel de base de datos.
3. **Objeción de Atribución**: *"Éramos 5 personas en el equipo, ¿por qué debería atribuirte el éxito del producto?"*  
   *Defensa recomendada*: Presentar la autoría exclusiva de la infraestructura de despliegue, la migración a monorepo, la pantalla de revisión editable y el cliente API que integró los componentes de los otros 4 desarrolladores.

---

## 19. Evidence Ledger and Public Claim Validation

| ID | Claim / Afirmación | Categoría | Evidencia Primaria Verificada | Fuente / Commits | Clasificación de Autoría | Confianza | ¿Apta para Uso Público? |
|---|---|---|---|---|---|---|---|
| **L-01** | API REST en Spring Boot 3.3.4 (Java 17) con persistencia relacional en Neon PostgreSQL | Backend | `pom.xml`, controladores y repositorios en capas | `apps/server/pom.xml` | Collaborative / Maintained | **VERIFIED** | ✅ Sí |
| **L-02** | Seguridad perimetral stateless con JWT (HMAC-SHA256) y RBAC (`CLIENTE`, `ADMIN`) | Seguridad | Filtro `JwtAuthenticationFilter`, BCrypt, `SecurityConfig` | `SecurityConfig.java` | Integrated & Co-authored | **VERIFIED** | ✅ Sí |
| **L-03** | Máquina de estados de reservas con estado persistido `BORRADOR` | Producto | Enum `EstadoReserva`, métodos en `ReservaService` | `ReservaService.java:132` | Collaborative (Carol + Juan) | **CORROBORATED** | ✅ Sí |
| **L-04** | Pantalla de revisión interactiva con snapshots de estado en cliente | Frontend / UX | Tarjetas modulares clickeables, `guardarSnapshot()` | `reservar.js:105`, commit `4c7adcf` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **L-05** | Cliente HTTP centralizado (`AgendaApi`) con auto-inyección de token Bearer | Frontend | Wrapper `fetch` con manejo de errores 401/403 | `apps/client/js/api.js`, commit `bf1ad80` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **L-06** | Arquitectura modular de CSS basada en Design Tokens (`tokens.css`) | Frontend | Hojas de estilo desacopladas en componentes y páginas | `apps/client/css/tokens.css`, commit `2eae080` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **L-07** | Pipeline CD en Bash con cerrojos de kernel (`flock`), health probes y rollback | DevOps / SRE | Script con trampas `ERR`, tags de rollback y sondeo | `scripts/deploy-production.sh:5-56` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **L-08** | Despliegue seguro desde worktrees efímeros (`git worktree add`) | Tooling / CD | Puente de despliegue con preservación de `.env` (600) | `scripts/deploy-from-worktree.sh` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **L-09** | Contenedorización multi-stage Docker con usuario no-root (`appuser:10001`) | Plataforma | Dockerfile con separación de build y runtime | `apps/server/Dockerfile:1-16` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **L-10** | Exposición pública Zero-Trust con Cloudflare Named Tunnels (QUIC) | Networking | Ingress a hostnames `*.proovian.dpdns.org`, cero puertos | `/home/juanc/proovian/infra/edge/compose.yml` | **Architected & Operated** | **VERIFIED** | ✅ Sí |
| **L-11** | Runner autoalojado de GitHub Actions persistente como servicio systemd | CI/CD | Demonio `actions.runner.*` activo en background en Ubuntu | `/etc/wsl.conf`, `systemctl status` | **Configured & Operated** | **VERIFIED** | ✅ Sí |
| **L-12** | Unificación atómica a Monorepo preservando historial con `git-filter-repo` | Git Tooling | Fusión de repositorios con historial íntegro | Commits `f579fc9` y `3cd879e` | **Individually Implemented** | **CORROBORATED** | ✅ Sí |
| **L-13** | Sanitización dinámica de logs en shell mediante expresiones regulares (`sed`) | Seguridad | Anonimización de passwords y tokens en salida de consola | `scripts/deploy-production.sh:35-42` | **Individually Implemented** | **VERIFIED** | ✅ Sí |
| **L-14** | Despliegue con Zero-Downtime y 100% de disponibilidad continua | Conectividad | El contenedor se recrea antes de que la JVM inicie | Inspección de script y boot JVM | N/A | **FALSE** | ❌ NO (Riesgo en entrevista) |
| **L-15** | Alta cobertura de pruebas unitarias (>80%) en CI | Calidad | CI ejecuta tests, pero la suite solo tiene 1 test básico | `ci.yml`, `AgendapetsApplicationTests.java` | N/A | **FALSE** | ❌ NO (Riesgo en entrevista) |
| **L-16** | Tracción comercial de miles de usuarios en producción | Negocio | No hay registros de analítica ni facturación | Inspección del workspace | N/A | **UNKNOWN** | ❌ NO (Evitar) |

---

## 20. Missing Information and Prioritized Owner Interview

Las siguientes 8 preguntas abordan los vacíos humanos que no pueden responderse inspeccionando el código:

1. *¿El problema de AgendaPets surgió a partir de una veterinaria o peluquería de mascotas real con la que tuvieron contacto, o fue definido como caso de estudio durante el bootcamp de Generation Colombia?* (Desbloquea: Validación real de problema).
2. *¿Llegó a utilizarse la aplicación por algún negocio de grooming en una prueba piloto, o hubo retroalimentación directa de peluqueros caninos sobre las pantallas de administración?* (Desbloquea: Métricas cualitativas de satisfacción).
3. *Al ser un equipo de 5 desarrolladores con diferentes niveles de experiencia, ¿cómo se coordinaban las entregas de código? ¿Eras tú quien revisaba los Pull Requests y resolvía los conflictos de integración antes de desplegar?* (Desbloquea: Señales de Tech Lead / Liderazgo).
4. *En la funcionalidad de reservas en borrador, ¿cómo surgió la idea entre Carol Piñeros y tú? ¿Quién propuso que el borrador no bloqueara la disponibilidad horaria de la agenda?* (Desbloquea: Criterio y debate de producto).
5. *¿Qué motivó la decisión de alojar la API en tu propio PC con WSL2 y Cloudflare Tunnel en lugar de pagar un servicio en la nube como Render o AWS? ¿Fue por costos, por aprender networking de bajo nivel, o por tener control absoluto del entorno?* (Desbloquea: Recursividad e ingenio).
6. *¿Tuviste algún incidente operativo durante la operación del PC como servidor (por ejemplo, cortes de luz, reinicios de Windows por actualizaciones, o problemas de memoria en WSL2)? ¿Cómo lo solucionaste?* (Desbloquea: Manejo de incidentes reales en SRE).
7. *¿Por qué se decidió mantener la base de datos de pruebas con H2 en memoria en lugar de levantar PostgreSQL en un contenedor en el CI de GitHub?* (Desbloquea: Razonamiento de infraestructura en testing).
8. *¿Cuál es el siguiente hito técnico que planeas implementar en el proyecto hoy en día?* (Desbloquea: Visión de evolución continua).

---

## 21. Final Professional Positioning Recommendation

### Respuesta a la Pregunta Central:
> **¿Cuál es la historia profesional más sólida, defendible y diferenciada que AgendaPets revela sobre Juan Carlos Pastas Valencia, y qué evidencia exacta la hace creíble ante una organización de ingeniería de primer nivel?**

La historia más auténtica y potente de Juan Carlos es la de un **Product & Platform Engineer con mentalidad de entrega completa (Full-Lifecycle Owner)**.

A diferencia del típico desarrollador junior/mid que solo sabe escribir componentes de React o controladores CRUD aislados, Juan Carlos demuestra que comprende **el camino completo del software**:
1. Entiende la psicología del usuario final al diseñar una **pantalla de revisión con snapshots y persistencia de borradores** para evitar el abandono de citas.
2. Posee el criterio de software para **unificar módulos desacoplados y migrar repositorios a Monorepo** preservando la historia de sus compañeros.
3. Domina los fundamentos de bajo nivel de **sistemas Linux, redes virtuales Docker y conectividad Zero-Trust sobre Cloudflare**, implementando pipelines de entrega continua con exclusión mutua (`flock`) y rollback automatizado en su propia estación de trabajo.

**Fórmula de Posicionamiento Recomendada**:  
> *"Full-Stack & Platform Engineer con experiencia liderando la integración de productos end-to-end, arquitectura de APIs en Spring Boot y despliegue automatizado de microservicios sobre infraestructura híbrida segura."*

