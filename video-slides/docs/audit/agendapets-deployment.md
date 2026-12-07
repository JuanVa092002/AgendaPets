# AgendaPets — Fase 11: CI/CD y Despliegue

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Auditar la infraestructura de despliegue, automatizaciones de entrega y ambientes disponibles.

---

## 1. Matriz de Ambientes y Despliegue

| Ambiente | Frontend | Backend | Base de Datos | Storage | Método de Deploy | Estado Verificado |
|---|---|---|---|---|---|---|
| **Local (Desarrollo)** | `http://localhost:5500` / Live Server | `http://localhost:8080` (Spring Boot local) | PostgreSQL Local / Neon dev | Local / assets | Manual (`mvnw spring-boot:run` + Live Server) | VERIFICADO |
| **Producción** | `https://agenda-pets-pi.vercel.app` (Vercel) | `https://agendapets-api.onrender.com` (Render) | Neon Cloud (`ep-old-moon-...`) | Assets en Vercel CDN | CLI Vercel (`vercel --prod`) + Render Auto-deploy | VERIFICADO |
| **Staging / Preview** | NO EXISTE | NO EXISTE | NO EXISTE | NO EXISTE | Sin entornos intermedios configurados | NO ENCONTRADO |

---

## 2. Auditoría de Pipelines de CI/CD

- **GitHub Actions:** NO ENCONTRADO. Ni `client/` ni `server/` contienen la carpeta `.github/workflows/`. No existen pipelines automatizados de linteo, ejecución de pruebas unitarias ni despliegue continuo basados en pull requests.
- **Despliegue del Frontend (Vercel):**
  - El proyecto en Vercel se denomina `agenda-pets` (`prj_zhLw46C1tmbNQHicRpUPfr4ra7Va`).
  - Tipo de framework: "Other" (estático).
  - El despliegue a producción se realizó manualmente usando el CLI oficial (`vercel --prod`).
  - **Estado actual de sincronización:** El repositorio GitHub no se encuentra vinculado al auto-deploy de Vercel; hacer un `git push` a `main` en GitHub no actualiza automáticamente la web de Vercel.
- **Despliegue del Backend (Render):**
  - Servicio Web Docker en Render denominado `agendapets-api` (`srv-dak51261egvs7394alg0`).
  - Región: Ohio (US-East).
  - Origen: Repositorio `AgendaPets/Backend_AgendaPets`, rama `main`.
  - Construcción: Multi-stage Dockerfile basado en `eclipse-temurin:17-jdk-jammy` y runtime JRE.
  - Auto-deploy: Activado en Render ante commits a `main` en GitHub.

---

## 3. Gestión de Secretos y Variables de Entorno

| Secreto / Variable | Dónde se Configura | Presencia en Repositorio Git | Riesgo de Fuga |
|---|---|---|---|
| `SPRING_DATASOURCE_URL` | Render Environment Variables | En `application.properties` solo como placeholder `${SPRING_DATASOURCE_URL}` | BAJO (no expuesto en commits recientes) |
| `SPRING_DATASOURCE_USERNAME` | Render Environment Variables | Placeholder `${SPRING_DATASOURCE_USERNAME}` | BAJO |
| `SPRING_DATASOURCE_PASSWORD` | Render Secret Environment Variable | Placeholder `${SPRING_DATASOURCE_PASSWORD}` | BAJO (Históricamente en versiones previas estuvo en `.env.example`, corregido en commit `434dd7a`) |
| `JWT_SECRET` | Render Secret Environment Variable | Placeholder `${JWT_SECRET}` en `application-prod.properties` | BAJO |
| `CORS_ALLOWED_ORIGINS` | Render Environment Variables | Con valores por defecto para localhost y Vercel | NINGUNO (Información pública) |

---

## 4. Política de Migraciones y Rollback

- **Migraciones de Base de Datos:**
  - No se utiliza herramienta de versionado de esquemas (sin Flyway ni Liquibase).
  - La sincronización se realiza en tiempo de ejecución mediante `spring.jpa.hibernate.ddl-auto=update`.
  - **Riesgo crítico:** En caso de refactorizar o eliminar columnas, Hibernate no borra columnas obsoletas, ni maneja transformaciones de datos complejas automáticamente.
- **Estrategia de Rollback:**
  - *Frontend:* Rollback instantáneo disponible en el panel de Vercel a despliegues previos del CLI.
  - *Backend:* Rollback a commits previos disponible en el dashboard de Render.
  - *Base de Datos:* No existe estrategia de rollback automatizada; depende de snapshots de Neon.
