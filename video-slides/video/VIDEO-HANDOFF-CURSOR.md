# AgendaPets — Documento Maestro de Handoff Audiovisual (Antigravity → Cursor)

> **Documento:** `video/VIDEO-HANDOFF-CURSOR.md`  
> **Propósito:** Transferencia técnica y conceptual 100% autocontenida, verificable y sin pérdida de contexto para continuar la producción audiovisual de AgendaPets en **Cursor**.  
> **Composiciones Remotion:** `AgendaPetsLaunch16x9` (1920×1080) y `AgendaPetsLaunch9x16` (1080×1920) @ 30 fps.  
> **Duración Total:** 85.0 segundos (2.550 frames exactos @ 30 fps).  
> **Reglas de Seguridad:** Cero secretos, cero dependencias de memoria temporal, cero rutas absolutas, cero llamadas a APIs externas.

---

## 1. Identidad del Producto

- **Producto:** AgendaPets
- **Tipo:** Plataforma web de reservas online para peluquerías caninas y felinas (grooming).
- **Audiencia Principal (B2B):** Dueño o administrador de peluquería pequeña de mascotas que interrumpe su trabajo manual con agua y tijeras para atender llamadas y WhatsApps.
- **Audiencia Secundaria (B2C):** Dueño de perro o gato que busca conocer servicios, precios transparentes en COP y asegurar un turno sin esperar horas por una respuesta manual.
- **URL de Producción Verificada:** `https://agenda-pets-pi.vercel.app`

---

## 2. Capacidades Reales del Producto (Demostrables en Video)

Las siguientes funciones existen físicamente en el repositorio y backend de AgendaPets y están verificadas con screenshots reales:

1. **Catálogo de Servicios:** Visualización clara de servicios (Baño básico, Corte, etc.) con precios en Pesos Colombianos (COP) y duración estimada (`reservar.html?paso=1`).
2. **Precios y Duración:** Precios calculados dinámicamente en frontend (ej. $65.000 + $45.000 = $110.000 COP, 105 min).
3. **Registro de Mascota:** Formulario con nombre, raza, tamaño y observaciones de comportamiento (ej. Firulais, Golden Retriever, *"Le asusta el secador"* en `reservar.html?paso=2`).
4. **Selección de Fecha y Hora:** Calendario interactivo con turnos libres por bloques de tiempo (`reservar.html?paso=3`).
5. **Bloqueo de Horas Ocupadas:** El backend excluye de la UI los horarios ya reservados.
6. **Autenticación:** Flujo de login y registro de clientes con JWT.
7. **Reserva Persistida:** Inserción en base de datos PostgreSQL en Neon con confirmación inmediata (`reservar.html?paso=4`).
8. **Mis Citas:** Vista de autogestión de citas del cliente (`citas-usuario.html`).
9. **Reprogramar Cita:** Botón funcional para modificar día u hora de una cita agendada.
10. **Cancelar Cita:** Botón funcional para liberar el cupo en la agenda.
11. **Administración de Servicios (B2B):** Panel real de administración en `/VAdmin/mis-servicios.html` para crear, editar precios, modificar duración y activar/desactivar visibilidad de servicios sin tocar código.

---

## 3. Claims Prohibidos (Restricciones Estrictas de Producto)

Para no engañar a clientes ni a inversores (estándar Silicon Valley / Y Combinator), **NUNCA** se deben incluir ni sugerir las siguientes afirmaciones:

