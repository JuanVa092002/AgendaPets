# AgendaPets — Fase 6: Modelo de Datos

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Auditar el modelo de datos relacional, entidades JPA, restricciones, integridad y semillas.

---

## 1. Mapa de Relaciones entre Entidades

```text
Usuario (usuarios)
  │
  ├── 1:N ──> Mascota (mascotas)
  │             │
  │             └── 1:N ──> Reserva (reservas)
  │                           │
  │                           └── N:M ──> Servicio (servicios)
  │                                         (Vía tabla intermedia: reserva_servicios)
  │
NegocioInfo (negocio_info)  [Entidad Singleton / Configuración independiente]
```

---

## 2. Inventario de Tablas y Entidades

### 2.1 Tabla `usuarios` (Entidad `Usuario.java`)
- **Propósito:** Almacena las cuentas de acceso de administradores y clientes.
- **Campos:**
  - `usuario_id` (`BIGINT`, PK, Auto-incremental / `GenerationType.IDENTITY`).
  - `nombre` (`VARCHAR(100)`, `NOT NULL`): Nombre completo del cliente o admin.
  - `correo` (`VARCHAR(150)`, `NOT NULL`, `UNIQUE`): Correo electrónico (identificador de login).
  - `contrasena` (`VARCHAR(255)`, `NOT NULL`): Hash BCrypt (`$2a$` / `$2b$`).
  - `estado` (`BOOLEAN`, default `TRUE`): Habilitación de la cuenta (login bloqueado si es `FALSE`).
  - `rol` (`VARCHAR(20)`, `NOT NULL`): Enum `Rol` (`ADMIN`, `CLIENTE`).
- **Relaciones:** `@OneToMany(mappedBy = "usuario", cascade = CascadeType.ALL, orphanRemoval = true)` hacia `Mascota`.
- **Integridad:** Constraint UNIQUE en `correo`.

### 2.2 Tabla `mascotas` (Entidad `Mascota.java`)
- **Propósito:** Registro de los animales atendidos en la peluquería y su vínculo de propiedad.
- **Campos:**
  - `id_mascota` (`BIGINT`, PK, Auto-incremental).
  - `nombre` (`VARCHAR(100)`, `NOT NULL`): Nombre de la mascota.
  - `raza` (`VARCHAR(100)`): Raza o "Mestizo".
  - `tipo` (`VARCHAR(50)`): Enum `TipoMascota` (`Perro`, `Gato`).
  - `tamano` (`VARCHAR(50)`): Enum `TamanoMascota` (`Pequeno`, `Mediano`, `Grande`).
  - `notas` (`TEXT`): Observaciones especiales (alergias, miedos, agresividad).
  - `usuario_id` (`BIGINT`, `NOT NULL`, FK a `usuarios.usuario_id`).
- **Relaciones:**
  - `@ManyToOne(fetch = FetchType.EAGER)` hacia `Usuario`.
  - `@OneToMany(mappedBy = "mascota", cascade = CascadeType.ALL, orphanRemoval = true)` hacia `Reserva`.

### 2.3 Tabla `servicios` (Entidad `Servicio.java`)
- **Propósito:** Catálogo de tratamientos de pet grooming disponibles en el negocio.
- **Campos:**
  - `servicio_id` (`BIGINT`, PK, Auto-incremental).
  - `nombre` (`VARCHAR(100)`, `NOT NULL`): Nombre comercial del servicio.
  - `descripcion` (`TEXT`): Detalle explicativo de lo que incluye.
  - `precio` (`DECIMAL(10, 2)`, `NOT NULL`): Tarifa en COP.
  - `duracion_servicio` (`INTEGER`, `NOT NULL`): Duración estimada en minutos.
  - `visible` (`BOOLEAN`, default `TRUE`): Indicador de publicación en el catálogo del cliente.

### 2.4 Tabla `reservas` (Entidad `Reserva.java`)
- **Propósito:** Registro central de turnos y servicios agendados.
- **Campos:**
  - `reserva_id` (`BIGINT`, PK, Auto-incremental).
  - `fecha` (`DATE`, `NOT NULL`): Día del turno agendado (`LocalDate`).
  - `hora` (`TIME`, `NOT NULL`): Hora de inicio del turno (`LocalTime`).
  - `estado` (`VARCHAR(50)`, default `'PENDIENTE'`): Valores observados: `PENDIENTE`, `CONFIRMADA`, `COMPLETADA`, `CANCELADA`.
  - `id_mascota` (`BIGINT`, `NOT NULL`, FK a `mascotas.id_mascota`).
  - `precio_total` (`DECIMAL(10, 2)`): Valor consolidado de la suma de los servicios contratados (persistido a partir de `ajustes.md`).
