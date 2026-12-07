# AgendaPets — Fase 0: Identidad y Estructura del Repositorio

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Radiografía exhaustiva, verificada y sin supuestos de AgendaPets.

---

## 1. Identidad del Proyecto

| Parámetro | Valor Verificado | Estado | Evidencia |
|---|---|---|---|
| **Nombre real** | **AgendaPets** | VERIFICADO | `client/readme.md:5`, `server/README.md:3`, `server/pom.xml:14` |
| **Dominio / Nicho** | Plataforma de reservas de pet grooming (peluquería canina) | VERIFICADO | `client/readme.md:24`, `server/README.md:19` |
| **Ubicación geográfica de negocio** | Bogotá, Colombia (Chapinero) | VERIFICADO | `client/index.html:49`, `client/js/mi-info.js:6`, `server/config/DataInitializer.java:91` |
| **Moneda** | COP (Pesos Colombianos, formato `$ XX.XXX`) | VERIFICADO | `client/js/reservar.js:11`, `client/js/citas.js:266` |
| **Origen del proyecto** | Bootcamp Generation Colombia | VERIFICADO | `client/readme.md:86`, `server/README.md:192` |
| **Equipo desarrollador original** | Juan Carlos Pastas, Carol Piñeros, Diego Rojas, Juan Camilo Acevedo, Valeria Díaz | VERIFICADO | `client/readme.md:88-93`, `server/README.md:194-198` |

---

## 2. Configuración de Repositorios y Git

El espacio de trabajo actual (`d:/Projects_Generation/AgendaPets`) **no es un monorepo formal** (no hay gestor de workspaces como Yarn/pnpm/Lerna, ni `package.json` raíz). Es una carpeta contenedora de **dos repositorios Git independientes (Polyrepo)**:

```text
d:/Projects_Generation/AgendaPets/
├── client/   --> Repositorio Git #1: https://github.com/AgendaPets/AgendaPets.git
└── server/   --> Repositorio Git #2: https://github.com/AgendaPets/Backend_AgendaPets.git
```

### Detalle Git — Frontend (`client/`)

- **Repositorio remoto:** `origin https://github.com/AgendaPets/AgendaPets.git` (fetch y push)
- **Rama activa:** `main`
- **SHA local:** `6d204d1c4de01d13eb8c4d9c9bbc8ec27ca364ed`
- **Último commit local:** *"Documenta el despliegue del frontend en Vercel y su conexión a la API."* (15 Sep 2026)
- **Estado de sincronización:** `behind origin/main by 12 commits` (cambios en GitHub no traídos localmente)
- **Cambios locales pendientes (uncommitted):** `.gitignore` modificado (añadida línea `.env*`)

### Detalle Git — Backend (`server/`)

- **Repositorio remoto:** `origin https://github.com/AgendaPets/Backend_AgendaPets.git` (fetch y push)
- **Rama activa:** `main`
- **SHA local:** `dd1c9c5910e6f0c8c982c066e035091774f1be56`
- **Último commit local:** *"chore: validar despliegue automático de Render"* (20 Sep 2026)
- **Estado de sincronización:** Al día (`up to date with 'origin/main'`)
- **Cambios locales pendientes (uncommitted):** `.env.example` modificado (cambio de fin de línea en `SPRING_PROFILES_ACTIVE=dev`)

---

## 3. Mapa de Estructura de Directorios