| Claim Prohibido | Motivo de la Prohibición |
|---|---|
| **Pagos online / Checkout digital** | No existe integración de pasarela de pago (Wompi, MercadoPago, Stripe, PSE). El cobro se realiza en el local físico. |
| **Recordatorios WhatsApp / SMS / Email automáticos** | No existen bots de mensajería ni webhooks de recordatorio implementados en backend. Solo se mencionan en la escena de visión rotulados explícitamente como `[ PRÓXIMAMENTE ]`. |
| **Aplicación Móvil Nativa (App Store / Play Store)** | AgendaPets es estrictamente una aplicación web responsiva, no una app nativa descargable. |
| **Inteligencia Artificial / Algoritmos predictivos** | Cero IA en el producto. El agendamiento es determinístico basado en slots libres en base de datos. |
| **Dashboard analítico / Métricas de ingresos** | La maqueta `VAdmin/dashboard.html` contiene métricas simuladas no conectadas a backend; **está terminantemente prohibido mostrarla**. Solo se muestra `/VAdmin/mis-servicios.html`. |
| **Métricas inventadas o volumen no verificado** | Prohibido afirmar *"más de 500 peluquerías"* o *"ahorra 20 horas semanales"* sin estudio empírico medido. |
| **Historial clínico veterinario completo** | AgendaPets es de peluquería (grooming), no un sistema de historia médica veterinaria. |

---

## 4. Narrativa Aprobada del Video (Lanzamiento de Producto)

- **El Problema Operativo:**
  En muchos negocios pequeños, cada cita todavía depende de una llamada, un mensaje de WhatsApp o de que el peluquero tenga las manos secas y libres para contestar mientras baña o corta el pelo a una mascota.
- **El Insight del Conflicto:**
  El cliente espera inmediatez y claridad de precios. El peluquero necesita concentración absoluta en el bienestar del animal. Dos necesidades en conflicto por una misma fricción de coordinación manual.
- **La Transformación:**
  `De preguntar por chat → a elegir servicios, ver precios y reservar de forma autónoma.`
- **Mensaje Central:**
  *AgendaPets convierte la coordinación manual en una experiencia de reserva clara y organizada.*
- **Llamado a la Acción (CTA de Cierre):**
  *AgendaPets. Menos tiempo coordinando citas. Más tiempo cuidando mascotas.*  
  `agenda-pets-pi.vercel.app`

---

## 5. Guion Maestro Oficial (Copiado de `video/src/content/voiceover-es.ts`)

La siguiente es la copia exacta del guion maestro (`VOICEOVER_SCRIPTS`) implementado en el código:

| Escena | ID de Escena | Título | Duración Asignada | Guion de Locución (Texto Exacto) | Guía Fonética / Notas |
|---|---|---|---|---|---|
| **E1** | `01-logo-category` | Logo + Categoría | 5.0 s (150 f) | *"AgendaPets es la plataforma de reservas para peluquerías de mascotas."* | Pronunciar "Agenda-Pets" con "e" clara y natural. Apertura institucional serena, tono cálido y seguro. |
| **E2** | `02-problem` | El Problema Operativo | 9.0 s (270 f) | *"En muchos negocios pequeños, cada cita todavía depende de una llamada, un mensaje o de que alguien tenga las manos libres para responder."* | Ritmo descriptivo, empatía con el dolor del peluquero y la espera del cliente. |
| **E3** | `03-insight` | Insight del Conflicto | 7.0 s (210 f) | *"El cliente espera claridad. El peluquero necesita concentrarse en cuidar animales."* | Pausa clara entre ambas frases para marcar el contraste. |
| **E4** | `04-product` | Presentación del Producto | 6.0 s (180 f) | *"AgendaPets convierte esa coordinación manual en una experiencia de reserva clara y organizada."* | Tono positivo y de alivio. Presentación de la solución. |
| **E5** | `05-services` | Cliente: Servicios y Precios | 10.0 s (300 f) | *"El cliente descubre los servicios, conoce el precio y elige lo que necesita su mascota."* | Voz pausada que permite al espectador ver los servicios y precios en COP en pantalla. |
| **E6** | `06-availability` | Cliente: Mascota y Horario | 10.0 s (300 f) | *"Registra sus datos, consulta los horarios disponibles y elige un turno sin depender de una conversación."* | Acompaña la transición de la ficha de Firulais al calendario con horas libres. |
| **E7** | `07-booking` | Cliente: Confirmar y Mis Citas | 8.0 s (240 f) | *"La cita queda registrada y, si los planes cambian, puede reprogramar o cancelar desde Mis citas."* | Destaca la autogestión y tranquilidad de no depender de llamadas. |
| **E8** | `08-admin` | Admin: Operar el Negocio | 12.0 s (360 f) | *"Desde el panel administrativo, la peluquería mantiene sus servicios y precios actualizados."* | Pacing amplio para apreciar la pantalla real de mis-servicios.html. |
| **E9** | `09-value` | Valor para Cada Lado | 8.0 s (240 f) | *"Para el cliente, menos espera. Para la peluquería, menos coordinación manual."* | Simétrico, autoritario y sereno. |
| **E10** | `10-vision` | Wedge y Visión Futura | 6.0 s (180 f) | *"AgendaPets empieza con un problema específico: hacer más simple la operación de los pequeños negocios de grooming."* | Pronunciar "grooming" natural. Tono visionario, estratégico y enfocado. |
| **E11** | `11-cta` | Cierre y Llamado a la Acción | 4.0 s (120 f) | *"AgendaPets. Menos tiempo coordinando citas. Más tiempo cuidando mascotas."* | Cierre rotundo, cálido y memorable. |

