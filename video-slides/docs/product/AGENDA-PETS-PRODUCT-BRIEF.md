# AgendaPets — Product Brief Estratégico

> **Documento:** `docs/product/AGENDA-PETS-PRODUCT-BRIEF.md`  
> **Perspectiva:** Founder, Product Strategist & Venture Partner  
> **Fecha:** Septiembre 2026 | **Versión:** 1.0

---

## 1. Definición del Producto

### En una sola frase
**AgendaPets es un sistema de reserva directa y autoservicio de turnos de peluquería canina y felina con disponibilidad en tiempo real.**

### En un párrafo
AgendaPets permite que el dueño de una mascota elija tratamientos específicos (baño, corte, spa), registre las particularidades de su animal y reserve un turno confirmado en segundos sin cruzar llamadas ni mensajes. Elimina la fricción de la coordinación manual y la incertidumbre de tarifas. El dueño de la mascota obtiene certeza y autonomía inmediata, mientras que la peluquería asegura su ocupación diaria sin interrumpir su trabajo operativo para atender el teléfono.

---

## 2. El Problema Real

### Qué ocurre hoy sin AgendaPets
Las peluquerías pequeñas que todavía operan mediante WhatsApp, llamadas o libretas de papel gestionan su agenda mientras bañan o cortan el pelo de animales en movimiento. 

- **Fricción para el dueño de mascota:** Debe esperar horas a que respondan un chat; no sabe qué horarios están realmente libres; desconoce el costo final acumulado antes de llegar; y si necesita reprogramar, debe reiniciar una conversación lenta y postergada.
- **Fricción para la peluquería:** Interrumpir el secado o corte de un perro para contestar el teléfono genera estrés animal, riesgo físico y retrasos operativos. Agendar en papel produce solapamientos de turnos, cancelaciones de último minuto sin reemplazo y tiempo muerto no monetizado.
- **Por qué WhatsApp y llamadas no resuelven el problema:** WhatsApp es un canal de mensajería asíncrono y desestructurado, no una base de datos con reglas de disponibilidad. No bloquea turnos automáticamente, no calcula subtotales en vivo ni permite que el cliente autogestione cambios sin intervención humana.

---

## 3. Usuario, Comprador y Champion

- **Usuario Primario:** El **dueño de mascota** (*pet parent* urbano). Es quien interactúa con la interfaz web para buscar horarios libres, registrar a su perro/gato y confirmar su cita.
- **Usuario Secundario:** El **peluquero / estilista canino**. Es quien atiende al animal siguiendo las notas ingresadas (temperamento, alergias, champú especial).
- **Comprador Potencial:** El **dueño o administrador de la peluquería canina local** ("Huellitas"). Es quien decide adoptar la herramienta para no perder clientes por falta de respuesta rápida.
- **Champion:** El **recepcionista o administrador del local**, agobiado por responder mensajes repetitivos de "¿qué horarios tienen libres hoy?" y conciliar cancelaciones manuales.

---

## 4. Jobs to be Done (JTBD)

1. **Dueño de Mascota:**  
   *Cuando* mi perro necesita baño y corte urgente este fin de semana,  
   *quiero* ver qué turnos libres existen ahora mismo y reservar en tres clics con precio claro,  
   *para* asegurar su atención sin esperar a que me contesten un chat.

2. **Peluquería Canina:**  
   *Cuando* un cliente quiere reservar mientras estamos atendiendo animales en mesa,  
   *quiero* que el sistema valide la disponibilidad y registre la cita de forma autónoma,  
   *para* no interrumpir la tijera ni perder dinero por desatención.

3. **Administrador del Negocio:**  
   *Cuando* un cliente tiene un imprevisto y no puede asistir,  
   *quiero* que cancele o cambie de horario directamente desde su cuenta,  
   *para* que ese cupo vuelva a quedar visible y disponible al instante para otro cliente.

---

## 5. Flujo Principal Real (Implementado y Verificado)