```text
AgendaPets/
├── client/                               # Frontend estático desplegado en Vercel
│   ├── .env.local                        # Variables locales (ignorado en git)
│   ├── .gitignore                        # Reglas git (ignora .vercel, .env, etc.)
│   ├── .vercel/                          # Metadatos del CLI de Vercel
│   ├── assets/                           # Logos, fotos e iconografía local
│   ├── components/                       # Fragmentos HTML cargados por fetch
│   │   ├── footer.html                   # Pie de página compartido
│   │   ├── navbar.html                   # Barra de navegación principal
│   │   └── tarjetapromo.html             # Componente de promoción
│   ├── css/                              # Sistema de estilos Vanilla CSS
│   │   ├── base.css                      # Reset y estilos tipográficos base
│   │   ├── global.css                    # Clases utilitarias globales
│   │   ├── main.css                      # Reglas generales
│   │   ├── tokens.css                    # Design tokens (colores, fuentes, spacing)
│   │   ├── components/                   # Estilos por componente (navbar, footer, auth, etc.)
│   │   └── pages/                        # Estilos por vista (home, admin, citas, reservar)
│   ├── data-base/                        # Artefactos históricos y documentación BD
│   │   ├── Query_history-AgendapetsDB.sql # Script SQL inicial de creación y seed
│   │   └── diagramaAgendaPets.jpg        # Diagrama E/R de base de datos inicial
│   ├── js/                               # Lógica cliente en JavaScript Vanilla
│   │   ├── admin.js                      # CRUD catálogo de servicios (panel admin)
│   │   ├── api.js                        # Cliente HTTP fetch hacia agendapets-api
│   │   ├── auth.js                       # Modal de login/registro, token y sesión
│   │   ├── citas-storage.js              # ARCHIVO HUÉRFANO: código legacy en localStorage
│   │   ├── citas.js                      # Listado y cancelación/reprogramación en Mis citas
│   │   ├── config.js                     # Detección de entorno (localhost vs Render)
│   │   ├── contacto.js                   # Envío de formulario hacia Formspree
│   │   ├── home.js                       # Animaciones e interacciones de home
│   │   ├── iniciarSesion.js              # Controlador vista iniciarSesion.html
│   │   ├── mi-info.js                    # Ajustes del negocio (guarda en localStorage)
│   │   ├── nav-footer.js                 # Inyector de navbar/footer asíncrono
│   │   ├── promo.js                      # Contador regresivo promocional
│   │   ├── reservar.js                   # Wizard de reserva (4 pasos) y reprogramación
│   │   ├── servicios.js                  # ARCHIVO HUÉRFANO: array vacío no referenciado
│   │   └── team-carousel.js              # Carrusel de miembros del equipo
│   ├── VAdmin/                           # Directorio del Panel de Administración
│   │   ├── dashboard.html                # Monitor e historial (MOCK VISUAL ESTÁTICO)
│   │   ├── mi-info.html                  # Formulario datos del negocio
│   │   └── mis-servicios.html            # Gestión de servicios conectada al API
│   ├── citas-usuario.html                # Vista "Mis citas"
│   ├── contacto.html                     # Vista "Contáctanos"
│   ├── despliegue-produccion.md          # Documentación de despliegue frontend
│   ├── git.md                            # Guía didáctica interna de Git para el equipo
│   ├── home.html                         # Redirección meta-refresh hacia index.html
│   ├── index.html                        # Landing page principal
│   ├── iniciarSesion.html                # Vista dedicada de autenticación
│   ├── readme.md                         # Documentación frontend
│   ├── reservar.html                     # Flujo wizard de reserva de citas
│   ├── sobre-nosotros.html               # Vista institucional
│   ├── styles.css                        # Importador CSS raíz
│   └── vercel.json                       # Configuración de Vercel (cleanUrls: true)
│
└── server/                               # Backend REST API en Spring Boot
    ├── .dockerignore                     # Exclusiones de build Docker
    ├── .env.example                      # Plantilla de variables de entorno
    ├── .gitattributes                    # Configuración de saltos de línea git
    ├── .gitignore                        # Reglas de exclusión Maven/IDE
    ├── .mvn/wrapper/                     # Maven Wrapper 3.9.16
    ├── Dockerfile                        # Multi-stage build Eclipse Temurin 17
    ├── README.md                         # Documentación principal API
    ├── ajustes.md                        # Corrección campo precio_total
    ├── despliegue-produccion.md          # Bitácora de deploy en Render y Neon
    ├── documentacion.md                  # Manual técnico de arquitectura y endpoints
    ├── mvnw / mvnw.cmd                   # Scripts ejecutores Maven Wrapper
    ├── pom.xml                           # Definición Maven y dependencias
    └── src/
        ├── main/
        │   ├── java/com/agendapets/agendapets/
        │   │   ├── AgendapetsApplication.java # Clase principal Spring Boot
        │   │   ├── config/               # DataInitializer, SecurityConfig
        │   │   ├── controller/           # Auth, Health, Mascota, Negocio, Reserva, Servicio, Usuario
        │   │   ├── dto/                  # DTOs de Request y Response
        │   │   ├── exception/            # GlobalExceptionHandler y excepciones custom
        │   │   ├── model/                # Entidades JPA (Usuario, Mascota, Servicio, Reserva, NegocioInfo)
        │   │   ├── repository/           # Spring Data JPA Repositories
        │   │   ├── security/             # JwtService, JwtAuthenticationFilter
        │   │   └── service/              # Lógica de negocio y verificación de ownership
        │   └── resources/
        │       ├── application.properties      # Configuración base con env placeholders
        │       └── application-prod.properties # Configuración endurecida para producción
        └── test/java/com/agendapets/agendapets/
            └── AgendapetsApplicationTests.java # Test vacío contextLoads()
```

