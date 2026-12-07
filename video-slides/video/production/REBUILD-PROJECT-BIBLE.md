# AgendaPets — Rebuild Project Bible

**Fase:** 1 — Preproducción de la reconstrucción total  
**Estado:** Para aprobación humana. Sin código de escenas.  
**Timeline:** 85.0 s / 2550 frames / 30 fps  
**Mascota canónica:** Firulais. Bruno está descartado.

Documentos de esta fase:

```text
video/production/REBUILD-PROJECT-BIBLE.md      (este archivo)
video/production/REBUILD-SHOT-LIST.md
video/production/REBUILD-CONCEPT-FRAMES.md
video/production/REBUILD-DESIGN-SYSTEM.md
video/production/REBUILD-MOTION-SYSTEM.md
video/production/REBUILD-QUALITY-GATES.md
video/production/SOUND-DESIGN-PROPOSAL.md
```

---

## 1. Mandato

Reconstruir la película de producto desde cero dentro de Remotion. El visual actual (legacy, rediseño premium y prototipo E1/E4/E8/E11) queda descartado como base creativa. Se conserva como respaldo. No se borra ni se modifica hasta que el primer corte completo sea validado.

Concepto único:

```text
De conversaciones dispersas a reservas confirmadas.
```

Cadena visible, comprensible sin audio:

```text
MENSAJE → INTENCIÓN → SERVICIO → DISPONIBILIDAD → RESERVA → CONTROL
```

La interfaz no se presenta. Se construye como consecuencia de ordenar una necesidad real.

---

## 2. Congelado (inviolable en esta versión)

| Elemento | Valor |
|---|---|
| MP3 | Los 11 archivos existentes, nombres y hashes intactos |
| Voz | La voz actual. Sin ElevenLabs. Sin regenerar. Sin editar MP3 |
| Guion | `video/src/content/voiceover-es.ts` |
| Sync | `video/src/timings.ts` |
| Duración | 85.0 s / 2550 frames / 30 fps |
| Composiciones | `AgendaPetsLaunch16x9` 1920×1080 · `AgendaPetsLaunch9x16` 1080×1920 |
| Logo | `video/public/assets/logo.png` |
| Captions accesibles | SRT/VTT y `captions-es.ts` — contenido sin reescritura creativa |
| Render / deploy | Prohibidos |

### Datos de producto canónicos

| Campo | Valor |
|---|---|
| Mascota | Firulais |
| Raza / talla | Golden Retriever · Grande |
| Nota | Le asusta el secador |
| Servicio 1 | Baño Básico · 45 min · $65.000 |
| Servicio 2 | Corte de Pelo · 60 min · $45.000 |
| Total | $110.000 · 1 h 45 min |
| Slot | Miércoles · 10:00 |
| Ocupados (contexto de fricción) | 09:00, 11:30, 15:00 |
| Disponibles (producto) | 10:00, 12:00, 16:30 |

### Claims prohibidos en el plano

Pagos en línea, recordatorios WhatsApp/SMS/email como capacidad actual, app nativa, IA, dashboard analítico, métricas inventadas, historial clínico veterinario. E10 no mostrará una pantalla ni una tarjeta de «Próximamente». El SRT de E10 puede transcribir la locución; eso no autoriza un plano de features futuras.

### Recorte 45–70 s

Queda documentado como edición futura. Exigiría nuevo guion, nueva voz, nuevo timing y nueva aprobación. Esta versión trabaja los 85 s.

---

## 3. Qué se abandona

- Fondo beige plano con tarjeta blanca centrada.
- Caption inferior repetido (cápsula negra con `captionText`).
- Screenshot completo como plano.
- Zoom lento como animación principal.
- Fade / scale / translate / blur / parallax presentados como «interacción».
- Dashboard flotante, split de dos tarjetas, plantilla SaaS.
- Bruno, cualquier métrica inventada, cualquier feature no existente.
- Borrar legacy antes de validar el primer corte.

El texto on-screen solo aparece si:

1. establece una idea que el plano aún no demuestra; o
2. identifica un estado (Confirmada, Guardado, disponible); o
3. muestra un dato funcional (nombre de servicio, precio, hora, nombre de mascota).

No se repite en overlay la locución.

---

## 4. Idea, audiencia, tono

