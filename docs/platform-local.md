# Plataforma local

Esta máquina ejecuta AgendaPets y debe poder alojar después Medic Auditor, RetailMind y proyectos parecidos. Cada aplicación tiene su propio Compose, su propio entorno, su propio runner y su propio workflow. Comparten solo la red Docker `proovian_edge` y el túnel Cloudflare global.

No copies secretos a este documento ni a GitHub.

## Capas

Windows inicia sesión. Docker Desktop aporta el motor de contenedores Linux mediante WSL2. La distro `Ubuntu` (versión 2, predeterminada) arranca systemd como PID 1 porque `/etc/wsl.conf` tiene `systemd=true` bajo `[boot]`. systemd mantiene el runner de GitHub Actions. Las APIs y el túnel son contenedores de Docker Desktop, no unidades de systemd de Ubuntu.

Inventario observado:

- Usuario Linux: `juanc`, grupo `docker`.
- Ubuntu 26.04 LTS en WSL2.
- Distro predeterminada: `Ubuntu`, estado Running, versión 2. También existe `docker-desktop` en versión 2.
- systemd: `running`.
- Docker cliente y servidor 29.5.2. Compose v5.1.3. El daemon es Docker Desktop, no una unidad `docker.service` dentro de Ubuntu.
- Red `proovian_edge`: bridge, local, no interna.
- Contenedores en marcha: `agendapets-api` (`agendapets-api:prod-local`, healthy) y `proovian-cloudflared-edge`.
- Runner `agenda-pets-pc` como `actions.runner.JuanVa092002-AgendaPets.agenda-pets-pc.service`, usuario `juanc`, habilitado y activo. Un solo `Runner.Listener`.

Docker Desktop debe quedar así, a mano, sin cambiarlo desde scripts:

1. Settings, General: Start Docker Desktop when you sign in.
2. Settings, General: Use the WSL 2 based engine.
3. Settings, Resources, WSL Integration: Ubuntu habilitada.
4. Contenedores Linux.
5. Docker Desktop ya iniciado antes de que un job de deploy use el daemon.

## AgendaPets

Repositorio: `/home/juanc/proovian/apps/AgendaPets`.

- Compose: `apps/server/compose.prod.yml`, proyecto Compose `server`, servicio `api`, contenedor `agendapets-api`.
- La red `edge` es `external: true` y se llama `proovian_edge`. El archivo no define el túnel.
- Entorno local: `apps/server/.env.production`. Solo existe en el PC. No se versiona, no se imprime y no se copia al workspace de Actions.
- Deploy: `scripts/deploy-production.sh` recrea solo el servicio `api`. No hace `docker compose down` y no nombra el túnel.
- Puente: `scripts/deploy-from-worktree.sh` despliega desde `/home/juanc/proovian/deploy/agendapets/<SHA>`.
- Runner: `/home/juanc/proovian/apps/AgendaPets/actions-runner`. La unidad ejecuta `runsvc.sh`. No lleva comandos de deploy.

El túnel vive en su propio Compose, fuera de este repositorio. Un deploy de AgendaPets no debe reiniciarlo.

## Convención para un proyecto nuevo

No crear estos archivos hasta que el proyecto exista.

| Pieza | Valor |
| --- | --- |
| Repositorio | `/home/juanc/proovian/apps/<Project>` |
| Compose | `apps/server/compose.prod.yml` |
| Proyecto Compose | `server` |
| Servicio | `api` |
| Contenedor | `<project>-api` |
| Imagen | `<project>-api:prod-local` |
| Worktree | `/home/juanc/proovian/deploy/<project>/<SHA>` |
| Entorno | `apps/server/.env.production` |
| Lock | `/tmp/<project>-deploy.lock` |
| Hostname | `api-<project>.proovian.dpdns.org` |
| Etiqueta del runner | `<project>-pc` |
| Red | `proovian_edge` |

`<project>` va en minúsculas (`agendapets`, `medicauditor`, `retailmind`). `<Project>` es el directorio del repo.

Cada proyecto tiene su Compose, su env, su script, su workflow, su etiqueta, su hostname, su rollback y su lock. El Compose declara `proovian_edge` como red externa. No crea el túnel ni ejecuta `docker compose down`.

## Runners

Un servicio systemd por repositorio. El de AgendaPets ya está instalado y no se registra otra vez.

Cada runner futuro:

- corre como `juanc`;
- usa su propio directorio `actions-runner`;
- tiene su propia etiqueta `<project>-pc`;
- no comparte `.credentials`;
- no comparte workflow;
- no se registra dos veces;
- solo recibe jobs de su repositorio.

No instalar runners nuevos desde esta documentación.

## Arranque

Orden real:

1. Windows inicia sesión.
2. Docker Desktop levanta el motor WSL2.
3. La distro `Ubuntu` arranca y systemd toma PID 1.
4. La red `proovian_edge` ya existe en el daemon.
5. El contenedor `proovian-cloudflared-edge` publica los hostnames.
6. Cada API se une a esa red.
7. El runner de cada repo escucha jobs.

Si Ubuntu está apagada, systemd y el runner no corren aunque Windows esté encendido. Docker Desktop no sustituye ese arranque.

Opciones para más adelante, sin crearlas todavía. La tarea del Programador de tareas no debe llevar secretos, no debe desplegar, no debe ejecutar Compose y no debe apagar WSL.

Opción A. Docker Desktop arranca al iniciar sesión. El Programador de tareas ejecuta:

```text
wsl.exe -d Ubuntu --exec /bin/true
```

Opción B. El Programador de tareas abre Docker Desktop y, con retraso y reintento, ejecuta el mismo `wsl.exe -d Ubuntu --exec /bin/true`.

El nombre de la distro confirmado es `Ubuntu`.

## Dependencias que aún no están aplicadas

Dentro de Ubuntu no existe `docker.service`. Un `After=docker.service` no esperaría al daemon de Docker Desktop.

Riesgos:

- WSL arranca antes de que Docker Desktop acepte conexiones.
- Un workflow llega con el runner en línea y el daemon todavía caído.
- El túnel puede estar arriba antes de que la API pase el healthcheck. El hostname responde cuando el contenedor ya está healthy.
- Windows entra en sesión y `Ubuntu` sigue Stopped.

Mejoras posibles, sin aplicarlas ahora:

- Reintentar el deploy si `docker version` falla.
- `Restart=always` solo en unidades que no desplieguen aplicaciones.
- Healthcheck del servicio `api`, ya presente en AgendaPets.
- No duplicar `./run.sh` si el servicio del runner ya está activo.

## Recuperación

Si un deploy de AgendaPets falla, `scripts/deploy-production.sh` vuelve a la imagen `agendapets-api:rollback-*`. No borres contenedores a mano.

No uses `docker compose down`, `docker rm` ni `docker system prune`. No uses `wsl --shutdown`, `wsl --terminate` ni `wsl --unregister` para “reiniciar la plataforma”.

No copies `apps/server/.env.production` a GitHub ni al workspace de Actions.
