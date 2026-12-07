# AgendaPets — Lanzamiento de Producto Audiovisual (Remotion + ElevenLabs)

> **Documento:** `video/README-render.md`  
> **Composiciones:** `AgendaPetsLaunch16x9` (1920×1080) & `AgendaPetsLaunch9x16` (1080×1920)  
> **Duración Total:** 85 segundos (2.550 frames @ 30 fps)  
> **Estado:** Audio MP3 existe (11 clips generados manualmente). Identidad de voz documentada vs verificable: pendiente de escucha humana. Preview HTML alineado a `src/timings.ts`. Remotion Studio verificable con `npm start`. MP4 todavía no generado; render final pendiente.

---

## 1. Arquitectura del Proyecto Audiovisual Rediseñado

El proyecto audiovisual de AgendaPets en `video/` implementa una arquitectura modular de motion design inspirada en los principios de lanzamiento de producto de Silicon Valley (Apple, Linear, Stripe, Notion y YC/Sequoia):

```text
video/
├── package.json                 # Scripts de renderizado y Remotion v4
├── tsconfig.json                # TypeScript strict config
├── remotion.config.ts           # Configuración Chromium/Angle
├── README-render.md             # Esta guía
├── preview/
│   └── preview.html             # Reproductor interactivo de preview sin voz (16:9 y 9:16)
├── public/
│   ├── assets/
│   │   └── logo.png             # Logotipo oficial de AgendaPets
│   └── screenshots/             # Capturas sanitizadas de producción (backend real despierto)
│       ├── landing_page.png
│       ├── paso1_servicios.png
│       ├── paso2_mascota.png
│       ├── paso3_fecha_hora.png
│       ├── paso4_confirmar_reserva.png
│       ├── cita_confirmada_modal.png
│       ├── mis_citas_usuario.png
│       └── admin_mis_servicios.png # Captura real de /VAdmin/mis-servicios.html
└── src/
    ├── index.ts                 # Entrypoint (registerRoot)
    ├── Root.tsx                 # Registro de composiciones 16:9 y 9:16 (2.550 frames)
    ├── MainVideo.tsx            # Orquestador con Sequences basadas en timings.ts
    ├── timings.ts               # Fuente única de verdad de frames, locución y claims
    ├── types.ts                 # Tipos TypeScript (AspectRatioMode, VideoProps)
    ├── styles/
    │   └── theme.ts             # Identidad visual (Verde salvia, Arena, Tinta, Comfortaa/Montserrat)
    ├── components/
    │   ├── LogoIntro.tsx        # Apertura sobria con logo y categoría inmediata
    │   ├── ProblemFrame.tsx     # Representación visual del cuello de botella operativo
    │   ├── DualAudienceFrame.tsx# Comparativa y split-screen dual (Cliente vs Peluquero)
    │   ├── ProductCategoryFrame.tsx # Línea de transformación: Preguntar → Elegir → Reservar
    │   ├── BrowserMockup.tsx    # Ventana de navegador web con URL de producción
    │   ├── AdminMockup.tsx      # Mockup del panel funcional /VAdmin/mis-servicios.html
    │   ├── ProductScreen.tsx    # Zoom y pan cinemático de capturas de producto
    │   ├── CursorHighlight.tsx  # Cursor interactivo con ondas de clic y labels
    │   ├── PriceSummary.tsx     # Tarjeta flotante de cotización en COP
    │   ├── VisionCard.tsx       # Wedge vertical y roadmap etiquetado como "Próximamente"
    │   ├── CTAFrame.tsx         # Cierre con promesa y CTA único para peluquerías
    │   └── Caption.tsx          # Subtítulos tipográficos sincronizados en tercio inferior
    └── scenes/
        ├── Scene01LogoCategory.tsx  # Escena 1: Logo + Categoría (0–5s)
        ├── Scene02Problem.tsx       # Escena 2: El Problema (5–15.5s)
        ├── Scene03Insight.tsx       # Escena 3: Insight del Conflicto (15.5–21.5s)
        ├── Scene04ProductIntro.tsx  # Escena 4: Presentación del Producto (21.5–29s)
        ├── Scene05Services.tsx      # Escena 5: Cliente: Elegir Servicios (29–38s)
        ├── Scene06Availability.tsx  # Escena 6: Cliente: Mascota y Horario (38–47s)
        ├── Scene07Booking.tsx       # Escena 7: Cliente: Confirmar y Mis Citas (47–55s)
        ├── Scene08Admin.tsx         # Escena 8: Admin: Operar el Negocio (55–64s)
        ├── Scene09DualValue.tsx     # Escena 9: Valor para Cada Lado (64–71s)
        ├── Scene10Vision.tsx        # Escena 10: Wedge y Visión (71–79s)
        └── Scene11ClosingCTA.tsx    # Escena 11: Cierre y CTA Único (79–85s)
```

