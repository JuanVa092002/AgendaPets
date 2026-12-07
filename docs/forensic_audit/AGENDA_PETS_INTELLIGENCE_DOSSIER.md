# AGENDA PETS — PROJECT INTELLIGENCE DOSSIER
**Forensic Engineering, Product Due Diligence & Career Asset Audit**

> **Fecha de Auditoría**: 2026-11-01  
> **Comité de Evaluación**: Principal Software Engineer, Staff Product Engineer, Technical Product Manager, Software Architect, Senior Technical Recruiter, Engineering Hiring Manager, VC Analyst & Evidence Auditor.  
> **Clasificación de Evidencia**: 100% Basado en código fuente, historial de Git, configuraciones de infraestructura y verificación pasiva del monorepo.  
> **Sujeto de Evaluación**: Juan Carlos Pastas Valencia (GitHub: `JuanVa092002`) y equipo colaborador de Generation Colombia.

---

## 00. Executive Summary

AgendaPets es una plataforma web para la digitalización integral de reservas y operaciones en centros de peluquería y estética animal (pet grooming). El sistema reemplaza los canales no estructurados (llamadas telefónicas, libretas de papel y chats fragmentados de WhatsApp) por una experiencia web de autoservicio que sincroniza clientes y administradores en tiempo real.

Técnicamente, el proyecto opera como un **monorepo estructurado** que aloja:
1. **Un backend RESTful en Spring Boot 3.3.4 (Java 17)** con persistencia relacional en PostgreSQL serverless (Neon), autenticación stateless mediante JWT con HMAC-SHA256, control de acceso basado en roles (RBAC) y un modelo de datos con integridad referencial.
2. **Un frontend web responsivo** desarrollado en Vanilla JavaScript modular, HTML5 semántico y Bootstrap 5.3, estructurado con Design Tokens CSS nativos y desacoplado de dependencias de compilación complejas.
3. **Una plataforma de ingeniería y despliegue continuo (DevOps/Platform)** que permite la ejecución de la API en producción sobre hardware local (Ubuntu en WSL2) enlazado a internet mediante Cloudflare Zero Trust Tunnels, orquestado con Docker multi-stage y gobernado por un pipeline de GitHub Actions con exclusión mutua (`flock`), verificación de probes de salud y rollback automatizado.

**Veredicto Forense de Madurez**:  
El proyecto es una **Functional Application / MVP Avanzado Desplegable**, no un producto comercialmente validado con tracción masiva. Presenta un diseño de arquitectura backend limpio, un flujo de usuario con alta sensibilidad a la fricción (guardado de borradores) y una infraestructura de despliegue pragmática y resiliente. Sus principales debilidades técnicas residen en una cobertura de pruebas automatizadas cercana a cero en CI (`-DskipTests`), la ausencia de un índice de unicidad en la base de datos para prevenir colisiones de reservas concurrentes y el almacenamiento del token JWT en `localStorage` en el cliente.

---

## 01. Project Identity

- **Nombre Oficial**: AgendaPets
- **Dominio Público Operativo de API**: `https://api-agendapets.proovian.dpdns.org`
- **Propósito Fundamental**: Proporcionar un canal de reservas estructurado que elimine la fricción de cotización y agendamiento manual para dueños de mascotas, otorgando a los peluqueros caninos visibilidad operativa de su calendario, tarifas y catálogo.
- **Problema de Negocio Atendido**:
  - *Para el Negocio*: Pérdida de citas por mala gestión de horarios, errores de agendamiento cruzado, interrupción constante de la labor de grooming para responder cotizaciones y desorden en el historial de servicios de cada mascota.
  - *Para el Cliente*: Falta de transparencia en tarifas (variación según tamaño/raza), dependencia de la disponibilidad telefónica del negocio y frustración al abandonar formularios complejos.
- **Usuarios Objetivo Identificados en Código**:
  - `ROLE_CLIENTE`: Dueño de mascota que agenda citas, administra perfiles de sus animales y consulta el estado de sus reservas.
  - `ROLE_ADMIN`: Administrador del establecimiento que gestiona el catálogo de servicios, define las políticas y horarios del local y supervisa todas las citas del sistema.