**Audiencia principal:** dueño o administrador de una peluquería pequeña.  
**Audiencia secundaria:** dueño de mascota que necesita precio y horario sin esperar una respuesta.  
**Tono:** preciso, sereno, material, humano. Craft alto. Cero plantilla.  
**Energía:** irregular en la fricción; alineada en el producto; mínima en el cierre.

---

## 5. Arco en siete actos sobre once escenas

Los actos son dirección. Las escenas son sync de MP3.

| Acto | Escenas | Ventana | Transformación del acto |
|---|---|---|---|
| 1 Fricción | E1–E2 | 0–465 | Llegan solicitudes. La marca no es una diapositiva: es el lugar donde cae el primer mensaje. |
| 2 Desorden | E2–E3 | 150–645 | Los mensajes intentan anclarse a una agenda y fallan. |
| 3 Intención | E4 | 645–870 | Los fragmentos se extraen a una ficha: Firulais + Baño + Corte + esta tarde. |
| 4 Reserva | E5–E7 | 870–1650 | La ficha provoca selección, horario y confirmación. |
| 5 Control | E8 | 1650–1920 | El negocio edita y guarda el catálogo que acaba de cotizar el cliente. |
| 6 Consecuencia | E9–E10 | 1920–2370 | La reserva confirmada ocupa el día operativo. El sistema queda en silencio útil. |
| 7 Firma | E11 | 2370–2550 | Logo + reserva confirmada. |

Holds post-VO (el MP3 acaba antes que la escena). No son vacío: son consecuencia viva.

| Escena | Audio (s) | Escena (s) | Hold ≈ | Qué debe ocurrir en el hold |
|---|---|---|---|---|
| E5 | 5.41 | 9.0 | 3.6 s | Total $110.000 estable; Continuar listo |
| E6 | 6.24 | 9.0 | 2.8 s | 10:00 seleccionado; ficha de Firulais anclada |
| E7 | 6.30 | 8.0 | 1.7 s | Cita en Mis citas, estado Confirmada |
| E8 | 5.46 | 9.0 | 3.5 s | Catálogo con Guardado; precio intacto |

---

## 6. Personajes visuales (reutilizados, no pantallas)

| Entidad | Qué es | Estados |
|---|---|---|
| MessageFragment | Un mensaje real, no una card de feature | entering, unread, attempting, failed, extracted |
| ConversationThread | Relación espacial entre mensajes | loose, crowded, freezing |
| ScheduleFragment | Una fila de hora, no un calendario completo | unconfirmed, overlapped, unanswered, verbal-cancel, empty, occupied, confirmed |
| BrokenConnection | Intento de unir mensaje y hora | seeking, colliding, broken |
| IntentEntity | Ficha extraída: Firulais + servicios + preferencia | empty, filling, complete |
| ServiceCard | Baño Básico o Corte de Pelo | idle, focused, selected, priced, confirmed |
| SummaryPanel | Suma viva | empty, calculating, totaled |
| AvailabilitySlot | 10:00 / 12:00 / 16:30 | blocked, free, selected |
| BookingEntity | La reserva | empty, selecting, ready, confirming, confirmed |
| AdminCatalog | Dos servicios del negocio | idle, row-focused, updated |
| EditServicePanel | Precio o duración de Baño Básico | closed, open, editing, saving, saved |
| DayBoard | Agenda operativa del negocio | fragmented, receiving, occupied |
| BrandMark | Logo + nombre | witness, receded, signature |

La UI de producto se reconstruye con estos objetos. Ningún screenshot es el plano.

---

## 7. Cámara, capas, 9:16

**Cámara:** hold, push-in, paneo corto, acercamiento al cambio, pull-back, reducción. Nunca movimiento constante. Nunca zoom lento como único gesto.

**Capas:** background (campo), ambient (partículas de fricción / silencio), interface (objetos de producto), foreground (foco, cursor, marca de éxito).

**9:16:** layout editorial propio. Un protagonista por plano. Los objetos se apilan o se suceden; no se escala el 16:9. Safe zone superior 6–8 %, inferior 10–12 % (sin cápsula de caption). El texto funcional vive junto al objeto, no en una barra inferior global.

---

## 8. Tablas por escena

Regla de «interacción»: debe existir una **acción funcional** que cambie un estado (llegar, fallar, extraer, seleccionar, calcular, ocupar, guardar, escribir en el día). Fade, scale, translate, blur o parallax pueden acompañar. No pueden ser la interacción.

---

### E1 — Categoría y entrada de la fricción

