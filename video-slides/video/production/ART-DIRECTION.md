# AgendaPets — Dirección de arte

**Estado:** Propuesta de preproducción. No sustituye el producto real ni modifica sus assets.  
**Base observada:** logo de AgendaPets; screenshots de reserva, mascota, calendario, confirmación, Mis citas y Mis servicios; `design-system.ts` actual.

## Diagnóstico de material existente

### Activos que informan la dirección

| Activo | Hallazgo | Uso en producción |
|---|---|---|
| `assets/logo.png` | Calendario, mascotas y check con oliva/crema | Fuente de la paleta, formas suaves y semántica de confirmación |
| `paso1_servicios.png` | Fondo crema, filas claras, acento verde funcional | Referencia de catálogo, jerarquía y total COP |
| `paso2_mascota.png` | Paso dedicado y ficha clara de Firulais | Referencia del estado Mascota |
| `paso3_fecha_hora.png` | Paso a paso, calendario, slots ocupados y disponibles | Referencia de estructura de disponibilidad |
| `paso4_confirmar_reserva.png` / `cita_confirmada_modal.png` | Resumen y confirmación | Referencia de información, no de composición de video |
| `mis_citas_usuario.png` | Una cita y acciones de gestión | Referencia de estado persistido |
| `admin_mis_servicios.png` | Catálogo administrable con duración, precio, visibilidad y edición | Referencia de E8; no es dashboard |

### Material que no debe convertirse en plano literal

`landing_page.png` contiene texto y datos que no son claims aprobados del video (por ejemplo, métricas, calificaciones y aviso por correo). Puede orientar la temperatura, el uso de crema y la sensación de cuidado, pero no debe usarse como superficie visible ni como fuente de copy.

Los screenshots no se destruyen, editan ni copian. La producción utiliza representaciones construidas en Remotion para conservar continuidad, legibilidad y control de claims.

## Concepto de imagen

### Mundo visual

Un entorno de trabajo luminoso y cuidado:

- fondo crema cálido, mate y con profundidad controlada;
- superficies blancas o crema casi blanca que se separan del fondo por sombra de contacto y borde tenue;
- tinta profunda para estructura, jerarquía y lectura;
- sage como acción, selección, progreso y confirmación;
- color de advertencia solo para falta de disponibilidad o fricción, sin volver toda la película terracota.

La profundidad proviene de relación física entre capas, no de gradientes, neón o efectos de UI.

## Paleta y función

La paleta propuesta se deriva del logo y se alinea con `src/design-system.ts`.

| Token | Valor | Función |
|---|---:|---|
| Fondo cálido | `#F4EFE4` | Canvas base |
| Fondo profundo | `#EBE4D6` | Separación de planos, no panel principal |
| Superficie crema | `#FFFcf7` | Material principal de producto |
| Superficie elevada | `#FFFFFF` | Controles, tabla activa, confirmación |
| Tinta | `#2A2A28` | Texto principal, estructura |
| Tinta secundaria | `#5C5A55` | Descripción y metadatos |
| Tinta tenue | `#8A8680` | Etiquetas, estados inactivos |
| Sage | `#7C9A4A` | Selección y CTA funcional |
| Sage oscuro | `#5B7534` | Confirmación, texto de acento, foco |
| Sage suave | `#E7EEDC` | Estado seleccionado, superficie de apoyo |
| Ocupado | `#D9D4C8` | Slot no disponible, estado inactivo |
| Precaución | `#C4A574` | Foco de fricción, nunca CTA |

### Regla de proporción

```text
70% crema / blanco
20% tinta / neutros
10% sage funcional
```

El sage no puede actuar como background dominante de una escena completa salvo una superficie funcional pequeña.

## Tipografía

| Rol | Familia | Peso | Uso |
|---|---|---:|---|
| Marca / título de producto | Comfortaa | 600–700 | Nombre AgendaPets y títulos de alta intención |
| UI / datos / captions | Montserrat | 500–700 | Navegación, filas, precios, acciones |
| Monoespaciada | Ninguna por defecto | — | Solo URL dentro del chrome; no es un elemento hero |

### Escala

| Nivel | 16:9 | 9:16 | Regla |
|---|---:|---:|---|
| Display de escena | 46–56 px | 30–36 px | Máximo dos líneas |
| Título de superficie | 28–32 px | 20–24 px | Una jerarquía por plano |
| Título de UI | 18–22 px | 16–20 px | Uso frecuente |
| Cuerpo UI | 14–16 px | 13–15 px | Nunca menor de 13 px en vertical |
| Metadata | 11–12 px | 11–12 px | Mayúsculas solo en etiquetas cortas |