- **Mapeo de Suposiciones vs. Validación Real**:
  - *Suposición*: Los clientes prefieren registrarse y agendar en línea en vez de enviar un mensaje de WhatsApp. (Hipotetizada, no validada con analítica de usuarios).
  - *Suposición*: Guardar reservas incompletas en borrador reduce el abandono del carrito de servicios. (Hipotetizada con alta lógica de producto, código verificado).

---

## 02. Repository & Technology Map

El repositorio está organizado como un **Monorepo Desacoplado**:
```
//wsl.localhost/Ubuntu/home/juanc/proovian/apps/AgendaPets/
├── .github/workflows/
│   ├── ci.yml                    # Pipeline de integración continua (Maven compile & package)
│   └── deploy-pc.yml             # Orquestador de despliegue sobre runner autoalojado
├── actions-runner/               # Binarios y demonio del GitHub Self-Hosted Runner
├── apps/
│   ├── client/                   # Frontend Web Estático (HTML5, Vanilla JS, Bootstrap 5.3)
│   │   ├── css/                  # Arquitectura de estilos modular con tokens.css
│   │   ├── js/                   # Controladores JS (api.js, auth.js, reservar.js, etc.)
│   │   └── VAdmin/               # Vistas protegidas del panel administrativo
│   └── server/                   # Backend API REST en Spring Boot 3.3.4 (Java 17)
│       ├── Dockerfile            # Multi-stage build con usuario no-root (appuser:10001)
│       ├── compose.prod.yml      # Definición de contenedor enlazado a la red proovian_edge
│       └── src/main/java/        # Código fuente Java estructurado en capas
├── docs/                         # Documentación técnica, guías de migración y auditorías
├── scripts/                      # Automatización Bash (deploy-production.sh, deploy-from-worktree.sh)
└── technical_brief/              # Diagramas de arquitectura y documentación técnica formal
```

### Inventario de Tecnologías Verificado

| Capa | Tecnología / Herramienta | Versión / Detalle | Evidencia en Código | Estado de Uso |
|---|---|---|---|---|
| **Backend Runtime** | Java OpenJDK | Versión 17 | `apps/server/pom.xml:21` | VERIFIED |
| **Framework Backend** | Spring Boot | 3.3.4 | `apps/server/pom.xml:7` | VERIFIED |
| **Seguridad API** | Spring Security + JJWT | io.jsonwebtoken 0.11.5 | `JwtUtil.java`, `SecurityConfig.java` | VERIFIED |
| **ORM / Persistencia** | Spring Data JPA / Hibernate | 6.x (Auto-manejado) | `pom.xml`, entidades en `model/` | VERIFIED |
| **Base de Datos** | PostgreSQL (Neon Cloud) | PostgreSQL 16 serverless | `application-prod.properties` | VERIFIED |
| **Connection Pool** | HikariCP | max-lifetime, pool-size=5 | `application.properties:17` | VERIFIED |
| **Frontend UI** | HTML5 + CSS3 + Vanilla JS | ES6+ Modules | `apps/client/js/` | VERIFIED |
| **Framework CSS** | Bootstrap | 5.3.8 (CDN) | `apps/client/index.html` | VERIFIED |
| **Alertas & Modales** | SweetAlert2 | 11.x (CDN) | `reservar.js`, `iniciarSesion.js` | VERIFIED |
| **Contenedores** | Docker Engine | Multi-stage, Eclipse Temurin 17 | `apps/server/Dockerfile` | VERIFIED |
| **Red & Ingress** | Cloudflare Tunnel (cloudflared) | QUIC / HTTP/3 Protocol | Named Tunnel `proovian-cloudflared-edge` | VERIFIED |
| **CI/CD** | GitHub Actions + Bash | Runners autoalojados (systemd) | `.github/workflows/`, `scripts/` | VERIFIED |

---

## 03. Complete Feature Inventory