| Campo | Decisión |
|---|---|
| Sync | `01-logo-category` · frames 0–150 · 5.0 s · MP3 4.23 s |
| Locución | AgendaPets es la plataforma de reservas para peluquerías de mascotas. |
| Objetivo narrativo | Presentar la categoría sin diapositiva de logo. Un problema real entra al mundo de la marca. |
| Protagonista visual | El primer `MessageFragment`: «¿Tienen un cupo esta tarde?» |
| Estado inicial | Campo marfil. BrandMark presente, pequeño, no hero. Ningún mensaje. |
| Interacción | El mensaje **llega y ocupa** el centro. El BrandMark cede jerarquía (deja de ser título; queda como receptor). No es un fade del logo: el mensaje **desplaza** el centro óptico. |
| Transformación | Vacío institucional → ocupación por una solicitud. |
| Consecuencia | E2 hereda ese mensaje ya anclado. La película ya no puede volver a ser un logo. |
| Cámara | Hold. Micro push-in cuando el mensaje ocupa. |
| Capas | BG campo. Ambient ninguna. Interface BrandMark. Foreground mensaje. |
| 16:9 | Mensaje centrado, ancho limitado (~420 px). Marca arriba, pequeña. |
| 9:16 | Marca en tercio superior. Mensaje debajo, no a todo el ancho. Aire inferior intencional. |
| Sonido | VO E1. Propuesta: un hit papel/mensaje al ocupar. Sin SFX hasta aprobar. |
| Criterio de aprobación | Si se quita el audio, se entiende «una solicitud entra a AgendaPets». Si el plano es un logo con slogan, falla. |
| Texto on-screen | Solo el cuerpo del mensaje. No overlay de la locución. |
| Si no hay causa-efecto | Eliminar el plano de logo. La escena no existe sin el mensaje. |

---

### E2 — Mensajes acumulados

| Campo | Decisión |
|---|---|
| Sync | `02-problem` · 150–465 · 10.5 s · MP3 9.82 s |
| Locución | En muchos negocios pequeños, cada cita todavía depende de una llamada, un mensaje o de que alguien tenga las manos libres para responder. |
| Objetivo narrativo | La coordinación manual es presión de varias solicitudes a la vez. |
| Protagonista visual | `ConversationThread` de tres fragmentos. |
| Estado inicial | El mensaje de E1 ya está. |
| Interacción | Llegan dos más, **con ritmo y posición distintos**: «¿Cuánto sale el baño?» y «¿A qué hora pueden atender a Firulais?». Cada uno **empuja** a los anteriores. Aparece un `ScheduleFragment` (09:00 Cupo sin confirmar). Los mensajes **intentan anclarse** a esa fila (líneas que buscan) y **no enganchan**. |
| Transformación | Un mensaje → hilo + agenda que no responde. |
| Consecuencia | E3 hereda hilo, agenda incompleta y conexiones rotas. |
| Cámara | Paneo corto entre el último mensaje y la fila 09:00. No tour. |
| Capas | BG. Ambient: líneas seeking. Interface: hilo + una sola fila. Foreground: el intento que falla. |
| 16:9 | Hilo a la izquierda (desalineado). Una fila de agenda a la derecha. Líneas incompletas entre ambos. |
| 9:16 | Hilo arriba (apilado, no centrado). Fila 09:00 abajo. Las líneas bajan y se cortan. |
| Sonido | VO E2. Tres ataques de llegada distintos. Un click fallido al no anclar. |
| Criterio de aprobación | Se siente presión. No parece un stack de cards de onboarding. Las líneas fallan de verdad. |
| Texto on-screen | Los tres mensajes y la etiqueta de fila «09:00 — Cupo sin confirmar». Nada más. |
| Si no hay causa-efecto | Si los tres textos solo aparecen, la escena se rediseña. |

---

### E3 — Conflicto cliente / peluquero

