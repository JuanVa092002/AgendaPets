# AgendaPets — Propuesta de diseño sonoro

**Estado:** propuesta. **No generar, no mezclar, no añadir al render.**  
**Voz:** los 11 MP3 actuales son la única pista de locución. Intocables.

Cualquier SFX exige aprobación posterior y assets aún no existentes.

---

## 1. Principio

La locución lleva la argumentación. El SFX **marca el cambio de estado**, no ilustra la frase.

Si el plano ya se entiende en silencio, el SFX es opcional. Si el SFX es lo único que «hace» el beat, el visual está mal.

Paleta: papel, UI blanda, locks. Cero whoosh de trailer, cero glitch, cero música EDM, cero campanas de logro genéricas a todo volumen.

---

## 2. Pistas imaginadas (futuro, no ahora)

| Pista | Contenido | Ahora |
|---|---|---|
| VO | 11 MP3 en `Sequence` | Congelada |
| SFX | Hits de estado, mono/estéreo suave | Propuesta |
| Room | Casi silencio. Marfil sonoro | Propuesta |
| Música | Ninguna en v1 | Fuera |

---

## 3. Cue sheet

Frames **absolutos**. Tipo = familia, no archivo. Duración objetivo en ms. Estado = `propuesto`.

### E1 · 0–150

| Evento | Frame ≈ | Tipo | Intención | Dur. | Asset | Estado |
|---|---|---|---|---|---|---|
| Mensaje ocupa | 28 | Paper-soft / message-arrive | El mundo deja de ser institucional | 180 | sfx/message-arrive.wav | propuesto |

VO cubre 0–127. No SFX bajo palabras clave; el hit va al ocupar.

### E2 · 150–465

| Evento | Frame ≈ | Tipo | Intención | Dur. | Asset | Estado |
|---|---|---|---|---|---|---|
| Segundo mensaje | 178 | Message-arrive B (más agudo) | Otra canal, misma presión | 160 | sfx/message-arrive-2.wav | propuesto |
| Tercer mensaje (Firulais) | 248 | Message-arrive C | El nombre entra | 180 | sfx/message-arrive-3.wav | propuesto |
| Intento de anclaje | 360 | Tick + fail (corte seco) | La línea no engancha | 120 | sfx/connect-fail.wav | propuesto |

### E3 · 465–645

| Evento | Frame ≈ | Tipo | Intención | Dur. | Asset | Estado |
|---|---|---|---|---|---|---|
| Colisión 1 | 520 | Soft knock | Agenda ilegible | 80 | sfx/collide-1.wav | propuesto |
| Colisión 2 | 545 | Soft knock | — | 80 | sfx/collide-2.wav | propuesto |
| Anillo no cierra | 560 | Ring-open (incompleto) | No hay accept | 200 | sfx/focus-fail.wav | propuesto |
| Freeze | 580 | Air-cut / low-pass breve | El ruido muere | 300 | sfx/freeze.wav | propuesto |

### E4 · 645–870

| Evento | Frame ≈ | Tipo | Intención | Dur. | Asset | Estado |
|---|---|---|---|---|---|---|
| Campo Firulais | 690 | UI key / field-commit | Dato extraído | 70 | sfx/field-write.wav | propuesto |
| Campo servicio | 740 | Field-commit | — | 70 | mismo, −1 st | propuesto |
| Campo preferencia | 790 | Field-commit | — | 70 | mismo, −2 st | propuesto |
| Ficha completa | 830 | Lock-soft | Intención cerrada | 220 | sfx/intent-lock.wav | propuesto |

### E5 · 870–1140

| Evento | Frame ≈ | Tipo | Intención | Dur. | Asset | Estado |
|---|---|---|---|---|---|---|
| Select Baño | 930 | Select-olive | Estado selected | 90 | sfx/select.wav | propuesto |
| Select Corte | 990 | Select-olive | — | 90 | sfx/select.wav | propuesto |
| Recálculo $110.000 | 1000 | Total-tick | El número **cambia** | 110 | sfx/calc.wav | propuesto |
| Continuar ready | 1040 | Enable | El flujo puede seguir | 140 | sfx/ready.wav | propuesto |

Hold ~1070–1140: silencio. El total se mira.

### E6 · 1140–1410

| Evento | Frame ≈ | Tipo | Intención | Dur. | Asset | Estado |
|---|---|---|---|---|---|---|
| Campo mascota lleno | 1180 | Field-commit | Firulais registrado | 70 | sfx/field-write.wav | propuesto |
| Select 10:00 | 1280 | Slot-lock | Preferencia → cupo | 160 | sfx/slot-select.wav | propuesto |

### E7 · 1410–1650

| Evento | Frame ≈ | Tipo | Intención | Dur. | Asset | Estado |
|---|---|---|---|---|---|---|
| Confirmar | 1475 | Confirm-hit (olive, no fanfare) | Acción irreversible en el relato | 180 | sfx/confirm.wav | propuesto |
| Inserción de fila | 1520 | Row-place | Existe en Mis citas | 160 | sfx/row-insert.wav | propuesto |

### E8 · 1650–1920

| Evento | Frame ≈ | Tipo | Intención | Dur. | Asset | Estado |
|---|---|---|---|---|---|---|
| Open editor | 1775 | Panel-in | Control, no magia | 140 | sfx/panel-open.wav | propuesto |
| Guardar | 1835 | Save-commit | Persistencia | 160 | sfx/save.wav | propuesto |
| Saved | 1850 | Saved-check | Estado, no celebración | 180 | sfx/saved.wav | propuesto |

Hold 1860–1920: silencio.

### E9 · 1920–2130

| Evento | Frame ≈ | Tipo | Intención | Dur. | Asset | Estado |
|---|---|---|---|---|---|---|
| Dato en tránsito | 1980 | Transfer (muy corto) | La cita **escribe** el día | 240 | sfx/write-across.wav | propuesto |
| Celda 10:00 ocupa | 2040 | Occupied-lock | Consecuencia operativa | 200 | sfx/cell-lock.wav | propuesto |

Este es el SFX más importante de la pieza. Si suena a «transición de PowerPoint», se descarta.

### E10 · 2130–2370

| Evento | Frame ≈ | Tipo | Intención | Dur. | Asset | Estado |
|---|---|---|---|---|---|---|
| Cierre de bucles | 2200 | Resolve-tail | Las líneas dejan de buscar | 280 | sfx/resolve.wav | propuesto |
| Silencio operable | 2280 | — | Nada | 0 | — | — |

### E11 · 2370–2550

| Evento | Frame ≈ | Tipo | Intención | Dur. | Asset | Estado |
|---|---|---|---|---|---|---|
| Reduce | 2385 | Air-reduce opcional | El sistema se retira | 400 | sfx/reduce.wav | propuesto |

Sin sting de logo. La voz cierra.

---

## 4. Niveles (cuando se produzca)

- VO: referencia 0. El SFX vive −16 a −12 LUFS relativos bajo la voz, nunca encima de una palabra.
- Un solo SFX a la vez, salvo colisión E3 (micro).
- No ducking agresivo de la voz.

---

## 5. Fuera de propuesta

Música. Risas. Ladridos. Notificaciones de iOS/WhatsApp. Whoosh de slide. Glitch. Risers. ElevenLabs SFX. Regenerar VO.

---

## 6. Aprobación

Este archivo no autoriza a meter audio en Remotion. La Fase 2–5 se revisan **con la locución existente solamente**, `enableAudio: true`.
