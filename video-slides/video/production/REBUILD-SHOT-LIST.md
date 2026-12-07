# AgendaPets — Rebuild Shot List E1–E11

**Fuente de sync:** `video/src/timings.ts`  
**FPS:** 30  
**Mascota:** Firulais  
**Uso:** cada beat debe poder rodarse como plano con causa y efecto. Los frames son **locales a la escena** salvo donde se indica el absoluto.

Leyenda de cámara: Hold · Push-in · Pan · Pull-back · Reduce.  
Ningún beat cuya acción sea solo fade/scale/translate/blur.

---

## E1 · 0–150 absoluto · 5.0 s · MP3 4.23 s

| Beat | Local | Abs | Acción funcional | Estado resultante | Cámara | 16:9 | 9:16 |
|---|---|---|---|---|---|---|---|
| 1.1 Campo | 0–18 | 0–18 | BrandMark existe como receptor, no como título de slide | `witness` | Hold | Marca pequeña, tercio superior centro | Marca en tercio superior |
| 1.2 Llegada | 18–70 | 18–70 | Mensaje «¿Tienen un cupo esta tarde?» **ocupa** el centro y **desplaza** la marca | Mensaje `unread`; marca `receded` | Push-in | Mensaje ~420 px | Mensaje 78% de ancho, no full-bleed |
| 1.3 Ocupación | 70–150 | 70–150 | El mensaje permanece. No llega un segundo aún | Centro óptico = solicitud | Hold | Aire alrededor | Aire inferior grande |

**Handoff a E2:** el mismo mensaje, misma posición relativa.

---

## E2 · 150–465 · 10.5 s · MP3 9.82 s

| Beat | Local | Abs | Acción funcional | Estado resultante | Cámara | 16:9 | 9:16 |
|---|---|---|---|---|---|---|---|
| 2.1 Hereda | 0–24 | 150–174 | Mensaje de E1 sigue | Thread `loose` | Hold | Continuidad | Continuidad |
| 2.2 Precio | 24–90 | 174–240 | «¿Cuánto sale el baño?» **entra** y **empuja** al primero | Thread `crowded` | Pan corto al nuevo | Desalineado, no grid | Apilado con offset |
| 2.3 Firulais | 90–160 | 240–310 | «¿A qué hora pueden atender a Firulais?» entra | Tres fragmentos vivos | Pan | Jerarquía: el de Firulais gana peso | El de Firulais más bajo, más cerca de la agenda |
| 2.4 Agenda | 140–210 | 290–360 | Aparece **una** fila: 09:00 Cupo sin confirmar | Schedule `unconfirmed` | Pan hacia la fila | Derecha | Debajo |
| 2.5 Intento | 200–315 | 350–465 | Líneas desde mensajes **buscan** 09:00 y **no enganchan** | Connections `broken` | Hold en el fallo | Líneas incompletas | Líneas verticales cortadas |

---

## E3 · 465–645 · 6.0 s · MP3 4.65 s · hold ~1.3 s

| Beat | Local | Abs | Acción funcional | Estado resultante | Cámara | 16:9 | 9:16 |
|---|---|---|---|---|---|---|---|
| 3.1 Expansión | 0–50 | 465–515 | 10:00 Superpuesto, 11:30 Sin respuesta, 15:00 Cancelación verbal **se añaden** como filas reales | Agenda fragmentada | Hold | Columna corta | Columna |
| 3.2 Colisiones | 40–110 | 505–575 | Cada mensaje **colisiona** con una fila. FocusRing en 10:00 **no cierra** | Connections `colliding` → `broken` | Acercamiento a 10:00 | Anillo incompleto | Igual, más cerca |
| 3.3 Freeze | 110–180 | 575–645 | El hilo **deja de recibir**. Nada nuevo llega | Thread `freezing` | Hold | Inercia | Inercia |

**Handoff a E4:** freeze congelado, 10:00 como el hueco que importará.

---

## E4 · 645–870 · 7.5 s · MP3 6.61 s