| Campo | Decisión |
|---|---|
| Sync | `03-insight` · 465–645 · 6.0 s · MP3 4.65 s |
| Locución | El cliente espera claridad. El peluquero necesita concentrarse en cuidar animales. |
| Objetivo narrativo | Dos necesidades. El mismo sistema roto. |
| Protagonista visual | `BrokenConnection` sobre una agenda de cuatro filas. |
| Estado inicial | Hilo + 09:00. |
| Interacción | Se revelan 10:00 Superpuesto, 11:30 Sin respuesta, 15:00 Cancelación verbal. Cada mensaje **colisiona** con una fila distinta y deja la línea rota. Un `FocusRing` intenta fijar 10:00 y **no cierra**. El hilo se congela (deja de llegar correo nuevo). |
| Transformación | Intentos activos → freeze. La agenda queda ilegible como operación. |
| Consecuencia | E4 puede extraer desde este freeze. Sin freeze no hay extracción. |
| Cámara | Acercamiento al fallo de 10:00. Hold en el freeze. |
| Capas | Ambient: colisiones. Interface: cuatro filas. Foreground: anillo que no cierra. |
| 16:9 | Agenda como columna corta, no app full-bleed. Hilo residual a un lado, ya inerte. |
| 9:16 | Agenda a ancho de columna. Hilo reducido arriba, congelado. |
| Sonido | VO E3. Tres microcolisiones. Un corte al freeze. |
| Criterio de aprobación | Se lee «no hay manera de cerrar esto a mano». No dos tarjetas «Cliente / Peluquería». |
| Texto on-screen | Solo las cuatro filas de hora + estado. Cero slogans de insight. |
| Si no hay causa-efecto | Un split de dos columnas decorativas se elimina. |

---

### E4 — Intención organizada

| Campo | Decisión |
|---|---|
| Sync | `04-product` · 645–870 · 7.5 s · MP3 6.61 s |
| Locución | AgendaPets convierte esa coordinación manual en una experiencia de reserva clara y organizada. |
| Objetivo narrativo | Los fragmentos se convierten en una intención de reserva. El producto aún no es una app completa. |
| Protagonista visual | `IntentEntity`. |
| Estado inicial | Freeze de E3: mensajes + filas rotas. |
| Interacción | Tres **extracciones** secuenciales (no un fade de card): 1) «Firulais» se desprende del tercer mensaje y llena el campo Mascota. 2) «baño» + necesidad de corte llenan Servicio. 3) «esta tarde» llena Preferencia. Las filas rotas y los mensajes residuales **salen del plano porque ya fueron consumidos**. La ficha queda: Mascota Firulais · Servicio Baño Básico + Corte de Pelo · Duración 1 h 45 min · Preferencia Esta tarde. |
| Transformación | Caos → intención completa y nominada. |
| Consecuencia | E5 recibe una ficha que **exige** elegir esos dos servicios. |
| Cámara | Push-in durante las extracciones. Hold al completar. |
| Capas | Ambient residual que se apaga. Interface: ficha. Foreground: campos que se escriben. |
| 16:9 | Ficha centrada, no a full width. Campos que se llenan de izquierda a derecha. |
| 9:16 | Ficha a columna. Campos apilados en el mismo orden. |
| Sonido | VO E4. Tres ticks de campo escrito. Un lock suave al completar. |
| Criterio de aprobación | Se ve el origen de cada dato. Si la ficha aparece ya llena, falla. |
| Texto on-screen | Labels de campo y valores extraídos. No «Preguntar → Elegir → Reservar» como overlay. |
| Si no hay causa-efecto | Una card de producto que simplemente entra se elimina. |

---

### E5 — Selección de servicios

| Campo | Decisión |
|---|---|
| Sync | `05-services` · 870–1140 · 9.0 s · MP3 5.41 s · **hold ~3.6 s** |
| Locución | El cliente descubre los servicios, conoce el precio y elige lo que necesita su mascota. |
| Objetivo narrativo | La intención se cotiza. |
| Protagonista visual | `ServiceCard` Baño Básico, luego Corte de Pelo, luego `SummaryPanel`. |
| Estado inicial | IntentEntity anclada. Estructura de flujo (paso Servicios) aparece **porque hay una intención**, no como intro de app. Dos cards idle: Baño Básico $65.000 / 45 min · Corte $45.000 / 60 min. Total $0. |
| Interacción | 1) Focus + **select** Baño Básico → card `selected`, summary suma $65.000. 2) **Select** Corte → selected, summary **recalcula** a $110.000 / 1 h 45. 3) Continuar pasa de inerte a `ready`. Hold: el total permanece legible. |
| Transformación | Intención → pedido con precio. |
| Consecuencia | E6 sabe qué se reserva y cuánto dura. |
| Cámara | Acercamiento a cada select. Ligero paneo al total. Hold en el hold post-VO. |
| Capas | Interface: dos cards + summary. Foreground: FocusRing y check de selección. |
| 16:9 | Cards a la izquierda. Summary a la derecha, vivo. Pasos visibles, Servicios activo. |
| 9:16 | Cards apiladas. Summary debajo. Paso activo «Servicios»; los demás, solo número. |
| Sonido | VO E5. Dos selects. Un tick de recálculo. Continuar ready. |
| Criterio de aprobación | El total cambia **después** de cada select. Screenshots de paso1_servicios prohibidos. |
| Texto on-screen | Nombres, duraciones, precios, Total. Estado Continuar. |
| Si no hay causa-efecto | Mostrar ambas cards ya seleccionadas se elimina. |

