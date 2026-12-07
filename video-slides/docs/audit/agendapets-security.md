# AgendaPets — Fase 8: Roles y Seguridad

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Auditar la superficie de seguridad, autenticación, autorización y control de acceso.

---

## 1. Matriz de Control de Acceso por Rol (RBAC)

| Acción / Recurso | Público | Cliente (`CLIENTE`) | Administrador (`ADMIN`) | Estado de Verificación | Evidencia |
|---|:---:|:---:|:---:|---|---|
| **Ver catálogo de servicios** | ✅ (Solo visibles) | ✅ (Solo visibles) | ✅ (Todos, incluso ocultos) | VERIFICADO | `ServicioService.java:45-50` |
| **Crear / Editar / Eliminar servicios** | ❌ (401) | ❌ (403 Forbidden) | ✅ | VERIFICADO | `SecurityConfig.java:60-61` |
| **Consultar turnos ocupados (`/ocupadas`)** | ✅ (Sin datos personales) | ✅ | ✅ | VERIFICADO | `ReservaService.java:276-289` |
| **Registrar usuario / Iniciar sesión** | ✅ | ✅ | ✅ | VERIFICADO | `SecurityConfig.java:51` |
| **Crear mascota propia** | ❌ (401) | ✅ | ✅ | VERIFICADO | `MascotaService.java:36-67` |
| **Crear mascota para otro usuario** | ❌ (401) | ❌ (403 Forbidden) | ✅ | VERIFICADO | `MascotaService.java:42-49` |
| **Listar mascotas propias** | ❌ (401) | ✅ | ✅ (Ve todas) | VERIFICADO | `MascotaService.java:83-89` |
| **Listar mascotas de terceros** | ❌ (401) | ❌ (403 Forbidden) | ✅ | VERIFICADO | `MascotaService.java:93-112` |
| **Eliminar mascota** | ❌ (401) | ❌ (403 Forbidden) | ✅ | VERIFICADO | `SecurityConfig.java:59` |
| **Crear reserva con mascota propia** | ❌ (401) | ✅ | ✅ | VERIFICADO | `ReservaService.java:57-65` |
| **Crear reserva con mascota de otro** | ❌ (401) | ❌ (403 Forbidden) | ✅ | VERIFICADO | `ReservaService.java:62` |
| **Ver reservas propias** | ❌ (401) | ✅ | ✅ (Ve todas) | VERIFICADO | `ReservaService.java:132-138` |
| **Ver reservas de terceros** | ❌ (401) | ❌ (403 Forbidden) | ✅ | VERIFICADO | `ReservaService.java:143-162` |
| **Modificar fecha/hora de cita propia** | ❌ (401) | ✅ | ✅ | VERIFICADO | `ReservaService.java:175-197` |
| **Cambiar estado de cita propia (Cancelar)**| ❌ (401) | ✅ | ✅ | VERIFICADO | `ReservaService.java:200-206` |
| **Eliminar registro de cita (`DELETE`)** | ❌ (401) | ❌ (403 Forbidden) | ✅ | VERIFICADO | `SecurityConfig.java:59` |
| **Listar / Modificar / Eliminar usuarios** | ❌ (401) | ❌ (403 Forbidden) | ✅ | VERIFICADO | `SecurityConfig.java:56-58` |

*Nota: No existe un rol "Profesional" separado; la lógica de negocio divide a los actores estrictamente en `ADMIN` y `CLIENTE`.*

---

## 2. Mecanismo de Autenticación y Ciclo de Vida del Token

- **Tipo de Token:** JWT (JSON Web Token) estándar firmado con algoritmo HMAC-SHA (vía JJWT 0.12.6).
- **Validación del Secreto:** En el arranque, `JwtService.java` y `application-prod.properties` exigen que `JWT_SECRET` tenga al menos 32 caracteres criptográficos.
- **Claims del Token:** Incluye el correo del usuario como Subject (`sub`) y claims de rol.
- **Transmisión:** Cabecera HTTP `Authorization: Bearer <token>`.
- **Expiración:** El token tiene una vigencia configurada por defecto de 24 horas (`86400000 ms`).
- **Almacenamiento en Cliente:** Se guarda en `localStorage.getItem("sesion")`.
  > [!WARNING]
  > El almacenamiento de tokens JWT en `localStorage` presenta exposición a ataques de Cross-Site Scripting (XSS) en caso de dependencias CDN comprometidas o inyección en DOM. La recomendación arquitectónica es migrar a cookies `HttpOnly; Secure; SameSite=Strict`.

---

## 3. Protección de Datos y Reglas de Ownership

1. **Aislamiento Horizontal (Tenant / User Isolation):**
   Tanto en `MascotaService` como en `ReservaService`, las consultas y modificaciones validan si el usuario autenticado (`correoActual()`) es dueño del recurso o tiene `ROLE_ADMIN`. Si un cliente intenta consultar o manipular un ID ajeno, la aplicación lanza `IllegalStateException` y el controlador responde `403 Forbidden`.
2. **Protección contra Fuga de Datos en Calendario:**
   El endpoint público `/api/reservas/ocupadas` ejecuta un filtrado selectivo que devuelve únicamente `{ id, fecha, hora }`. **No incluye** el nombre del dueño, el correo, el nombre de la mascota ni el servicio contratado, protegiendo la privacidad de los clientes ante scraping público.
3. **Hashing de Contraseñas:**
   Utiliza `BCryptPasswordEncoder` de Spring Security con salt aleatorio. En `DataInitializer.java`, el sistema detecta si una contraseña de semilla está en texto plano y la re-hashea automáticamente a `$2a$`.

---

## 4. Auditoría de Seguridad de Red y Configuración

| Vector | Implementación Actual | Evaluación |
|---|---|---|
| **CORS** | Configurado en `SecurityConfig.java:85-99` mediante `allowedOriginPatterns` leyendo de `${app.cors.allowed-origins}`. Permite `localhost:5500`, `127.0.0.1:5500`, `localhost:3000` y `https://agenda-pets-pi.vercel.app`, `https://*.vercel.app`. | ADECUADO |
| **CSRF** | Deshabilitado explícitamente (`csrf.disable()`). | ADECUADO (La arquitectura es completamente stateless con JWT en headers; no usa cookies de sesión). |
| **Sesiones en Servidor** | `SessionCreationPolicy.STATELESS`. El servidor no crea `HttpSession`. | ADECUADO |
| **Subida de Archivos** | No existen endpoints de upload multipart (`/upload`). No hay superficie de ataque por subida de archivos maliciosos. | NO APLICA |
| **Recuperación de Contraseña** | No existe flujo de "Olvidé mi contraseña" ni envío de tokens de restablecimiento por correo. | GAPS DE SEGURIDAD / PRODUCTO |
| **Rate Limiting** | Sin protección contra fuerza bruta en `/api/auth/login`. | RIESGO DETECTADO |
| **Manejo de Secretos** | Credenciales de base de datos (`SPRING_DATASOURCE_PASSWORD`) y secreto JWT (`JWT_SECRET`) se inyectan como variables de entorno en el host de Render. | ADECUADO |