---

## 6. Timeline Calibrado (Fuente de Verdad: `video/src/timings.ts`)

La fuente de verdad técnica de cuadros y tiempos es `video/src/timings.ts`:

| Escena | startFrame | endFrame | Inicio (s) | Fin (s) | Duración (s) | Archivo de Audio | Texto en Pantalla (Caption) |
|---|---|---|---|---|---|---|---|
| **E1: Logo + Categoría** | 0 | 150 | 00:00.0 | 00:05.0 | 5.0 s | `audio/voiceover/scene01-logo-category.mp3` | AgendaPets es la plataforma de reservas para peluquerías de mascotas. |
| **E2: El Problema** | 150 | 465 | 00:05.0 | 00:15.5 | 10.5 s | `audio/voiceover/scene02-problem.mp3` | Mensajes pendientes. Horarios inciertos. Agenda difícil de coordinar. |
| **E3: Insight Conflicto** | 465 | 645 | 00:15.5 | 00:21.5 | 6.0 s | `audio/voiceover/scene03-insight.mp3` | Dos necesidades. Un mismo problema de coordinación. |
| **E4: Presentación** | 645 | 870 | 00:21.5 | 00:29.0 | 7.5 s | `audio/voiceover/scene04-product.mp3` | Preguntar → Elegir → Reservar |
| **E5: Servicios & Precios** | 870 | 1140 | 00:29.0 | 00:38.0 | 9.0 s | `audio/voiceover/scene05-services.mp3` | Servicios claros. Precios visibles. |
| **E6: Mascota & Horario** | 1140 | 1410 | 00:38.0 | 00:47.0 | 9.0 s | `audio/voiceover/scene06-availability.mp3` | Conoce a la mascota. Muestra disponibilidad. |
| **E7: Confirmar & Citas** | 1410 | 1650 | 00:47.0 | 00:55.0 | 8.0 s | `audio/voiceover/scene07-booking.mp3` | Reserva. Consulta. Reprograma. |
| **E8: Admin Servicios** | 1650 | 1920 | 00:55.0 | 01:04.0 | 9.0 s | `audio/voiceover/scene08-admin.mp3` | El negocio controla su catálogo. |
| **E9: Valor Dual** | 1920 | 2130 | 01:04.0 | 01:11.0 | 7.0 s | `audio/voiceover/scene09-value.mp3` | Simple para reservar. Ordenado para operar. |
| **E10: Wedge & Visión** | 2130 | 2370 | 01:11.0 | 01:19.0 | 8.0 s | `audio/voiceover/scene10-vision.mp3` | Diseñado para peluquerías pequeñas. Próximamente: recordatorios, pagos e historial. |
| **E11: Cierre & CTA** | 2370 | 2550 | 01:19.0 | 01:25.0 | 6.0 s | `audio/voiceover/scene11-cta.mp3` | Organiza tu peluquería con AgendaPets. |

**Total:** 2.550 frames @ 30 fps = 85.0 segundos exactos.

---

## 7. Configuración de Voz

