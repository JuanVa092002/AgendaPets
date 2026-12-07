# AgendaPets — Fase 13: Insumos de Producto y UX para Video (Remotion + ElevenLabs)

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Identificar qué pantallas, flujos y afirmaciones verificables deben ser capturadas y comunicadas en el futuro video promocional de producto.

---

## 1. Ranking de Momentos de Producto para Narrativa Audiovisual

| Momento del Producto | ¿Existe en Código? | ¿Es Visualmente Atractivo? | Valor de Comunicación | Evidencia en Repositorio |
|---|:---:|:---:|:---:|---|
| **1. Hook / Problema** | ✅ Sí | ⭐⭐⭐ Alta | Alto: muestra el desorden de pedir citas por WhatsApp y la propuesta de reserva en segundos. | `index.html:41-51` (*"sin estrés ni llamadas interminables"*) |
| **2. Acción Principal (Wizard)** | ✅ Sí | ⭐⭐⭐⭐⭐ Muy Alta | Máximo: el selector de servicios con precios en COP y duraciones calculadas es sumamente interactivo. | `reservar.html:35-50`, `js/reservar.js:40-50` |
| **3. Selección de Horarios (Calendario)** | ✅ Sí | ⭐⭐⭐⭐⭐ Muy Alta | Máximo: mini-calendario mensual y franjas horarias con slots bloqueados en tiempo real. | `reservar.html:70-98`, `js/reservar.js:52-98` |
| **4. Momento de Valor (Confirmación)** | ✅ Sí | ⭐⭐⭐⭐ Alta | Muy Alto: modal fluido de creación de cuenta que guarda la cita sin perder la selección previa. | `auth.js:155-201`, `reservar.js:190-231` |
| **5. Prueba / Confianza ("Mis Citas")** | ✅ Sí | ⭐⭐⭐⭐ Alta | Alto: tarjetas de cita con badge de estado (`CONFIRMADA`), mascota y opción de cancelar con un clic. | `citas-usuario.html`, `js/citas.js:115-205` |
| **6. Panel de Negocio (Admin)** | ✅ Sí (Servicios) | ⭐⭐⭐ Media-Alta | Alto: el dueño del local actualiza tarifas y tratamientos en vivo. | `VAdmin/mis-servicios.html`, `admin.js` |
| **7. CTA Final** | ✅ Sí | ⭐⭐⭐⭐ Alta | Alto: llamado claro a reservar la cita para la mascota en la URL oficial. | `index.html:53-56` |

---

## 2. Propuesta Estructural de la Narrativa Audiovisual

- **Protagonista sugerido:** "Carlos" (dueño de un Golden Retriever o Poodle) y "Huellitas" (peluquería canina).
- **El Problema:** Querer consentir a tu perro o gato con un baño y corte, pero tener que lidiar con llamadas que nadie contesta, mensajes de WhatsApp que demoran horas y falta de claridad en los precios.
- **La Transformación:** Con AgendaPets, Carlos entra desde su celular o computador, elige el paquete Spa o Baño Básico, ve los turnos libres del día, agenda en 3 clics y recibe confirmación inmediata.
- **Tono de voz (ElevenLabs):** Cálido, empático, moderno, profesional y dinámico (español latinoamericano / acento neutro o colombiano suave).

---

## 3. Propuesta de Secuencia de 7 Escenas para Remotion

```text
[Escena 1: El Dolor] (0-5s)
  Visual: Tomas rápidas de teléfonos sonando o mascotas esperando baño con desorden.
  Copy / Audio: "¿Cansado de esperar horas por una respuesta en WhatsApp para agendar la peluquería de tu perro?"

[Escena 2: Revelación de AgendaPets] (5-10s)
  Visual: Captura fluida del Hero de la landing page (index.html) con badges flotantes.
  Copy / Audio: "Llega AgendaPets: la forma más rápida y sin estrés de consentir a tu mejor amigo."

[Escena 3: Elección de Servicios] (10-18s)
  Visual: Navegación real en el Paso 1 de reservar.html: selección de "Baño Básico" y "Corte de Pelo", cálculo de $80.000 COP.
  Copy / Audio: "Elige entre baño, corte de uñas o spa completo, con precios y tiempos 100% transparentes."

[Escena 4: Registro de Mascota y Horario] (18-28s)
  Visual: Completar datos de la mascota ("Firulais") y hacer clic en el calendario interactivo sobre una hora libre (ej. 10:00 AM).
  Copy / Audio: "Ingresa los datos de tu peludo y escoge el horario que mejor te convenga en tiempo real."

[Escena 5: Confirmación Instantánea] (28-36s)
  Visual: Modal de autenticación seguro, guardado de cita y SweetAlert de confirmación exitosa.
  Copy / Audio: "Crea tu cuenta en un segundo y listo: tu turno queda confirmado de inmediato en el sistema."

[Escena 6: Control Total en 'Mis Citas'] (36-45s)
  Visual: Pantalla de citas-usuario.html mostrando la tarjeta activa, y demostración de reprogramación o cancelación fácil.
  Copy / Audio: "¿Cambio de planes? Reprograma o cancela desde tu cuenta con total libertad."

[Escena 7: Llamado a la Acción (CTA)] (45-52s)
  Visual: Logotipo animado de AgendaPets + URL agenda-pets-pi.vercel.app + botón "Reserva ahora".
  Copy / Audio: "Agenda hoy mismo y dale a tu mascota el cuidado que se merece. AgendaPets."
```

---

## 4. Pantallas Reales que Conviene Grabar vs Funcionalidades que NO Deben Mostrarse

### ✅ Pantallas Recomendadas para Grabación:
1. `index.html` (Hero, badges de calificación 4.9/5, contador regresivo de promo).
2. `reservar.html` (Paso 1: selección de tarjetas de servicio; Paso 2: formulario de mascota; Paso 3: calendario mensual y selector mañana/tarde; Paso 4: resumen).
3. Modal `auth.js` ("Guarda tu cita").
4. `citas-usuario.html` (Tarjetas de citas activas con badges de estado y botones de acción).
5. `VAdmin/mis-servicios.html` (Demostración opcional B2B de creación de servicio con precio y duración).

### ❌ Lo que NO Debe Mostrarse ni Afirmarse en el Video:
- **NO mostrar pasarelas de pago online:** No inventar pantallas de tarjetas de crédito o checkout falso; no existe en código.
- **NO mostrar `VAdmin/dashboard.html`:** Las estadísticas y la tabla de clientes de esa pantalla son una maqueta estática cableada; grabarla daría una falsa impresión de funcionalidad.
- **NO prometer notificaciones por SMS o WhatsApp:** El backend no tiene integración con mensajería celular.
- **NO prometer sincronización con Google Calendar:** No existe en el sistema.