---

### E6 — Disponibilidad

| Campo | Decisión |
|---|---|
| Sync | `06-availability` · 1140–1410 · 9.0 s · MP3 6.24 s · **hold ~2.8 s** |
| Locución | Registra sus datos, consulta los horarios disponibles y elige un turno sin depender de una conversación. |
| Objetivo narrativo | «Esta tarde» se vuelve un cupo concreto. Firulais queda identificado. |
| Protagonista visual | `AvailabilitySlot` 10:00. |
| Estado inicial | Pedido $110.000. Paso Horario. Ficha compacta de Firulais (Golden Retriever, Grande, nota del secador) **se escribe** en campos, no aparece como screenshot. Slots: 09:00/11:30/15:00 ocupados; 10:00, 12:00, 16:30 libres. |
| Interacción | Preferencia «Esta tarde» **busca** entre libres y **selecciona 10:00**. 12:00 y 16:30 siguen libres. Ocupados no son clicables. Continuar permanece ready. Hold sobre 10:00 seleccionado. |
| Transformación | Preferencia vaga → Miércoles 10:00. |
| Consecuencia | E7 puede confirmar un instante preciso. |
| Cámara | Paneo de la ficha de Firulais hacia los slots. Acercamiento a 10:00. |
| Capas | Interface: ficha + tira de horas. Foreground: slot seleccionado. |
| 16:9 | Ficha izquierda. Horas en tira. 10:00 es el único foco. |
| 9:16 | Ficha arriba (compacta). Tira de horas debajo, vertical. |
| Sonido | VO E6. Escritura de campos. Select 10:00. |
| Criterio de aprobación | Se entiende por qué 10:00 y no otro. No calendario screenshot. |
| Texto on-screen | Firulais y datos. Horas. Estado ocupado/libre/seleccionado. |
| Si no hay causa-efecto | Un calendario que solo aparece se elimina. |

---

### E7 — Confirmación y Mis citas

| Campo | Decisión |
|---|---|
| Sync | `07-booking` · 1410–1650 · 8.0 s · MP3 6.30 s · **hold ~1.7 s** |
| Locución | La cita queda registrada y, si los planes cambian, puede reprogramar o cancelar desde Mis citas. |
| Objetivo narrativo | La reserva existe como objeto del cliente. |
| Protagonista visual | `BookingEntity`. |
| Estado inicial | Resumen: Firulais · Baño + Corte · Miércoles 10:00 · $110.000. Botón Confirmar `ready`. |
| Interacción | **Confirmar** → estado `confirming` → `confirmed` (botón y entidad). La reserva **se inserta** en Mis citas como fila con acciones Reprogramar / Cancelar visibles como capacidad del objeto (no se ejecutan). Hold: fila estable. |
| Transformación | Pedido listo → cita registrada. |
| Consecuencia | E9 heredará este objeto para escribirlo en el día del negocio. E8 usa el mismo catálogo de precios. |
| Cámara | Acercamiento al click. Pull-back cuando la fila existe. |
| Capas | Interface: resumen → lista. Foreground: SuccessMark. |
| 16:9 | Resumen, luego lista a la derecha o debajo en el mismo continuo. |
| 9:16 | Resumen, luego la fila entra debajo. |
| Sonido | VO E7. Confirm hit. Inserción de fila. |
| Criterio de aprobación | Hay un antes (botón) y un después (fila). Modal screenshot prohibido. |
| Texto on-screen | Confirmada. Firulais. 10:00. Reprogramar / Cancelar como labels del objeto. |
| Si no hay causa-efecto | Un check decorativo sin lista se elimina. |

---

### E8 — Control administrativo

