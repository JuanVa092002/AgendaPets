# AgendaPets — Fase 2: Arquitectura Técnica

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Mapear la arquitectura física y lógica real sin suposiciones de componentes no existentes.

---

## 1. Diagrama de Arquitectura Real

```mermaid
flowchart TD
    subgraph Browser["Navegador Web (Cliente / Admin)"]
        UI["HTML5 / Vanilla CSS / JS"]
        AuthModal["auth.js (JWT en localStorage)"]
        ApiModule["api.js (fetch client)"]
    end

    subgraph VercelEdge["Vercel (Hosting Estático)"]
        VercelCDN["Vercel CDN / Static Edge<br/>agenda-pets-pi.vercel.app"]
    end

    subgraph RenderPlatform["Render (PaaS - Plan Free)"]
        subgraph DockerContainer["Docker Container (Eclipse Temurin 17 JRE)"]
            SpringBoot["Spring Boot 3.3.4 (agendapets.jar)"]
            SpringSec["Spring Security Filter Chain<br/>(Stateless JWT + BCrypt)"]
            Controllers["REST Controllers<br/>(Auth, Mascotas, Reservas, Servicios)"]
            Services["Service Layer (Reglas de Ownership)"]
            DataJPA["Spring Data JPA / Hibernate"]
            Hikari["HikariCP Pool (max 5 conns)"]
        end
    end

    subgraph NeonCloud["Neon Cloud (PostgreSQL Serverless)"]
        PostgresDB[("PostgreSQL 16 DB: agendapets<br/>Host directo aws-us-east-2")]
    end

    subgraph ExternalServices["Servicios Externos Integrados"]
        Formspree["Formspree API<br/>(Formulario de Contacto)"]
        CDNs["CDNs Públicos<br/>(Bootstrap, Bootstrap Icons, SweetAlert2)"]
    end

    UI -->|Descarga assets estáticos| VercelCDN
    UI -->|Peticiones HTTP REST + JWT| SpringBoot
    UI -->|POST formulario contacto| Formspree
    UI -->|Estilos y librerías| CDNs
    
    SpringBoot --> SpringSec
    SpringSec --> Controllers
    Controllers --> Services
    Services --> DataJPA
    DataJPA --> Hikari
    Hikari -->|JDBC over TLS sslmode=require| PostgresDB
```

---

## 2. Inventario de Componentes de la Arquitectura

