# AgendaPets — Storyboard técnico

**Fuente de timing congelada:** `video/src/timings.ts`  
**FPS:** 30 · **Duración total:** 2550 frames / 85.0 segundos  
**Regla:** la voz describe; la imagen demuestra; la interfaz prueba que el producto existe.

## Convención de montaje

- Un plano tiene una acción dominante. Los elementos secundarios permanecen quietos hasta que la acción principal ha sido leída.
- La cámara virtual observa una superficie de producto a escala realista. No recorre la UI para esconder debilidades.
- La transición se basa en continuidad de posición, color o estado: una selección deja un estado que justifica el plano siguiente.
- Los textos de `captionText` siguen siendo una capa visual congelada; el storyboard propone reducir su competencia con el sujeto principal, no reescribirlos.

## Tabla maestra

| Escena | Función narrativa | Plano/composición | Acción principal | Estado final | Transición |
|---|---|---|---|---|---|
| E1 | Identificar categoría y promesa | Plano de marca con una superficie de reserva emergente | La marca abre espacio para el producto | Primer estado de reserva visible | La superficie asciende y reemplaza el plano de marca |
| E2 | Hacer tangible la fragmentación | Plano cenital/ortogonal de fuentes dispersas que confluyen en agenda | Tres solicitudes llegan a una agenda con ambigüedad | Agenda saturada | La compresión visual prepara el contraste de E3 |
| E3 | Formular el conflicto dual | Dos campos de atención con interferencia central | Cliente y peluquería quedan separados por coordinación manual | Necesidad de una interfaz común | El eje central se ordena en la barra de progreso de E4 |
| E4 | Revelar la solución | Hero shot de la interfaz de reserva | El sistema revela pasos, catálogo y resumen como una unidad | Flujo de reserva activo | La selección del catálogo continúa en E5 |
| E5 | Probar transparencia de catálogo | Plano de producto de la lista de servicios | Se selecciona servicio; resumen refleja el estado | Catálogo con selección y total | La selección empuja el paso Mascota |
| E6 | Probar continuidad del flujo | Mismo shell: mascota cambia a calendario | Firulais queda confirmado; el estado avanza; se elige 10:00 | Horario seleccionado | El dato de cita ya listo pasa al resumen de E7 |
| E7 | Probar confianza y autonomía | Resumen confirma; misma superficie cambia a Mis citas | Confirmación discreta se convierte en una cita persistida | Cita registrada con acciones | La cita se usa como consecuencia en E9 |
| E8 | Probar control del negocio | Panel administrativo en dos beats | Catálogo se enfoca; fila entra en edición; se confirma guardado | Catálogo actualizado visualmente | La operación ordenada alimenta valor dual |
| E9 | Mostrar resultado para dos públicos | Dos campos conectados por una reserva | Una misma cita resuelve espera e interrupción | Equilibrio visual | El flujo se abstrae a un sistema en E10 |
| E10 | Ubicar el wedge y la visión | Vista de operación actual + futuro delimitado | Sistema actual se estabiliza; futuro se mantiene en zona separada | Presente claro, futuro etiquetado | Reducción del sistema hacia marca de E11 |
| E11 | Fijar marca y beneficio | Plano final de marca + silueta de producto | La superficie se reduce a firma; la marca queda estable | Identidad recordable | Fin; eco del lenguaje de E1 |

---

## Detalle por escena

### E1 — Logo y categoría

| Campo | Dirección |
|---|---|
| Timing | 0–150 / 0.0–5.0 s |
| Sujeto principal | Marca AgendaPets y la primera superficie de reserva |
| Estado inicial | Fondo crema iluminado con marca contenida; no un logo gigantesco |
| Transformación | Una superficie de producto entra desde el borde inferior y gana prioridad sobre la marca |
| Estado final | Barra de producto, paso Servicios y primer bloque del catálogo visibles |
| Entrada / salida | Entrada por opacidad y 8–12 px; salida por transferencia de prioridad hacia el producto |
| 16:9 | Marca en tercio superior; superficie amplia anclada al eje central inferior |
| 9:16 | Marca arriba; producto ocupa la mitad inferior; copy no supera dos líneas visibles |
| Punto de atención | Paso “Servicios” de la superficie emergente |
| Interfaz | Shell de reserva, no screenshot completo |
| Riesgo | `captionText` de E1 es largo y puede competir con la superficie; tratar como overlay de baja altura |

### E2 — Problema operativo