---

## 2. Storyboard y Tabla Maestra de Timing (85.0 s / 2.550 frames)

| Escena | Rango (Frames) | Tiempo | Audiencia / Foco | Componentes Visuales | Guion de Locución Propuesto (Master Script) |
|---|---|---|---|---|---|
| **E1: Logo + Categoría** | 0 – 150 | 0.0 – 5.0 s | General / Brand | `LogoIntro` + `Caption` | *"AgendaPets es la plataforma de reservas para peluquerías de mascotas."* (9 palabras) |
| **E2: El Problema** | 150 – 465 | 5.0 – 15.5 s | B2B (Peluquería) | `ProblemFrame` (3 tarjetas de fricción) | *"En muchos negocios pequeños, cada cita todavía depende de una llamada, un mensaje o de que alguien tenga las manos libres para responder."* (22 palabras) |
| **E3: Insight del Conflicto** | 465 – 645 | 15.5 – 21.5 s | Dual (Cliente vs Admin) | `DualAudienceFrame` (Modo conflicto) | *"El cliente espera claridad. El peluquero necesita concentrarse en cuidar animales."* (11 palabras) |
| **E4: Presentación de Producto** | 645 – 870 | 21.5 – 29.0 s | General / Transformación | `ProductCategoryFrame` (Antes vs Ahora) | *"AgendaPets convierte esa coordinación manual en una experiencia de reserva clara y organizada."* (13 palabras) |
| **E5: Cliente: Servicios** | 870 – 1140 | 29.0 – 38.0 s | B2C (Dueño mascota) | `BrowserMockup` + `PriceSummary` | *"El cliente descubre los servicios, conoce el precio y elige lo que necesita su mascota."* (14 palabras) |
| **E6: Cliente: Horario** | 1140 – 1410 | 38.0 – 47.0 s | B2C (Dueño mascota) | `BrowserMockup` + `CursorHighlight` | *"Registra sus datos, consulta los horarios disponibles y elige un turno sin depender de una conversación."* (16 palabras) |
| **E7: Cliente: Confirmar** | 1410 – 1650 | 47.0 – 55.0 s | B2C (Dueño mascota) | `BrowserMockup` (Modal + Mis Citas) | *"La cita queda registrada y, si los planes cambian, puede reprogramar o cancelar desde Mis citas."* (16 palabras) |
| **E8: Admin: Operar Negocio** | 1650 – 1920 | 55.0 – 64.0 s | B2B (Comprador/Admin) | `AdminMockup` (`VAdmin/mis-servicios.html`) | *"Desde el panel administrativo, la peluquería mantiene sus servicios y precios actualizados."* (12 palabras) |
| **E9: Valor para Cada Lado** | 1920 – 2130 | 64.0 – 71.0 s | Dual (Split screen) | `DualAudienceFrame` (Modo valor) | *"Para el cliente, menos espera. Para la peluquería, menos coordinación manual."* (11 palabras) |
| **E10: Wedge y Visión** | 2130 – 2370 | 71.0 – 79.0 s | Estratégico / VC | `VisionCard` (Badge "Próximamente") | *"AgendaPets empieza con un problema específico: hacer más simple la operación de los pequeños negocios de grooming."* (17 palabras) |
| **E11: Cierre y CTA** | 2370 – 2550 | 79.0 – 85.0 s | B2B (Peluquería) | `CTAFrame` + URL oficial | *"AgendaPets. Menos tiempo coordinando citas. Más tiempo cuidando mascotas."* (9 palabras) |