| Campo | Decisión |
|---|---|
| Sync | `08-admin` · 1650–1920 · 9.0 s · MP3 5.46 s · **hold ~3.5 s** |
| Locución | Desde el panel administrativo, la peluquería mantiene sus servicios y precios actualizados. |
| Objetivo narrativo | El negocio controla el catálogo que el cliente acaba de pagar en atención. |
| Protagonista visual | Fila Baño Básico + `EditServicePanel`. |
| Estado inicial | Catálogo: Baño Básico $65.000 / 45 min · Corte $45.000 / 60 min. Editor cerrado. |
| Interacción | 1) **Select** fila Baño Básico. 2) Editor **abre** con duración y precio (valores reales, sin cambiar la cifra). 3) **Guardar** → `saving` → `saved`. La fila muestra Guardado. Precio permanece $65.000. Hold: catálogo estable. |
| Transformación | Catálogo idle → fila editada y persistida. |
| Consecuencia | E9 puede confiar en que el precio del día es el del catálogo. |
| Cámara | Acercamiento a la fila, luego al campo Precio, pull-back al Guardado. No dashboard completo todo el plano. |
| Capas | Interface: lista + editor. Foreground: SaveState. |
| 16:9 | Lista + editor que entra a la derecha. |
| 9:16 | Lista + editor que entra debajo. |
| Sonido | VO E8. Open editor. Save. Saved. |
| Criterio de aprobación | Tres beats leíbles. Precio no inventado. Sin métricas. |
| Texto on-screen | Mis servicios, campos, Guardar/Guardado, precios. |
| Si no hay causa-efecto | Un panel estático de admin se elimina. |

---

### E9 — La reserva actualiza la operación

| Campo | Decisión |
|---|---|
| Sync | `09-value` · 1920–2130 · 7.0 s · MP3 6.43 s |
| Locución | Para el cliente, menos espera. Para la peluquería, menos coordinación manual. |
| Objetivo narrativo | El valor no es un slogan dual. Es **un mismo hecho** visto en dos extremos de un objeto. |
| Protagonista visual | La `BookingEntity` confirmada de E7 **escribiendo** en el `DayBoard` del negocio. |
| Estado inicial | Izquierda o arriba: cita de Firulais Confirmada (cliente). Derecha o abajo: DayBoard con 10:00 **vacío / sin asignar**. No son dos tarjetas de copy. |
| Interacción | La reserva confirmada **emite una escritura**. La celda Miércoles 10:00 **recibe** Firulais · Baño Básico + Corte · 1 h 45. El DayBoard pasa `empty → occupied`. La espera del cliente termina **porque** el cupo del negocio ya no está libre. |
| Transformación | Cita del cliente → ocupación real del día. |
| Consecuencia | E10 hereda un día con 10:00 cerrado y el resto de libres intactos. |
| Cámara | Seguir el trayecto de escritura. Acercamiento a la celda 10:00 cuando recibe el dato. |
| Capas | Interface: booking + day board como un solo mecanismo. Foreground: el dato en tránsito. |
| 16:9 | Un eje horizontal: objeto de cita → celda 10:00. Una sola conexión. |
| 9:16 | Eje vertical: cita arriba, día abajo. El dato baja y ocupa. |
| Sonido | VO E9. Escritura. Lock de celda. |
| Criterio de aprobación | **Prohibido** split de dos paneles «Cliente / Peluquería» con frases. Si se quita el audio, se ve que 10:00 se llena **porque** la reserva existía. |
| Texto on-screen | Confirmada. 10:00. Firulais. Servicios. Cero overlay de la locución. |
| Si no hay causa-efecto | Dos value cards se eliminan. La escena se rediseña o no se rueda. |

---

### E10 — El sistema queda en un estado operable