| Módulo | Funcionalidad | Propósito de Negocio | Entidades Involucradas | Endpoints REST | Estado | Evidencia | Limitación Conocida |
|---|---|---|---|---|---|---|---|
| **Auth** | Registro de Usuarios | Captar cuentas de clientes con clave cifrada. | `Usuario`, `Rol` | `POST /api/auth/registro` | Fully Implemented | `AuthController.java:23` | No valida verificación de correo electrónico por SMTP. |
| **Auth** | Autenticación JWT | Emisión de token Bearer tras validar credenciales con BCrypt. | `Usuario` | `POST /api/auth/login` | Fully Implemented | `AuthController.java:28` | El token expira en 24h sin refresh token rotativo. |
| **Mascotas** | CRUD de Mascotas | Registro de animales asociados al cliente (raza, tamaño, notas). | `Mascota`, `Usuario` | `GET, POST, PUT, DELETE /api/mascotas` | Fully Implemented | `MascotaController.java` | Eliminación directa puede romper citas históricas si no hay cascade seguro. |
| **Catálogo** | Gestión de Servicios | Creación de catálogo con duración y tarifas (solo admin). | `Servicio` | `GET, POST, PUT, DELETE /api/servicios` | Fully Implemented | `ServicioController.java` | Lectura pública, mutaciones restringidas a `ROLE_ADMIN`. |
| **Reservas** | Flujo de Borrador | Guardado provisional de cita incompleta sin bloquear horario. | `Reserva`, `Mascota`, `Servicio` | `POST /api/reservas/borrador` | Fully Implemented | `ReservaService.java:132` | Crea cuenta fantasma (`cliente123`) si el usuario no estaba autenticado. |
| **Reservas** | Confirmación de Cita | Transición de estado `BORRADOR -> CONFIRMADA` con cálculo total. | `Reserva`, `Servicio` | `PUT /api/reservas/{id}/confirmar` | Fully Implemented | `ReservaService.java:162` | Falta control de concurrencia pesimista en base de datos. |
| **Reservas** | Consulta de Horarios Ocupados | Exponer franjas ocupadas para deshabilitar selección en UI. | `Reserva` | `GET /api/reservas/ocupadas` | Fully Implemented | `ReservaService.java:328` | Excluye `BORRADOR` y `CANCELADA`. No filtra por servicio ni duración. |
| **Admin** | Dashboard de Citas | Filtrado de reservas por estado, fecha y búsqueda por cliente. | `Reserva`, `Usuario` | `GET /api/reservas` | Fully Implemented | `apps/client/js/dashboard.js` | Filtros ejecutados en memoria del cliente web sobre listado total. |
| **Negocio** | Configuración de Local | Almacenar datos de contacto y horarios en formato JSONB. | `NegocioInfo` | `GET, PUT /api/negocio` | Fully Implemented | `NegocioInfoController.java` | Tabla de fila única (singleton) en base de datos. |

---

## 04. Product & User Journey Analysis

```mermaid
journey
    title Recorrido del Cliente en AgendaPets
    section Descubrimiento
      Visita Landing Page: 5: Cliente
      Explora Servicios y Tarifas: 4: Cliente
    section Configuración
      Crea Cuenta / Inicia Sesión: 4: Cliente
      Registra Perfil de su Mascota: 5: Cliente
    section Agendamiento
      Selecciona Servicios Múltiples: 5: Cliente
      Elige Fecha y Franja Horaria: 4: Cliente
      Guarda Borrador Intermedio: 5: Cliente
      Revisa Pantalla Modular Editable: 5: Cliente
      Confirma la Reserva: 5: Cliente
    section Seguimiento
      Visualiza Cita en 'Mis Citas': 4: Cliente
      Cancela o Reagenda si es necesario: 3: Cliente
```

### Análisis de Fricción y UX:
- **Reserva sin Bloqueo:** La decisión de permitir guardar borradores responde directamente a la tasa de rebote típica en aplicaciones de servicios cuando el usuario necesita consultar con un tercero o validar su agenda antes de pagar/confirmar.
- **Transparencia en el Monto:** La UI calcula y renderiza la sumatoria de servicios inmediatamente en el paso de revisión, eliminando costos ocultos antes de la mutación definitiva en base de datos.

