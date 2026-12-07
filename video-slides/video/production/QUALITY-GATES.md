# AgendaPets — Quality Gates de producción

**Regla de proceso:** no se pasa al gate siguiente sin revisión explícita.  
**Congelado en todas las fases:** audio, MP3, voz, ElevenLabs, guion, claims, orden de escenas, `timings.ts`, duración de 2550 frames, composiciones, rutas de audio, subtítulos accesibles, render final, deploy y publicación.

## Matriz de fases y entregables

| Fase | Objetivo | Entregable | Gate |
|---|---|---|---|
| 0 — Auditoría y congelación | Confirmar restricciones, fuente de verdad y activos | Inventario de restricciones y assets | Gate 0 |
| 1 — Dirección creativa | Definir idea, tono y arco único | `CREATIVE-BRIEF.md` | Gate 0 |
| 2 — Storyboard | Convertir frase en acción visual por escena | `STORYBOARD.md` | Gate 1 |
| 3 — Diseño visual y prototipos | Probar gramática visual en E1/E4/E8/E11 | Art direction + prototipos sin audio | Gate 2 |
| 4 — Producción de escenas | Extender sistema a escenas restantes | Componentes y escenas | Gate 3 |
| 5 — Edición visual | Afinar entradas, pausas y transiciones | Pase visual 16:9 / 9:16 | Gate 4 |
| 6 — Control de calidad | Validar lectura, layout y restricciones | Checklist de QC / typecheck | Aprobación humana |

## Gate 0 — Concepto

### Preguntas

- [ ] ¿La idea central se entiende en una frase?
- [ ] ¿La película describe una transformación, no una lista de pantallas?
- [ ] ¿Existe un lenguaje visual único?
- [ ] ¿Las escenas sirven al argumento “fricción → claridad → control → confianza”?
- [ ] ¿Los claims y activos que no pueden usarse están identificados?
- [ ] ¿El audio y timeline están explícitamente congelados?

### Bloqueadores

- No existe una transformación clara.
- El material de referencia se usa como evidencia de claims no aprobados.
- El tratamiento depende de animaciones decorativas.
- Se propone intervenir código antes de aprobar el storyboard.

### Evidencia requerida

- `CREATIVE-BRIEF.md` aprobado.
- Decisiones de claims y uso de screenshots registradas.

## Gate 1 — Storyboard

### Preguntas

- [ ] ¿Cada escena tiene una acción de producto?
- [ ] ¿Cada escena tiene entrada, desarrollo, lectura y salida?
- [ ] ¿La interfaz es protagonista y no fondo para overlays?
- [ ] ¿Las transiciones tienen causa espacial, de estado, color o dato?
- [ ] ¿16:9 y 9:16 fueron diseñados desde el inicio?
- [ ] ¿E1, E4, E8 y E11 prueban apertura, producto, administración y cierre?
- [ ] ¿Los riesgos visuales están explícitos?

### Bloqueadores

- “Aparece una card” es la descripción principal de una escena.
- Se repite en pantalla la misma frase de voz sin demostrar acción.
- E6/E7 se diseñan como screenshots aislados.
- E8 conserva un panel estático sin segundo beat.
- E10 no delimita con claridad lo futuro.

### Evidencia requerida

- `STORYBOARD.md` aprobado.
- Lista de escenas prioritarias y prototipo aprobada.

## Gate 2 — Visual development

### Preguntas

- [ ] ¿La interfaz parece un producto web real, con acciones plausibles?
- [ ] ¿Reserva y administración pertenecen a la misma gramática?
- [ ] ¿El sistema usa el sage como señal funcional y no como decoración dominante?
- [ ] ¿Fondo, superficie, borde y sombra se distinguen?
- [ ] ¿Tipografía y densidad son legibles?
- [ ] ¿La UI conserva precios y datos consistentes?
- [ ] ¿No se usan emojis como iconografía principal?
- [ ] ¿Los screenshots con claims no aprobados permanecen fuera de plano?

### Bloqueadores

- Una pantalla parece un dashboard genérico o una landing intercambiable.
- Hay más de un foco primario.
- El producto está cubierto por labels/globos.
- El vertical depende de escala para caber.
- Una interfaz inventa funciones o datos no demostrados.

### Evidencia requerida

- `ART-DIRECTION.md` aprobado.
- Prototipos estáticos/motion de E1, E4, E8 y E11 en ambos formatos.

## Gate 3 — Motion

### Preguntas

- [ ] ¿Cada movimiento pertenece a reveal, focus, selection, confirmation, transition, organization o comparison?
- [ ] ¿El ritmo tiene pausas intencionales?
- [ ] ¿No hay más de una acción dominante simultánea?
- [ ] ¿La selección deja estado nuevo?
- [ ] ¿La confirmación ocurre después de la acción?
- [ ] ¿La cámara no hace zoom/pan decorativo?
- [ ] ¿Las transiciones conectan dos estados de producto?
- [ ] ¿No hay rebotes, glitches, parallax ni rotaciones gratuitas?

### Bloqueadores

- El movimiento existe solo para hacer “más dinámico” el plano.
- Un cursor se mueve sin que la UI responda.
- La transición borra continuidad espacial.
- El producto se vuelve ilegible por movimiento.

### Evidencia requerida

- `MOTION-DIRECTION.md` aprobado.
- Revisión sin audio de prototipos E1/E4/E8/E11.

## Gate 4 — Final visual

### Preguntas de toda la película

- [ ] ¿Se entiende sin audio?
- [ ] ¿Funciona en 16:9?
- [ ] ¿Funciona en 9:16?
- [ ] ¿No hay overflow, texto cortado ni control ilegible?
- [ ] ¿No hay frames vacíos accidentales?
- [ ] ¿No hay contradicciones visuales entre precio, duración, mascota, fecha y acciones?
- [ ] ¿No se introdujeron claims prohibidos?
- [ ] ¿E10 marca con claridad “Próximamente”?
- [ ] ¿E1 engancha y E11 deja marca/beneficio/producto?
- [ ] ¿La película parece dirigida, no ensamblada?

### Validación técnica permitida

```text
npm run typecheck
npm start
Revisión de Remotion Studio en AgendaPetsLaunch16x9 y AgendaPetsLaunch9x16
Preview visual temporal sin audio
Revisión de frames/secuencias
```

### Prohibiciones de Gate 4

```text
No render MP4 final.
No modificación de audio, MP3, voz o subtitles accesibles.
No deploy, publicación, ElevenLabs ni cambios de producto web.
```

## Matriz de rechazo rápido

| Señal | Acción |
|---|---|
| El plano parece una slide | Volver a storyboard; definir sujeto y acción |
| La UI parece genérica | Volver a art direction; reforzar gramática de producto |
| El vertical se siente comprimido | Replantear composición vertical; no reducir fuente |
| E8 se siente estática | Diseñar beat de edición/guardado antes de seguir |
| El caption tapa la acción | Ajustar safe zone/composición, no guion |
| Aparece claim no permitido | Retirar visual/copy de inmediato |
| Una transición no tiene causa | Reescribir puente de estado en storyboard |
| El primer o último plano no es memorable | Replantear E1/E11 antes de producir el resto |

## Registro obligatorio antes de producción

Antes de modificar una escena se debe registrar:

1. Escena y objetivo narrativo.
2. Estado inicial y estado final.
3. Acción principal y punto de atención.
4. Diseño 16:9 y 9:16.
5. Riesgo visual y mitigación.
6. Qué datos están autorizados.
7. Qué permanece explícitamente fuera de plano.
