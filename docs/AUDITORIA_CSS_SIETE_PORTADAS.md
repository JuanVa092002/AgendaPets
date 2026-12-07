# Auditoría de CSS y movimiento de siete portadas

**7 de diciembre de 2026 · AgendaPets**

Se recorrieron en vivo las siete URLs indicadas, de la cabecera al pie. Este registro complementa las mediciones de escenas de la [auditoría de movimiento](AUDITORIA_MOVIMIENTO_WEB.md) y el [registro de interacciones](AUDITORIA_INTERFACES_E2E.md). Esta pasada inspeccionó el DOM en cada muestra de scroll, incluidos contenedores decorativos y descendientes sin texto. La comparación móvil se hizo a 390 × 844 px. Se verificó el cierre de las siete portadas. El análisis manual de cada nodo, pseudo-elemento y estado sigue pendiente.

## Qué se midió

En cada punto se enumeró `body` y todos sus descendientes. La lectura consultó la geometría y el estilo computado, identificó etiquetas, medios, animaciones CSS y contenedores fijados dentro del viewport. Se consultaron también las hojas CSS accesibles. Los conteos cambian por carga diferida, componentes que se montan durante el recorrido y variantes que se resuelven después de la primera lectura. La última columna cuenta nombres distintos de animaciones CSS detectados en las muestras. Los videos, canvas y transformaciones controladas por código quedan fuera de ese conteo.