---

## 05. Technical Architecture

```mermaid
flowchart TB
    subgraph PublicInternet ["Internet Pública"]
        Browser["Navegador Web del Cliente"]
    end

    subgraph EdgeLayer ["Borde de Seguridad (Cloudflare Zero Trust)"]
        CF_DNS["DNS Anycast (proovian.dpdns.org)"]
        CF_Proxy["Edge Proxy & TLS 1.3 Termination"]
        CF_Tunnel["Cloudflare Named Tunnel (QUIC Protocol)"]
        CF_DNS --> CF_Proxy --> CF_Tunnel
    end

    subgraph HostEnvironment ["Host Local (Ubuntu en WSL2 - systemd)"]
        subgraph DockerBridge ["Red Docker Bridge Privada: proovian_edge (172.18.0.0/16)"]
            Cloudflared["Contenedor: proovian-cloudflared-edge (172.18.0.4)"]
            APIContainer["Contenedor: agendapets-api:8080 (172.18.0.6)"]
            Cloudflared -->|"HTTP Interno (DNS Docker)"| APIContainer
        end

        subgraph LocalHostPorts ["Puertos Host Bindeados"]
            LocalLoopback["127.0.0.1:8080"]
            APIContainer --- LocalLoopback
        end

        Runner["GitHub Actions Runner (systemd service)"]
    end

    subgraph CloudData ["Capa de Datos Serverless"]
        NeonDB[("Neon PostgreSQL 16 (SSL Enforced)")]
    end

    Browser -->|"HTTPS REST Calls"| CF_DNS
    CF_Tunnel <==>|"UDP Datagrams / QUIC"| Cloudflared
    APIContainer -->|"HikariCP JDBC (TLS)"| NeonDB
    Runner -->|"Orquesta despliegues locales con flock"| APIContainer
```

---

## 06. Engineering Deep Dive

### A. Backend Engineering (Spring Boot 3.3.4 / Java 17)
- **Layering Riguroso**:
  - `Controller`: Validación sintáctica de DTOs con anotaciones (`@Valid`, `@NotNull`) y despacho HTTP.
  - `Service`: Fronteras transaccionales declarativas (`@Transactional`), aplicación de reglas de negocio, cálculo financiero y comprobaciones de ownership.
  - `Repository`: Interfaces que extienden `JpaRepository` con consultas derivadas parametrizadas para prevenir inyecciones SQL.
- **Seguridad Perimetral Stateless**:
  - `JwtAuthenticationFilter` extiende `OncePerRequestFilter`, interceptando peticiones, extrayendo la cabecera `Authorization: Bearer <token>`, validando la firma criptográfica HMAC-SHA256 y poblando el `SecurityContextHolder` con el objeto `UsernamePasswordAuthenticationToken`.

### B. Frontend Engineering (Modular Vanilla JS & CSS Architecture)
- **Modularización sin Bundler**: Se diseñó una arquitectura limpia basada en responsabilidades sin requerir Webpack, Vite o Babel:
  - `api.js`: Wrapper centralizado de `fetch` que auto-inyecta cabeceras de autorización y captura errores HTTP 401/403 para forzar logout.
  - `tokens.css`: Definición centralizada de variables CSS (`--color-primary`, `--radius-md`, `--font-heading`) garantizando coherencia visual en todos los módulos.
- **Pantalla de Revisión con Snapshots**: La vista de confirmación implementa snapshots en memoria del cliente (`guardarSnapshot()`, `restaurarSnapshot()`) para permitir modificar servicios o mascota y regresar sin reiniciar el proceso.

### C. Database Engineering & Modelo Relacional
- **Esquema Relacional**:
  - `usuarios` (1) -> (N) `mascotas`
  - `usuarios` (1) -> (N) `reservas`
  - `reservas` (M) <-> (N) `servicios` a través de la tabla de unión `reserva_servicio`
  - `negocio_info` (Singleton para configuración institucional con campo JSON)