| Paso | Actor | Pantalla | Acción | Resultado Verificado | Evidencia en Código |
|---|---|---|---|---|---|
| **1. Entrada** | Cliente | `index.html` | Hace clic en *"Reservar ahora"*. | Accede al wizard de reserva de 4 pasos. | `index.html:53` |
| **2. Selección** | Cliente | `reservar.html` (Paso 1) | Selecciona uno o varios servicios (Baño, Corte, Uñas). | Suma acumulativa de precios y duración en COP. | `js/reservar.js:40-50` |
| **3. Mascota** | Cliente | `reservar.html` (Paso 2) | Ingresa nombre, especie, raza, tamaño y notas de cuidado. | Valida campos requeridos en memoria. | `js/reservar.js:29-32` |
| **4. Disponibilidad** | Cliente | `reservar.html` (Paso 3) | Elige fecha en mini-calendario y franja horaria libre. | Se bloquean domingos, fechas pasadas y horas ocupadas (`/api/reservas/ocupadas`). | `js/reservar.js:52-98` |
| **5. Autenticación** | Cliente | Modal dinámico (`auth.js`) | Ingresa credenciales o crea cuenta en 15 segundos. | Recibe JWT, sesión guardada, no pierde datos del wizard. | `js/auth.js:269-307` |
| **6. Confirmación** | Cliente | `reservar.html` (Paso 4) | Revisa resumen y presiona *"Confirmar cita"*. | Reserva persistida en PostgreSQL (`POST /api/reservas`) con estado `PENDIENTE`. | `js/reservar.js:213-231` |
| **7. Seguimiento** | Cliente | `citas-usuario.html` | Ingresa a "Mis citas". | Consulta tarjetas de citas activas con fecha, hora, mascota y valor total. | `js/citas.js:16-52` |
| **8. Gestión / Baja** | Cliente | `citas-usuario.html` | Presiona *"Cancelar"* o *"Reprogramar"*. | Cancelación (`PATCH .../estado` a `CANCELADA`) o edición de horario (`PUT /api/reservas/{id}`). | `js/citas.js:303-350`, `js/reservar.js:310-374` |

---

## 6. Propuesta de Valor

- **Frase de propuesta de valor:**  
  *"La cita perfecta para tu mascota, reservada en segundos y sin llamadas interminables."*
- **3 Beneficios Funcionales:**
  1. Disponibilidad horaria visible y actualizada en tiempo real.
  2. Cotización exacta y transparente antes de confirmar el turno.
  3. Autoservicio total de cancelación y reprogramación 24/7.
- **3 Beneficios Emocionales / Operativos:**
  1. **Cero ansiedad:** Saber con certeza día y hora sin depender de un visto en WhatsApp.
  2. **Tranquilidad en el cuidado:** Registro previo de advertencias y temperamento de la mascota.
  3. **Peluqueros enfocados:** Menos interrupciones de teléfono, más atención y seguridad para el animal.
- **Frase de Diferenciación:**  
  *"A diferencia de agendas genéricas de citas médicas o salones humanos, AgendaPets comprende el contexto de la mascota: su especie, tamaño y cuidados especiales condicionan el servicio."*

---

## 7. Diferencial Real (Evaluación Honesta)

- **Diferencial Demostrado Hoy:**  
  Especialización vertical directa en *pet grooming*: el wizard captura especie, tamaño (Pequeño, Mediano, Grande) y advertencias de comportamiento ("nervioso con secador", "alergia a champú"). La selección múltiple de servicios calcula totales en moneda local y los turnos ocupados protegen la identidad de otros dueños.
- **Diferencial Potencial (Roadmap):**  
  Historial clínico estético de la mascota acumulado por visitas, recordatorios preventivos de frecuencia de corte (cada 4 semanas) y fichas de comportamiento compartidas.
- **Commodity (Lo estándar):**  
  El calendario de fechas y horas y el inicio de sesión con correo y contraseña.

---

## 8. Estado Real del Producto

