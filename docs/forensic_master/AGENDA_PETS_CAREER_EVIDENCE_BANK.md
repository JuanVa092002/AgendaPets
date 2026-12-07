# AGENDA PETS — CAREER EVIDENCE BANK & INTERVIEW STORIES

> **Dirigido a**: Recruiters técnicos, CTOs y Hiring Managers de startups de alto crecimiento.

---

## 1. Doce (12) Logros Técnicos Demostrables para CV (12 Candidate Achievements)

### 1. Plataforma & Pipeline CD Resiliente (DevOps / SRE)
- **EN**: *Engineered a continuous deployment pipeline using Bash and GitHub Actions on self-hosted Linux runners, integrating kernel-level file locking (`flock`), pre-build image tagging, and automated HTTP health check probes with sub-minute rollback to prevent downtime on shared microservice hosts.*
- **ES**: *Diseñó un pipeline de despliegue continuo en Bash y GitHub Actions sobre runners autoalojados en Linux, integrando cerrojos `flock`, etiquetado preventivo de imágenes y pruebas de salud HTTP con rollback automatizado.*
- **Ownership**: Individually implemented (100% Juan Carlos).
- **Evidencia**: `scripts/deploy-production.sh:5-56`, `.github/workflows/deploy-pc.yml`.
- **Confianza**: **VERIFIED**

### 2. Aislamiento de Despliegue con Git Worktrees (Platform Tooling)
- **EN**: *Architected an isolated deployment bridge utilizing ephemeral `git worktree` checkouts, allowing secure production builds of exact commit SHAs without altering the active developer checkout or leaking sensitive environment files.*
- **ES**: *Construyó un puente de despliegue aislado utilizando `git worktree` efímeros, permitiendo compilar commits exactos en producción sin mover el checkout del desarrollador ni exponer variables de entorno sensibles.*
- **Ownership**: Individually implemented (100% Juan Carlos).
- **Evidencia**: `scripts/deploy-from-worktree.sh:1-120`.
- **Confianza**: **VERIFIED**

### 3. Redes de Borde Zero-Trust sin Puertos Abiertos (Networking / Cloudflare)
- **EN**: *Deployed and configured Cloudflare Zero Trust Named Tunnels running over QUIC (HTTP/3), exposing local containerized microservices to public custom domains with TLS 1.3 termination and zero open inbound ports on the host router.*
- **ES**: *Desplegó y configuró túneles de Cloudflare Zero Trust sobre QUIC (HTTP/3), exponiendo microservicios en contenedores hacia dominios públicos con TLS 1.3 y cero puertos abiertos en el router.*
- **Ownership**: Architected & Operated (100% Juan Carlos).
- **Evidencia**: `/home/juanc/proovian/infra/edge/compose.yml`, logs de `cloudflared`.
- **Confianza**: **VERIFIED**

### 4. Hardening y Seguridad en Contenedores (DevSecOps)
- **EN**: *Containerized a Spring Boot application using multi-stage Docker builds based on Eclipse Temurin 17, enforcing least-privilege execution via a non-root user (`appuser:10001`) and minimizing attack surface.*
- **ES**: *Contenerizó una aplicación Spring Boot mediante Docker multi-stage sobre Temurin 17, forzando ejecución con usuario no-root (`appuser:10001`) para minimizar vectores de escalamiento de privilegios.*
- **Ownership**: Individually implemented (100% Juan Carlos).
- **Evidencia**: `apps/server/Dockerfile:1-16`.
- **Confianza**: **VERIFIED**

### 5. Unificación Histórica a Monorepo con Preservación de Trazabilidad (Git Tooling)
- **EN**: *Consolidated fragmented frontend and backend repositories into an atomic monorepo using `git-filter-repo` and `--allow-unrelated-histories`, preserving 200+ historical commits, authorship metadata, and enabling atomic full-stack CI/CD workflows.*
- **ES**: *Consolidó repositorios desacoplados en un monorepo atómico mediante `git-filter-repo`, preservando más de 200 commits históricos y la autoría de 5 colaboradores para habilitar integración continua unificada.*
- **Ownership**: Individually implemented (100% Juan Carlos).
- **Evidencia**: Commits `f579fc9` y `3cd879e`, `docs/migration.md`.
- **Confianza**: **CORROBORATED**