| Beat | Local | Abs | Acción funcional | Estado resultante | Cámara | 16:9 | 9:16 |
|---|---|---|---|---|---|---|---|
| 4.1 Consumo | 0–30 | 645–675 | Fragmentos residuales se marcan `extracted` (dejan de ser correo) | Caos se apaga | Push-in | Campo se aclara | Campo se aclara |
| 4.2 Campo mascota | 30–80 | 675–725 | «Firulais» **se escribe** en IntentEntity | Campo Mascota completo | Acercamiento al campo | Ficha centrada | Campos apilados |
| 4.3 Campo servicio | 80–130 | 725–775 | Baño Básico + Corte de Pelo + 1 h 45 **se escriben** | Servicio nominado | Hold | — | — |
| 4.4 Preferencia | 130–180 | 775–825 | «Esta tarde» **se escribe** | Intent `complete` | Hold | — | — |
| 4.5 Lock | 180–225 | 825–870 | Ficha bloqueada. Residuos fuera de plano | Listo para cotizar | Hold | — | — |

---

## E5 · 870–1140 · 9.0 s · MP3 5.41 s · hold ~3.6 s

| Beat | Local | Abs | Acción funcional | Estado resultante | Cámara | 16:9 | 9:16 |
|---|---|---|---|---|---|---|---|
| 5.1 Estructura | 0–40 | 870–910 | Paso Servicios y dos cards **idle** aparecen porque hay intención | Summary $0 | Hold | Cards + summary | Cards + summary abajo |
| 5.2 Select baño | 40–100 | 910–970 | **Select** Baño Básico | Card `selected`. Total $65.000 | Acercamiento | Check visible | Check visible |
| 5.3 Select corte | 100–160 | 970–1030 | **Select** Corte de Pelo | Total **recalcula** $110.000 / 1 h 45 | Pan al total | Total cambia de número | Total debajo |
| 5.4 Ready | 160–200 | 1030–1070 | Continuar `ready` | Pedido cotizado | Hold | Botón sage | Botón sage |
| 5.5 Hold | 200–270 | 1070–1140 | Ninguna acción nueva. El total se lee | Estabilidad | Hold | — | — |

---

## E6 · 1140–1410 · 9.0 s · MP3 6.24 s · hold ~2.8 s

| Beat | Local | Abs | Acción funcional | Estado resultante | Cámara | 16:9 | 9:16 |
|---|---|---|---|---|---|---|---|
| 6.1 Ficha | 0–70 | 1140–1210 | Campos Firulais / Golden Retriever / Grande / nota secador **se llenan** | Pet registrado | Hold | Izquierda | Arriba |
| 6.2 Horas | 50–120 | 1190–1260 | Tira: ocupados vs 10:00, 12:00, 16:30 libres | Slots `blocked` / `free` | Pan a horas | Tira horizontal | Tira vertical |
| 6.3 Select 10:00 | 120–180 | 1260–1320 | Preferencia esta tarde **elige 10:00** | Slot `selected`. Miércoles 10:00 | Acercamiento | 10:00 sage | 10:00 sage |
| 6.4 Hold | 180–270 | 1320–1410 | 10:00 permanece. Otros libres visibles | Turno anclado | Hold | — | — |

---

## E7 · 1410–1650 · 8.0 s · MP3 6.30 s · hold ~1.7 s

| Beat | Local | Abs | Acción funcional | Estado resultante | Cámara | 16:9 | 9:16 |
|---|---|---|---|---|---|---|---|
| 7.1 Resumen | 0–50 | 1410–1460 | Resumen: Firulais · servicios · Mié 10:00 · $110.000. Confirmar `ready` | Booking `ready` | Hold | Bloque único | Bloque único |
| 7.2 Click | 50–90 | 1460–1500 | **Confirmar** | `confirming` | Acercamiento al botón | — | — |
| 7.3 Insert | 90–160 | 1500–1570 | Fila **entra** en Mis citas. SuccessMark. Reprogramar / Cancelar como labels del objeto | `confirmed` | Pull-back | Lista | Fila debajo |
| 7.4 Hold | 160–240 | 1570–1650 | Fila estable | Objeto heredable por E9 | Hold | — | — |

---

## E8 · 1650–1920 · 9.0 s · MP3 5.46 s · hold ~3.5 s

