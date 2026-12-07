# E11 — cierre de marca (revisión)

**Alcance:** solo E11. Sin MP4 final. Sin deploy. Sin audio nuevo. Sin ElevenLabs.

**Typecheck:** `npx tsc --noEmit` → 0.  
**Bundle:** Launch 2550 f / 30 fps / 1920×1080 y 1080×1920. Language 1155 f intacto.

---

## Qué cambió

Tres beats alineados a la locución activa (El Faraon, `scene11-elevenlabs.mp3`, velocidad 1.00):

| Beat | Locución (PCM) | Frames locales | Visual |
|---|---|---|---|
| 1 Marca | “AgendaPets.” 0.00–0.90 s | 2370–2410 | La agenda operable se reduce. El logo recupera el centro. |
| 2 Prueba | “Menos tiempo coordinando citas.” 1.38–3.24 s | 2408–2478 | Objeto compacto: Firulais · Miércoles · 10:00 · Baño + Corte · Confirmada · $110.000 |
| 3 Calma | “Más tiempo cuidando mascotas.” 3.48–5.31 s | 2478–2530 | El objeto se retira. Logo dominante + las dos frases. |
| Respiración | silencio 5.32–6.00 s | 2530–2550 | Logo y estado final estables (~0.68 s). |

URL secundaria en el último beat: `agenda-pets-pi.vercel.app` (dato de `DEMO.url` / URL de producción verificada). **No** se escribió “Visítanos en…”.

## Qué no cambió

`timings.ts`, 2550 frames, 30 fps, MP3 ElevenLabs, `voiceover-es.ts`, E1–E10, claims, precios, Firulais, Miércoles 10:00, resoluciones, audio, cámara E1–E10, `legacy/`.

## Stills y preview

Carpeta: `video/production/e11-close/`

| Uso | 16:9 | 9:16 |
|---|---|---|
| Cierre (hero) | `16x9-e11-2549.png` | `9x16-e11-2549.png` |
| Preview | 2370, 2395, 2420, 2455, 2490, 2525, 2549 | igual |

16:9: logo centrado, tarjeta ≤ 320 px, no barra a todo el ancho.  
9:16: composición propia (logo en tercio superior, objeto debajo, campo oval que ocupa el tercio inferior). No es un crop del 16:9.

## Criterios

1. Logo claro desde ~f2395, no solo en el último frame.  
2. Locución e imagen: marca → reserva resuelta → calma.  
3. La reserva es prueba, no captura de dashboard.  
4. Confirmada en verde oliva aprobado.  
5. Sin perro ilustrado; el cuidado se lee como alivio.  
6. No parece una pantalla más de la app.  
7. El chip anterior de ancho completo ya no existe.  
8. 16:9 y 9:16 tienen layout propio.  
9. Sin CTA, QR ni dominio inventado.  
10. f2530–2549 estables.

**Siguiente paso autorizado:** render de validación, si se aprueba este cierre. No se generó MP4 en esta pasada.
