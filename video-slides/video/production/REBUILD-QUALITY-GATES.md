# AgendaPets — Rebuild Quality Gates

**Proceso:** no se avanza de fase sin aprobación humana explícita.  
**Congelado siempre:** 11 MP3, voz, `voiceover-es.ts`, `timings.ts`, 85.0 s, 2550, 30 fps, composiciones, logo, Firulais, precios, duraciones, Miércoles 10:00, SRT/VTT, no ElevenLabs, no MP4, no deploy.

Este documento **sustituye el uso** de `QUALITY-GATES.md` para la reconstrucción. El archivo anterior queda como histórico del ciclo mockup.

---

## Mapa de fases (reconstrucción)

| Fase | Hacer | No hacer | Gate |
|---|---|---|---|
| 0 Auditoría | Entendida | Código | Hecho |
| **1 Preproducción** | Bible, shot list, tokens, motion, QC, SFX proposal, frames | Escenas | **Este entregable** |
| 2 Prototipo de lenguaje | Prueba corta mensaje→intención→servicio→disponibilidad→reserva | Reemplazar E1–E11 | Gate R2 |
| 3 Reconstrucción | E1–E11 nuevos. Legacy intacto | Borrar legacy. MP4 | Gate R3 |
| 4 Crítica | Las 8 preguntas de director | «Ya se ve premium» | Gate R4 |
| 5 Preview | typecheck, bundle, Studio 16:9 y 9:16 | Render final | Gate R5 |
| 6 Master | Solo con autorización explícita | — | Gate R6 |

---

## Gate R1 — Preproducción (ahora)

### Debe ser verdadero

- [ ] Firulais es el único nombre de mascota en los docs de rebuild.
- [ ] Bruno no aparece como plan.
- [ ] Cada escena tiene tabla con: objetivo, protagonista, inicial, **interacción funcional**, transformación, consecuencia, cámara, capas, 16:9, 9:16, sonido, criterio.
- [ ] Ninguna «interacción» es solo fade/scale/translate/blur/parallax.
- [ ] E9 describe una **escritura** de la reserva al DayBoard, no dos tarjetas.
- [ ] E10 describe un estado de producto observable, sin Próximamente.
- [ ] Caption inferior repetido está prohibido por escrito.
- [ ] 9:16 tiene layout propio por escena.
- [ ] No hay código de escenas nuevas.
- [ ] Legacy no se tocó.

### Bloqueadores

- Una escena sin consecuencia heredable.
- E9 o E10 descritos como split, diagrama o roadmap.
- Tokens o motion que reintroducen bounce, glitch o zoom lento como gesto único.

**Evidencia:** los siete archivos `REBUILD-*` + `SOUND-DESIGN-PROPOSAL.md`.

---

## Gate R2 — Prototipo de lenguaje

Probar **una** cadena, no once escenas:

```text
mensaje → intención → servicio → 10:00 → reserva ready
```

### Debe

- [ ] 16:9 y 9:16 editoriales.
- [ ] Cámara con disparos, no drift.
- [ ] Un select que cambia un número ($0 → $65.000 o similar).
- [ ] Un slot que cambia de free a selected.
- [ ] Se entiende sin audio.
- [ ] Cero screenshot. Cero cápsula de caption.
- [ ] typecheck + bundle. Sin MP4.

### Bloqueadores

- La prueba es un cascarón flotante con fade.
- 9:16 es scale del 16:9.
- Se modificó timings o un MP3.

---

## Gate R3 — Corte completo E1–E11

### Por escena

Además del criterio de la bible:

- [ ] Hay estado A, acción, estado B.
- [ ] B se hereda o se consume en la siguiente.
- [ ] Un protagonista.
- [ ] Cero overlay de locución.

### Específicos

- [ ] E1 no es logo slide.
- [ ] E2 líneas **fallan**.
- [ ] E3 no es split Cliente/Peluquero.
- [ ] E4 campos se **escriben**.
- [ ] E5 total **recalcula**.
- [ ] E6 10:00 se **elige**.
- [ ] E7 fila **insertada**.
- [ ] E8 Guardado, precio intacto.
- [ ] E9 celda 10:00 **recibe** Firulais.
- [ ] E10 cero Próximamente; 10:00 sigue ocupado.
- [ ] E11 mark + chip, sin cápsula CTA.

### Legacy

- [ ] `Scene1–8`, premium y prototipo **siguen en el repo**, sin borrar.

---

## Gate R4 — Crítica (ocho preguntas)

Responder por escrito, con timestamp de frame si se señala un fallo:

1. ¿Se entiende sin audio?
2. ¿Hay una idea visual única (conversaciones → reserva confirmada)?
3. ¿La interfaz responde a acciones?
4. ¿Cada escena tiene consecuencia?
5. ¿Hay un plano que parezca slide?
6. ¿La pieza podría ser de cualquier SaaS? (si sí, falla)
7. ¿El producto (cotizar, elegir hora, confirmar, guardar catálogo, ocupar el día) se entiende?
8. ¿9:16 es otra composición?

Cualquier «no» en 1, 3, 4, 7, 8 o «sí» en 5–6 = no se rinde master.

---

## Gate R5 — Preview técnico

```text
npm run typecheck          → 0
npx remotion compositions  → bundle, 2550, ambas composiciones
Studio                     → enableAudio true (VO existente)
```

- [ ] Sin overflow ni texto cortado.
- [ ] Assets: logo presente. Screenshots **no** usados como plano.
- [ ] Audio: 11 MP3, mismos paths.
- [ ] Claims: solo datos canónicos.
- [ ] No SFX en el render salvo aprobación aparte.
- [ ] No MP4 de master.

---

## Gate R6 — Master

Solo con frase explícita de aprobación humana. Render 16:9 y 9:16. Sin deploy automático.

---

## Rechazo inmediato (cualquier fase)

```text
- screenshot como composición principal
- caption inferior repetido
- Bruno
- dos tarjetas de valor en E9
- Próximamente en E10
- métrica inventada
- pago / recordatorio / IA / app nativa como capacidad actual
- bounce / glitch / Ken Burns
- 9:16 crop
- borrar legacy antes del corte validado
- ElevenLabs / audio nuevo / MP4 / deploy sin autorización
```