| Componente | Tecnología | Ubicación | Responsabilidad | Entrada | Salida | Dependencias | Riesgos | Estado |
|---|---|---|---|---|---|---|---|---|
| **Frontend Web** | HTML5, CSS3 Tokens, Vanilla JS | `client/` | Presentación, navegación, formularios interactivos, calendario y wizard de reserva | Acciones de usuario, URLs | DOM rendered, peticiones HTTP a API | Vercel, CDNs externos | Ausencia de bundler; variables globales en `window`; estado disperso en `localStorage` | VERIFICADO |
| **API Client** | Vanilla JS (`fetch`) | `client/js/api.js` | Envoltura de peticiones HTTP, inyección de cabecera `Authorization: Bearer <token>`, mapeo DTOs a modelos UI | Path, verbo HTTP, payload JSON | Objetos normalizados JS o excepciones con mensaje | `js/config.js` | Si la API está en cold-sleep (Render free), lanza error genérico de conexión | VERIFICADO |
| **Módulo de Sesión** | Vanilla JS | `client/js/auth.js` | Gestión de sesión cliente, modal login/registro dinámico, persistencia de token | Credenciales ingresadas por usuario | Token y objeto sesión en `localStorage` (`sesion`) | `AgendaApi`, `SweetAlert2` | Token JWT almacenado en `localStorage` (vulnerable a XSS si se inyecta script) | VERIFICADO |
| **Backend Core** | Spring Boot 3.3.4, Java 17 | `server/src/main/` | Exposición de endpoints REST, orquestación de negocio, cálculo de totales | Peticiones HTTP JSON | Respuestas JSON con códigos HTTP semánticos | Maven, Docker, JVM 17 | Dependencia de variables de entorno para arrancar | VERIFICADO |
| **Seguridad & Filtro JWT** | Spring Security, jjwt 0.12.6 | `server/src/.../security/` y `config/SecurityConfig.java` | Intercepción de peticiones, validación criptográfica de firma HMAC-SHA, extracción de claims y asignación a `SecurityContext` | Header `Authorization: Bearer <JWT>` | Usuario autenticado en hilo de ejecución (`ROLE_ADMIN`, `ROLE_CLIENTE`) | `JWT_SECRET` | Secret de menos de 32 caracteres aborta el inicio del servidor | VERIFICADO |
| **Capa de Servicios** | Spring `@Service` | `server/src/.../service/` | Validación de reglas de negocio, asignación de dueños y verificación estricta de ownership | DTOs de entrada | Entidades / DTOs de salida | Repositorios JPA | Manejo de excepciones heterogéneo (`IllegalArgumentException` vs `IllegalStateException`) | VERIFICADO |
| **Capa de Persistencia** | Spring Data JPA / Hibernate | `server/src/.../repository/` y `model/` | Mapeo objeto-relacional, generación de queries automáticas, DDL schema update | Entidades Java | Consultas SQL a base de datos | Hibernate, PostgreSQL Driver | `hibernate.ddl-auto=update` no es recomendable para esquemas en producción | VERIFICADO |
| **Pool de Conexiones** | HikariCP | Embebido en Spring Boot | Mantenimiento y reciclaje de conexiones JDBC a PostgreSQL | Peticiones de conexión JPA | Sockets TLS a Neon | Neon Cloud DB | Configuración sin `-pooler` requerida expresamente para evitar colisiones con PgBouncer | VERIFICADO |
| **Base de Datos** | PostgreSQL 16 (Neon Serverless) | AWS us-east-2 (`ep-old-moon-aynusiem`) | Almacenamiento persistente relacional de usuarios, mascotas, servicios y reservas | Queries SQL | Tuplas y conjuntos de resultados | Neon Tech Platform | Depende de conexión remota a internet; sin réplica local en este workspace | VERIFICADO |
| **Contenedorización** | Dockerfile multi-stage | `server/Dockerfile` | Construcción hermética del JAR y empaquetado en imagen JRE mínima no-root (`appuser`) | Código fuente Java + Maven wrapper | Imagen Docker ejecutable | Docker daemon / Render build pipeline | Sin docker-compose local configurado en el repo | VERIFICADO |
| **Formulario de Contacto** | Formspree HTTP POST | `client/js/contacto.js:29` | Envío de mensajes del formulario "Contáctanos" hacia buzón de correo | JSON con nombre, correo, teléfono, mensaje | Confirmación HTTP 200 de Formspree | Endpoint `https://formspree.io/f/mgoggjbr` | Dependencia de servicio de terceros externo | VERIFICADO |

---

## 3. Estado de Componentes Arquitectónicos Secundarios

| Componente | Estado Real en Código | Observación Verificada |
|---|---|---|
| **Mobile Nativo** | NO ENCONTRADO | No existe código de React Native, Flutter, Swift ni Kotlin. Solo soporte responsivo web. |
| **Storage de Archivos (S3/GCS)** | NO ENCONTRADO | No hay integración de almacenamiento en la nube para fotos de mascotas. Las fotos son estáticas o enlaces de Unsplash. |
| **Notificaciones (Email/SMS/WhatsApp)** | NO ENCONTRADO | El backend no posee dependencias `spring-boot-starter-mail`, Twilio ni Meta Cloud API. No se despachan correos al confirmar cita. |
| **Pasarela de Pagos** | NO ENCONTRADO | No hay SDK ni endpoints para Stripe, MercadoPago, Wompi o PayU. |
| **Sincronización de Calendarios** | NO ENCONTRADO | No hay exportación `.ics` ni Google Calendar API. |
| **Colas y Workers Asíncronos** | NO ENCONTRADO | Toda la ejecución es síncrona en el hilo del servlet HTTP (Tomcat embebido). Sin RabbitMQ, Kafka ni Redis. |
| **Caché Distribuida** | NO ENCONTRADO | Sin Redis ni Memcached. Consultas directas a base de datos en cada hit. |
| **Observabilidad / APM** | NO ENCONTRADO | Sin Sentry, Datadog ni Prometheus. Solo logging en consola y endpoint `/api/health`. |
| **CI/CD Automatizado** | NO ENCONTRADO | No existen archivos en `.github/workflows/`. Los despliegues se dispararon por CLI o webhook directo de Render. |
