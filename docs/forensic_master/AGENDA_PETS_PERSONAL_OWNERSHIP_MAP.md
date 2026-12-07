# AGENDA PETS — PERSONAL OWNERSHIP & TEAM CONTRIBUTION MAP

> **Metodología**: Inspección combinada de Git Blame, Git Log Fuller, Git Shortlog y confirmación de autoría del propietario del proyecto.

---

## 1. Identificación y Reconciliación del Equipo de 5 Desarrolladores

El proyecto fue desarrollado por un equipo de **cinco (5) desarrolladores** del programa Generation Colombia. Se reconcilian las identidades de Git con las identidades reales presentes en la sección de equipo del frontend (`apps/client/sobre-nosotros.html:129-242`):

| Nombre Real | Identidad / Email en Git | Commits | Rol Primario | Vínculo Institucional Verificado |
|---|---|---|---|---|
| **Juan Carlos Pastas Valencia** | `JuanVa092002 <juan.pastasvalencia@hotmail.com>` | 36 | **Full-Stack, Integrador del Producto & Lead DevOps/Platform** | Propietario del repositorio, tarjetas de equipo y autor de despliegue. |
| **Carol Piñeros Trujillo** | `CarolPinerosTrujillo <caroll25m@gmail.com>`<br>`Carol Piñeros <89869351+...>` | 72 | **Frontend & Lógica de Agendamiento** | Co-autora del flujo de reservas y borradores. |
| **Diego Rojas Cárdenas** | `DiegoRojas25 <darojasce@gmail.com>` | 67 | **Backend Core & Panel Administrativo** | Autor de CRUDs de mascotas/usuarios y filtros del dashboard admin. |
| **Valeria Díaz Beltrán** | `ValeriaDiaz <valeriadiazbel@gmail.com>`<br>`Valeria Diaz <valediazbel@gmail.com>` | 32 | **Frontend Estático & Maquetación** | Autora del navbar, footer responsivo y vistas de landing. |
| **Juan Camilo Acevedo Hoyos** | `JuanCamiloAcevedoH <juancamiloacevedohoyos@gmail.com>` | 7 | **Frontend de Soporte & Formularios** | Autor de la sección de contacto, FAQ y validación inicial de login. |

---

## 2. Matriz de Contribución Cruzada e Integración

| Colaborador | Módulo / Feature | Implementación Original | Trabajo de Integración Realizado por Juan Carlos Pastas | Evidencia / Commits | Nivel de Confianza |
|---|---|---|---|---|---|
| **DiegoRojas25** | CRUD de Mascotas y Usuarios en Backend | Controladores y repositorios en Spring Boot (`MascotaController`, `UsuarioController`). | Conexión de DTOs con el frontend, adición de perfiles de producción en Spring, eliminación de usuarios en memoria hardcodeados (`6e88743`) y securización con JWT. | Commits `8fe470d`, `6e88743`, `e0c9d4c` | **CORROBORATED** |
| **DiegoRojas25** | Dashboard y Estadísticas de Administración | HTML/JS para el panel de administración (`VAdmin/dashboard.html`, `dashboard.js`). | Integración de endpoints protegidos mediante token Bearer (`admin.js`), redirección post-login por rol y corrección de responsividad. | Commits `4099d95`, `bf1ad80` | **CORROBORATED** |
| **CarolPinerosTrujillo** | Lógica de Borradores de Reserva (`BORRADOR`) | Creación inicial de botones de borrador e inputs en `reservar.js` (`086fa78`). | Construcción de la **pantalla de revisión editable** previa a confirmación con snapshots (`4c7adcf`), persistencia transaccional y sincronización con API REST. | Commits `086fa78`, `4c7adcf`, `bf1ad80` | **CORROBORATED** |
| **ValeriaDiaz** | Navbar y Footer | Componentes dinámicos cargados por script (`components/navbar.html`). | Integración del estado de sesión en el header (mostrar nombre de usuario / botón salir), redirección dinámica según rol y modularización de estilos CSS. | Commits `876dbca`, `d8a8572`, `2eae080` | **CORROBORATED** |
| **JuanCamiloAcevedoH**| Formularios y Contacto | Validación en cliente de login (`iniciarSecion.js`) y vista `contacto.html`. | Conexión del formulario de login al endpoint `/api/auth/login`, recepción de token JWT, almacenamiento en sesión y manejo de alertas SweetAlert2. | Commits `7f7c15e`, `bf1ad80` | **CORROBORATED** |
| **Juan Carlos Pastas**| **Plataforma, CI/CD e Infraestructura** | **Implementación 100% individual.** Dockerfile multi-stage, compose.prod, Named Tunnel Cloudflare, runners en systemd y scripts Bash. | N/A (Autor y Operador Exclusivo). | Commits `f579fc9`, `9670cfa`, `1cc3b0a` + Cambios Post-HEAD | **OWNER-CONFIRMED & VERIFIED** |