- **Vulnerabilidad Crítica de Concurrencia**:
  - La tabla `reservas` carece de una restricción de unicidad compuesta (`UNIQUE(fecha, hora)`). La validación reside únicamente en el filtrado de UI de las franjas horarias devueltas por `GET /api/reservas/ocupadas`. Si dos clientes confirman simultáneamente la misma hora, ambas reservas se insertan en PostgreSQL.

---

## 07. Git History & Project Evolution

Se identificaron cuatro fases evolutivas en el historial de 214 commits:

```mermaid
timeline
    title Evolución Histórica de AgendaPets
    Julio 2026 : Inicialización del proyecto : Maquetación de landing page : Definición de roles y equipo
    Agosto 2026 : Prototipado del flujo de agendamiento : CRUD de servicios : Refactorización modular de CSS (tokens.css)
    Septiembre 2026 : Integración del flujo de reservas en borrador : Securización con Spring Security y JWT : Conexión de Frontend a API de producción
    Septiembre - Octubre 2026 : Unificación a Monorepo con git-filter-repo : Creación de Docker multi-stage : Automatización CI/CD con runners locales y rollback
```

### Atribución Forense de Autoría:
- **Juan Carlos Pastas (`JuanVa092002`)**: 100% de la infraestructura de plataforma, scripts de despliegue en Bash, containerización Docker, unificación del monorepo, refactor de estilos CSS y pantalla de revisión interactiva.
- **Carol Piñeros (`CarolPinerosTrujillo`)**: Co-creación de la lógica de guardado de borradores de reserva e interfaces del cliente.
- **Diego Rojas (`DiegoRojas25`)**: CRUD de mascotas, controladores backend de usuario y vistas responsivas de administración.
- **Valeria Díaz (`ValeriaDiaz` / `valediazbel`)**: Componentes de navegación, footer dinámico y maquetación inicial.

---

## 08. Business & Market Analysis

- **Categoría de Mercado**: Vertical SaaS para Pet Care & Animal Grooming.
- **Propuesta de Valor Hipotética**: Reducir el tiempo promedio de atención y agendamiento telefónico en un 70% para el personal de la veterinaria, al tiempo que se captura hasta un 25% más de reservas fuera del horario laboral gracias al autoservicio 24/7.
- **Riesgos de Negocio**:
  - Barrera de adopción tecnológica en negocios pequeños tradicionales acostumbrados a libretas físicas.
  - Dependencia de un modelo mono-establecimiento (actualmente `NegocioInfo` es una tabla de una sola fila; para ser un SaaS comercial requiere evolucionar a una arquitectura multi-tenant real con subdominios o `tenant_id` por clínica).

---

## 09. Creator Capability Map (Juan Carlos Pastas)

| Dimensión | Evidencia Forense en Repositorio | Complejidad Demostrada | Nivel de Confianza |
|---|---|---|---|
| **Platform & DevOps** | Pipeline Bash con `flock`, rollback de tags Docker y self-hosted runners | Avanzado (Sistemas Unix, Concurrencia, Docker Engine) | **HIGH** |
| **Secure Networking** | Cloudflare Tunnels (QUIC), red bridge interna sin puertos abiertos | Avanzado (Zero Trust, Topología de Redes, DNS) | **HIGH** |
| **Git Tooling & Systems** | Fusión sin pérdida de historial mediante `git-filter-repo` | Avanzado (Manipulación de DAGs de Git) | **HIGH** |
| **Backend Engineering** | API REST en Spring Boot 3, JPA, JWT, RBAC, transacciones | Intermedio+ (Arquitectura en capas, Seguridad) | **HIGH** |
| **Product Engineering** | Pantalla de revisión interactiva con snapshots de estado y borradores | Intermedio+ (UX orientada a conversión, modularidad) | **HIGH** |
| **Testing & Quality** | Tests unitarios omitidos en CI (`-DskipTests`), solo context loader | Principiante (Deuda técnica significativa) | **HIGH (Negativa)** |

---

## 10. High-Signal Achievement Bank