---

## 4. Stack Tecnológico Real

| Componente | Tecnología | Versión | Rol en el Proyecto | Estado |
|---|---|---|---|---|
| **Frontend Core** | HTML5 + Vanilla JavaScript | ES6+ | Estructura y comportamiento reactivo sin frameworks SPA | VERIFICADO |
| **Frontend Styling** | Vanilla CSS3 + Tokens | Custom | Diseño responsivo, paleta cromática personalizada, tipografías Google | VERIFICADO |
| **Frontend UI Libs** | Bootstrap CDN | 5.3.8 | Sistema de grillas y componentes colapsables (navbar móvil) | VERIFICADO |
| **Frontend Alerts** | SweetAlert2 | 11 | Modales y diálogos de confirmación | VERIFICADO |
| **Frontend Iconos** | Bootstrap Icons | 1.11.3 | Iconografía del sistema | VERIFICADO |
| **Backend Runtime** | Java OpenJDK (Eclipse Temurin) | 17 LTS | Entorno de ejecución de la API | VERIFICADO |
| **Backend Framework** | Spring Boot | 3.3.4 | Framework base para API REST | VERIFICADO |
| **Seguridad Backend** | Spring Security + JJWT | 0.12.6 | Filtro JWT stateless, roles ADMIN/CLIENTE | VERIFICADO |
| **Persistencia** | Spring Data JPA / Hibernate | 6.x | ORM y mapeo relacional | VERIFICADO |
| **Base de Datos** | PostgreSQL (Neon Cloud) | Serverless | Almacenamiento relacional en la nube | VERIFICADO |
| **Contenedor** | Docker | Multi-stage | Empaquetado de la aplicación para Render | VERIFICADO |
| **Build Tool** | Apache Maven | 3.9.16 | Gestión de compilación y empaquetado JAR | VERIFICADO |
| **Email/Contacto** | Formspree | API endpoint | Envío de formulario de contacto a `https://formspree.io/f/mgoggjbr` | VERIFICADO |

---

## 5. Entornos y Despliegue

| Entorno | Frontend | Backend | Base de Datos | Configuración |
|---|---|---|---|---|
| **Local** | `http://localhost:5500` (o `127.0.0.1`) | `http://localhost:8080` | PostgreSQL local o Neon remoto | Autodetectado por `js/config.js` |
| **Producción** | `https://agenda-pets-pi.vercel.app` (Vercel) | `https://agendapets-api.onrender.com` (Render Free) | Neon Cloud (`ep-old-moon-aynusiem.c-5.us-east-2.aws.neon.tech`) | Configurado vía CLI Vercel y env vars en Render |

---

## 6. Primeras Contradicciones Detectadas (Fase 0)

1. **Dashboard de Administración vs Código:** `client/readme.md` anuncia *"Panel de Administrador: Gestión completa del sistema, Historial de servicios, Supervisión de reservas y clientes"*. Sin embargo, `VAdmin/dashboard.html` es una maqueta HTML estática sin archivo JS asociado ni integración con la API.
2. **Configuración de Negocio (`mi-info`):** El backend cuenta con la entidad `NegocioInfo` y el controlador `/api/negocio`, pero en el frontend `js/mi-info.js` persiste los datos exclusivamente en `localStorage` (`KEY_INFO = "info_negocio"`).
3. **Archivos huérfanos/muertos:** `client/js/servicios.js` es un archivo con un array vacío sin uso; `client/js/citas-storage.js` contiene lógica de almacenamiento legacy en `localStorage` que ya no es importada en ninguna vista.
4. **Desfase de commits en Frontend:** La copia local de `client/` se encuentra 12 commits por detrás del remoto `origin/main`.
