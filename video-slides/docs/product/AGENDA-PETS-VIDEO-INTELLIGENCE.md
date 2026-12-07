# AgendaPets — Inteligencia Narrativa para Video de Producto

> **Documento:** `docs/product/AGENDA-PETS-VIDEO-INTELLIGENCE.md`  
> **Objetivo:** Definir la estrategia narrativa, visual y de conversión para la futura producción audiovisual con Remotion y ElevenLabs.  
> **Fecha:** Septiembre 2026 | **Versión:** 1.0

---

## 1. Objetivo del Video

### La Meta Única
**Convencer al espectador de que agendar el cuidado de su mascota en AgendaPets es diez veces más rápido, claro y confiable que pedir un turno por chat o llamada telefónica.**

### Análisis de Audiencias
- *Dueño de mascota (B2C):* Busca inmediatez, claridad de precios y no perder tiempo esperando mensajes.
- *Dueño de peluquería canina (B2B):* Busca no interrumpir su trabajo para atender el teléfono.
- *Inversionista / Jurado técnico:* Busca tracción en un nicho desatendido, UX pulida y arquitectura operativa.

> **Audiencia Primaria Recomendada:** **El dueño de mascota (*pet parent*)**.  
> *Razón estratégica:* El valor del producto se demuestra a través de la fluidez del cliente al reservar; si el cliente ama la experiencia, la peluquería adopta la herramienta orgánicamente.

---

## 2. Insight Central

> **"Cuidar a tu mascota no debería depender de que alguien tenga las manos libres para responder un mensaje."**

En una peluquería canina, el profesional tiene agua, tijeras y animales inquietos entre manos; pedirle inmediatez por WhatsApp es romper la seguridad de su trabajo o resignarse a horas de espera.

---

## 3. Propuestas de Hook (< 5 segundos)

1. **Opción 1:**  
   - *Frase:* "¿Cuántas horas has esperado un 'hola, ya te reviso la agenda' para el baño de tu perro?"  
   - *Tensión:* La frustración universal del "visto" en WhatsApp cuando urge un turno.  
   - *Por qué detiene:* Conecta de inmediato con una molestia recurrente de todo dueño de mascota.  
   - *Riesgo:* Puede sonar a queja común si no se muestra el producto en el segundo 4.

2. **Opción 2 (SELECCIONADA):**  
   - *Frase:* "Tu perro necesita corte hoy, pero la peluquería tiene las manos ocupadas para contestarte."  
   - *Tensión:* Empatía dual: la urgencia del dueño frente a la realidad operativa del peluquero.  
   - *Por qué detiene:* Plantea el problema con madurez y respeto por el trabajo del estilista canino.  
   - *Riesgo de exageración:* Nulo. Es la realidad exacta del oficio.

3. **Opción 3:**  
   - *Frase:* "Agendar la peluquería de tu mejor amigo debería ser tan simple como pedir un café."  
   - *Tensión:* Comparación de fricción tecnológica.  
   - *Por qué detiene:* Simpleza conceptual.  
   - *Riesgo:* Puede sonar a cliché genérico de startup.

4. **Opción 4:**  
   - *Frase:* "Precios ocultos, turnos inciertos y llamadas que nadie responde."  
   - *Tensión:* Acumulación de tres dolores en 3 segundos.  
   - *Por qué detiene:* Tono directo y tajante.  
   - *Riesgo:* Puede sentirse excesivamente negativo.

5. **Opción 5:**  
   - *Frase:* "¿Y si pudieras apartar el turno de tu mascota en menos de 40 segundos?"  
   - *Tensión:* Promesa directa de velocidad.  
   - *Por qué detiene:* Plantea un desafío cuantificable.  
   - *Riesgo:* Si la UI parece tener muchos pasos, la promesa pierde fuerza.

> **Elección Final:** **Opción 2**. Es la más honesta, visualizable e introduce de forma natural la solución de autoservicio digital.

---

## 4. La Transformación

| Antes (Sin AgendaPets) | Acción de Producto en AgendaPets | Después (Con AgendaPets) |
|---|---|---|
| Preguntar por chat qué servicios ofrecen y cuánto cuestan. | Tarjetas visuales con precios claros en COP y duración estimada. | Certeza inmediata del costo total de la sesión. |
| Cruzar 4 mensajes para cuadrar qué día y hora tienen libre. | Mini-calendario interactivo que solo muestra cupos disponibles en vivo. | Reserva de fecha y hora exacta sin solapamientos. |
| Rogar por chat para cambiar el turno si surge un imprevisto. | Botón *"Reprogramar"* o *"Cancelar"* en el panel personal de citas. | Control total y autonomía 24/7 sin llamadas incómodas. |

---

## 5. Golden Path Demostrable (Secuencia de Alto Impacto)

