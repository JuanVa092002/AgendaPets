# AgendaPets — Claims, Evidencia y Reglas de Demostración

> **Documento:** `docs/product/AGENDA-PETS-CLAIMS-AND-EVIDENCE.md`  
> **Objetivo:** Matriz de control de veracidad para guiones, demos, pitches y videos de producto.  
> **Fecha:** Septiembre 2026 | **Versión:** 1.0

---

## 1. Matriz de Claims y Evidencia Técnica

| Claim del Producto | Tipo | Estado Técnico | Evidencia en Código | ¿Permitido en Video? |
|---|:---:|:---:|---|:---:|
| **Reserva online de turnos de grooming** | Actual | VERIFICADO | `client/js/reservar.js:213`, `ReservaController.java:56` | **SÍ** |
| **Catálogo de servicios configurable** | Actual | VERIFICADO | `GET /api/servicios`, `ServicioController.java:21` | **SÍ** |
| **Precios visibles y transparentes en COP** | Actual | VERIFICADO | `client/js/reservar.js:11` (`es-CO`), `Servicio.java:31` | **SÍ** |
| **Duración estimada por servicio** | Actual | VERIFICADO | `Servicio.java:34`, `js/api.js:54-66` | **SÍ** |
| **Disponibilidad de horarios en tiempo real** | Actual | VERIFICADO | `GET /api/reservas/ocupadas`, `reservar.js:24` | **SÍ** |
| **Ficha de mascota (especie, tamaño, notas)** | Actual | VERIFICADO | `Mascota.java:23-44`, `reservar.js:29-32` | **SÍ** |
| **Autenticación segura JWT y cuentas cliente** | Actual | VERIFICADO | `SecurityConfig.java:25-82`, `JwtService.java:20` | **SÍ** |
| **Panel de usuario "Mis citas"** | Actual | VERIFICADO | `citas-usuario.html`, `js/citas.js:16-52` | **SÍ** |
| **Reprogramación autónoma de fecha/hora** | Actual | VERIFICADO | `PUT /api/reservas/{id}`, `reservar.js:310-374` | **SÍ** |
| **Cancelación autónoma de reservas** | Actual | VERIFICADO | `PATCH /api/reservas/{id}/estado`, `citas.js:303` | **SÍ** |
| **Administración de catálogo (Precios y CRUD)**| Actual | VERIFICADO | `VAdmin/mis-servicios.html`, `js/admin.js:18-54` | **SÍ** |
| **Edición de datos del local comercial** | Actual | PARCIAL | `js/mi-info.js:11` guarda solo en `localStorage` | **CON CUIDADO** |
| **Historial clínico / estético acumulado** | Futuro | PARCIAL | Datos guardados en BD; no hay vista de historial en cliente | **NO** |
| **Pagos online con tarjeta / pasarela** | Futuro | NO ENCONTRADO | Sin SDK ni endpoints de pago en el repositorio | **NO (PROHIBIDO)** |
| **Recordatorios automáticos por email/SMS** | Futuro | NO ENCONTRADO | Sin servicio de correo o mensajería en backend | **NO (PROHIBIDO)** |
| **Confirmación o avisos por WhatsApp** | Futuro | NO ENCONTRADO | Sin integración con Meta Cloud API / Twilio | **NO (PROHIBIDO)** |
| **Dashboard analítico con métricas en vivo** | Futuro | MAQUETA | `VAdmin/dashboard.html` es HTML estático cableado | **NO (PROHIBIDO)** |
| **Aplicación móvil nativa (iOS/Android)** | Futuro | NO ENCONTRADO | No hay app nativa ni PWA (solo web responsiva) | **NO (PROHIBIDO)** |
| **Inteligencia Artificial / Recomendación** | Futuro | NO ENCONTRADO | Sin modelos ni dependencias de IA en el código | **NO (PROHIBIDO)** |
| **Predicción de demanda o no-shows** | Futuro | NO ENCONTRADO | Sin algoritmos de Machine Learning | **NO (PROHIBIDO)** |
| **Escalabilidad a miles de peluquerías** | Visión | INFERIDO | Arquitectura monomarca actual ("Huellitas") | **CON CUIDADO** |
| **Métricas de volumen o clientes activos** | Ninguno | NO ENCONTRADO | Cifras de landing son copy de social proof simulado | **NO (PROHIBIDO)** |