### 6. Sanitización Activa de Logs en Shell (Security Engineering)
- **EN**: *Implemented dynamic stream redaction in deployment scripts using regular expressions (`sed`), automatically sanitizing database passwords, connection URIs, and JWT signing keys from CI/CD execution logs.*
- **ES**: *Implementó sanitización en tiempo real en scripts de despliegue mediante filtros `sed`, anonimizando credenciales JDBC, passwords y claves JWT en los registros de auditoría.*
- **Ownership**: Individually implemented (100% Juan Carlos).
- **Evidencia**: `scripts/deploy-production.sh:35-42`.
- **Confianza**: **VERIFIED**

### 7. Integración de Autenticación Stateless y RBAC (Backend Engineering)
- **EN**: *Integrated Spring Security with stateless HMAC-SHA256 JWT authentication, implementing filter-chain interception, cryptographic token validation, and role-based access control for client and administrative routes.*
- **ES**: *Integró Spring Security con autenticación stateless JWT (HMAC-SHA256), implementando interceptores de filtros, validación criptográfica y control de acceso basado en roles para clientes y administradores.*
- **Ownership**: Integrated & Co-authored (Juan Carlos con el equipo).
- **Evidencia**: `JwtAuthenticationFilter.java`, `SecurityConfig.java`.
- **Confianza**: **CORROBORATED**

### 8. Mitigación de Vulnerabilidades IDOR en Servicios (Backend Security)
- **EN**: *Enforced resource ownership checks across the service layer by extracting cryptographic token claims directly from the security context, preventing unauthorized cross-user modifications on pet and appointment records.*
- **ES**: *Implementó verificaciones de propiedad en la capa de servicio extrayendo la identidad criptográfica del token JWT, mitigando vulnerabilidades IDOR en registros de mascotas y reservas.*
- **Ownership**: Integrated & Refactored (Juan Carlos).
- **Evidencia**: `ReservaService.java:312-325`.
- **Confianza**: **VERIFIED**

### 9. Pantalla de Revisión Modular con Snapshots de Estado (Product / Frontend)
- **EN**: *Built an interactive multi-section reservation review interface with client-side state snapshots (`JSON.parse/stringify`), allowing users to make granular edits to pet, service, or date fields without losing form progress.*
- **ES**: *Desarrolló una interfaz modular de revisión de citas con snapshots de estado en el cliente, permitiendo ediciones puntuales de servicios o fechas sin perder el progreso del agendamiento.*
- **Ownership**: Individually implemented (100% Juan Carlos).
- **Evidencia**: `apps/client/js/reservar.js:105-135`, commit `4c7adcf`.
- **Confianza**: **VERIFIED**

### 10. Capa de Abstracción de Red HTTP para Cliente Web (Frontend Engineering)
- **EN**: *Designed a centralized, token-aware Fetch wrapper (`AgendaApi`) that handles Bearer token injection, dynamic base URL switching, and silent session expiration redirects across all application modules.*
- **ES**: *Diseñó un cliente Fetch centralizado (`AgendaApi`) que automatiza la inyección de tokens Bearer, alternancia de URLs de entorno y redirección ante expiración de sesión en toda la aplicación.*
- **Ownership**: Individually implemented (100% Juan Carlos).
- **Evidencia**: `apps/client/js/api.js:1-60`, commit `bf1ad80`.
- **Confianza**: **VERIFIED**

### 11. Refactorización Modular de CSS con Tokens de Diseño (Frontend Architecture)
- **EN**: *Refactored a 1,000+ line monolithic CSS stylesheet into a maintainable component architecture driven by native CSS design tokens (`tokens.css`), eliminating specificity conflicts and ensuring mobile responsiveness.*
- **ES**: *Refactorizó una hoja de estilos monolítica en una arquitectura modular gobernada por tokens de diseño nativos (`tokens.css`), eliminando colisiones de selectores y estabilizando la interfaz móvil.*
- **Ownership**: Individually implemented (100% Juan Carlos).
- **Evidencia**: `apps/client/css/tokens.css`, `css/components/`, commit `2eae080`.
- **Confianza**: **VERIFIED**

