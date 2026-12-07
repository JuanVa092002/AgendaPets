# Contexto para agentes — público

Lee este archivo primero. No inventes direcciones, puertos ni nombres de otros productos. Esta carpeta se puede mostrar.

## Qué es

AgendaPets es la agenda de un negocio de mascotas. El cliente reserva. El administrador ve todo. El cliente solo ve lo suyo.

| Rol | Ve |
| --- | --- |
| Visitante | Catálogo y horas ocupadas. Solo fecha y hora |
| Cliente | Sus mascotas y sus reservas |
| Administrador | Todo. Es el único que borra |

El precio lo suma el servidor con el catálogo. Una reserva `CANCELADA` o `BORRADOR` no bloquea la hora. La API todavía no rechaza dos reservas simultáneas del mismo horario: la pantalla oculta el hueco, el servidor no tiene esa regla única. No lo presentes como si ya existiera.

Sesión: JWT, sin sesión de servidor. Contraseñas con BCrypt. CORS sale de configuración, no de un origen escrito a mano en varias pantallas.

## Código

| Parte | Dónde |
| --- | --- |
| Web estática | `apps/client` |
| API Spring Boot 3, Java 17 | `apps/server` |
| Reserva, dueño y permisos | `ReservaService` |
| Quién puede llamar cada ruta | `SecurityConfig` |
| Pruebas | Maven, base en memoria |

## Despliegue, sin valores reales

| Pieza | Alias |
| --- | --- |
| Sitio | sitio-xxxx |
| API | api-xxxx |
| Túnel | tunel-xxxx |
| Zona DNS | zona-xxxx |
| Red Docker | red-xxxx |
| Contenedor | contenedor-xxxx |
| Puerto interno | puerto-x |
| Otras rutas del túnel | servicio-yyyy, servicio-zzzz |

Hechos:

- La web está en Firebase. La API está en Docker en el PC. PostgreSQL está en la nube.
- El túnel es de salida. Publicar esta API no reinicia el túnel.
- CI prueba en GitHub. El PC despliega solo después, con el SHA exacto, en una copia de trabajo aparte.
- Si el health falla, vuelve la imagen anterior. El checkout activo no se mueve.
- Si el PC se apaga, el sitio sigue y la API no.

## No hacer

- No abras `technical_brief/private/` para una respuesta pública.
- No escribas hostnames, puertos ni nombres de otras aplicaciones.
- No leas `.env` ni `.env.production`.
- No uses `docker compose down` ni reinicies el túnel.

## Archivos

`informe_tecnico_agendapets.pdf` es el informe de una página. Los `.puml` y `.png` son arquitectura, flujo de una cita, red y ciclo de despliegue. `CONTEXTO.md` es este archivo.