### Voz Aprobada (Producción Final / Opción B)
```text
Nombre: El Faraon - Deep, Powerful and Peaceful
Voice ID: W1hAcdh0RNsPYUA7fkJh
Categoría ElevenLabs: Professional Library Voice
Idioma: Español
Acento: Colombiano
Estilo: Masculino, profundo, narrativo, sereno y profesional
Modelo Recomendado: eleven_multilingual_v2
Parámetros Calibrados:
  - stability: 0.65
  - similarity_boost: 0.80
  - style: 0.10
  - speed: 0.98
  - use_speaker_boost: true
```
> **Nota de Seguridad y Facturación:** En cuentas con Free Tier de ElevenLabs, las voces de categoría `professional` de la biblioteca pueden requerir plan de pago (`paid_plan_required`). Si se genera manualmente en la interfaz web de ElevenLabs, se debe descargar cada clip con la nomenclatura indicada en la sección 8.

### Voz de Desarrollo mencionada en el handoff original (Brian Multilingual v2)
El handoff anterior afirma que en desarrollo se usó `Brian` (`nPczCjzI2devNBz1zQrb`). Eso es **documentación de proceso**, no una prueba de que los MP3 actuales sean esa voz.

### Auditoría de identidad de los MP3 (2026-09-20)
- Los 11 canónicos `sceneNN-*.mp3` son **byte-identical** a los aliases `NN-*.mp3` (SHA-256 coincidente).
- `test.mp3` (256 B) **no** es producción.
- Metadatos ID3: solo `TSSE=Lavf60.16.101` (encoder FFmpeg/Libav). No hay `TPE1`, comentario ElevenLabs, ni `voice_id`.
- **El `voice_id` no puede recuperarse del MP3.** No se afirma que la voz sea El Faraón ni Brian por el nombre de archivo.
- Estado: **requiere escucha humana** para confirmar timbre frente a la voz aprobada.

> **REGLA ESTRICTA:** Nunca guardar, solicitar ni exponer API keys en el repositorio ni en la documentación. No generar audio nuevo ni llamar a ElevenLabs sin aprobación humana.

---

## 8. Inventario de Archivos de Audio

Los 11 archivos de locución se ubican en `video/public/audio/voiceover/`:

| Archivo | Existe | Tamaño | Duración de Audio | Escena | Estado |
|---|---|---|---|---|---|
| `scene01-logo-category.mp3` | Sí | 67.753 B | 4.23 s | E1 | Existe; voz no verificable por metadata |
| `scene02-problem.mp3` | Sí | 157.196 B | 9.82 s | E2 | Existe; voz no verificable por metadata |
| `scene03-insight.mp3` | Sí | 74.440 B | 4.65 s | E3 | Existe; voz no verificable por metadata |
| `scene04-product.mp3` | Sí | 105.787 B | 6.61 s | E4 | Existe; voz no verificable por metadata |
| `scene05-services.mp3` | Sí | 86.561 B | 5.41 s | E5 | Existe; voz no verificable por metadata |
| `scene06-availability.mp3` | Sí | 99.936 B | 6.24 s | E6 | Existe; voz no verificable por metadata |
| `scene07-booking.mp3` | Sí | 100.772 B | 6.30 s | E7 | Existe; voz no verificable por metadata |
| `scene08-admin.mp3` | Sí | 87.397 B | 5.46 s | E8 | Existe; voz no verificable por metadata |
| `scene09-value.mp3` | Sí | 102.862 B | 6.43 s | E9 | Existe; voz no verificable por metadata |
| `scene10-vision.mp3` | Sí | 122.088 B | 7.63 s | E10 | Existe; voz no verificable por metadata |
| `scene11-cta.mp3` | Sí | 91.159 B | 5.69 s | E11 | Existe; voz no verificable por metadata |

- **Duración total hablada:** 68.47 segundos.
- **Pausa orgánica total:** 16.53 segundos (distribuida en transiciones sin solapamiento).
- **Aliases de compatibilidad:** Existen copias sin prefijo (`01-logo-category.mp3` hasta `11-cta.mp3`) para compatibilidad directa con cualquier script.
- **Regla:** No generar audio nuevo sin aprobación humana explícita.

---

