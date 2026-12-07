# AgendaPets — Rebuild Motion System

**Fase:** 1. Gramática de movimiento. Todo el motion futuro depende de `frame`.  
**Prohibido como base:** CSS `animation` / `transition` keyframes, rebotes, glitches, rotación gratuita, zoom lento como único gesto, entradas simultáneas, parallax decorativo, movimiento sin causa.

---

## 1. Principio

El movimiento **cambia un estado de producto**. Si se puede quitar el easing y la escena sigue sin sentido, el beat está mal.

Acompañamiento permitido (no sustituye la interacción):

- opacidad
- translate breve
- scale ≤ 1.04 y solo en push de cámara o select
- recorte de una línea de conexión

Acompañamiento **insuficiente** para llamar «interacción»: fade, scale, translate, blur, parallax, solos.

---

## 2. Easing

| Nombre | Curva | Uso |
|---|---|---|
| `filmOut` | cubic-bezier(0.22, 1, 0.36, 1) | Casi todo: llegadas, pan, pull-back |
| `snap` | cubic-bezier(0.2, 0.8, 0.2, 1) | Select, save, escritura de campo |
| `cut` | linear 1–2 frames | Freeze E3, lock de celda |

Spring en Remotion: `damping ≥ 20`, `stiffness ≤ 90`, `mass ≈ 0.85`, **overshootClamping true**. Cero bounce perceptible.

Duraciones típicas @ 30 fps:

| Gesto | Frames |
|---|---|
| Llegada de un mensaje | 18–28 |
| Select de card / slot | 8–14 |
| Recálculo de total | 6–10 |
| Apertura de editor | 16–24 |
| Escritura de un campo | 12–20 |
| Tránsito E9 (dato → celda) | 24–36 |
| Reduce E11 | 40–60 |
| Cámara pan / push | 16–28 |

---

## 3. Máquina de estados (la interacción real)

### MessageFragment

`entering → unread → attempting → failed | extracted`

- attempting: la línea busca una fila.
- failed: la línea se corta. El mensaje permanece.
- extracted: el texto dona un dato a IntentEntity y el fragmento se va.

### ScheduleFragment

`unconfirmed | overlapped | unanswered | verbal-cancel | empty | occupied | confirmed`

E3 usa los cuatro primeros. E9 escribe `empty → occupied`. E10 muestra `confirmed` en 10:00.

### IntentEntity

`empty → filling → complete`

Cada campo es una escritura, no un fade del bloque entero.

### ServiceCard

`idle → focused → selected → priced`

`priced` = el summary ya incluye esa línea. `calculating` es un estado breve del SummaryPanel, no de la card.

### SummaryPanel

`empty → calculating → totaled`

El número **cambia**. $0 → $65.000 → $110.000.

### AvailabilitySlot

`blocked | free → selected`

10:00 es el único `selected`. 12:00 y 16:30 se quedan `free`.

### BookingEntity

`ready → confirming → confirmed`

confirmed inserta fila en Mis citas.

### SaveState / EditServicePanel

`closed → open → editing → saving → saved`

El precio no muta. Mutá el estado.

### DayBoard cell

`empty → receiving → occupied`

E9 es esta máquina. Sin ella no hay escena.

### BrandMark

`witness → receded → signature`

---

## 4. Cámara virtual (determinista)

Objeto: `VirtualCamera { x, y, scale, frame }`.

| Disparo | Cuándo | Magnitud |
|---|---|---|
| Hold | Default | scale 1, x/y 0 |
| Push-in | Mensaje ocupa (E1); extracción (E4) | scale 1.00 → 1.04 |
| Pan | E2 hacia la fila; E6 hacia horas | ≤ 48 px 16:9 / ≤ 32 px 9:16 |
| Acercamiento al cambio | Select, 10:00, Guardar, celda E9 | reframe al objeto, no zoom de escena |
| Pull-back | Confirmada; Guardado; E10 silencio | scale 1.04 → 1.00 |
| Reduce | E11 | scale del tablero 1 → ~0.55–0.7 |

No hay Ken Burns. No hay cámara siempre viva. Un disparo por beat, máximo.

---

## 5. Gramática por modo

| Modo | Escenas | Cómo se mueve |
|---|---|---|
| Problema | E1–E3 | Irregular. Llegadas no simultáneas. Líneas incompletas. Colisiones. Freeze. |
| Organización | E4 | Separación. Los datos **salen** de los mensajes y **entran** a campos. |
| Producto | E5–E8 | Respuesta corta al input: select, recálculo, open, save. |
| Confirmación | E7, E9 | Impacto sutil + conexión. El objeto cambia de sitio o de estado. |
| Cierre | E10–E11 | Mínimo. Reduce. Hold. |

---

## 6. Simultaneidad

Máximo **un** protagonista entra o cambia por beat. Un segundo objeto puede reaccionar (summary, línea, botón) como **efecto** de esa causa. Tres cards que aparecen juntas = rechazo.

---

## 7. Holds post-VO

El hold no es freeze muerto. Es el estado **ya cambiado**, respirando:

- E5: total $110.000 y Continuar ready.
- E6: 10:00 selected.
- E7: fila Confirmada.
- E8: Guardado.

Micro-motion permitido en hold: ninguna, o un pulso de 1% en el SuccessMark. No looping.

---

## 8. 9:16

El motion **cambia de eje**, no de recorte:

- E2/E9 conexiones en Y, no en X.
- E8 editor translateY, no translateX.
- Cámara pan vertical cuando el sujeto está apilado.

---

## 9. Checklist del beat

1. ¿Cuál es el estado A?
2. ¿Cuál es la acción del usuario o del sistema?
3. ¿Cuál es el estado B?
4. ¿Se ve B sin leer un overlay?
5. ¿El easing se puede quitar y A→B sigue existiendo?

Si 5 es no, el beat es decoración y se elimina.
