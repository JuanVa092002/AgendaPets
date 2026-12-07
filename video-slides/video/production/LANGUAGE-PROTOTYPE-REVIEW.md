# AgendaPets — Revisión del prototipo de lenguaje

**Fase:** 2 (lógica funcional, aprobada) · **2.1** (refinamiento visual, esperando aprobación)
**No continuar a E1–E11 sin aprobación de 2.1.**
**Informe 2.1:** `LANGUAGE-PROTOTYPE-2.1.md`  
**Composiciones:** `AgendaPetsLanguage16x9` · `AgendaPetsLanguage9x16`  
**Duración:** 1155 frames / 38.50 s / 30 fps  
**Sync:** ventanas concatenadas de `timings.ts` (E1+E4+E5+E6+E7). `timings.ts` no se modificó.  
**MP3:** `scene01`, `scene04`, `scene05`, `scene06`, `scene07` — archivos intocados.  
**Legacy / Launch 85 s:** intactos.

Stills: `video/production/language-stills/` (PNG de revisión, no master).

---

## 1. Qué prueba este prototipo

Una sola transformación continua:

```text
mensaje anónimo
→ intención (Firulais aparece aquí por primera vez)
→ selección de servicios y $110.000
→ Miércoles 10:00
→ Confirmar
→ la celda 10:00 recibe Firulais
```

No es E1–E11. No hay caption inferior. No hay screenshots.

---

## 2. Mapa de estados

| Objeto | Estados en el prototipo | Qué lo dispara |
|---|---|---|
| BrandMark | `witness` → `receded` | El mensaje **ocupa** el centro |
| MessageFragment | `entering` → `unread` → `extracted` | Llegada; luego se consume al extraer |
| IntentEntity.Mascota | `empty` → `filling` → `complete` | Escritura carácter a carácter de **Firulais** |
| IntentEntity.Servicio | `empty` → `complete` | Escritura «Baño Básico + Corte de Pelo» |
| IntentEntity.Duración | `empty` → `complete` | Escritura «1 h 45 min» |
| IntentEntity.Preferencia | `empty` → `complete` | Escritura «Esta tarde» |
| ServiceCard Baño | `idle` → `selected` | Select funcional |
| ServiceCard Corte | `idle` → `selected` | Select funcional |
| SummaryPanel | `$0` → `$65.000` → `$110.000` · Continuar `inert` → `ready` | Recálculo al segundo select |
| AvailabilitySlot 10:00 | `free` → `selected` | Select. 12:00 y 16:30 siguen libres |
| ConfirmControl | `ready` → `confirming` → `confirmed` | Acción Confirmar |
| DayBoard 10:00 | `empty/Libre` → `receiving` → `occupied` (Firulais · Baño + Corte) | **Consecuencia** de Confirmada |

Firulais **no** está en el mensaje inicial.

---

## 3. Tabla de frames (prototipo)

Origen de duraciones: `SCENES` en `timings.ts`.

| Beat | SceneId | Local | Absoluto | MP3 | Acción visible |
|---|---|---|---|---|---|
| message | `01-logo-category` | 0–150 | 0–150 | scene01 4.23 s | Mensaje «¿Tienen un cupo esta tarde?» ocupa |
| intent | `04-product` | 0–225 | 150–375 | scene04 6.61 s | Campos se escriben. Firulais nace en Mascota |
| service | `05-services` | 0–270 | 375–645 | scene05 5.41 s | Select Baño, Select Corte, total $110.000, Continuar ready |
| slot | `06-availability` | 0–270 | 645–915 | scene06 6.24 s | Select 10:00. DayBoard 10:00 **sigue Libre** |
| reserve | `07-booking` | 0–240 | 915–1155 | scene07 6.30 s | Confirmar → Confirmada → celda 10:00 ocupada |

### Hitos para Studio