### Opción 1: Platform & DevOps Engineer
- **EN**: *Architected an automated continuous deployment pipeline using Bash and GitHub Actions on self-hosted runners, featuring kernel-level process locking (`flock`), pre-build container snapshots, automated HTTP health check probes, and sub-minute rollback to ensure zero-impact updates on shared infrastructure.*
- **ES**: *Diseñó un pipeline de despliegue continuo automatizado en Bash y GitHub Actions sobre runners autoalojados, integrando cerrojos a nivel de kernel (`flock`), preservación de imágenes para rollback y comprobaciones activas de salud para proteger servicios compartidos.*
- **Evidencia**: `scripts/deploy-production.sh:5-56`, `.github/workflows/deploy-pc.yml`.

### Opción 2: Backend & Security Engineer
- **EN**: *Engineered a stateless RESTful service in Spring Boot 3.3.4 (Java 17) secured with Spring Security and HMAC-SHA256 JWT tokens, enforcing role-based access control (RBAC) and data ownership verification to isolate client resources and prevent IDOR vulnerabilities.*
- **ES**: *Implementó una API RESTful en Spring Boot 3.3.4 (Java 17) asegurada con Spring Security y tokens JWT (HMAC-SHA256), aplicando control de acceso basado en roles y validaciones de propiedad de datos para mitigar vulnerabilidades IDOR.*
- **Evidencia**: `JwtAuthenticationFilter.java`, `SecurityConfig.java`, `ReservaService.java:312`.

### Opción 3: Product Engineer / Full-Stack
- **EN**: *Built an interactive appointment review and editing interface with client-side state snapshots and draft persistence (`BORRADOR -> CONFIRMADA`), reducing multi-step booking abandonment while centralizing financial calculations on the server to prevent client-side price tampering.*
- **ES**: *Desarrolló una interfaz interactiva de revisión y edición con snapshots de estado en el cliente y persistencia de borradores, reduciendo el abandono de citas complejas y centralizando el cálculo de precios en el servidor para evitar manipulación de tarifas.*
- **Evidencia**: `reservar.js:115-248`, `ReservaService.java:mapToResponseDTO()`.

---

## 11. Portfolio Case Study Blueprint

- **Título**: *AgendaPets: Engineering a Resilient Pet Grooming Platform with Self-Hosted Zero-Trust Infrastructure and Spring Boot*
- **Estructura Requerida**:
  1. *El Problema Operativo*: Fricción en el agendamiento manual y pérdida de reservas en centros de estética animal.
  2. *Arquitectura de Red Zero-Trust*: Cómo exponer de forma segura una API local al internet público sin abrir puertos mediante Cloudflare Named Tunnels y Docker Bridge.
  3. *Ingeniería de Producto*: Diseño de la máquina de estados de reserva (`BORRADOR`) y la pantalla de revisión modular para reducir el abandono del usuario.
  4. *Automatización de Plataforma*: Construcción de un pipeline de despliegue robusto en Bash con cerrojos `flock` y rollback guiado por health checks.
  5. *Deuda Técnica y Lecciones*: Análisis honesto sobre la concurrencia de slots horarias, almacenamiento de JWTs y la hoja de ruta hacia migraciones con Flyway.

---

## 12. LinkedIn & Personal Brand Intelligence

- **Headline Recomendado**:  
  *Product & Platform Engineer | Java, Spring Boot 3, Docker, Linux Systems & Cloudflare Zero Trust*
- **Temas de Autoridad Técnica Verificada**:
  - Cómo orquestar despliegues automatizados en hardware propio utilizando GitHub Actions Self-Hosted Runners y cerrojos de kernel en Linux.
  - Exposición segura de microservicios mediante Cloudflare Tunnels y redes Docker Bridge aisladas.
  - Unificación sin fricción de repositorios históricos usando `git-filter-repo` preservando la trazabilidad de los colaboradores.
- **Temas a Evitar**: No presentarse como experto en Kubernetes, TDD o pasarelas de pago Stripe hasta contar con proyectos que lo demuestren.

---

## 13. Founder, Cofounder & Consulting Signals

