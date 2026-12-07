# Ingeniería inversa de interfaces públicas

Este registro amplía la [auditoría de movimiento](AUDITORIA_MOVIMIENTO_WEB.md). Calendly tiene prioridad máxima y Holded es el segundo referente para profundizar. Las pruebas registradas aquí son una ampliación de cobertura. El cierre exhaustivo de las once interfaces sigue pendiente.

## Calendly

### Estados recorridos en la portada

| Control | Acción verificada | Resultado |
|---|---|---|
| Selector de producto | Flecha derecha desde Scheduling | Callie recibió el foco y pasó a `aria-selected=true`. El control usa tanto foco como selección para expresar el cambio. |
| Bloque de Callie | Activar el botón de Precise coordination | Quedó expandido. Su panel también contiene un enlace con rol de botón del mismo nombre que lleva a la página del asistente. |
| Bloque de Notetaker | Activar Pre-drafted follow-up emails | El botón quedó con `aria-expanded=true`. |
| Bloque de pagos | Activar Invoices | El botón quedó con `aria-expanded=true`. |
| Casos de clientes | Elegir el tercer caso | La pestaña recibió el foco y se seleccionó. El panel cambió al caso que anuncia un ahorro semanal de tres a cinco horas. |
| Cabecera | Activar Product, Solutions y Resources mediante clic | La lectura inmediata devolvió `aria-expanded=false` en los tres casos. Falta aislar la interacción por puntero y por teclado antes de atribuir un mecanismo de apertura o cierre. |

### Rutas y superficies públicas

| Ruta | Inventario verificado |
|---|---|
| [Scheduling](https://calendly.com/scheduling) | Cabecera de producto, escenarios, bloques con visual fijado, integraciones al flujo de trabajo, casos y preguntas. El informe de movimiento contiene medidas de las zonas fijadas. |
| [Callie](https://calendly.com/ai-assistant) | Entrada dedicada, correo como superficie de trabajo, ejemplos, seguridad, testimonio seleccionable y preguntas. La primera función aparece expandida. |
| [Notetaker](https://calendly.com/notetaker) | Entrada dedicada a resúmenes, acordeón de resultados, incorporación automática a reuniones, explicación en pasos, seguridad, audiencias y preguntas. Hay al menos dos grupos con su primer elemento expandido. |
| [Payments](https://calendly.com/payments) | Beneficio por público, formas de cobrar, personalización, integración con procesadores, prueba social y preguntas. La primera capacidad y el bloque de procesadores aparecen expandidos. |
| [Precios](https://calendly.com/pricing) | Se abrió y se observaron preguntas y cierre. Falta verificar tabla, selectores y estados. |
| [Registro](https://calendly.com/signup) | Se verificó la pantalla de entrada con campo de correo y explicación de prueba. |
| [Integraciones](https://calendly.com/integration) · [Demo](https://calendly.com/demo) | URLs abiertas. El contenido de los módulos aún requiere una lectura tras la carga. |

## Inventario inicial de los demás referentes

Los conteos corresponden a una lectura del DOM de cada portada. Incluyen elementos con geometría y visibilidad CSS que están fuera de la pantalla inicial. La última columna suma pestañas semánticas. Un cero también puede indicar que el componente usa otra semántica.

| Portada | Elementos candidatos | Botones HTML | Con estado expandible | Pestañas |
|---|---:|---:|---:|---:|
| [Holded](https://www.holded.com/) | 137 | 28 | 16 | 2 |
| [Make](https://www.make.com/) | 68 | 6 | 5 | 0 |
| [ClickUp](https://clickup.com/) | 177 | 77 | 11 | 0 |
| [monday.com](https://monday.com/lang/es) | 137 | 35 | 0 | 22 |
| [Simetrik](https://simetrik.com/) | 129 | 6 | 1 | 0 |
| [Konfío](https://konfio.mx/) | 48 | 7 | 2 | 0 |
| [Shopify](https://www.shopify.com/co) | 104 | 3 | 0 | 4 |
| [Brevo](https://www.brevo.com/es/) | 90 | 10 | 5 | 2 |
| [Amplemarket](https://www.amplemarket.com/) | 118 | 2 | 0 | 0 |
| [Pactos](https://www.pactos.ai/en/) | 102 | 10 | 5 | 4 |

## Cobertura pendiente

- Completar la matriz de Calendly por control y por ruta. Incluir cabecera, productos, precios, integraciones, demostración, subpáginas de Scheduling y variantes responsive.
- Continuar con Holded desde los menús de funciones, empresas, despachos y recursos. Seguir sus rutas de producto y registrar estados del acordeón, el selector de preguntas, testimonios y video.
- Registrar en los nueve sitios restantes, además de los efectos de scroll ya medidos, los estados de los controles detectados, las páginas a las que llevan y los cambios en las variantes de pantalla.
- Cada fila se cierra al acreditar estado inicial, acción, resultado visible, regreso o cierre y variante de entrada por teclado o toque cuando corresponda.
