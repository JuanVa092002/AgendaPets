# Auditoría del movimiento y los estilos de 11 portadas

**7 de diciembre de 2026 · AgendaPets**

Holded es el referente principal para demostrar una tarea con piezas de interfaz. ClickUp aporta una técnica de continuidad entre dos secciones. Make y Konfío muestran dos maneras de dirigir la atención durante el scroll. Para AgendaPets, aplicaría estos patrones a una sola historia de reserva, aprovechando la demo y la sección de transformación que ya existen.

## Alcance y método

Abrí las once portadas en el navegador y recorrí sus tramos hasta el pie de página. En escritorio usé un viewport de 1367 × 1246 px. En las escenas prioritarias repetí el recorrido con posiciones de scroll concretas y comparé geometría, transformaciones, opacidad, estado de las animaciones y capas. Inspeccioné el DOM renderizado, los estilos computados, las reglas accesibles por CSSOM y los elementos de medios. Probé controles de Holded, Calendly y Pactos. Comparé Holded, ClickUp, Make, Konfío y Calendly a 390 × 844 px.

El informe cubre las portadas y tres páginas públicas de producto. Es un inventario de efectos observados y de las reglas que ayudan a explicarlos. Algunas hojas de Make y monday.com no eran legibles por CSSOM. Los nombres de bibliotecas, clases y archivos son pistas sobre la implementación. Se atribuye un motor a una escena únicamente cuando hay evidencia específica. El navegador tampoco expone por CSSOM cómo se dibuja cada fotograma de un canvas o cómo se produce un video. La evidencia de movimiento reducido se obtuvo de las reglas CSS. Queda pendiente verificar todos los recorridos con la preferencia activada y medir rendimiento en dispositivos reales.

## Holded · La referencia principal

El sistema usa Inter. En el escritorio observado, el titular de portada mide 56 px y los títulos de sección suelen medir 48 px. El tamaño del titular baja a 32 px en móvil. El texto oscuro de los bloques claros se midió en `rgb(18, 25, 38)`. El escáner invierte el contraste y usa un fondo oscuro con texto claro. Esa alternancia diferencia demostraciones manteniendo la misma jerarquía tipográfica.

| Tramo | Qué cambia y cuándo | Evidencia |
|---|---|---|
| Primera pantalla → vista de producto | La maqueta entra desde abajo y desde el fondo, con una ligera inclinación. Termina alineada y nítida. El pulso del indicador queda en una capa pequeña. | `platform-arrive` dura 1,4 s, tiene 200 ms de espera y usa una curva de salida pronunciada. El arranque combina opacidad 0, descenso de 56 px, profundidad de −300 px y rotación X de 5°. El pulso observado dura 1,6 s y se repite. |
| Banda de marcas | La pista se desplaza lateralmente y se disuelve en los bordes. Las marcas repetidas sostienen la continuidad. | Tras 2 s de espera, la pista recorre la mitad de su ancho en 45 s, de forma lineal y continua. La máscara de borde se aplica al contenedor. |
| Conversación de ejemplo | Los mensajes y las filas aparecen por etapas. El público puede abrir el selector de preguntas. Los ejemplos muestran el cambio en los datos. | Entrada de mensajes de 500 ms con opacidad, desplazamiento de 14 px y una escala inicial de 0,985. Otra entrada de fila usa 350 ms. En esta zona también hay canvas separados de los mensajes. |
| Facturación, contabilidad y tesorería | El acordeón cambia la explicación y el estado expandido sin perder el contexto de la maqueta. Probé el cambio de Facturación a Contabilidad. | Cambió `aria-expanded` en ambos botones. La entrada suave del contenido dura 500 ms y combina 10 px de desplazamiento con opacidad. |
| Escáner | Una línea barre el recibo y un punto pulsa como indicador. Se ve un estado en reposo antes de que el bloque entre en pantalla. | La línea y el pulso pasaron de `paused` a `running` al entrar. La línea tarda 2,6 s por ciclo, recorre de −46 a 236 px y mantiene la posición final desde el 60% del ciclo. El pulso dura 1 s. Tras salir, ambos aún figuraban activos en las muestras siguientes. |
| ERP e integraciones | Los conectores animados indican circulación y dos pistas de componentes se desplazan en direcciones opuestas. | El flujo de líneas modifica `stroke-dashoffset` en un ciclo observado de 3 s. Las pistas de componentes usan ciclos de 40 y 46 s. |
| Diferenciadores → testimonios → preguntas → cierre | Los efectos se vuelven más localizados. Hay canvas en tarjetas, una tarjeta flotante, pestañas de historias y una columna de contexto fijada en las preguntas. | La flotación dura 7 s. La columna de preguntas fija su posición a 112 px desde arriba en escritorio. En el cierre se detectó un pulso de 2,4 s. |