No usar titulares largos de marketing encima de una interfaz hero. La voz lleva la proposición; el producto lleva la prueba.

## Grid y layout

### 16:9

- Safe zone: 5% lateral, 7% superior, 11% inferior (caption).
- Grid: 12 columnas; gutter 24–32 px virtuales.
- Producto hero: 8–10 columnas; panel auxiliar: 2–4 columnas.
- El plano debe retener aire lateral; no centrar todo por defecto.

### 9:16

- Safe zone: 7% lateral, 6% superior, 12% inferior (caption).
- Grid: 4 columnas; gutter 12–16 px virtuales.
- Marca o título arriba; una superficie de producto debajo.
- Resumen, edición o control secundario se apilan; nunca se miniaturizan para conservar una segunda columna.

## Superficies, bordes y sombras

| Elemento | Dirección |
|---|---|
| Panel principal | Radio 20–28, borde de 1 px al 8% de tinta |
| Fila de lista | Radio 10–14, borde tenue; altura suficiente para servicio, duración y precio |
| Estado seleccionado | Sage suave + borde sage; el color explica estado |
| Input en foco | Anillo de foco sage controlado; no glow |
| Botón primario | Sage sólido, texto blanco, una sola acción por viewport |
| Sombra de panel | Contacto suave; no sombra azulada ni float excesivo |
| Overlay | Solo cuando confirma o dirige lectura; no tapar el producto |

Las sombras se comportan como luz de estudio difusa desde arriba, no como sombras de plantilla. Ningún plano usa una sombra que haga parecer flotante un elemento que debería pertenecer a la interfaz.

## Iconografía

- SVG de trazo redondeado, peso único, 1.5–1.75 px.
- Iconos limitados a calendario, reloj, mascota, check, tijeras, mensaje, teléfono y lock.
- No emojis como iconografía de producto.
- El check es semántico: avance, selección o confirmación; no decoración.

## Tratamiento de browser / device

No se usa un navegador con botones de colores como señal automática de “producto real”.

Se permite un chrome mínimo cuando:

- ancla la interfaz como plataforma web;
- mantiene la continuidad entre reserva, Mis citas y administración;
- no ocupa más de 5–7% de la altura de superficie.

El browser se ve como una superficie de trabajo, no como una ventana flotante de presentación. No usar perspectiva extrema ni frame de laptop.

## Densidad

- Cada plano: un sujeto principal, uno secundario como máximo.
- Cada superficie: una acción, un resultado visible.
- Las escenas de problema contienen más densidad por intención narrativa; al revelar el producto, la densidad baja.
- No usar colecciones de chips, badges, ilustraciones, tooltips y controles simultáneamente.

## Dirección de fotografía virtual

| Variable | Regla |
|---|---|
| Punto de vista | Frontal, ligeramente elevado cuando hay profundidad; nunca perspectiva dramática |
| Escala | UI suficiente para leer estados, no microscopio de píxeles ni pantalla completa inerte |
| Contraste | Fondo/substrato claro; tinta sostiene estructura; sage concentra acción |
| Luz | Suave, cálida, direccional mínima |
| Profundidad | Dos o tres planos máximos: fondo, superficie, control focal |
| Cámara | Estable; encuadre cambia por causa de estado, no movimiento constante |

## Sistema único de interfaz

Reserva, mascota, calendario, confirmación, Mis citas y administración deben compartir:

- nombre de marca y manejo de header;
- radios, bordes, tipografía y spacing;
- fila de datos: título, metadata, acción;
- acción primaria sage y estado seleccionado;
- resumen financiero visible solo cuando sirve a la decisión;
- semántica estable de check/confirmación.

La administración tiene más densidad que la reserva, pero no adopta otra marca ni se vuelve dashboard.

## Reglas de copy visual

- La interfaz puede nombrar datos demostrables: servicios, precios, Firulais, duración, día y hora.
- Los captions cortos orientan; no deben duplicar toda la frase de voz.
- No nuevos slogans ni promesas.
- “Próximamente” es obligatorio para recordatorios, pagos e historial.
- Nunca incluir cifras como reputación, volumen, años de experiencia, ahorro de tiempo o respuestas automáticas.

## Checklist de dirección de arte

- [ ] La acción sage se entiende sin leer.
- [ ] Fondo, superficie y borde son distinguibles sin contraste excesivo.
- [ ] Ningún texto de UI es menor a 13 px en vertical.
- [ ] El caption no tapa la acción principal.
- [ ] Un screenshot no aporta claims heredados.
- [ ] La escena no parece otra aplicación al cambiar de reserva a administración.
