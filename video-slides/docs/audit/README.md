# Índice Maestro de Auditoría — AgendaPets

> **Fecha de finalización de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Alcance:** Auditoría integral, read-only y sin modificaciones funcionales de AgendaPets.

---

## Estructura de Documentación de Auditoría

Este índice compila los 9 informes técnicos especializados generados durante la auditoría del proyecto:

1. [**Fase 0 — Identidad y Estructura del Repositorio**](agendapets-overview.md):
   Nombre real, repositorios remotos Git, ramas, SHAs, stack de tecnologías y estructura de carpetas polyrepo (`client` y `server`).
2. [**Fase 1 — Producto y Dominio de Negocio**](agendapets-product.md):
   Definición de qué es AgendaPets, problema que resuelve, usuarios objetivo, modelo de negocio, JTBD y matriz de preguntas de dominio.
3. [**Fase 2 — Arquitectura Técnica**](agendapets-architecture.md):
   Diagrama Mermaid de componentes reales, inventario de tecnologías (Vercel, Render, Spring Boot, Neon Cloud) y componentes secundarios ausentes.
4. [**Fases 3 y 5 — Rutas Frontend y Endpoints Backend**](agendapets-routes.md):
   Inventario completo de cada vista HTML/JS del cliente y cada endpoint REST de la API con métodos, roles, DTOs y reglas de acceso.
5. [**Fase 6 — Modelo de Datos y Persistencia**](agendapets-data-model.md):
   Entidades JPA (`Usuario`, `Mascota`, `Servicio`, `Reserva`, `NegocioInfo`), relaciones, constraints, semillas de datos y auditoría de integridad.
6. [**Fase 7 — Flujo de Negocio Completo**](agendapets-workflows.md):
   Mapeo paso a paso del viaje del cliente desde el descubrimiento en la landing hasta la reserva, consulta y cancelación/reprogramación autónoma.
7. [**Fase 8 — Roles y Seguridad**](agendapets-security.md):
   Matriz de control de acceso por rol (`ADMIN` vs `CLIENTE`), ciclo de vida del JWT, verificación de ownership y análisis de vectores de ataque.
8. [**Fase 9 — Integraciones y Servicios Externos**](agendapets-integrations.md):
   Inventario de servicios integrados (Neon, Formspree, Vercel, Render, CDNs) y servicios no encontrados (pagos digitales, SMS, emails automáticos).
9. [**Fase 10 — Tests y Calidad**](agendapets-testing.md):
   Estado de pruebas unitarias automáticas, batería histórica de 57 pruebas HTTP y vacíos de cobertura.
10. [**Fase 11 — CI/CD y Despliegue**](agendapets-deployment.md):
    Matriz de ambientes (local vs producción), estrategia de contenedores Docker y políticas de migración/rollback.
11. [**Fase 12 — Performance y Observabilidad**](agendapets-performance.md):
    Telemetría, análisis de cold starts en Render free tier, configuración de HikariCP y métricas de servidor.
12. [**Fase 13 — Insumos de Producto para Video (Remotion + ElevenLabs)**](agendapets-video-inputs.md):
    Ranking visual de momentos, propuesta de 7 escenas, qué pantallas capturar y qué funcionalidades evitar prometer en el video.
13. [**Fase 14 — Contradicciones, Deuda Técnica y Registro de Riesgos**](agendapets-risk-register.md):
    Discrepancias entre documentación y código, y matriz priorizada de riesgos (P0 a P3).