**Regla transferible.** El movimiento de la maqueta tiene que enseñar el paso que acaba de ocurrir. En AgendaPets, la elección del servicio debería cambiar el precio y la duración, el turno debería actualizar el resumen y la confirmación debería crear el estado visible en la agenda de ejemplo. El texto y los controles permanecen como HTML. Las reglas de Holded para movimiento reducido desactivan varias entradas, el escáner y pistas de logos. [Portada de Holded](https://www.holded.com/) · [Facturación de Holded](https://www.holded.com/invoicing-software)

## ClickUp · Cómo llega el antifaz al rostro

La secuencia usa capas. El antifaz es una imagen WebP independiente, con una base de unos 620 × 316 px. Debajo hay un retrato repetido en una capa de sombra y una capa principal, además de fondo, textura, elipse y anotaciones. En el escritorio capturé una versión con el antifaz aislado bajo el titular y otra con el accesorio alineado sobre los ojos.

| Scroll de documento, aprox. | Antifaz | Lo que hace la escena |
|---:|---|---|
| 2.725 px | Escala 0,85 | Se acerca desde la mitad inferior de la ventana. |
| 3.025 px | Escala 0,94 | Sigue creciendo y se separa del bloque anterior. |
| 3.250 px | Escala 0,98 | Llega casi a su tamaño base mientras empieza a entrar el fondo de la siguiente sección. |
| 3.500 px | `position: fixed`, escala 0,91 | El antifaz se mantiene cerca del centro mientras el retrato sube. El contenedor `pin-spacer` conserva espacio en el flujo. |
| 3.800 px | Sigue fijado, escala 0,69 | Se reajusta hacia el tamaño del rostro en la siguiente composición. |
| 3.980 px | Alineado con los ojos en la captura | El retrato principal ya se está revelando. Su opacidad medida en esa muestra fue de aproximadamente 0,49. |
| 4.200 px | Liberado, escala 0,60 | Vuelve con su sección y conserva un desplazamiento vertical en la transformación en línea. |

Al invertir el scroll, el antifaz volvió al tramo anterior. Dos muestras casi en la misma coordenada, tomadas inmediatamente después de desplazamientos distintos, produjeron escalas distintas. Eso es compatible con un seguimiento suavizado. No quedó verificada la duración del suavizado ni la función exacta que lo calcula. La escena revela el retrato por opacidad y alinea imágenes separadas. El antifaz inspeccionado no tenía `mask-image` ni `clip-path` aplicados.

A 390 px el antifaz independiente tiene `display: none`. Se usa un retrato móvil ya compuesto con el antifaz. Fuera de la escena, hay bucles locales como el borde degradado del hero de 1,5 s y animaciones en tarjetas de IA. Algunas de esas animaciones figuraban pausadas en el primer muestreo, antes de llegar al bloque. [ClickUp](https://clickup.com/)

## Make y Konfío · Dos formas de dirigir la atención con scroll

### Make · Una pila de tarjetas con relevo

La portada de Make usa Satoshi y un titular de 60 px en escritorio. La animación de medios del hero pertenece a un elemento `video` en bucle, silenciado y con `preload="none"` observado. El atributo `autoplay` estaba ausente. El estado de carga y el ciclo de ese video son independientes de la pila.

En «One AI Automation platform», un contenedor relativo de unos 4.735 px sostiene una ventana `sticky` de un viewport. Tres tarjetas absolutas superpuestas mantienen su orden de capas. Al avanzar, la de arriba se desplaza hacia arriba mientras la siguiente escala y pasa al primer plano. La imagen o el medio de la tarjeta saliente termina con opacidad cero. En torno a 6.600 px, la primera tarjeta tenía una traslación vertical de −775 px. A 7.800 px estaba en −1.120 px con su medio oculto, mientras la segunda seguía moviéndose. A 9.200 px la tercera ya ocupaba el primer plano y el contenedor comenzaba a salir de la fijación. A 390 px permanecen el contenedor `sticky` y las tres tarjetas absolutas, con anchos ajustados.

**Aplicación.** Si AgendaPets presenta una pila, cada relevo debe cambiar la tarea que se está mostrando. Una tarjeta de selección de servicio puede entregar el foco visual a disponibilidad y la última a confirmación. Mantener los CTA del sitio fuera de la zona animada evita que la acción principal quede arrastrada con una tarjeta. [Make](https://www.make.com/)

### Konfío · Una tarjeta protagonista dentro del conjunto

La portada combina Gilroy, texto negro sobre blanco y una sección de beneficios que cambia a violeta y negro. El recorrido de facturación tiene su propio bloque `sticky`, a 92 px desde arriba. Más adelante, el bloque de beneficios fija una escena de altura de pantalla en el borde superior. Allí la tarjeta activa gana tamaño y énfasis por un gradiente radial. Las demás ceden espacio sin desaparecer.

En la transición observada hacia 4.900 px, una tarjeta tenía escalas aproximadas de 1,77 en X y 1,49 en Y. La siguiente estaba comprimida a 0,63 y 0,71. Dentro de las tarjetas también se aplicaban escalas inversas a partes del contenido. Capturé un fotograma intermedio en el que el cuerpo de texto aún se veía comprimido. Hacia 6.100 px la tarjeta central asumió el énfasis, con escala horizontal cercana a 1,98 y gradiente casi opaco. En móvil se oculta la composición de escritorio y se muestra otra escena `sticky` de ancho completo. El DOM incluía cinco elementos de video en una de las lecturas. Eso no equivale a cinco videos reproduciéndose simultáneamente.

**Aplicación.** Usaría el cambio de énfasis para enseñar qué paso está activo. Mantendría estables el texto, el botón y la información que el visitante necesita leer mientras se transforma el contenedor. [Konfío](https://konfio.mx/)

## Calendly · Progreso, control manual y visual fijado

La portada combina Calendly Sans de 72 px para el titular de escritorio y Geist en el panel de producto observado. El titular baja a 40 px en móvil. El selector del hero usa un indicador de progreso lineal de 6 s. Al seleccionar «Payments», `aria-selected` cambió de inmediato, y en esa primera muestra la transición de opacidad aún conservaba visible el panel anterior. Los paneles comparten una celda de cuadrícula. Así la transición tiene un marco estable.

Más abajo, el encabezado y el visual de «A better way to book your meetings» tienen `position: sticky` con un desplazamiento superior de 164 px. En escritorio grande, la envoltura del visual mide 580 px. Se observaron canvas en bloques de producto. En la página pública de Scheduling reaparece el sistema de contenido explicativo con visual fijado, y hay bloques fijados a 68 px para ejemplos más largos. La interfaz permite revisar cada caso manteniendo el contexto del producto. [Calendly](https://calendly.com/) · [Calendly Scheduling](https://calendly.com/scheduling)

## Los otros seis referentes

| Sitio | Entrada, movimiento durante el recorrido y comportamiento observado | Aplicación a AgendaPets |
|---|---|---|
| **monday.com** | El dominio global redirigió a la portada en español. Poppins a 72 px en el titular. Se detectó una pista de logos con traslación horizontal y segmentos con elementos `sticky`, incluida la agrupación de tarjetas de «Trabaja sin límites». La página cargó GSAP, ScrollTrigger, SplitText y Swiper. La presencia de los scripts no identifica qué biblioteca controla cada efecto. | Mantener juntos el contexto y el caso activo. Aplicar una entrada persistente de producto donde ayude a comparar, con control manual visible. [monday.com](https://monday.com/lang/es) |
| **Simetrik** | En el hero, Aeonik Medium de 68 px sobre negro con imágenes de producto. En tramos de capacidades se vio el cambio a la clase `show` y un desplazamiento vertical de entrada, cerca de 43 px en muestras iniciales. En dos lecturas al mismo carrusel de logos su pista siguió cambiando de X al quedar fuera de la primera pantalla. El control del video se probó y no se confirmó reproducción. El motor de conciliación reutiliza la exposición mediante secciones, cifras y capturas. | Usar entradas discretas para diagramas y texto, y reservar los medios ricos para una demostración que el usuario pueda abrir. [Portada](https://simetrik.com/) · [Motor de conciliación](https://simetrik.com/reconciliation-software/) |
| **Shopify Colombia** | Titulares de 96 px con Shopify Inter y escenas de comercio a todo ancho. En el hero se midieron siete nombres de animación de frases con un ciclo de 28,8 s. Más abajo se detectaron videos diferidos y elementos de flotación u órbita inicialmente pausados. La navegación superior se mantiene visible por tramos. | Cambiar contenido dentro de un marco de tamaño estable. Mantener visible una promesa permanente mientras rotan los ejemplos secundarios. [Shopify Colombia](https://www.shopify.com/co) |
| **Brevo** | Titular de 40 px con Tomato Grotesk semibold en la variante observada, entrada de texto de 500 ms y pista lineal de 50 s. El componente de visual fijado acompaña el bloque comercial. La opacidad de una tarjeta pasó de 1 a cerca de 0,77 hacia 1.100 px de scroll y a 0,5 en torno a 1.700 px. Más abajo apareció un grupo de canvas de producto. | Mantener el anterior y el siguiente paso como contexto, con énfasis suficiente en el activo. Conservar el contraste de la información que se debe leer. [Brevo](https://www.brevo.com/es/) |
| **Amplemarket** | Labil Grotesk Variable de 56 px en el hero. La escena separa un canvas de aurora de dos canvas de dibujo delanteros y traseros. Hay capas ambientales con ciclos de 6 y 7 s. En el recorrido de inteligencia aparece un brillo de 2,2 s. Las pistas de integraciones de 40 s y las capas de algunas tarjetas de 12 s figuraban inicialmente en pausa. | Separar el fondo ambiental, la interfaz y los controles. Mantener el fondo subordinado a la legibilidad y cubrir la misma escena con una composición estática. [Amplemarket](https://www.amplemarket.com/) |
| **Pactos** | La escena de misión permanece fijada arriba durante un tramo largo. En la muestra, el titular se desplazó cerca de 30 px respecto al inicio. Más abajo, la imagen que acompaña las líneas de producto quedó fijada a 0 px, desde la muestra en 10.500 px hasta la de 14.000 px. Seleccioné «Workforce» y pasó a `aria-current="true"`. En el pie, el flujo de rutas usa 26 s lineales en bucle. | Dar control directo sobre los capítulos de una escena larga. Los rótulos de los capítulos deben describir tareas concretas, como elegir servicio o confirmar horario. [Pactos](https://www.pactos.ai/en/) |

## Orden de trabajo para AgendaPets

1. **Convertir la demo del hero en una situación que responde.** La portada ya tiene un ticket y cuatro pestañas. Usar un conjunto pequeño de datos de muestra para que el cambio de servicio y de turno se refleje en un resumen. El paso final muestra la cita dentro de una agenda ficticia. La persona puede avanzar y retroceder desde el teclado, y una selección manual conserva el estado aunque haya reproducción automática.
2. **Afinar la escena de transformación que ya existe.** La sección «transformación» ya calcula un progreso normalizado `--p` a partir del scroll y marca tres etapas. Conservar ese mecanismo y usarlo para que una ficha original de AgendaPets conecte la reserva del cliente con la vista de la peluquería. En móvil y movimiento reducido, contar lo mismo con tres estados consecutivos legibles. [Lógica de la portada](../apps/client/js/landing.js) · [Estilos de la portada](../apps/client/css/pages/landing.css)
3. **Revisar la convivencia de los bucles.** El canvas de portada ya usa visibilidad para controlar su dibujo. El carrusel de pestañas rota cada cinco segundos y pausa por hover o pestaña oculta. El código también tiene intervalos separados para el ticket, el SVG y el panel. En la siguiente iteración, comprobar qué movimientos comparten el viewport y si el foco de teclado conserva el estado elegido. Verificar captura en escritorio y móvil, desplazamiento lento y rápido, inversión de dirección, navegación por teclado y movimiento reducido.

La primera pieza a prototipar es la demo de reserva. La escena fijada de la portada debe quedar subordinada a esa tarea y puede aprovechar el mismo ejemplo de cita.