> **Métricas de Cadencia:**
> - **Total de palabras del guion:** 150 palabras.
> - **Duración:** 85.0 segundos.
> - **Velocidad de locución:** ~1.76 palabras por segundo (~106 palabras por minuto), cadencia óptima, serena y comprensible para locución profesional en español latinoamericano.

---

## 3. Matriz de Verificación de Claims (Hechos vs Restricciones)

| Aspecto | Estado en el Video | Verificación Técnica |
|---|---|---|
| **Catálogo de Servicios y Precios en COP** | **DEMOSTRADO EN VIVO** | Baño Básico ($65.000) + Corte ($45.000) = $110.000 COP, 105 min en PostgreSQL Neon. |
| **Ficha de Mascota** | **DEMOSTRADO EN VIVO** | Firulais, Golden Retriever, Grande, *"Le asusta el secador"*. |
| **Disponibilidad y Bloqueo de Horas** | **DEMOSTRADO EN VIVO** | Selección de miércoles 10:00 AM; exclusión de horas ocupadas comprobada en API. |
| **Confirmación Persistida y Autonomía** | **DEMOSTRADO EN VIVO** | Cita creada en backend; botones de Reprogramar y Cancelar en `citas-usuario.html`. |
| **Panel Administrativo Funcional** | **DEMOSTRADO EN VIVO** | Pantalla real `/VAdmin/mis-servicios.html` (edición de precio, duración y visibilidad). |
| **Exclusión de Maquetas Estáticas** | **CUMPLIDO AL 100%** | `VAdmin/dashboard.html` **NO** aparece en ninguna escena del video. |
| **Pagos Online (Stripe, Wompi, etc.)** | **PROHIBIDO Y EXCLUIDO** | No se muestran pasarelas de pago ni cobro con tarjeta. |
| **Recordatorios automáticos (WhatsApp/SMS/Email)** | **PROHIBIDO Y EXCLUIDO** | No se afirman como existentes; solo mencionados en roadmap rotulado como "Próximamente". |
| **Aplicación Móvil Nativa / IA** | **PROHIBIDO Y EXCLUIDO** | Se presenta estrictamente como plataforma web responsiva. Cero menciones a IA. |
| **Visión y Expansión Futura** | **VERIFICADO Y ETIQUETADO** | Sección de visión marcada explícitamente con badge `[ PRÓXIMAMENTE ]`. |

---

## 4. Instrucciones de Reproducción y Validación

### Reproductor Interactivo (servir `video/` por HTTP; no usar `file://`)
```bash
cd video
python -m http.server 8765
# Luego abrir:
# http://127.0.0.1:8765/preview/preview.html
# http://127.0.0.1:8765/preview/preview-con-voz.html
```

Hay dos capas de texto: `timings.ts` → `captionText` (frase corta en pantalla) y `captions-es.ts` / SRT / VTT (transcripción de la locución).

**Capacidades del Reproductor:**
- **Selector de Formato:** Alterna entre `16:9` (1920×1080) y `9:16` (1080×1920 adaptativo real).
- **Scrubber de Cuadros:** Permite arrastrar el cabezal por los 2.550 frames para revisar cada transición.
- **Track de Escenas Interactivo:** Clic en cualquiera de los 11 bloques para saltar instantáneamente a esa escena.
- **Teleprompter Sincronizado:** Muestra el texto exacto que se locutará en cada segundo de la pieza.
- **Tabla de Storyboard:** Resumen completo con públicos objetivo y claims verificados por cada bloque.

### Comandos de Render Remotion (Cuando se instale Node.js)
```bash
cd video
npm install

# 1. Abrir Remotion Studio para ajuste milimétrico:
npm start

# 2. Renderizar versión horizontal 16:9 (Desktop / Web / Pitch):
npm run build:16x9

# 3. Renderizar versión vertical 9:16 (Reels / Shorts / TikTok):
npm run build:9x16
```
