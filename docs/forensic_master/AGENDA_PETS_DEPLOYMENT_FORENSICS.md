# AGENDA PETS — DEPLOYMENT PIPELINE FORENSICS & ZERO-DOWNTIME VALIDATION

> **Alcance**: Auditoría detallada del ciclo de vida de entrega continua, scripts de orquestación, exclusión mutua y verificación rigurosa de disponibilidad.

---

## 1. El Ciclo Completo de Despliegue (Git Push -> Running Container)

```
1. Push a main en GitHub
   │
   ├─► Workflow CI (.github/workflows/ci.yml)
   │     ├─► Setup Java 17 Temurin
   │     ├─► ./mvnw -B test (Corre tests con base H2 en memoria)
   │     └─► ./mvnw -B -DskipTests package (Genera el JAR)
   │
   └─► Workflow Deploy PC (.github/workflows/deploy-pc.yml) [Trigger: workflow_run exitoso]
         │
         ├─► Job 'validate' (ubuntu-latest):
         │     └─► Audita que scripts/deploy-production.sh contenga flock, apunte al health público
         │         y NO contenga comandos destructivos (compose down, docker rm, prune) ni tokens.
         │
         └─► Job 'deploy' (self-hosted runner en el PC: agenda-pets-pc):
               ├─► Valida formato hexadecimal de DEPLOY_SHA (40 chars)
               ├─► Ejecuta scripts/deploy-from-worktree.sh $DEPLOY_SHA:
               │     ├─► Adquiere lock exclusivo en /tmp/agendapets-worktree-deploy.lock (flock -n 9)
               │     ├─► Valida presencia de apps/server/.env.production (permisos 600)
               │     ├─► Crea un git worktree efímero en /home/juanc/proovian/deploy/agendapets/<SHA>
               │     ├─► Copia .env.production al worktree con install -m 600
               │     ├─► Invoca scripts/deploy-production.sh dentro del worktree:
               │     │     ├─► Adquiere lock local en /tmp/agendapets-deploy.lock
               │     │     ├─► Re-ejecuta mvnw -B test en el host
               │     │     ├─► Captura imagen actual -> agendapets-api:rollback-<COMMIT>-<TIMESTAMP>
               │     │     ├─► docker compose up -d --build --no-deps api
               │     │     ├─► Sondeo de Docker Healthcheck (máx 90s)
               │     │     ├─► curl al endpoint público https://api-agendapets.proovian.dpdns.org/health
               │     │     └─► [Si falla] -> trampa ERR dispara restore_previous()
               │     └─► Limpieza de apps/server/target y eliminación del worktree (git worktree remove)
               └─► Publica el frontend estático a Firebase Hosting:
                     └─► firebase deploy --only hosting:agendapets,hosting:agenda-pets
```

---

## 2. Validación Crítica: ¿Existe Zero-Downtime?

### Veredicto Técnico: **NO, NO EXISTE ZERO-DOWNTIME.**

#### Justificación Basada en Evidencia:
1. **Comando de Reemplazo:** El script ejecuta `docker compose up -d --build --no-deps api`.
2. **Ciclo de Reemplazo en Docker Compose:** Compose detiene y elimina el contenedor en ejecución `agendapets-api` en el puerto `127.0.0.1:8080` para poder vincular el nuevo contenedor en el mismo puerto y nombre.
3. **Tiempo de Arranque de la JVM:** La JVM de Spring Boot 3 requiere entre 15 y 30 segundos para inicializar el ApplicationContext, establecer el pool de conexiones HikariCP con Neon y registrar los servlets.
4. **Comportamiento en Cloudflare:** Durante esos 20 segundos de arranque, cualquier petición externa que llegue a `api-agendapets.proovian.dpdns.org` recibe un error HTTP `502 Bad Gateway` desde el conector `cloudflared`.

> **Conclusión para Entrevistas**: El sistema cuenta con **despliegue continuo automatizado con verificación de salud y rollback automático**, pero presenta una ventana breve de indisponibilidad (~20s) inherente a la arquitectura de contenedor único. Para alcanzar Zero-Downtime requeriría un balanceador blue-green local (e.g. Nginx upstream) que conmute el tráfico solo cuando el nuevo contenedor reporte `healthy`.

