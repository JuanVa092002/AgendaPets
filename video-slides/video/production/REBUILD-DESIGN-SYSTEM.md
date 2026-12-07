# AgendaPets — Rebuild Design System

**Fase:** 1. Tokens para la reconstrucción. No son código todavía.  
**Origen:** logo aprobado y producto real. No paleta inventada ni neón.

Cuando se autorice implementación, estos valores viven en `video/src/design/tokens.ts` (y vecinos). Hasta entonces, este documento es la fuente.

---

## 1. Narrativa del color

| Modo | Comportamiento | Qué se ve |
|---|---|---|
| Problema (E1–E3) | Más contraste, menos estabilidad | Carbón sobre marfil. Mensajes con bordes irregulares. **Cero verde de confirmación.** Oliva solo en el mark, apagado. |
| Organización (E4) | Aclara | Superficies crema. Campos que se escriben en carbón. |
| Producto (E5–E8) | Orden | Blanco cálido de UI. Oliva para foco y acción. |
| Confirmación (E7, E9, E11) | Verde reservado | Success y ocupado-confirmado **solo** aquí. |
| Silencio (E10–E11) | Mínimo | Campo marfil. Un acento. Mucho aire. |

El verde no pinta fondos de escena. Pinta estados: selected, ready, saved, confirmed, occupied-by-booking.

---

## 2. Color tokens

Nombres de rol, no de moda.

| Token | Hex | Uso |
|---|---|---|
| `ivory` | `#F4EFE4` | Campo / background de película |
| `ivoryDeep` | `#EBE4D6` | Ambient de fricción, sombras de contacto |
| `cream` | `#FFFCF7` | Superficie de objeto (ficha, fila) |
| `warmWhite` | `#FFFFFF` | Superficie de UI elevada |
| `olive` | `#7C9A4A` | Marca, acción primaria, selected |
| `oliveDeep` | `#5B7534` | Texto de marca, saved, confirmed |
| `oliveInk` | `#3F5424` | Confirmación profunda (botón Guardado) |
| `oliveSoft` | `#E7EEDC` | Fondo de fila selected / celda ocupada |
| `oliveMist` | `#F3F6EC` | Barra de pasos, chrome mínimo |
| `charcoal` | `#2A2A28` | Texto principal |
| `charcoal2` | `#5C5A55` | Texto secundario |
| `charcoal3` | `#8A8680` | Texto terciario, labels |
| `line` | `rgba(42,42,40,0.08)` | Borde hairline |
| `lineStrong` | `rgba(42,42,40,0.14)` | Borde en foco problema |
| `blocked` | `#D9D4C8` | Slot ocupado no confirmado / inerte |
| `caution` | `#C4A574` | Superpuesto / sin respuesta (fricción). Nunca «éxito» |
| `available` | `#7C9A4A` | Slot libre, 40% menos saturado que selected hasta el click |

Prohibido: neón, gradientes fuertes, glassmorphism, terracota como marca, azul SaaS, púrpura.

---

## 3. Tipografía

| Rol | Familia | Peso | Cuerpo 16:9 | Cuerpo 9:16 | Uso |
|---|---|---|---|---|---|
| Display | Comfortaa | 700 | 28–40 | 24–32 | Marca, casi nunca un headline de marketing |
| UI | Montserrat | 500–700 | 13–16 | 14–17 | Mensajes, filas, precios, campos |
| Micro | Montserrat | 600 | 11 | 11 | Labels de estado (Guardado, Confirmada) |
| Precio | Montserrat | 700 | 15–18 | 16–18 | $65.000, $110.000 |

Reglas:

- Un protagonista tipográfico por plano.
- No hay H1 de campaña encima de la UI.
- Los mensajes usan UI, no display.
- Tracking amplio solo en labels de estado, nunca en la locución.

---

## 4. Forma, borde, sombra, blur

| Token | Valor | Uso |
|---|---|---|
| `radius.xs` | 6 | Campos |
| `radius.sm` | 10 | Botones, slots |
| `radius.md` | 14 | Mensajes, filas, cards |
| `radius.lg` | 20 | Ficha de intención, day board |
| `shadow.contact` | `0 1px 2px rgba(42,42,40,.04), 0 12px 32px rgba(42,42,40,.06)` | Objetos apoyados |
| `shadow.none` | — | Campo de película |
| `border.hairline` | 1px line | UI estable |
| `border.break` | 1px lineStrong, a veces incompleto | Fricción |
| `blur.ambient` | 0–8px | Solo residuos de E3→E4, breve. No glass de moda |

Materialidad: papel + UI. No metal, no neón, no 3D de mascota.

---

## 5. Profundidad

| Capa | Z | Qué vive | Parallax |
|---|---|---|---|
| background | 0 | `ivory` | No |
| ambient | 1 | Líneas, residuos, silencio | No (solo opacidad / recorte) |
| interface | 2 | Mensajes, ficha, cards, day board | No |
| foreground | 3 | FocusRing, cursor, SuccessMark, BrandMark en firma | No |

La profundidad es de **jerarquía y foco**, no de desplazamiento de capas.

---

## 6. Safe zones

| | 16:9 1920×1080 | 9:16 1080×1920 |
|---|---|---|
| Top | 7% (~76 px) | 8% (~154 px) |
| Side | 6% (~115 px) | 7% (~76 px) |
| Bottom | 10% (~108 px) **sin cápsula de caption** | 12% (~230 px) **sin cápsula** |
| Título / UI | No invadir el 4% extremo | Idem |

El aire inferior **no** es un caption. Es campo. Si hace falta texto, se ata al objeto.

---

## 7. Chrome de producto

- ProductBar: logo + «AgendaPets» + contexto (Reserva / Administración / Confirmada).
- Sin botones de ventana coloridos.
- Sin URL de browser como héroe.
- Stepper: máximo cuatro pasos. En 9:16, etiqueta solo del paso activo.
- Nunca un mockup de laptop o teléfono como marco.

---

## 8. Texto on-screen (política)

Permitido: cuerpos de mensaje; labels de campo; nombres de servicio; precios COP; horas; Firulais; estados Confirmada / Guardado / Continuar / ocupado / libre.

Prohibido: overlay con el texto de `timings.captionText`; cápsula negra inferior repetida; «Preguntar → Elegir → Reservar» como title card; «Próximamente»; slogans de E9; CTA de landing en E11.

Los SRT/VTT siguen existiendo para accesibilidad. No se diseñan como capa gráfica.

---

## 9. Continuidad de marca E1 ↔ E11

Mismo campo `ivory`. Mismo logo. Misma Comfortaa. E1: mark como receptor. E11: mark como firma + chip de la reserva que el espectador ya vio nacer.