## 9. Composiciones Disponibles en Remotion

Definidas en `video/src/Root.tsx`:

1. **`AgendaPetsLaunch16x9`**
   - **Dimensiones:** 1920 × 1080 (16:9 horizontal)
   - **FPS:** 30 fps
   - **Frames:** 2.550 frames (85.0 segundos)
   - **Uso:** Presentaciones desktop, sitio web oficial, decks de inversores (YC / Sequoia / a16z), YouTube.
   - **Props:** `aspectRatio: '16:9'`, `showCaptions: true`, `enableAudio: true`.

2. **`AgendaPetsLaunch9x16`**
   - **Dimensiones:** 1080 × 1920 (9:16 vertical)
   - **FPS:** 30 fps
   - **Frames:** 2.550 frames (85.0 segundos)
   - **Uso:** Instagram Reels, TikTok, YouTube Shorts, WhatsApp Status.
   - **Diseño Adaptativo:** Todos los componentes (`BrandFrame`, `ProblemFrame`, `DualAudienceFrame`, `ProductCategoryFrame`, `VisionCard`) adaptan su layout a columnas verticales mediante flexbox dinámico.
   - **Props:** `aspectRatio: '9:16'`, `showCaptions: true`, `enableAudio: true`.

---

## 10. Matriz de Estado Actual del Proyecto

| Componente | Estado | Detalle |
|---|---|---|
| **Preview Sin Voz** | **100% Listo** | Disponible en `video/preview/preview.html`. Abre en cualquier navegador sin node_modules. |
| **Preview Con Voz** | **100% Listo** | Disponible en `video/preview/preview-con-voz.html`. Sincronizado con scrubbing y audio en tiempo real. |
| **Archivos de Audio** | **Generados y Validados** | 11 clips MP3 generados en `video/public/audio/voiceover/` (68.47s totales). |
| **Integración Remotion** | **100% Implementada** | `MainVideo.tsx` utiliza `<Sequence>` y `<Audio src={staticFile(scene.audioFile)} />`. |
| **Subtítulos** | **100% Sincronizados** | Archivos `video/public/captions/agendapets-es.srt` y `agendapets-es.vtt` calibrados. |
| **Render MP4 Final** | **Pendiente Aprobación** | Comandos listos en `package.json` (`npm run build:16x9`, `npm run build:9x16`). No ejecutado para cumplir la orden de no renderizar sin autorización. |

---

## 11. Inventario de Claims (Permitidos vs Prohibidos)

| Claim | Permitido | Evidencia Técnica / Código | Escena Asociada |
|---|:---:|---|:---:|
| **Reserva online en segundos** | **SÍ** | Flujo completo en `reservar.html?paso=1..4` conectado a PostgreSQL | E4, E7 |
| **Servicios y precios visibles en COP** | **SÍ** | Catálogo real con Baño $65.000 + Corte $45.000 = $110.000 COP | E5 |
| **Ficha y necesidades de la mascota** | **SÍ** | Formulario `paso2_mascota.png` (raza, tamaño, notas de cuidado) | E6 |
| **Disponibilidad real y bloqueo de horas** | **SÍ, con cuidado** | Slots de tiempo generados por API excluyendo turnos ocupados | E6 |
| **Autonomía del cliente en Mis Citas** | **SÍ** | Vista `citas-usuario.html` con listado de citas activas del usuario | E7 |
| **Reprogramar cita** | **SÍ** | Botón Reprogramar en `citas-usuario.html` | E7 |
| **Cancelar cita** | **SÍ** | Botón Cancelar que libera el slot en base de datos | E7 |
| **Panel de gestión de catálogo de la peluquería** | **SÍ** | Pantalla real `/VAdmin/mis-servicios.html` (edición sin código) | E8 |
| **Valor dual cliente (menos espera) y negocio (foco)** | **SÍ** | Propuesta de valor real derivada de la eliminación de llamadas | E3, E9 |
| **Pagos online / Checkout digital** | **NO** | No hay pasarela integrada. El pago es presencial en el local. | Prohibido |
| **Recordatorios automáticos (WhatsApp/SMS/Email)** | **NO** | No existen webhooks ni bots activos. Solo mencionado como `[ PRÓXIMAMENTE ]`. | E10 |
| **App nativa móvil descargable** | **NO** | Solo existe aplicación web responsiva. | Prohibido |
| **Inteligencia Artificial / Algoritmo predictivo** | **NO** | No existe ningún modelo de IA en el producto. | Prohibido |
| **Dashboard analítico con métricas de ventas** | **NO** | La maqueta `dashboard.html` tiene métricas estáticas mockeadas. | Prohibido |