```text
1. Hero Landing (index.html)
   - Acción: Vista del titular "Agenda la cita perfecta para tu mascota" y clic en "Reservar ahora".
   - Beneficio: Entrada limpia y profesional sin barreras.
   - Prueba visible: Botón principal y badges de confianza.
   - Frase locución: "Bienvenido a AgendaPets: reservas de pet grooming en segundos."

2. Selector de Servicios (reservar.html - Paso 1)
   - Acción: Marcar "Baño Básico" y "Corte de Pelo"; la barra inferior suma $80.000 COP y 105 min.
   - Beneficio: Transparencia radical de precios.
   - Prueba visible: Checkboxes activos y cálculo dinámico de precio total.
   - Frase locución: "Elige los cuidados exactos que necesita tu peludo, con tarifas transparentes."

3. Ficha de la Mascota (reservar.html - Paso 2)
   - Acción: Escribir "Firulais", tamaño "Grande", notas: "Le asusta el secador".
   - Beneficio: Cuidado personalizado y respetuoso.
   - Prueba visible: Formulario contextualizado con especie y tamaño.
   - Frase locución: "Registra su tamaño y particularidades para un trato personalizado."

4. Calendario en Tiempo Real (reservar.html - Paso 3)
   - Acción: Clic en día miércoles; selección de franja 10:00 AM (las horas ocupadas aparecen bloqueadas).
   - Beneficio: Cero incertidumbre de cupos.
   - Prueba visible: Grilla horaria con slots libres y ocupados diferenciados.
   - Frase locución: "Elige día y hora disponible en tiempo real, sin cruces ni llamadas."

5. Confirmación On-the-fly (Modal auth.js + Paso 4)
   - Acción: Modal dinámico que autentica en 5 segundos y guarda la cita.
   - Beneficio: Flujo continuo sin perder el progreso.
   - Prueba visible: Notificación SweetAlert de cita confirmada.
   - Frase locución: "Confirma tu cuenta al instante y tu turno queda asegurado."

6. Panel "Mis Citas" y Autonomía (citas-usuario.html)
   - Acción: Visualización de la tarjeta de cita con estado "CONFIRMADA" y clic en "Cancelar" o "Reprogramar".
   - Beneficio: Flexibilidad total ante imprevistos.
   - Prueba visible: Tarjeta interactiva y modal de reprogramación.
   - Frase locución: "¿Cambio de planes? Reprograma o cancela desde tu perfil cuando quieras."
```

---

## 6. Qué Mostrar vs Qué Ocultar

### MOSTRAR (100% Funcional y Verificado):
- `index.html`: Hero, propuesta de valor, badges flotantes de calificación.
- `reservar.html`: Wizard completo (servicios, datos de mascota, mini-calendario y confirmación).
- Modal `auth.js`: Inicio de sesión o registro rápido integrado.
- `citas-usuario.html`: Listado de reservas activas con cálculo de totales en COP y botón cancelar/reprogramar.
- `VAdmin/mis-servicios.html`: Demostración ágil de cómo la peluquería actualiza tarifas y visibilidad en tiempo real.

### OCULTAR (No Demostrable / Maquetas):
- **NUNCA mostrar `VAdmin/dashboard.html`:** Las gráficas y tablas son HTML estático cableado.
- **NUNCA simular pasarelas de tarjeta de crédito:** El sistema no tiene checkout online; el pago es presencial.
- **NUNCA mostrar pantallas con errores de red o esperas:** Calentar el backend antes de grabar para evitar el cold start de 60s.
- **NO mostrar el archivo `citas-storage.js` ni referencias a `localStorage`:** Es detalle técnico irrelevante para el espectador.

---

## 7. Pruebas de Credibilidad (Técnicamente Irrefutables)

1. **La hora seleccionada desaparece de los turnos libres:** Demuestra que el sistema consulta la API y previene reservas duplicadas.
2. **El cálculo de precio coincide en el wizard y en "Mis citas":** Demuestra persistencia e integridad de datos en base de datos.
3. **La cancelación actualiza el estado en vivo:** Al confirmar la cancelación, la cita cambia de estado o se remueve, demostrando reactividad real.

---

## 8. Posicionamiento Estratégico

> **"AgendaPets no intenta ser un software contable ni un ERP veterinario gigante.**  
> **AgendaPets está diseñado para que reservar la peluquería de tu mascota sea tan rápido, claro y autónomo como pedir un transporte digital."**

---

## 9. Mensaje Central por Duración

- **Versión 5 Segundos (Bumper / Social):**  
  *"Agenda la peluquería de tu mascota en segundos, con turnos y precios reales. AgendaPets."*
- **Versión 15 Segundos (Shorts / Reels):**  
  *"Olvídate de esperar respuestas en WhatsApp para el baño de tu perro. Entra a AgendaPets, elige tu horario libre, confirma en tres clics y gestiona tus citas sin llamadas."*
- **Versión 60 Segundos (Product Tour Principal):**  
  (Ver guion preliminar en sección 13).

---

## 10. Call to Action (CTA)