- **Relaciones:**
  - `@ManyToOne(fetch = FetchType.EAGER)` hacia `Mascota`.
  - `@ManyToMany(fetch = FetchType.EAGER)` hacia `Servicio` con tabla de unión `reserva_servicios`.

### 2.5 Tabla de Unión `reserva_servicios`
- **Campos:**
  - `reserva_id` (`BIGINT`, FK a `reservas.reserva_id`).
  - `servicio_id` (`BIGINT`, FK a `servicios.servicio_id`).
- **Nota técnica de auditoría:** Históricamente el script SQL inicial (`Query_history-AgendapetsDB.sql:45`) tenía un campo `precio_total` en esta tabla intermedia, el cual fue corregido en código (`ajustes.md`) para residir en la tabla principal `reservas`.

### 2.6 Tabla `negocio_info` (Entidad `NegocioInfo.java`)
- **Campos:** `id` (`BIGINT`, PK), `nombre`, `correo`, `direccion`, `telefono`.

---

## 3. Semillas de Datos (`DataInitializer.java`)

Al arrancar con la propiedad `app.seed.enabled=true`, el sistema valida e inserta si no existen:
- **Usuarios Semilla:**
  - `admin@agendapets.com` (`ADMIN`, pass `admin123`)
  - `carlos.perez@email.com` (`CLIENTE`, pass `cliente123`)
  - `laura.gomez@email.com` (`CLIENTE`, pass `cliente123`)
  - `ana.martinez@email.com` (`CLIENTE`, inactivo `estado=false`, pass `cliente123`)
- **Servicios Semilla:**
  - Baño Básico ($35.000, 45 min)
  - Corte de Pelo ($45.000, 60 min)
  - Corte de Uñas ($15.000, 15 min)
  - Limpieza de Oídos ($12.000, 15 min)
  - Servicio Completo Spa ($85.000, 90 min)
- **Mascotas Semilla:** Firulais (Carlos), Milo (Carlos), Luna (Laura), Max (Ana).
- **Reservas Semilla:** 4 reservas de prueba fechadas en Septiembre 2026 en distintos estados.
- **Negocio Info Semilla:** "Huellitas", `admin@agendapets.com`, Chapinero, Bogotá.

---

## 4. Auditoría de Integridad y Reglas de Dominio

| Criterio | Evaluación | Evidencia | Estado |
|---|---|---|---|
| **Estrategia DDL** | `spring.jpa.hibernate.ddl-auto=update` | `application.properties:13` | VERIFICADO (Riesgo en producción por falta de Flyway/Liquibase) |
| **Integridad referencial** | Claves foráneas configuradas en JPA y SQL con cascada (`ON DELETE CASCADE` en SQL, `CascadeType.ALL` en JPA). | `Mascota.java:47`, `Usuario.java:45` | VERIFICADO |
| **Protección contra solapamiento** | El frontend filtra horas ocupadas vía `/api/reservas/ocupadas`. **Sin embargo, en el backend no existe constraint UNIQUE `(fecha, hora)` en la tabla `reservas`.** | `Reserva.java:28-33` | RIESGO DETECTADO (Race condition posible en reservas simultáneas) |
| **Zonas Horarias** | `LocalDate` y `LocalTime` sin zona horaria explícita (`OffsetDateTime`/`ZonedDateTime`). Se asume hora local Colombia (GMT-5). | `Reserva.java:29-32`, `reservar.js:86` | INFERIDO / RIESGO (Si el servidor corre en UTC, las comparaciones de fecha podrían desfasarse) |
| **Soft Delete** | `Usuario` posee campo `estado=false`. No obstante, `Mascota`, `Servicio` y `Reserva` se eliminan de forma física (`DELETE`) o se cancelan cambiando el texto del estado. | `Usuario.java:37`, `ReservaService.java:209` | VERIFICADO |
| **Auditoría de auditoría** | No existen campos `created_at`, `updated_at`, `created_by` ni `@EntityListeners(AuditingEntityListener.class)`. | Todas las entidades | NO ENCONTRADO |