---

## 2. Reglas de Comunicación para la Producción

### Claims Permitidos (Sin Matiz)
Son hechos verificados que pueden narrarse con total contundencia:
- "Reserva tu turno de peluquería canina en segundos."
- "Elige entre baño, corte de pelo, corte de uñas o spa con tarifas exactas."
- "Visualiza qué horarios están realmente libres en tiempo real."
- "Registra el tamaño y los cuidados especiales de tu mascota."
- "Reprograma o cancela tus citas desde tu perfil con un clic."

### Claims Permitidos con Cuidado (Requieren Contexto)
- **"El local gestiona sus servicios en vivo":** Sí, pero especificando que administra el catálogo de precios y tratamientos en `/VAdmin/mis-servicios.html`, sin mostrar el dashboard analítico.
- **"Funciona en tu teléfono":** Sí, pero aclarando que es a través del navegador web responsivo (`agenda-pets-pi.vercel.app`), nunca diciendo "descarga nuestra app".

### Claims Estrictamente Prohibidos
Bajo ninguna circunstancia deben incluirse en el guion, pantalla o locución:
- Prohibido afirmar que el usuario paga con tarjeta dentro de la app.
- Prohibido afirmar que el sistema envía recordatorios automáticos por correo, SMS o WhatsApp.
- Prohibido mostrar la vista `VAdmin/dashboard.html` fingiendo que calcula ingresos o citas del día.
- Prohibido citar métricas ficticias de negocio (ej. *"Más de 500 peluquerías usan AgendaPets"*).

### Claims Futuros (Solo si se titula explícitamente "Próximamente")
- Integración de pasarelas de pago digitales (Wompi / MercadoPago).
- Recordatorios automáticos 24 horas antes del turno por WhatsApp.
- Historial fotográfico del antes y después de cada corte.

---

## 3. Guía de Datos Sintéticos para Grabación de Demos

Para garantizar profesionalismo y proteger la privacidad durante la captura de pantallas:

| Campo | Valor Recomendado para Grabación | Valores que DEBEN Evitarse |
|---|---|---|
| **Nombre de Usuario Demo** | "Carlos Pérez" o "Juan Morales" | Nombres de los desarrolladores del repo o clientes reales |
| **Correo Demo** | `carlos.demo@agendapets.com` | Correos personales reales (`@hotmail`, `@gmail` privados) |
| **Nombre de Mascota** | "Firulais" (Golden Retriever) o "Milo" (Poodle) | Nombres extraños o inapropiados |
| **Tamaño de Mascota** | "Grande" o "Mediano" | Dejar el campo vacío |
| **Notas de Cuidado** | "Piel sensible, usar champú hipoalergénico" | Lenguaje informal o bromas |
| **Servicios a Seleccionar** | "Baño Básico" ($35.000) + "Corte de Pelo" ($45.000) | Servicios de prueba con valor $0 o nombres incoherentes |
| **URL Visible en Barra** | `https://agenda-pets-pi.vercel.app` | `localhost:5500`, puertos locales o IPs privadas |
| **Horario de Grabación** | Miércoles o Jueves a las 10:00 AM | Días domingos (aparecen deshabilitados por regla de negocio) |

---

## 4. Lista de Bloqueo Absoluto (Zero Tolerance)

```text
[BLOQUEADO]  "Paga tu cita online con cualquier tarjeta de crédito o débito."
[BLOQUEADO]  "Recibe notificaciones y recordatorios automáticos por WhatsApp."
[BLOQUEADO]  "Monitorea las estadísticas financieras de tu negocio en nuestro dashboard inteligente."
[BLOQUEADO]  "Descarga la aplicación oficial desde Google Play o App Store."
[BLOQUEADO]  "Nuestra inteligencia artificial predice los horarios de mayor afluencia."
[BLOQUEADO]  "Más de 280 peluquerías en Colombia ya confían en AgendaPets."
```