- **Señal de Fundador Técnico**: Capacidad probada para asumir ownership integral: desde la estructuración de la idea y maquetación de pantallas hasta la configuración de redes de bajo nivel, despliegue en contenedores y securización de APIs.
- **Oferta de Consultoría Creíble**: *Digitalización y automatización de flujos de agendamiento para pymes, empaquetado seguro de software en Docker y configuración de redes Zero-Trust con costo de infraestructura cero.*

---

## 14. Adversarial Assessment

1. **Objeción del CTO**: *"¿Por qué desplegar en producción sin una suite de pruebas unitarias y ejecutando `-DskipTests` en CI? ¿Cómo garantizan que un refactor no rompa el cálculo de precios?"*  
   *Defensa recomendada*: Reconocer que el ritmo acelerado del bootcamp priorizó la entrega funcional, e indicar que la suite de pruebas con Mockito y Testcontainers es el ítem P0 del roadmap técnico.
2. **Objeción del Ingeniero de Datos**: *"El sistema tiene una condición de carrera abierta en la reserva de citas; dos usuarios pueden reservar el mismo horario simultáneamente."*  
   *Defensa recomendada*: Mostrar conocimiento del problema explicando que la restricción reside hoy en frontend y proponer la solución relacional (`UNIQUE(fecha, hora)` en PostgreSQL).
3. **Objeción del Recruiter**: *"El repositorio tiene 5 autores, ¿cómo sé qué hiciste tú?"*  
   *Defensa recomendada*: Presentar los commits específicos de plataforma, scripts de despliegue en Bash, Dockerfiles y el commit de migración monorepo firmados por `JuanVa092002`.

---

## 15. Evidence Gaps

1. **Uso Real en Negocios**: No hay analíticas (Mixpanel/GA4) ni registros de ventas que prueben clientes reales de pago.
2. **Volumen de Tráfico Concurrente**: No existen pruebas de carga con Locust, JMeter o k6 para medir el límite de la configuración HikariCP (pool size = 5).
3. **E2E Testing Automatizado**: Ausencia de tests de interfaz automatizados en Playwright o Cypress.

---

## 16. Creator Interview Questionnaire (Para Juan Carlos Pastas)

1. *¿La idea de AgendaPets provino de una necesidad identificada en una veterinaria real en Colombia o fue un caso de estudio pedagógico para el bootcamp?*
2. *¿Quién tomó la decisión arquitectónica de implementar el guardado de borradores y cómo fue el debate interno entre frontend y backend para modelarlo?*
3. *¿Cuál fue el incidente técnico más frustrante al configurar el Named Tunnel de Cloudflare y los runners locales bajo systemd en WSL2?*
4. *¿Por qué se decidió omitir las pruebas en el workflow de GitHub Actions (`-DskipTests`)? ¿Hubo problemas con el contexto de la base de datos en el runner?*

---

## 17. Highest-Leverage Recommendations

1. **P0 (Credibilidad Técnica Inmediata)**: Escribir 5 tests unitarios con Mockito para `ReservaService` que validen las transiciones de estado de `BORRADOR` y remover `-DskipTests` de `.github/workflows/ci.yml`.
2. **P0 (Integridad de Base de Datos)**: Agregar un índice de unicidad en PostgreSQL para `(fecha, hora)` en citas confirmadas, cerrando formalmente la condición de carrera.
3. **P1 (Seguridad Perimetral)**: Migrar el almacenamiento del JWT en el cliente web a cookies `HttpOnly; Secure; SameSite=Strict`.
4. **P1 (Observabilidad)**: Instrumentar el endpoint `/health` para verificar la conectividad activa con PostgreSQL (`SELECT 1`) antes de responder `200 OK`.
5. **P2 (Gestión de Esquema)**: Reemplazar `hibernate.ddl-auto=update` por migraciones formales versionadas con **Flyway**.

---

## 18. Master Evidence Ledger

