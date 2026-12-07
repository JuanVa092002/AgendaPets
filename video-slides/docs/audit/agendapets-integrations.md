# AgendaPets — Fase 9: Integraciones y Servicios Externos

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Auditar todas las conexiones e integraciones con terceros, pasarelas y servicios remotos.

---

## 1. Matriz de Integraciones Externas

| Integración / Servicio | Proveedor | Archivo de Configuración | Propósito | Variables Requeridas (solo nombres) | Modo de Fallo / Timeout | Estado Verificable |
|---|---|---|---|---|---|---|
| **Base de Datos Remota** | Neon Tech | `server/src/main/resources/application.properties` | Almacenamiento PostgreSQL serverless para persistencia de la API | `SPRING_DATASOURCE_URL`<br>`SPRING_DATASOURCE_USERNAME`<br>`SPRING_DATASOURCE_PASSWORD` | Fallo de conexión lanza excepción Hikari; timeout de conexión configurado en 30.000 ms. | VERIFICADO (Host directo en AWS Ohio, sin pooler PgBouncer) |
| **Formulario de Contacto** | Formspree | `client/js/contacto.js:29` | Enrutar consultas de visitantes del formulario de contacto hacia buzón | Ninguna variable en repo (Endpoint fijo hardcoded: `https://formspree.io/f/mgoggjbr`) | Si Formspree falla o excede cuota, SweetAlert muestra "No se pudo enviar". | VERIFICADO |
| **Hosting Frontend y CDN** | Vercel | `client/vercel.json` | Despliegue y entrega de la web estática en borde global | Ninguna en código (configurado vía CLI `vercel --prod`) | Si Vercel se cae, sitio inaccesible; headers de cleanUrls configurados en vercel.json. | VERIFICADO |
| **Hosting Backend (PaaS)** | Render | `server/Dockerfile`, `server/despliegue-produccion.md` | Ejecución de contenedor Docker de Spring Boot en la nube | Inyecta `PORT`<br>Requiere `JWT_SECRET`, `SPRING_DATASOURCE_*` | Plan Free: se duerme a los 15 min de inactividad; cold start toma ~60 a 90 segundos. | VERIFICADO |
| **Librerías y UI Estilos** | Bootstrap / SweetAlert CDNs | `client/index.html`, `reservar.html`, etc. | Entrega de Bootstrap 5.3.8 CSS/JS y SweetAlert2 | Ninguna (CDNs públicos jsDelivr / cdnjs) | Si el CDN falla o no hay conexión a internet, la UI pierde estilos y modales. | VERIFICADO |
| **Tipografías** | Google Fonts | `client/index.html`, `tokens.css` | Carga de tipografías Comfortaa, Montserrat y Fraunces | Ninguna (Google Fonts CDN) | Cae en tipografía sans-serif del sistema operativo. | VERIFICADO |
| **Imágenes de Demostración** | Unsplash CDN | `client/index.html:67`, `sobre-nosotros.html` | Fotografía de alta resolución para el hero y estética de la web | Ninguna (Hotlink directo a `images.unsplash.com`) | Imagen rota si el enlace expira o el cliente está offline. | VERIFICADO |

---

## 2. Integraciones de Negocio Auditadas (No Encontradas)

| Categoría | Estado Real | Análisis de Ausencia |
|---|---|---|
| **Pasarelas de Pago (Stripe / Wompi / MercadoPago)** | NO ENCONTRADO | No existe lógica de cobro digital ni webhooks de confirmación de pago. Todo cobro se asume presencial/manual en la peluquería. |
| **Notificaciones por Email Transaccional** | NO ENCONTRADO | A pesar de que la UI menciona *"Aviso por correo"* (`index.html:62`), en el backend no hay `JavaMailSender`, SendGrid, Resend ni AWS SES. |
| **SMS / Mensajería WhatsApp** | NO ENCONTRADO | No existe integración con Twilio ni WhatsApp Business Cloud API. |
| **Mapas Interactivos (Google Maps / Mapbox)** | NO ENCONTRADO | En `contacto.html` y `mi-info.html` se visualiza dirección de texto ("Chapinero, Bogotá") sin widget embebido de mapas. |
| **Almacenamiento de Archivos (AWS S3 / Cloudinary)** | NO ENCONTRADO | No hay subida de avatares ni fotos de mascotas a storage en la nube. |
| **OAuth2 / Social Login (Google / Facebook)** | NO ENCONTRADO | La autenticación es 100% nativa con email y contraseña hasheada. |

---

## 3. Registro de Validaciones y Bloqueos

- **Llamadas a producción no ejecutadas:** Por restricción de la auditoría ("no consumir APIs pagadas ni llamar endpoints de producción innecesariamente"), no se enviaron peticiones reales al endpoint de Formspree (`https://formspree.io/f/mgoggjbr`) para evitar registrar mensajes basura en el inbox del usuario.
- **Acceso a Neon:** Se comprobó la configuración en properties y documentación; no se ejecutaron queries SQL manuales directas contra la base productiva para salvaguardar la integridad de datos.