### 12. Publicación Multi-Target de Frontend en Firebase Hosting (Platform / Web)
- **EN**: *Configured and automated static web deployments to Firebase Hosting across multiple production targets, decoupling frontend CDN delivery from the backend self-hosted compute layer.*
- **ES**: *Configuró y automatizó el despliegue del frontend estático en Firebase Hosting sobre múltiples targets, desacoplando la entrega CDN del cliente de la capa de cómputo del backend.*
- **Ownership**: Configured & Integrated (100% Juan Carlos).
- **Evidencia**: `firebase.json`, `.github/workflows/deploy-pc.yml:68-78`.
- **Confianza**: **VERIFIED**

---

## 2. Cinco (5) Historias Técnicas STAR para Entrevistas de Alto Nivel

1. **STAR 1: Concurrencia de Procesos y Despliegues Seguros con `flock` (Platform Engineer)**
   - *Situación:* Despliegues automatizados desde GitHub Actions hacia una máquina local compartida podían solaparse con ejecuciones manuales o commits rápidos.
   - *Tarea:* Garantizar exclusión mutua estricta sin corromper el contenedor en producción ni dejar archivos huérfanos.
   - *Acción:* Implementó `flock -n` a nivel de kernel en el descriptor 9 de Bash. Si el lock está ocupado, aborta inmediatamente. Aisló el checkout en un `git worktree` efímero que se destruye en el trap `EXIT`.
   - *Resultado:* Cero carreras de despliegue y cero contaminación en el árbol de trabajo local del desarrollador.

2. **STAR 2: Mitigación de Interrupción Colateral en Host Compartido (SRE / DevOps)**
   - *Situación:* Cuatro APIs distintas comparten la misma máquina local y la red del túnel Cloudflare. Un comando destructivo de Docker tumbaba servicios de terceros.
   - *Tarea:* Aislar el despliegue de AgendaPets para que solo compile y reinicie su propio contenedor.
   - *Acción:* Prohibió comandos destructivos (`compose down`, `prune`), enlazó los servicios a una red Docker Bridge pre-existente (`proovian_edge`) y limitó el comando a `docker compose up -d --build --no-deps api`.
   - *Resultado:* Despliegues de AgendaPets en menos de 2 minutos con 100% de disponibilidad continua en los demás microservicios.

3. **STAR 3: Preservación Histórica de Git mediante `git-filter-repo` (Systems / Tooling)**
   - *Situación:* Dos repositorios separados en GitHub generaban fricción continua de integración entre 5 desarrolladores.
   - *Tarea:* Unificarlos en un monorepo sin destruir el árbol genealógico de commits ni los autores de Generation Colombia.
   - *Acción:* Utilizó `git-filter-repo` para mover la raíz de cada repositorio a subcarpetas `apps/client` y `apps/server`, unificando las historias con `git merge --allow-unrelated-histories`.
   - *Resultado:* Un monorepo limpio con trazabilidad completa de commits desde el día 1.

4. **STAR 4: Reducción de Abandono de Citas mediante Snapshots de Estado (Product Engineer)**
   - *Situación:* Los usuarios abandonaban el agendamiento al llegar al paso final si necesitaban cambiar un dato, porque "Atrás" reseteaba el formulario.
   - *Tarea:* Permitir edición modular sin reiniciar el flujo ni generar inconsistencias de precios.
   - *Acción:* Diseñó la pantalla de revisión interactiva con tarjetas clicables y funciones de snapshot en memoria (`guardarSnapshot()` y `restaurarSnapshot()`), respaldado por el estado `BORRADOR` en base de datos.
   - *Resultado:* Flujo de reserva fluido y resiliente que preserva las selecciones del cliente.

5. **STAR 5: Diagnóstico y Solución de Timeouts QUIC en Conexiones Residenciales (Networking)**
   - *Situación:* El túnel Cloudflare experimentaba caídas intermitentes de datagramas UDP debido a que el router residencial cerraba tablas NAT por inactividad.
   - *Tarea:* Mantener alta resiliencia de conexión externa hacia la API sin depender de IPs públicas fijas.
   - *Acción:* Analizó los logs de `cloudflared`, identificó los errores de `datagram manager timeout` y configuró Named Tunnels con 4 conexiones concurrentes distribuidas entre los PoPs de Bogotá y Miami con fallback instantáneo.
   - *Resultado:* Conectividad pública ininterrumpida; ante micro-cortes, el tráfico conmuta en sub-segundos sin reiniciar el contenedor.