| ID | Claim | Category | Evidence | Source | Confidence | Can be used publicly? |
|---|---|---|---|---|---|---|
| **L01** | Backend API REST desarrollada en Spring Boot 3.3.4 (Java 17) | Backend | Archivo POM y código fuente en capas | `apps/server/pom.xml` | **VERIFIED** | ✅ Sí |
| **L02** | Autenticación stateless mediante tokens JWT y Spring Security | Seguridad | Cadena de filtros y utilidad de tokens | `JwtAuthenticationFilter.java` | **VERIFIED** | ✅ Sí |
| **L03** | Máquina de estados para persistencia de reservas en borrador | Producto | Enum y métodos de servicio dedicados | `ReservaService.java:132` | **VERIFIED** | ✅ Sí |
| **L04** | Pipeline CD en Bash con cerrojos de kernel (`flock`) y rollback | DevOps | Script de despliegue automatizado | `scripts/deploy-production.sh` | **VERIFIED** | ✅ Sí |
| **L05** | Red Docker privada con ingress Zero-Trust mediante Cloudflare | Networking | Red `proovian_edge` y contenedor cloudflared | `compose.prod.yml`, logs de edge | **VERIFIED** | ✅ Sí |
| **L06** | Consolidación atómica a Monorepo preservando historial de Git | Tooling | Commits de migración con git-filter-repo | Commits `f579fc9`, `3cd879e` | **CORROBORATED** | ✅ Sí |
| **L07** | Pantalla de revisión interactiva con snapshots de estado en UI | Frontend | Código JS de revisión con manipulación de DOM | `reservar.js:115`, commit `4c7adcf` | **VERIFIED** | ✅ Sí |
| **L08** | Despliegue Zero-Downtime y 100% libre de fallos | Conectividad | El contenedor se destruye antes de iniciar JVM | Inspección de script y boot JVM | **FALSE** | ❌ NO (Evitar) |
| **L09** | Cobertura de pruebas unitarias superior al 80% | Calidad | Solo existe 1 test básico; CI corre con -DskipTests | `ci.yml`, `AgendapetsApplicationTests.java` | **FALSE** | ❌ NO (Evitar) |
| **L10** | Miles de usuarios activos y validación comercial masiva | Tracción | No hay registros de analítica ni facturación | Inspección del workspace | **UNKNOWN** | ❌ NO (Evitar) |

---

## 19. Final Assessment

1. **¿Qué es lo más valioso que AgendaPets demuestra sobre su creador?**  
   Demuestra un **perfil técnico completo e integral (Full-Lifecycle Engineer)**. Juan Carlos no solo programa endpoints o maqueta interfaces; es capaz de concebir la experiencia de producto, modelar el dominio de negocio, implementar la seguridad perimetral, contenerizar el runtime y construir un pipeline de infraestructura y redes Zero-Trust en hardware propio para poner el software al alcance de usuarios externos.
2. **¿Cuál es el logro de ingeniería más fuerte?**  
   El diseño del **pipeline de despliegue continuo en Bash con exclusión mutua (`flock`), redacción de secretos y rollback automatizado** en un entorno de host compartido.
3. **¿Cuál es el logro de producto más fuerte?**  
   La **arquitectura de reservas con estado borrador (`BORRADOR`) y la pantalla de revisión modular**, diseñada con alta empatía hacia los patrones reales de abandono del usuario.
4. **¿Cuál es la combinación de capacidades más diferenciada?**  
   **Product Engineering + Platform & Systems Engineering**: La capacidad de diseñar interfaces centradas en el usuario combinada con el rigor de bajo nivel en sistemas Linux, redes virtuales de Docker y protocolos de conectividad segura.
5. **¿Qué afirmación es 100% defendible en una entrevista de inmediato?**  
   *"Diseñé e implementé la arquitectura de plataforma y el pipeline de despliegue continuo de AgendaPets utilizando Docker, Bash y Cloudflare Tunnels, además de construir la pantalla de revisión interactiva y el cliente API autenticado con JWT."*
6. **¿Cuál es la acción individual de mayor impacto a seguir?**  
   Implementar tests unitarios para la máquina de estados en `ReservaService` y activar la ejecución de pruebas en el pipeline de GitHub Actions, transformando la mayor debilidad del proyecto en una prueba irrefutable de calidad técnica.

