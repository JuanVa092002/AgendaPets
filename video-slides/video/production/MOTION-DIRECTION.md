# AgendaPets — Dirección de motion

**Estado:** Propuesta de preproducción  
**Principio rector:** el movimiento debe explicar una transición de producto, no decorar una pantalla.

## Taxonomía permitida

| Tipo | Qué comunica | Ejemplo AgendaPets |
|---|---|---|
| Reveal | La estructura se vuelve legible | E4 revela pasos, catálogo y resumen |
| Focus | La atención se mueve sin cambiar de mundo | E8 pasa de tabla a fila de Baño Básico |
| Selection | Una decisión modifica un estado | E5 selecciona un servicio; E6 selecciona 10:00 |
| Confirmation | Una acción deja un resultado | E7 confirma la cita; E8 indica Guardado |
| Organization | Lo fragmentado se ordena | E2 comprime entradas; E4 las convierte en pasos |
| Comparison | Dos resultados se explican con el mismo objeto | E9 conecta la reserva con cliente y negocio |
| Transition | Un estado justifica el siguiente | E6 conserva header/progreso al cambiar Mascota → Horario |

No se permite un tipo de movimiento que no entre en esta taxonomía.

## Curva y velocidad

### Easing base

| Contexto | Curva | Duración de referencia |
|---|---|---|
| Entrada de superficie | Ease-out controlado | 12–18 frames |
| Entrada de contenido | Ease-out controlado | 8–12 frames |
| Selección | Cambio de estado + 4–6 frames de transición | 6–10 frames |
| Confirmación | Opacidad + escala máxima 1.02 | 10–14 frames |
| Cambio de vista dentro de misma superficie | Match cut / crossfade corto | 8–12 frames |
| Pausa de lectura | Sin movimiento | 18–45 frames según densidad |

Si se usa `spring`, el objetivo es una llegada limpia sin rebote:

```text
damping alto
stiffness medio
mass contenida
overshoot visual no perceptible
```

La curva puede cambiar por significado: una llamada en E2 puede entrar un poco más directa, pero la interfaz de reserva nunca debe rebotar.

## Stagger

- Máximo tres entradas consecutivas en una acción.
- Intervalo recomendado: 6–12 frames.
- El elemento de resultado entra al final del stagger.
- No introducir un segundo stagger mientras el primero todavía exige lectura.

Ejemplo E5:

1. Lista ya visible.
2. Baño Básico cambia a seleccionado.
3. Corte cambia a seleccionado.
4. Resumen refleja total.
5. Pausa.

No: seis filas saltando, un cursor entrando y una tarjeta de total escalando al mismo tiempo.

## Reglas de cámara virtual

1. La cámara tiene punto de vista estable y frontal.
2. No se usa zoom para convertir una pantalla estática en “dinámica”.
3. Un cambio de escala solo está justificado si aclara foco o continuidad:
   - producto emerge en E1/E4;
   - editor de precio en E8 recibe foco;
   - producto se reduce en E11.
4. No pan continuo de capturas.
5. No perspectiva de dispositivo ni rotación ornamental.
6. Los cambios de encuadre no pueden ocultar texto o controles importantes.

## Reglas de selección

Una selección debe tener tres señales, nunca más:

1. cambio de borde o relleno;
2. check/control activo;
3. consecuencia en resumen, paso o disponibilidad.

Aplicaciones:

- E5: servicio → resumen COP.
- E6: horario disponible → slot activo.
- E8: fila de catálogo → editor contextual.

No usar una explosión de partículas, cursor exagerado, rebote o cambio de color de toda la UI.

## Reglas de confirmación

- Confirmar por estado persistente, no por modal que desconecta el flujo.
- El check es pequeño y estable.
- El mensaje “Guardado” o “Confirmada” llega después de la acción, no antes.
- La confirmación se sostiene al menos 12 frames antes de salir o transformarse.

## Continuidad entre escenas

| Transición | Causa espacial |
|---|---|
| E1 → E2 | La superficie de producto se sustituye por el vacío que deja una agenda fragmentada |
| E2 → E3 | La presión de entradas se reparte entre dos sujetos afectados |
| E3 → E4 | El canal de coordinación se ordena en la barra de pasos |
| E4 → E5 | El primer paso visible se mantiene y se profundiza en el catálogo |
| E5 → E6 | Resumen/selección queda fijo mientras el contenido avanza a Mascota |
| E6 → E7 | Horario seleccionado aparece en resumen de confirmación |
| E7 → E8 | La cita ya creada demuestra el resultado que el negocio puede operar |
| E8 → E9 | Un catálogo controlado permite explicar el beneficio dual |
| E9 → E10 | La reserva compartida se abstrae a operación organizada |
| E10 → E11 | El sistema se reduce, no se corta, hacia la marca |

La transición puede ser corte si la causa se conserva por forma, color, posición o dato. No forzar morphs.

## Ritmo editorial

Cada escena debe contener:

1. **Entrada:** 8–18 frames para orientar espacio.
2. **Desarrollo:** una acción de producto.
3. **Punto de lectura:** pausa sin movimiento.
4. **Salida:** transferencia de estado o de foco a la siguiente escena.

Los silencios visuales de E5–E8 no se consideran defectos automáticamente. En producción se asignará cada hold a lectura de selección, calendario, resultado o catálogo; si un hold no tiene función, se elimina mediante re-edición visual, no mediante cambio de audio.

## 16:9 y 9:16

### 16:9

- Profundidad lateral: interfaz hero + un panel auxiliar.
- Cortes por continuidad de columnas: catálogo → resumen → editor.
- Mayor espacio negativo se usa para orientación, no para llenar con textos.

### 9:16

- Secuencia editorial de arriba abajo: contexto → superficie → acción.
- Cambios de estado mantienen el mismo ancho y coordenada de producto.
- Panels secundarios pasan debajo, nunca se reducen a una columna ilegible.
- La zona inferior queda libre para caption.

## Movimientos prohibidos

- Rebotes visibles y springs elásticos.
- Glitches, particles, flashes, neón o pulsos sin semántica.
- Parallax decorativo.
- Rotaciones de cards/dispositivos.
- Zoom in/out recurrente.
- Cursores que “actúan” sin actualizar estado de producto.
- Entradas simultáneas de más de tres elementos.
- Cambios de cámara para ocultar texto o compensar UI débil.
- Modales gigantes que interrumpen todo el viewport.

## Validación de motion por prototipo

### E1

- [ ] Marca cede protagonismo a producto.
- [ ] Ningún elemento rebota.
- [ ] La superficie llega antes de que el plano se sienta vacío.

### E4

- [ ] El reveal enseña una estructura antes de sus detalles.
- [ ] La selección deja un total/resultante legible.
- [ ] La pausa permite comprender que hay un flujo.

### E8

- [ ] Existe beat 1 (catálogo) y beat 2 (edición/guardado).
- [ ] El foco cambia sin zoom gratuito.
- [ ] “Guardado” sucede como consecuencia.

### E11

- [ ] Se reconoce el eco de E1.
- [ ] La interfaz se retira con intención.
- [ ] El último frame es estable y no parece una CTA de plantilla.