| Campo | Decisión |
|---|---|
| Sync | `10-vision` · 2130–2370 · 8.0 s · MP3 7.63 s |
| Locución | AgendaPets empieza con un problema específico: hacer más simple la operación de los pequeños negocios de grooming. |
| Objetivo narrativo | El problema específico (coordinar la cita de grooming) está resuelto **en el producto**. La visión no se ilustra con features futuras. |
| Protagonista visual | `DayBoard` ya ocupado + ausencia de fragmentos. |
| Estado inicial | 10:00 = Firulais confirmado. 12:00 y 16:30 libres. Catálogo de E8 estable. |
| Interacción | Las `BrokenConnection` de E3 **se completan o se disuelven** (ya no buscan). Cero MessageFragment en el plano. El día queda legible de un vistazo. La consecuencia observable: **una operación cerrada para el cupo de las 10:00 y capacidad residual real**. No aparece recordatorio, pago, historial, IA ni badge Próximamente. |
| Transformación | Día que recibe escritura → día en silencio operativo. |
| Consecuencia | E11 puede reducir este objeto a firma. |
| Cámara | Pull-back lento y breve al tablero completo. Hold. |
| Capas | Ambient en silencio. Interface: day board + catálogo mínimo. Foreground: ninguno, a propósito. |
| 16:9 | Tablero de día como objeto único, no app full screen. |
| 9:16 | Tablero apilado. 10:00 sigue siendo el foco; libres más pequeños. |
| Sonido | VO E10. Un último lock. Luego casi nada. |
| Criterio de aprobación | Hay un **antes** (conexiones rotas en E3, celda vacía en E9) y un **después** (10:00 ocupado, sin mensajes). Una card «Próximamente» o un diagrama abstracto falla. El SRT puede decir recordatorios/pagos; el plano no los muestra. |
| Texto on-screen | Filas de hora y Firulais. Nada de visión. |
| Si no hay causa-efecto | Abstracción, wedge diagram o slide de roadmap se elimina. |

---

### E11 — Firma

| Campo | Decisión |
|---|---|
| Sync | `11-cta` · 2370–2550 · 6.0 s · MP3 5.69 s |
| Locución | AgendaPets. Menos tiempo coordinando citas. Más tiempo cuidando mascotas. |
| Objetivo narrativo | Cerrar con marca y con el objeto que el espectador ya cree. |
| Protagonista visual | BrandMark + chip de reserva confirmada (Firulais · Mié 10:00 · $110.000). |
| Estado inicial | DayBoard de E10, aún presente. |
| Interacción | El tablero **se reduce**. El chip de la reserva **permanece**. El logo **recupera** el centro óptico de E1, ahora con el chip como prueba, no como slogan. Sin botón cápsula. Sin «Organiza tu peluquería…» overlay. |
| Transformación | Sistema operable → firma. |
| Consecuencia | Fin. Continuidad E1↔E11. |
| Cámara | Reducción / pull-back. Hold final. |
| Capas | Interface reducida. Foreground: mark + chip. |
| 16:9 | Mark centrado. Chip debajo, pequeño. Mucho campo. |
| 9:16 | Mark en tercio medio-alto. Chip debajo. Más aire. |
| Sonido | VO E11. Casi sin SFX. Un air al reducir, opcional. |
| Criterio de aprobación | Se reconoce la misma película que E1. El chip prueba el producto. Cápsula negra genérica falla. |
| Texto on-screen | AgendaPets (marca). Chip funcional. No la locución. |
| Si no hay causa-efecto | Un logo solo, o un CTA de landing, se elimina. |

---

## 9. Continuidad entre escenas

```text
E1 mensaje «esta tarde»
 → E2 hilo + intento fallido a 09:00
 → E3 freeze y 10:00 que no cierra
 → E4 extrae Firulais + Baño + Corte + esta tarde
 → E5 selecciona y suma $110.000
 → E6 convierte esta tarde en Miércoles 10:00
 → E7 confirma e inserta en Mis citas
 → E8 persiste el catálogo $65.000
 → E9 esa cita escribe 10:00 en el día del negocio
 → E10 el día queda en silencio operable
 → E11 el chip de esa cita firma con el logo
```

Si se pierde un eslabón, la escena siguiente no puede «inventar» el dato: debe heredarlo.

---

## 10. Arquitectura Remotion (para Fase 2+, no ahora)

- Seguir `timings.ts`. No segundo timeline.
- Mover el visual actual a `video/src/legacy/` **solo después** del primer corte validado. Hasta entonces, no borrar ni reescribir legacy.
- Nuevos componentes de estado, `VirtualCamera`, tokens en `video/src/design/` cuando se autorice código.
- Audio: `Sequence` + `staticFile(scene.audioFile)` como hoy.
- Caption on-screen actual (`Caption.tsx` + `captionText`) no se usa en el nuevo lenguaje.

---

## 11. Fuera de alcance de esta fase

Código de escenas, prototipo Remotion, SFX en el render, MP4, deploy, ElevenLabs, recorte a 45–70 s, cambio de Firulais, cambio de precios o del slot.

---

## 12. Criterio de la fase

La Fase 1 se aprueba si un director puede rodar E1–E11 con estas tablas **sin** improvisar una slide, un screenshot o un split de value cards, y si cada escena declara una acción funcional con consecuencia heredable.