| Capacidad | Estado | Evidencia Directa | ¿Puede Mostrarse en Video? |
|---|---|---|:---:|
| **Catálogo de servicios dinámico** | VERIFICADO | `GET /api/servicios`, `js/api.js:115` | **SÍ** |
| **Precios y duración en COP** | VERIFICADO | `js/reservar.js:11-14` | **SÍ** |
| **Registro de datos de mascota** | VERIFICADO | `MascotaController.java:51`, `reservar.js:29` | **SÍ** |
| **Mini-calendario interactivo** | VERIFICADO | `reservar.js:52-82` | **SÍ** |
| **Bloqueo de horarios ocupados** | VERIFICADO | `GET /api/reservas/ocupadas`, `reservar.js:24` | **SÍ** |
| **Reserva persistida en base de datos**| VERIFICADO | `POST /api/reservas`, `ReservaService.java:48` | **SÍ** |
| **Panel cliente "Mis citas"** | VERIFICADO | `citas-usuario.html`, `js/citas.js:16` | **SÍ** |
| **Reprogramación de turno** | VERIFICADO | `PUT /api/reservas/{id}`, `reservar.js:310` | **SÍ** |
| **Cancelación autónoma** | VERIFICADO | `PATCH /api/reservas/{id}/estado`, `citas.js:336` | **SÍ** |
| **CRUD de servicios (Panel Admin)** | VERIFICADO | `VAdmin/mis-servicios.html`, `js/admin.js:18` | **SÍ** |
| **Historial estético de mascota** | PARCIAL | Datos en BD, sin vista histórica para cliente | **NO** |
| **Configuración negocio (`mi-info`)**| PARCIAL | Guarda en `localStorage`; no llama a la API | **CON CUIDADO** |
| **Dashboard analítico / métricas** | MAQUETA | `VAdmin/dashboard.html` tiene HTML estático | **NO** |
| **Pagos online (Pasarela)** | NO EXISTE | Sin código de Stripe/Wompi/MercadoPago | **NO** |
| **Recordatorios automáticos (Email/SMS)**| NO EXISTE | Sin emisor de correo en backend | **NO** |
| **App móvil nativa (iOS/Android)** | NO EXISTE | Solo web responsiva | **NO** |
| **Inteligencia Artificial / Predicción**| NO EXISTE | Sin modelos ni integraciones de IA | **NO** |

---

## 9. Riesgos de Producto para Demostración

1. **Cold Start en Render Free Tier (60–90 segundos):**  
   - *Impacto:* **Degrada severamente la demo.** Si el evaluador entra tras 15 minutos de inactividad, la API arroja *"No se pudo conectar con el servidor"*.  
   - *Mitigación para video:* Calentar la API ejecutando `GET /api/health` 1 minuto antes de iniciar la captura de pantalla.
2. **Doble reserva concurrente (Race condition):**  
   - *Impacto:* **No afecta la demo.** En una sesión controlada de video individual no habrá colisión de milisegundos en el mismo slot.
3. **Dashboard de administrador maqueta (`dashboard.html`):**  
   - *Impacto:* **Bloquea la demo si se muestra.** Exhibir tarjetas fijas con nombres cableados ("Valentina Rios") evidenciaría que no está conectado. No debe filmarse.
4. **Promesa incumplida de "Aviso por correo" en landing:**  
   - *Impacto:* **Degrada la demo.** El hero menciona aviso por correo, pero el backend no envía emails. No debe destacarse en la narración.

---

## 10. Tesis de Producto

- **Si AgendaPets gana, ¿qué cambia para el dueño de mascota?**  
  Tener a su perro limpio y saludable deja de ser una tarea tediosa de coordinación telefónica; se convierte en una experiencia predecible, accesible a cualquier hora y con total transparencia en precios y horarios.
- **Si AgendaPets gana, ¿qué cambia para la peluquería canina?**  
  El negocio recupera entre 2 y 3 horas diarias de atención al teléfono, llena sus huecos de agenda automáticamente y profesionaliza la atención a sus clientes sin contratar recepcionistas adicionales.
- **¿Por qué este producto merece existir?**  
  Porque el sector del cuidado de mascotas se ha sofisticado profundamente en la demanda de los usuarios, pero las pequeñas peluquerías locales siguen atrapadas en herramientas informales que frenan su crecimiento y deterioran la experiencia del cliente.
