# AgendaPets — Registro de Evidencia de Afirmaciones (V2)

Este es el **único fuente de verdad** para todas las afirmaciones profesionales.

Toda afirmación que pueda aparecer en un CV, portafolio, LinkedIn o entrevista debe tener una fila en este registro con un estado trazable.

---

## Matriz de Afirmaciones

| ID | Afirmación | Fuente Primaria | Método de Verificación | Estado | Confianza | Uso Profesional Permitido |
|----|------------|-----------------|------------------------|--------|-----------|---------------------------|
| C001 | Autenticación JWT implementada con Spring Security | `JwtUtil.java`, `JwtAuthenticationFilter.java`, `SecurityConfig.java` | Revisión de código + build | `VERIFICADO_EN_CODIGO` | ALTA | ✅ Sí — con atribución al equipo |
| C002 | Máquina de estados para reservas en borrador (BORRADOR → CONFIRMADA) | `Reserva.java:EstadoReserva`, `ReservaService.guardarBorrador()`, `reservar.js` | Revisión de código | `VERIFICADO_EN_CODIGO` | ALTA | ✅ Sí — fuerte señal de producto |
| C003 | Build multi-stage de Docker con usuario no root | `Dockerfile` (líneas 2-16) | Inspección de archivo | `VERIFICADO_EN_CODIGO` | ALTA | ✅ Sí |
| C004 | Monorepo creado mediante migración con git-filter-repo | Historial de Git (commit de migración a monorepo) | Git log | `RESPALDADO_POR_GIT` | ALTA | ✅ Sí — demuestra habilidad en Git |
| C005 | Control de acceso basado en roles con verificaciones de ownership de recursos | Métodos de capa de servicio (`findByUsuario`, `@PreAuthorize`) | Revisión de código | `VERIFICADO_EN_CODIGO` | ALTA | ✅ Sí |
| C006 | Despliegue en producción mediante Cloudflare Tunnel | Documentación + `application.properties` | Revisión de documentación | `DOCUMENTADO_NO_VERIFICADO` | MEDIA | ⚠️ Solo como “configurado y documentado”, no como “actualmente en vivo y verificado” |
| C007 | Cobertura de pruebas > 80% | Documentos V1 anteriores | Ejecución de tests Maven (solo se encontró context loader test) | `CONTRADICCIÓN` | NINGUNA | ❌ No — cobertura real <1% |
| C008 | “Diseñé toda la arquitectura” | No hay evidencia de autoría individual | Historial de Git muestra 5 contribuyentes | `NO_HAY_EVIDENCIA` | NINGUNA | ❌ No |
| C009 | “El sistema atiende clientes reales diariamente” | No se encontraron métricas de uso ni logs | Búsqueda en repositorio | `NO_HAY_EVIDENCIA` | NINGUNA | ❌ No |
| C010 | DDL auto-update usado en producción | `application.properties:13` | Lectura directa del archivo | `VERIFICADO_EN_CODIGO` | ALTA | ✅ Sí — como riesgo reconocido |
| C011 | JWT almacenado en localStorage | `apps/client/js/api.js:19`, `auth.js` | Revisión de código | `VERIFICADO_EN_CODIGO` | ALTA | ✅ Sí — con advertencia de seguridad |
| C012 | Tamaño máximo del pool de conexiones = 5 | `application.properties:17` | Lectura directa del archivo | `VERIFICADO_EN_CODIGO` | ALTA | ✅ Sí — como hecho de configuración |
| C013 | El pipeline de CI omite las pruebas (`-DskipTests`) | `.github/workflows/ci.yml` | Inspección de archivo | `VERIFICADO_EN_CODIGO` | ALTA | ✅ Sí — como observación de proceso |
| C014 | Contribución individual al flujo de borradores | Evidencia parcial en commits | Git blame + tamaño del equipo | `PENDIENTE_DE_CONFIRMACION` | MEDIA | ⚠️ Requiere confirmación del candidato |
| C015 | Monitoreo de producción más allá del health check | No se encontró evidencia | Búsqueda en repositorio + configuración | `NO_HAY_EVIDENCIA` | NINGUNA | ❌ No |

---

## Contradicciones Resueltas

- **Los documentos V1 afirmaban “alta cobertura de pruebas”** → Contradicho por la ejecución real de tests de Maven que muestra solo el test de context loader. Estado cambiado a `CONTRADICCIÓN`. Afirmación correcta: “La cobertura de pruebas es mínima; solo existe el test de context loader de Spring.”

- **Los documentos V1 implicaban autoría individual** → Corregido a atribución al equipo. Todas las afirmaciones ahora llevan el calificador “equipo de 5 personas del bootcamp” cuando corresponde.

---

## Regla de Uso

Cualquier afirmación que aparezca en `06_HISTORIA_CARRERA_MAPA_AUDIENCIAS.md` o materiales futuros de CV/portafolio **debe** referenciar un ID de este registro y respetar la columna de uso profesional permitido.

Este registro es el registro autoritativo. Todos los demás documentos son vistas derivadas.