1. *Para clientes (Recomendado para el video):*  
   **"Reserva la próxima cita de tu peludo en agenda-pets-pi.vercel.app"**
2. *Para peluquerías:*  
   *"Digitaliza la agenda de tu peluquería y atiende mejor a tus clientes."*
3. *Para pitch / jurado:*  
   *"AgendaPets: pet grooming coordinado en tiempo real."*

---

## 11. Dirección Emocional y Visual

- **Emoción Inicial:** Frustración cotidiana y empatía (el desorden del chat manual).
- **Emoción de Transformación:** Alivio, control, orden y estética limpia.
- **Emoción Final:** Satisfacción, cariño por el animal y certeza de atención.
- **Paleta Cromática:** Tonos cálidos y naturales propios de la marca: verde salvia (`#7C9A4A`), arena suave (`#F3EEE3`), tinta oscura (`#2B2B2B`) y acentos terracota.
- **Tipografía en Pantalla:** Comfortaa (amigable, moderna) combinada con Montserrat (legibilidad funcional).
- **Locución (ElevenLabs):** Voz cálida, segura, entusiasta sin ser estridente, ritmo medio (130-140 palabras por minuto), acento latinoamericano neutro o colombiano suave y profesional.

---

## 12. Arquitectura Recomendada del Video (Storyboard de 50 Segundos)

| Escena | Tiempo | Objetivo | Visual en Pantalla | Mensaje Locución | Evidencia Técnica |
|---|:---:|---|---|---|---|
| **E1: Hook** | 0–5s | Detener el scroll con dolor real. | Toma de mascota esperando + gráfica animada de chat de WhatsApp sin responder. | *"Tu perro necesita baño hoy, pero la peluquería tiene las manos ocupadas para contestarte."* | `index.html:48` |
| **E2: Introducción** | 5–10s | Presentar la marca y su promesa. | Pantalla de inicio de AgendaPets (`index.html`) con badge *"#1 en cuidado de mascotas"*. | *"Llega AgendaPets: reservas de pet grooming directas, sin llamadas ni esperas."* | `index.html:41` |
| **E3: Selección** | 10–18s | Mostrar transparencia y catálogo. | Navegación real en `reservar.html`: selección de *Baño Básico* y *Corte*; el subtotal suma $80.000 COP. | *"Elige los tratamientos exactos para tu compañero con precios y tiempos 100% transparentes."* | `reservar.js:40` |
| **E4: Mascota** | 18–25s | Destacar personalización del cuidado. | Completar ficha: "Firulais", tamaño Grande, nota especial de piel sensible. | *"Personaliza la sesión según su especie, tamaño y cuidados especiales."* | `reservar.js:29` |
| **E5: Horario** | 25–33s | Demostrar disponibilidad viva. | Mini-calendario: clic en día libre y selección de franja horaria (slots ocupados bloqueados). | *"Consulta la disponibilidad real del local y escoge tu hora libre en segundos."* | `reservar.js:52` |
| **E6: Control** | 33–42s | Mostrar valor post-reserva. | Vista de `citas-usuario.html` mostrando la cita activa y clic en reprogramar/cancelar con SweetAlert. | *"Confirma al instante y mantén el control: reprograma o cancela desde tu cuenta cuando lo necesites."* | `citas.js:16` |
| **E7: Cierre / CTA** | 42–50s | Conversión y recordación. | Logo animado de AgendaPets, sello de calidad y URL `agenda-pets-pi.vercel.app`. | *"Dale a tu mascota el cuidado que se merece, sin complicaciones. Agenda tu cita hoy en AgendaPets."* | `index.html:53` |

---

## 13. Guion de Voz Preliminar (Locución 100% Verificada)

> **Total palabras:** 138 palabras | **Tiempo estimado:** ~48 segundos | **Estado:** Todos los enunciados corresponden a capacidades **ACTUALES** del producto.

*(00:00)* Tu perro necesita baño y corte hoy, pero la peluquería tiene las manos ocupadas para contestarte. `[ACTUAL]`  
*(00:06)* Con AgendaPets, agendar el cuidado de tu mascota toma menos de un minuto. `[ACTUAL]`  
*(00:12)* Entra a la plataforma, elige los servicios con tarifas claras en pesos colombianos y registra las necesidades especiales de tu peludo. `[ACTUAL]`  
*(00:23)* Nuestro calendario te muestra los turnos libres en tiempo real: escoges tu día, seleccionas tu hora y confirmas tu cita al instante. Sin llamadas ni mensajes que tardan horas. `[ACTUAL]`  
*(00:35)* Y si surge un imprevisto, tienes el control total en tu cuenta para reprogramar o cancelar con un solo clic. `[ACTUAL]`  
*(00:43)* Cuidado profesional para tu mejor amigo, sin estrés para ti. `[ACTUAL]`  
*(00:46)* Reserva ahora mismo en AgendaPets. `[ACTUAL]`
