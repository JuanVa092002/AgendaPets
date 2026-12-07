# AGENDA PETS — CURRENT SYSTEM ARCHITECTURE

> **Diagramas de Arquitectura, Flujo de Datos y Fronteras del Sistema**

---

## 1. Diagrama de Relaciones de Entidades (ERD en PostgreSQL)

```mermaid
erDiagram
    USUARIO ||--o{ MASCOTA : posee
    USUARIO ||--o{ RESERVA : solicita
    RESERVA ||--|{ RESERVA_SERVICIO : contiene
    SERVICIO ||--|{ RESERVA_SERVICIO : asignado
    NEGOCIO_INFO ||--|| NEGOCIO_INFO : singleton

    USUARIO {
        bigint id PK
        varchar nombre
        varchar correo UK
        varchar contrasena
        varchar celular
        varchar rol
        boolean estado
    }

    MASCOTA {
        bigint id PK
        varchar nombre
        varchar tipo
        varchar raza
        varchar tamano
        text notas
        bigint usuario_id FK
    }

    SERVICIO {
        bigint id PK
        varchar nombre
        text descripcion
        numeric precio
        int duracion_minutos
        boolean activo
    }

    RESERVA {
        bigint id PK
        date fecha
        time hora
        varchar estado
        numeric precio_total
        bigint mascota_id FK
        bigint usuario_id FK
    }

    RESERVA_SERVICIO {
        bigint reserva_id PK,FK
        bigint servicio_id PK,FK
    }

    NEGOCIO_INFO {
        bigint id PK
        varchar nombre
        varchar direccion
        varchar telefono
        varchar correo
        text horarios_json
    }
```

---

## 2. Diagrama de Secuencia: Transición de Estado de Reserva (Borrador -> Confirmación)

```mermaid
sequenceDiagram
    autonumber
    actor Cliente as Cliente (Navegador)
    participant API as Spring Boot API (agendapets-api)
    participant Sec as SecurityFilter (JWT)
    participant Service as ReservaService
    participant DB as Neon PostgreSQL

    Note over Cliente,DB: Fase 1: Guardado de Borrador
    Cliente->>API: POST /api/reservas/borrador {mascotaId, servicioIds, fecha, hora}
    API->>Sec: Valida Token Bearer
    Sec-->>API: Usuario autenticado (email)
    API->>Service: guardarBorrador(dto)
    Service->>DB: INSERT INTO reservas (estado='BORRADOR', ...)
    DB-->>Service: Reserva creada (id=101)
    Service-->>API: ReservaResponseDTO
    API-->>Cliente: 201 Created {id: 101, estado: "BORRADOR"}

    Note over Cliente,DB: Fase 2: Confirmación con Snapshot Validado
    Cliente->>API: PUT /api/reservas/101/confirmar
    API->>Sec: Valida Token Bearer
    API->>Service: confirmarReserva(101)
    Service->>DB: SELECT * FROM reservas WHERE id = 101
    DB-->>Service: Reserva (estado='BORRADOR')
    Service->>Service: Verifica ownership (dueno == email JWT)
    Service->>DB: SELECT * FROM servicios WHERE id IN (...)
    DB-->>Service: Tarifas del catálogo
    Service->>Service: Calcula precioTotal con BigDecimal
    Service->>DB: UPDATE reservas SET estado='CONFIRMADA', precio_total=X WHERE id = 101
    DB-->>Service: Actualización exitosa
    Service-->>API: ReservaResponseDTO
    API-->>Cliente: 200 OK {id: 101, estado: "CONFIRMADA", precioTotal: X}
```