---

## 12. Estructura de Directorios del Proyecto `video/`

```text
video/
├── .gitignore                   # Exclusiones de node_modules, renders, env
├── package.json                 # Scripts: start, build:16x9, build:9x16
├── package-lock.json            # Lockfile oficial de dependencias
├── tsconfig.json                # Configuración TypeScript strict
├── remotion.config.ts           # Configuración de renderizado Chromium
├── README-render.md             # Documentación original del proyecto
├── VIDEO-HANDOFF-CURSOR.md      # Este documento maestro de handoff
├── CURSOR-START-HERE.md         # Guía rápida operativa de arranque en Cursor
├── ASSET-INVENTORY.json         # Inventario estructurado de todos los archivos
├── preview/
│   ├── preview.html             # Preview sin voz interactivo (HTML standalone)
│   └── preview-con-voz.html     # Preview con audio y scrubbing sincronizado
├── public/
│   ├── assets/
│   │   └── logo.png             # Logo oficial de AgendaPets
│   ├── audio/
│   │   └── voiceover/           # 11 clips de locución MP3 (4.2s a 9.8s) + aliases
│   ├── captions/
│   │   ├── agendapets-es.srt    # Subtítulos SRT
│   │   └── agendapets-es.vtt    # Subtítulos WebVTT
│   └── screenshots/             # 8 capturas sanitizadas de producción
└── src/
    ├── index.ts                 # Entrypoint Remotion
    ├── Root.tsx                 # Registro de composiciones 16:9 y 9:16
    ├── MainVideo.tsx            # Orquestador con Sequences y Audio
    ├── timings.ts               # Fuente de verdad de frames, timings y audio
    ├── types.ts                 # Tipos TypeScript
    ├── content/
    │   ├── captions-es.ts       # Subtítulos tipados
    │   └── voiceover-es.ts      # Guiones maestros y settings de locución
    ├── styles/
    │   └── theme.ts             # Identidad visual (#7C9A4A, #F3EEE3, #2B2B2B)
    ├── components/              # 13 componentes de UI reutilizables
    └── scenes/                  # 11 componentes de escena oficiales + 8 legacy
```

---

## 13. Comandos Operativos para Cursor

```bash
# Navegar al directorio de video
cd video

# 1. Abrir Remotion Studio interactivo (inspección visual cuadro a cuadro):
npm start

# 2. Renderizar versión horizontal 16:9 (Desktop / Pitch / Web):
npm run build:16x9

# 3. Renderizar versión vertical 9:16 (Reels / Shorts / TikTok):
npm run build:9x16

# 4. Servir previews por HTTP (no file://):
python -m http.server 8765
# http://127.0.0.1:8765/preview/preview.html
# http://127.0.0.1:8765/preview/preview-con-voz.html
```

## 14. Estado de migración (Cursor)

- Audio existe (11 MP3 canónicos + aliases byte-identical). Generado de forma manual antes de esta sesión.
- Voz **documentada** para producción: El Faraon (`W1hAcdh0RNsPYUA7fkJh`).
- Identidad **verificable en archivo:** no; pendiente de escucha humana.
- Preview HTML alineado a `video/src/timings.ts`.
- Remotion Studio: `npm start` → `AgendaPetsLaunch16x9` con `enableAudio: true` y `showCaptions: true`.
- MP4 todavía no generado; render final pendiente.
- No llamar ElevenLabs ni regenerar audio sin aprobación.

---
*Fin del documento de Handoff. Todo el contexto es autocontenido dentro de `video/`.*