| Campo | Dirección |
|---|---|
| Timing | 150–465 / 5.0–15.5 s |
| Sujeto principal | Agenda manual comprimida por solicitudes entrantes |
| Estado inicial | Llamada, mensaje y solicitud existen a distancia de la agenda |
| Transformación | Las tres fuentes convergen, ocupan atención y dejan huecos/incertidumbre en una agenda |
| Estado final | Agenda visualmente congestionada, sin claridad de disponibilidad |
| Entrada / salida | Entradas escalonadas; la agenda no vibra ni se sacude; la presión nace de la densidad |
| 16:9 | Fuentes a la izquierda; agenda dominante a la derecha |
| 9:16 | Fuentes arriba en secuencia; agenda abajo, con lectura vertical limpia |
| Punto de atención | Una sola fila ambigua a la vez; no todos los problemas simultáneamente |
| Interfaz | Agenda conceptual, no un dashboard ni una métrica |
| Riesgo | No inventar conteos, tiempos perdidos ni mensajes de plataformas específicas |

### E3 — Cliente y peluquero

| Campo | Dirección |
|---|---|
| Timing | 465–645 / 15.5–21.5 s |
| Sujeto principal | Dos campos de atención separados por coordinación manual |
| Estado inicial | Cliente busca precio/turno; peluquero está concentrado en el cuidado |
| Transformación | Un eje central de coordinación se vuelve el problema visible |
| Estado final | Los dos lados quedan listos para recibir una misma superficie de reserva |
| Entrada / salida | Cliente primero; peluquería después; eje central al final |
| 16:9 | Dos mitades con un canal central estrecho |
| 9:16 | Cliente en bloque superior, peluquería inferior; eje como transición entre ambos |
| Punto de atención | La interferencia, no las dos cards |
| Interfaz | Estados breves, sin texto conversacional inventado |
| Riesgo | No dramatizar con iconos, emojis o situaciones caricaturescas |

### E4 — Reveal de producto

| Campo | Dirección |
|---|---|
| Timing | 645–870 / 21.5–29.0 s |
| Sujeto principal | Interfaz de reserva AgendaPets |
| Estado inicial | Eje de coordinación de E3 se ordena en una progresión de pasos |
| Transformación | Aparecen shell, pasos, dos servicios y resumen; la selección produce un total coherente |
| Estado final | Catálogo estable, primer paso activo y “Continuar” disponible |
| Entrada / salida | Reveal de estructura antes de detalles; una selección al final abre E5 |
| 16:9 | Superficie central amplia; resumen lateral derecho |
| 9:16 | Encabezado y pasos compactos; catálogo seguido por resumen inferior |
| Punto de atención | La relación servicio seleccionado → resumen |
| Interfaz | Shell de reserva, catálogo y resumen; datos congelados: Baño $65.000, Corte $45.000, total $110.000 |
| Riesgo | No introducir hero copy adicional ni convertir el reveal en una landing |

### E5 — Servicios y precios

| Campo | Dirección |
|---|---|
| Timing | 870–1140 / 29.0–38.0 s |
| Sujeto principal | Lista de servicios y selección |
| Estado inicial | Catálogo sin una decisión final |
| Transformación | La selección cambia el borde, el control y el resumen; el botón pasa a estado listo |
| Estado final | Dos servicios elegidos, duración 1 h 45 min y total $110.000 |
| Entrada / salida | Filas aparecen de arriba abajo; selección sucede una por una; no aparece un cursor decorativo |
| 16:9 | Lista a la izquierda, resumen a la derecha |
| 9:16 | Lista primero, resumen como panel inferior fijo dentro de la superficie |
| Punto de atención | La segunda selección y el total resultante |
| Interfaz | Basada en `paso1_servicios.png`, pero construida en el sistema común |
| Riesgo | Los screenshots muestran más servicios; no simplificar de forma que parezca un producto distinto |

### E6 — Mascota y disponibilidad

| Campo | Dirección |
|---|---|
| Timing | 1140–1410 / 38.0–47.0 s |
| Sujeto principal | Continuidad de la reserva |
| Estado inicial | Ficha de Firulais completa |
| Transformación | Paso Mascota queda confirmado, el mismo viewport cambia a Fecha y aparecen horas ocupadas/disponibles; 10:00 se selecciona |
| Estado final | Miércoles / 10:00 queda seleccionado |
| Entrada / salida | No corte a una segunda pantalla aislada: mismo header, misma barra de pasos, contenido reemplazado por foco |
| 16:9 | Ficha breve a la izquierda; calendario y horarios como plano de acción principal |
| 9:16 | Ficha se contrae hacia resumen y calendario toma la parte baja |
| Punto de atención | Selección de 10:00 frente a slots ocupados |
| Interfaz | Referencia: `paso2_mascota.png` y `paso3_fecha_hora.png` |
| Riesgo | Las fechas de screenshots son de referencia; no afirmar disponibilidad fuera del estado demostrado |

### E7 — Confirmación y Mis citas

