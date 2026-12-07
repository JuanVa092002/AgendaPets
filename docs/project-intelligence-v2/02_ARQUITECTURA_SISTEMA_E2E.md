# AgendaPets — Arquitectura del Sistema E2E (V2)

> **Clasificación**: Auditoría técnica de arquitectura con referencias de evidencia  
> **Fuente de verdad**: Código primario del repositorio + `00_RESUMEN_EJECUTIVO_VERDAD.md`

---

## Arquitectura de Alto Nivel

**Monorepo** que contiene:
- `apps/server/` — Backend Spring Boot 3.3.4 (Java 17)
- `apps/client/` — Frontend estático HTML + JavaScript vanilla (sin paso de build)

**Modelo de despliegue** (DOCUMENTADO):
- Backend: Build multi-stage de Docker → Cloudflare Tunnel
- Frontend: Vercel / Cloudflare Pages / Firebase Hosting (existen archivos de configuración)

---

## Layering del Backend (VERIFICADO EN CÓDIGO)

```
Controller → Service (con @Transactional) → Repository (JPA) → PostgreSQL
```

- **Controllers** (6): Auth, Usuario, Mascota, Servicio, Reserva, NegocioInfo, Health
- **Services**: Lógica de negocio + límites de transacción
- **Repositories**: 5 repositorios JPA
- **Models**: 7 entidades JPA (Usuario, Mascota, Servicio, Reserva, NegocioInfo, etc.)
- **DTOs**: 10 DTOs de request/response para aislamiento de API

**Relaciones Clave de Entidades**:
- Usuario (1) — (N) Mascota
- Usuario (1) — (N) Reserva
- Reserva (M) — (N) Servicio mediante tabla intermedia `reserva_servicio`
- NegocioInfo: tabla singleton con campo `horariosJson` (almacenamiento tipo JSONB)

---

## Flujo de Autenticación y Autorización (ANALIZADO ESTÁTICAMENTE)

1. `POST /api/auth/login` → `AuthController` → `UsuarioService` valida credenciales
2. Verificación de contraseña con BCrypt
3. `JwtUtil.generateToken()` crea JWT con claims: `userId`, `role`, `email`
4. JWT se devuelve al cliente y se almacena en `localStorage` (clave `sesion`)
5. `JwtAuthenticationFilter` intercepta requests, valida firma y expiración
6. Contexto de Spring Security se popula con el rol
7. Verificaciones de ownership en capa de servicio (ej: `findByUsuario(usuario)`)

**Observaciones de Seguridad**:
- Diseño stateless (bueno para escalabilidad)
- Validación de longitud de secreto (≥32 caracteres) — código defensivo
- Almacenamiento en `localStorage` = riesgo XSS (vulnerabilidad documentada)

---

## Flujo de Reservas en Borrador (Funcionalidad Más Compleja Implementada)

**Máquina de Estados** (VERIFICADO):
- `EstadoReserva`: BORRADOR → CONFIRMADA → CANCELADA

**Backend**:
- `ReservaService.guardarBorrador()` — crea reserva con estado `BORRADOR`
- `ReservaService.confirmarReserva(Long id)` — valida que el estado actual sea BORRADOR, luego transita a CONFIRMADA y calcula precio total

**Frontend**:
- `reservar.js` maneja guardado/carga de borradores
- La UI muestra botón “Guardar borrador” y sección para borradores pendientes

Esto es una **implementación no trivial con conciencia de producto** que coordina estado del frontend, validación del backend y persistencia.

---

## Contratos de API (Ejemplos)

Todos los endpoints usan DTOs. Ejemplo:
- `ReservaRequestDTO` → contiene `mascotaId`, `servicioIds[]`, `fecha`, `hora`
- `ReservaResponseDTO` → incluye `estado`, `precioTotal`, `mascota`, `servicios[]`

No se encontró documentación OpenAPI/Swagger.

---

## Configuración y Secretos

- Todos los valores sensibles mediante variables de entorno (VERIFICADO)
- `application.properties` usa placeholders `${VAR_NAME}`
- No hay credenciales hardcodeadas en el repositorio (VERIFICADO mediante grep)

---

## Qué se Analizó vs Qué se Ejecutó

- **Análisis estático de código**: Trazado completo de 5 flujos principales (autenticación, mascotas, servicios, reservas, información del negocio)
- **Verificación dinámica**: Solo ejecución de build y tests de Maven (sin pruebas E2E en navegador, sin pruebas de carga)

Todas las afirmaciones de arquitectura anteriores son `VERIFICADO_EN_CODIGO` salvo que se indique explícitamente lo contrario.