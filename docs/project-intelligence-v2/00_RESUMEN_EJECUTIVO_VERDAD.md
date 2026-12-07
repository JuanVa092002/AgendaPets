# AgendaPets — Resumen Ejecutivo de la Verdad (V2)

> **Generado**: 2026-10-13  
> **Clasificación**: Auditoría basada en evidencia (V2)  
> **Estado**: Fuente de verdad para evidencia de carrera

---

## ¿Qué es AgendaPets?

AgendaPets es una **plataforma de reservas para peluquería de mascotas** construida como monorepo. Permite a los dueños de mascotas registrarse, gestionar sus mascotas, explorar servicios de grooming y crear reservas (incluyendo reservas en borrador). Los administradores pueden gestionar el catálogo de servicios, ver todas las reservas y configurar la información del negocio.

**Problema central**: Reemplazar la reserva manual por teléfono y agendas de papel para pequeños negocios de peluquería de mascotas con una aplicación web de autoservicio.

---

## Realidad Funcional (VERIFICADO EN CÓDIGO)

| Funcionalidad | Estado | Evidencia |
|---------------|--------|-----------|
| Registro de usuarios + autenticación JWT | Implementado | `AuthController.java`, `JwtUtil.java` |
| CRUD de mascotas (con alcance por usuario) | Implementado | `MascotaController.java`, verificaciones de ownership en servicio |
| Catálogo de servicios (gestión por admin) | Implementado | `ServicioController.java`, RBAC |
| Reservas con estado borrador | Implementado | `ReservaService.java:guardarBorrador()`, `EstadoReserva.BORRADOR` |
| Panel de administrador | Implementado | Múltiples vistas admin + estadísticas |
| Información del negocio + horarios dinámicos | Implementado | `NegocioInfo.java` + campo JSON |
| Build multi-stage de Docker | Implementado | `Dockerfile` |
| CI con GitHub Actions | Implementado | `.github/workflows/ci.yml` |

**No implementado / no verificado**:
- Pruebas automatizadas más allá del context loader
- Migraciones de base de datos (Flyway/Liquibase)
- Monitoreo de producción más allá de `/actuator/health`
- Pruebas de carga o mediciones de rendimiento

---

## Resumen de Arquitectura

- **Backend**: Spring Boot 3.3.4 (Java 17), Spring Security + JWT, JPA/Hibernate, PostgreSQL, HikariCP (max-pool=5)
- **Frontend**: HTML estático + JavaScript vanilla + Bootstrap 5.3 (sin paso de build)
- **Autenticación**: JWT stateless almacenado en `localStorage` (riesgo XSS identificado)
- **Despliegue**: Docker (multi-stage, usuario no root) + Cloudflare Tunnel (documentado, no verificado en vivo en esta auditoría)
- **Base de datos**: Hibernate DDL auto-update (riesgo en producción)

---

## Complejidad Técnica Principal

El mecanismo más sofisticado implementado es el **flujo de reservas en borrador** (máquina de estados `BORRADOR → CONFIRMADA`) que coordina frontend y backend para evitar pérdida de datos durante el proceso de reserva.

---

## Riesgos Mayores (Confirmados)

1. `spring.jpa.hibernate.ddl-auto=update` en producción
2. JWT almacenado en `localStorage` (exposición a XSS)
3. Pool de conexiones limitado a 5
4. Cobertura de pruebas <1% (solo existe el test de context loader)
5. El pipeline de CI omite las pruebas (`-DskipTests`)

---

## Evidencia Profesional (Lo que se puede defender)

- Diseño de API backend con layering adecuado y DTOs
- Autenticación JWT + control de acceso basado en roles con verificaciones de ownership de recursos
- Máquina de estados para reservas en borrador (ingeniería con conciencia de producto)
- Build multi-stage de Docker con endurecimiento de seguridad
- Migración a monorepo usando `git-filter-repo` (experiencia en Git)

---

## Lo que NO se puede afirmar (Sin evidencia)

- Número de usuarios, reservas o clientes activos
- Uptime, latencia o escalabilidad en producción
- Autoría individual de módulos específicos (equipo de 5 personas del bootcamp)
- Métricas de negocio (conversión, retención, impacto en ingresos)
- Product-market fit o entrevistas de validación con clientes

---

## Veredicto

**Probado**:
- Existe un sistema de reservas full-stack funcional con autenticación, autorización y un flujo de borrador no trivial que puede construirse/reproducirse localmente.

**Implementado pero no probado**:
- Preparación para producción, endurecimiento de seguridad, cobertura de pruebas, madurez operativa.

**Desconocido**:
- Uso real en el mundo, rendimiento bajo carga, límites de contribución individual, tracción comercial.

Este resumen es la única fuente de verdad para todos los documentos posteriores de este dossier V2. Todas las afirmaciones en otros archivos deben rastrearse hasta este documento o evidencia primaria del repositorio.