| Campo | Dirección |
|---|---|
| Timing | 1410–1650 / 47.0–55.0 s |
| Sujeto principal | Cita registrada |
| Estado inicial | Resumen de reserva con servicio, mascota, día y hora |
| Transformación | Confirmación discreta; el resumen se convierte en una fila de Mis citas con Reprogramar/Cancelar |
| Estado final | Cita persistida y gestionable |
| Entrada / salida | Confirmación como cambio de estado, no modal grande que interrumpa el flujo |
| 16:9 | Resumen centrado; transición lateral a Mis citas |
| 9:16 | Resumen vertical; tarjeta de cita ocupa el mismo rectángulo al cambiar de estado |
| Punto de atención | Estado “Confirmada” de la cita |
| Interfaz | Referencia: `paso4_confirmar_reserva.png`, `cita_confirmada_modal.png`, `mis_citas_usuario.png` |
| Riesgo | No prometer cambios instantáneos adicionales ni notificaciones automáticas |

### E8 — Administración

| Campo | Dirección |
|---|---|
| Timing | 1650–1920 / 55.0–64.0 s |
| Sujeto principal | Catálogo administrable |
| Estado inicial | Panel de servicios ordenado, con filas de nombre, duración, precio y visibilidad |
| Transformación | Beat 1: se fija la fila de Baño Básico. Beat 2: la fila entra en edición y el estado guardado confirma la actualización visual |
| Estado final | Panel vuelve a estado estable, fila visible y guardada |
| Entrada / salida | Panel aparece ya operativo; el foco viaja de tabla a campo de edición y regresa a la tabla |
| 16:9 | Navegación lateral delgada; tabla como foco; editor contextual a la derecha o debajo |
| 9:16 | Sin navegación lateral; filas y editor apilados, sin reducir tipografía |
| Punto de atención | Precio/duración como datos controlables, seguido de “Guardado” |
| Interfaz | Referencia: `admin_mis_servicios.png`; jamás `VAdmin/dashboard.html` |
| Riesgo | No mostrar analítica, métricas, inventar actualizaciones de precio ni sugerir publicación automática fuera del catálogo |

### E9 — Valor dual

| Campo | Dirección |
|---|---|
| Timing | 1920–2130 / 64.0–71.0 s |
| Sujeto principal | Una reserva como objeto compartido |
| Estado inicial | Cita confirmada conecta ambos lados |
| Transformación | En cliente, desaparece la espera; en negocio, desaparece la coordinación manual |
| Estado final | Dos resultados equilibrados, ligados por el mismo dato de cita |
| Entrada / salida | El objeto central es la reserva, no dos frases de marketing |
| 16:9 | Dos paneles conectados por una línea/dato central |
| 9:16 | Panel cliente → reserva → panel negocio en pila vertical |
| Punto de atención | La conexión, no el texto de ambos beneficios |
| Interfaz | Fragmentos del mismo sistema de reserva |
| Riesgo | No cuantificar ahorro ni usar métricas sin evidencia |

### E10 — Visión

| Campo | Dirección |
|---|---|
| Timing | 2130–2370 / 71.0–79.0 s |
| Sujeto principal | Operación pequeña organizada |
| Estado inicial | La cita y el catálogo ya están ordenados |
| Transformación | El sistema actual se compone en una vista operativa; futuros posibles permanecen separados y etiquetados “Próximamente” |
| Estado final | AgendaPets se entiende como punto de partida enfocado |
| Entrada / salida | El sistema se reduce a su estructura esencial para llegar al cierre |
| 16:9 | Operación actual dominante; futuro como columna secundaria delimitada |
| 9:16 | Operación actual arriba; futuro abajo con etiqueta inequívoca |
| Punto de atención | Presente operativo primero; futuro solo después |
| Interfaz | Calendario/catálogo actuales; etiquetas futuras no interactivas |
| Riesgo | Recordatorios, pagos e historial nunca pueden parecer implementados |

### E11 — Cierre y CTA

| Campo | Dirección |
|---|---|
| Timing | 2370–2550 / 79.0–85.0 s |
| Sujeto principal | Marca + silueta de producto |
| Estado inicial | Vista de sistema reducida |
| Transformación | La interfaz se simplifica a una firma de reserva; marca adquiere prioridad; beneficio queda estable |
| Estado final | Logo, idea principal y una superficie de producto reconocible |
| Entrada / salida | Sin nueva animación de CTA; retención y espacio negativo para terminar |
| 16:9 | Marca centrada con producto reducido debajo |
| 9:16 | Marca en mitad superior; producto simplificado en inferior; URL solo si es legible |
| Punto de atención | La marca y la superficie de reserva, en ese orden |
| Interfaz | Eco de E1, no una tarjeta de “próximamente” |
| Riesgo | No terminar con botón gigante, URL ilegible o un slogan adicional |

## Prioridad de producción

Antes de intervenir las 11 escenas se prototiparán y revisarán:

1. **E1** — hook, tono y relación marca-producto.
2. **E4** — reveal de sistema.
3. **E8** — credibilidad B2B con dos beats.
4. **E11** — memoria, cierre y eco de apertura.

La producción de E2, E5, E6 y E7 solo comienza cuando el sistema visual de esas cuatro haya pasado Gate 2 y Gate 3.
