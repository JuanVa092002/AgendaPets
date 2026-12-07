# AgendaPets — Fase 14: Contradicciones, Deuda Técnica y Registro de Riesgos

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Registrar discrepancias entre documentación y código, clasificar la deuda técnica acumulada y priorizar los riesgos.

---

## 1. Contradicciones Encontradas

### Contradicción 1: Estado del Dashboard de Administración
- **Documentación (`client/readme.md:79-83`):** Afirma *"Panel de Administrador: Gestión completa del sistema, Historial de servicios, Supervisión de reservas y clientes"*.
- **Código real (`client/VAdmin/dashboard.html`):** Es una maqueta visual HTML con tarjetas de clientes estáticas (ej. "Toby de Valentina Rios"), contadores fijos y botones sin interactividad ni archivo JS asociado.
- **Veredicto más confiable:** El código real. El dashboard administrativo no está implementado a nivel de software funcional.

### Contradicción 2: Persistencia de Configuración del Negocio
- **Backend (`server/`):** Posee la entidad `NegocioInfo`, el repositorio `NegocioInfoRepository`, el servicio `NegocioInfoService` y los endpoints `GET /api/negocio` y `PUT /api/negocio`.
- **Frontend (`client/js/mi-info.js`):** Guarda la información de la peluquería en `localStorage.setItem("info_negocio", ...)`. Nunca llama al backend.
- **Veredicto más confiable:** El frontend quedó desconectado del backend en esta funcionalidad; cada navegador guarda su propia copia local sin sincronización en base de datos.

### Contradicción 3: Promesa de Notificaciones en Copys de UI
- **Copia de UI (`client/index.html:62`):** Promete en la landing page: *"Aviso por correo"*.
- **Backend (`server/`):** No incluye ninguna librería de correo (`JavaMailSender`, SendGrid, Resend) ni lógica para enviar notificaciones al cliente tras reservar.
- **Veredicto más confiable:** El backend. No hay envío de correos; el claim en la landing page es una promesa comercial no respaldada técnicamente.

### Contradicción 4: Enlaces de Despliegue en Documentación
- **Documentación (`client/readme.md:12-14`):** El badge apunta a GitHub Pages en versiones previas, aunque la tabla superior menciona Vercel.
- **Configuración (`client/despliegue-produccion.md`):** Confirma que el sitio productivo definitivo está en `https://agenda-pets-pi.vercel.app`.
- **Veredicto más confiable:** La configuración de Vercel y el archivo `despliegue-produccion.md`.

---

## 2. Registro de Riesgos y Deuda Técnica

| ID | Nivel | Área | Descripción del Riesgo / Deuda | Impacto | Confianza | Acción Recomendada (Fase Posterior) |
|---|:---:|---|---|---|:---:|---|
| **R-01** | **P0** | Integridad de Datos | **Falta de constraint UNIQUE `(fecha, hora)` en tabla `reservas`.** Dos clientes navegando simultáneamente podrían reservar exactamente el mismo turno si confirman con milisegundos de diferencia. | Alto | Alta | Agregar constraint de base de datos y validación de conflicto en `ReservaService`. |
| **R-02** | **P0** | Seguridad | **Almacenamiento de tokens JWT en `localStorage`.** Expone las credenciales de sesión en caso de que un script malicioso sea inyectado en el cliente (XSS). | Alto | Alta | Migrar autenticación a cookies `HttpOnly; SameSite=Strict`. |
| **R-03** | **P1** | Experiencia / Infra | **Latencia severa por Cold Starts en Render Free Tier (60-90 segundos).** Si el usuario interactúa antes de que Spring despierte, la app muestra error de conexión. | Alto | Alta | Configurar un ping periódico (cron/healthcheck) o migrar el servicio a un plan con instancias siempre activas. |
| **R-04** | **P1** | Funcionalidad | **Disconexión de `mi-info` entre front y back.** La configuración del negocio solo vive en el navegador del administrador que la editó. | Medio | Alta | Conectar `js/mi-info.js` con `GET`/`PUT /api/negocio` vía `AgendaApi`. |
| **R-05** | **P2** | Calidad / CI/CD | **Falta absoluta de tests unitarios y suite de integración en repositorio.** El único test en Java es un `contextLoads()` vacío. No hay tests automáticos en frontend. | Medio | Alta | Escribir tests unitarios JUnit 5 con Mockito para `ReservaService` y `MascotaService`. |
| **R-06** | **P2** | Operaciones | **Esquema de BD gestionado por `ddl-auto=update` sin herramientas de migración.** Cualquier alteración estructural o renombramiento de columnas puede generar inconsistencias en Neon. | Medio | Alta | Incorporar Flyway o Liquibase para el versionamiento seguro de esquemas. |
| **R-07** | **P3** | Deuda de Código | **Archivos huérfanos y código muerto en frontend (`citas-storage.js`, `servicios.js`).** Generan confusión sobre la fuente de verdad de los datos. | Bajo | Alta | Depurar los archivos no referenciados del repositorio cliente. |
| **R-08** | **P3** | Sincronización Git | **Rama local de `client/` desfasada en 12 commits respecto a `origin/main`.** | Bajo | Alta | Realizar `git pull` tras verificar que no haya conflictos con el trabajo local. |