| Frame | Qué debe verse |
|---|---|
| 50 | Mensaje anónimo. Sin Firulais. Sin caption. |
| 220 | Campo Mascota escribiendo Firulais. Servicio vacío. |
| 350 | Intención completa: Firulais, Baño+Corte, 1 h 45, Esta tarde |
| 430 | Solo Baño selected, total $65.000 |
| 505 | Ambos selected, $110.000, Continuar oliva |
| 800 | 10:00 selected. Celda del día **Libre** |
| 960 | Confirmar listo. Celda aún Libre |
| 1100 | Confirmada. Celda **Firulais · Baño + Corte** |

---

## 4. Cámara y capas

| Capa | Contenido |
|---|---|
| background | Marfil. Más profundo en el beat de mensaje |
| ambient | Campo; sin parallax |
| interface | Mensaje, ficha, cards, slots, DayBoard |
| foreground | Chip en tránsito Firulais · 10:00 durante la escritura |

Cámara: ver Fase 2.1. Push / pan / pull-back con escala máxima **1.08**.

---

## 5. 16:9 vs 9:16

| | 16:9 | 9:16 |
|---|---|---|
| Mensaje | Centro, ~420 px | Tercio superior, 78% de ancho |
| Intención | Ficha centrada | Ficha a columna, desde arriba |
| Servicios | Cards + summary en fila | Apilados |
| Horas | Tira horizontal compacta | Filas a ancho completo |
| DayBoard | Al lado de las horas | Debajo, ancho completo |
| Confirmar | Bajo las horas, no bajo el tablero | Ancho de columna |

No es crop.

---

## 6. Audio

`enableAudio: true` en las composiciones Language. Cinco `Sequence` + `staticFile` de los MP3 canónicos. Sin SFX. Sin ElevenLabs. La locución de cada ventana **no se reescribe**; el visual no duplica esa locución en overlay. Hay desfase semántico inevitable (E1 dice «plataforma de reservas» mientras se ve un mensaje): es una prueba de lenguaje, no el corte final.

---

## 7. Revisión de calidad (Gate R2)

| Criterio | Resultado |
|---|---|
| Interacción funcional visible | Sí: ocupar, escribir campos, select, recálculo, select 10:00, confirmar, escribir celda |
| Transformación causal | Sí: 10:00 Libre **antes** de Confirmar; Firulais **después** |
| Cámara virtual | Sí, determinista por frame |
| Profundidad por capas | Sí, 4 capas. Parallax no |
| UI por componentes | Sí. Cero screenshots |
| Estados inicial/final | Mapa arriba |
| Sonido existente sync | 5 MP3 vía timings |
| Firulais solo post-extracción | Sí. Mensaje anónimo |
| Datos canónicos | $65.000 / $45.000 / $110.000 / 1 h 45 / Mié 10:00 |
| Caption inferior | No existe en LanguageFilm |
| 9:16 editorial | Horas en filas, tablero debajo |
| typecheck | `tsc --noEmit` exit 0 |
| bundle | 4 composiciones; Language 1155 f |
| MP4 / deploy / legacy | No / no / no tocado |
| Launch 16:9 y 9:16 | Siguen 2550 f |

### Riesgos honestos (no bloquean la prueba, sí el corte largo)

- La cámara es contenida; puede leerse todavía como UI en campo, no como plano de cine. E1–E11 deberán extremar profundidad y materialidad.
- El chip en tránsito dura ~60 frames; fácil de perder si no se busca.
- La locución de scene01 no nombra el mensaje; scene07 habla de Mis citas y el prototipo muestra el DayBoard. Aceptable en prototipo; en el film hay que alinear visual con cada VO.
- E2/E3 (presión, conexiones rotas) no están en esta prueba.
- El aire inferior en 9:16 es campo, no caption; en un teléfono puede sentirse vacío.

---

## 8. Cómo revisar

Remotion Studio → `AgendaPetsLanguage16x9` y `AgendaPetsLanguage9x16`.  
Audio on. Recorrer los hitos de la tabla. Pregunta única: **¿se entiende sin leer un overlay que una solicitud anónima termina como Firulais ocupando el Miércoles 10:00?**

---

## 9. Fuera de alcance (hasta nueva aprobación)

Reemplazo de E1–E11, borrar legacy, SFX, MP4, deploy, ElevenLabs, cambiar timings o MP3.