| Beat | Local | Abs | Acción funcional | Estado resultante | Cámara | 16:9 | 9:16 |
|---|---|---|---|---|---|---|---|
| 8.1 Catálogo | 0–70 | 1650–1720 | Dos filas visibles. Editor cerrado | Catalog `idle` | Hold | Lista | Lista |
| 8.2 Select | 70–110 | 1720–1760 | **Select** Baño Básico | Row `focused` | Acercamiento a la fila | — | — |
| 8.3 Editor | 110–170 | 1760–1820 | Panel **abre**. Focus en Precio $65.000 (sin cambiar cifra) | Panel `editing` | Acercamiento al campo | Editor derecha | Editor debajo |
| 8.4 Guardar | 170–210 | 1820–1860 | **Guardar** → `saving` → `saved` | Fila Guardado | Hold | Check | Check |
| 8.5 Hold | 210–270 | 1860–1920 | Catálogo estable. $65.000 intacto | Persistido | Pull-back | — | — |

---

## E9 · 1920–2130 · 7.0 s · MP3 6.43 s

| Beat | Local | Abs | Acción funcional | Estado resultante | Cámara | 16:9 | 9:16 |
|---|---|---|---|---|---|---|---|
| 9.1 Dos extremos de un objeto | 0–40 | 1920–1960 | Cita Confirmada visible. Celda 10:00 del DayBoard **vacía** | DayBoard `receiving` | Hold | Eje horizontal | Eje vertical |
| 9.2 Escritura | 40–130 | 1960–2050 | El dato **viaja** de la cita a la celda. 10:00 **recibe** Firulais · Baño+Corte · 1 h 45 | Celda `occupied` | Seguir el tránsito | Una conexión | El dato baja |
| 9.3 Lock | 130–210 | 2050–2130 | Celda se cierra. El cupo ya no está libre. Eso **es** menos espera y menos coordinación | Relación causal cerrada | Acercamiento a 10:00, hold | — | — |

**Prohibido en todos los beats:** dos tarjetas de copy «Cliente / Peluquería».

---

## E10 · 2130–2370 · 8.0 s · MP3 7.63 s

| Beat | Local | Abs | Acción funcional | Estado resultante | Cámara | 16:9 | 9:16 |
|---|---|---|---|---|---|---|---|
| 10.1 Hereda día | 0–40 | 2130–2170 | 10:00 ocupado. 12:00 y 16:30 libres. Catálogo estable | Operación parcial | Hold | Tablero objeto | Tablero |
| 10.2 Cierre de bucles | 40–140 | 2170–2270 | BrokenConnections **se completan o desaparecen**. Cero mensajes | Sin fricción residual | Pull-back | Silencio visual | Silencio |
| 10.3 Silencio operable | 140–240 | 2270–2370 | El día se lee de un vistazo. Ninguna feature futura entra | Wedge = este problema, resuelto | Hold | — | — |

**Prohibido:** badge, card o zona «Próximamente». Recordatorios, pagos, historial, IA no existen en el plano.

---

## E11 · 2370–2550 · 6.0 s · MP3 5.69 s

| Beat | Local | Abs | Acción funcional | Estado resultante | Cámara | 16:9 | 9:16 |
|---|---|---|---|---|---|---|---|
| 11.1 Reduce | 0–70 | 2370–2440 | DayBoard **se reduce**. El chip de reserva **permanece** | Interface `reducing` | Reduce | Chip sobre campo | Chip |
| 11.2 Mark | 50–120 | 2420–2490 | BrandMark recupera centro. Chip Firulais · Mié 10:00 · $110.000 queda como prueba | `signature` | Hold | Mark + chip | Mark + chip |
| 11.3 Hold | 120–180 | 2490–2550 | Sin CTA cápsula. Sin overlay de locución | Fin | Hold | Campo | Más aire |

---

## Continuidad de objetos (qué no se puede perder)

```text
Message «esta tarde»     E1 → E2 → extraído en E4
Nombre Firulais          E2 mensaje → E4 campo → E6 ficha → E7 fila → E9 celda → E11 chip
Baño + Corte             E4 → E5 select → E7 → E9
$110.000                 E5 recálculo → E7 → E11 chip
10:00                    E3 hueco → E6 select → E7 → E9 escritura → E10 → E11
$65.000 Baño             E5 → E8 editor (sin mutar)
```