| Portada | Nodos inicial → final | Hojas legibles / inaccesibles | Reglas de primer nivel legibles | Scroll final verificado | Animaciones CSS |
|---|---:|---:|---:|---:|---:|
| [Calendly](https://calendly.com/) | 3.554 → 3.243 | 7 / 0 | 571 | 10.068 px | 2 |
| [Holded](https://www.holded.com/) | 2.585 → 2.719 | 5 / 0 | 570 | 15.604 px | 16 |
| [Make](https://www.make.com/) | 915 → 1.183 | 36 / 2 | 2.261 | 12.415 px | 1 |
| [ClickUp](https://clickup.com/) | 5.019 → 5.633 | 8 / 0 | 6.125 | 11.937 px | 13 |
| [Brevo](https://www.brevo.com/es/) | 1.773 → 1.728 | 90 / 0 | 3.599 | 4.743 px | 3 |
| [Amplemarket](https://www.amplemarket.com/) | 4.411 → 4.609 | 48 / 0 | 2.361 | 13.935 px | 12 |
| [Yuno](https://y.uno/es) | 5.095 → 5.193 | 7 / 0 | 288 | 15.659 px | 14 |

## Cómo se construyen las escenas

| Portada | Capas, transición y control observados |
|---|---|
| **Calendly** | La cabecera fijada cambia su sombra. El selector del hero reutiliza la misma celda de cuadrícula para los paneles. El indicador de progreso tiene un ciclo de 6 s. La selección de Payments cambió `aria-selected`. En Scheduling, el encabezado y el visual se fijan a 164 px. Los canvas presentan estados dentro de ese marco mientras el contenido adjunto cambia. Más abajo hay grupos de acordeones, un carrusel de historias, integraciones y un cierre con una lista de estados de reunión. |
| **Holded** | La cabecera fijada usa una transición de posición superior de 500 ms. La maqueta del hero combina profundidad, inclinación y opacidad. La línea de escáner cambia de −46 a 236 px y sostiene su destino durante el último 40% de su ciclo de 2,6 s. En el bloque de ERP se mueven trazos SVG y pistas duplicadas. Los testimonios cambian mediante pestañas. En las preguntas se fija la columna de contexto a 112 px. Cierra con propuesta, formulario y enlaces de pie. |
| **Make** | Video silenciado en el hero. En el bloque de plataforma, un contenedor largo delimita cuánto puede permanecer fijada una ventana de un viewport. Tres tarjetas absolutas comparten el escenario. El scroll actualiza `translate3d`, escala y opacidad en línea. La primera tarjeta observada llegó a −1.120 px de traducción vertical. La columna de preguntas se fija a 72 px. La selección de una pregunta requiere verificar el estado una vez terminada la transición. |
| **ClickUp** | La navegación se mantiene fijada. Después del hero y los bloques comparativos aparece una composición de dos secciones. El antifaz crece, se fija en un contenedor que conserva su espacio en el flujo y reduce su escala mientras el retrato sube y se revela por opacidad. Se verificó el alineamiento y el retorno al tramo anterior. En móvil se usa la imagen compuesta con el antifaz. Más abajo hay bucles locales en las tarjetas de IA, testimonios en iframes y un cierre sobre negro. |
| **Brevo** | La cabecera y el bloque comercial tienen contenedores fijados. La entrada del texto dura 500 ms. La pista de marcas usa 50 s lineales. La tarjeta comercial observada perdió opacidad de 1 a 0,5 durante el avance. Los medios de producto incluyen canvas que aparecen durante el recorrido. Probé «¿Por qué Brevo?». El menú pasó de contraído a expandido y Escape lo cerró. |
| **Amplemarket** | En el hero hay un canvas de aurora y dos planos de dibujo separados. Las formas de ambiente tienen ciclos de 6 y 7 s. El bloque de inteligencia añade un brillo lineal de 2,2 s. Algunas animaciones de tarjetas y las pistas de integraciones estaban pausadas en la lectura inicial. El cuerpo del sitio distribuye la narrativa en capacidades, confianza, integraciones y CTA final. Se detectaron 17 canvas con geometría en la lectura final. El recuento no indica que todos estuvieran activos. |
| **Yuno** | La entrada combina texto partido por líneas con un barrido de color. En los tramos extensos hay dos capas fijadas de altura de viewport, una superpuesta e insensible al puntero. Una subnavegación se fija al 20% del viewport en escritorio. El ritmo alterna blanco, azul y negro. Hay una pista continua en la comparación, una retícula que pulsa, diagramas con flotación, acordeón de industrias, carrusel de casos, bloque de Concierge, preguntas y CTA. El pie agrupa producto, cobertura, recursos y empresa. |

## Yuno · Reglas comprobadas

| Efecto | Regla observada | Lectura del comportamiento |
|---|---|---|
| Entrada de titulares | `br-sweep` cruza horizontalmente desde −102% a 102% en 1 s. `br-text-in` cambia la opacidad de 0 a 1 en 10 ms. | La placa que barre y la aparición del texto son dos eventos acoplados. |
| Pista continua | `marquee` cambia de 0 a −50% en 60 s. | Los ítems repetidos permiten volver al inicio de la pista sin un salto aparente. |
| Retícula ambiental | `v3grid-twinkle` hace un ciclo de 3,6 s y alcanza 0,12 de opacidad a mitad. | El fondo gana textura sin desplazar el contenido. |
| Anillos y respiración | El anillo pequeño observado se mueve de 0 a −4 px y regresa en 2,4 s. Las variantes de respiración observadas marcan 2,6 s. | Hay capas que siguen moviéndose aunque el scroll se detenga. |
| Selección de región | Al elegir LATAM el botón ganó borde lateral blanco y opacidad completa. | El estado visual estaba en clases. El botón observado carecía de `aria-selected` y `aria-pressed`. |
| Acordeón de industrias | Gaming pasó a `aria-expanded=true` en la prueba con el componente ya visible. | En otro intento, la lectura inmediata después del clic aún mostró el estado anterior. La validación debe observar el resultado una vez asentado. |

## Comparación móvil

| Portada | Primera lectura a 390 × 844 px |
|---|---|
| Calendly | Titular de 40 px. Control de menú móvil detectado. |
| Holded | Titular de 32 px. Menú móvil y acceso de contacto separados. |
| Make | Titular de unos 41,5 px. La pila de tarjetas fijada seguía presente en la comprobación previa. |
| ClickUp | Titular de 34 px. Menú y registro separados. El retrato compuesto sustituye la escena de alineación. |
| Brevo | Titular de 28 px. El ancho de scroll de la raíz llegó a 451 px con viewport de 390 px en una muestra. Se observan pistas y tarjetas fuera de la ventana, pero su presencia por sí sola no identifica el origen del ancho de la raíz. |
| Amplemarket | Titular de 36 px. La lectura del DOM móvil conservó 15 canvas con área. |
| Yuno | El titular móvil se observó como un grupo de líneas de texto, mientras el H1 de escritorio no tenía área visible en la muestra. Se detectó un control de menú móvil. |

## Cobertura necesaria para cerrar

- Guardar por sección el inventario de nodos y estilos con sus estados inicial, intermedio y final. Las lecturas de esta pasada quedaron resumidas por portada.
- Repetir con solapamiento los intervalos donde el navegador agrupó desplazamientos. La revisión incluyó todo el documento en cada lectura, pero algunos cambios de pantalla fueron mayores a un viewport.
- Verificar los controles uno por uno después de que se asiente el estado, incluidas sus variantes de puntero, teclado y toque. Probar los siete recorridos a ancho móvil y con movimiento reducido activado, desde cabecera hasta pie.
- Acreditar los medios que cambian por tiempo con al menos dos muestras a scroll fijo y comparar su estado al entrar y salir de pantalla. Inspeccionar los pseudo-elementos y reconstruir la regla ganadora por efecto cuando sea legible.
- Las dos hojas inaccesibles de Make requieren otra fuente autorizada para atribuir reglas declaradas. El navegador sí permite medir el estilo computado resultante de los elementos que las usan.
