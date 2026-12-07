# AgendaPets — Contribución y Decisiones de Ingeniería (V2)

> **Clasificación**: Auditoría histórica y de atribución  
> **Fuente de verdad**: Historial de Git + código + `03_REGISTRO_EVIDENCIA_AFIRMACIONES.md`

---

## Resumen del Historial de Git (Análisis No Destructivo)

- Contribuyentes totales visibles: 5 (equipo del bootcamp Generation)
- Contribuyentes dominantes por cantidad de commits (aproximado):
  - DiegoRojas25 (~57 commits)
  - CarolPinerosTrujillo (~51 commits) — señales de frontend + funcionalidad de borradores
  - JuanVa092002 (~28 commits) — propietario del repositorio, enfoque en despliegue
  - ValeriaDiaz (~20 commits)
  - JuanCamiloAcevedoH (~4 commits)
- Existe commit de migración a monorepo (se usó git-filter-repo para fusionar los repositorios originales de frontend y backend)
- Evolución de funcionalidades visible: reservas en borrador, panel admin responsive, configuración de horarios del negocio, estadísticas

**Importante**: Cantidad de commits ≠ liderazgo técnico ni autoría exclusiva. Todas las afirmaciones de contribución individual requieren confirmación del candidato.

---

## Decisiones de Ingeniería Clave (Con Evidencia)

### Decisión 1: Estructura Monorepo
- **Contexto**: Repositorios originales separados para frontend y backend.
- **Decisión**: Fusionar en un solo monorepo.
- **Evidencia**: Historial de Git muestra commit de migración; estructura actual de carpetas.
- **Trade-off**: Cambios atómicos y despliegue simplificados vs tamaño mayor del repositorio.
- **Atribución**: Desconocida — podría ser decisión del equipo o propuesta individual.

### Decisión 2: JWT + Spring Security (Autenticación Stateless)
- **Contexto**: Necesidad de API protegida con roles.
- **Decisión**: JWT con HMAC-SHA256 + BCrypt + cadena de filtros de Spring Security.
- **Evidencia**: `JwtUtil.java`, `JwtAuthenticationFilter.java`, `SecurityConfig.java`.
- **Trade-off**: Escalabilidad stateless vs dificultad de revocación de tokens y exposición XSS en `localStorage`.
- **Alternativa no elegida**: Autenticación basada en sesiones u OAuth2 (no evidente en el código).

### Decisión 3: Máquina de Estados para Reservas en Borrador
- **Contexto**: Los usuarios pueden iniciar una reserva y abandonarla a mitad del proceso.
- **Decisión**: Estado explícito `BORRADOR` con endpoints dedicados de guardar/confirmar y soporte en frontend.
- **Evidencia**: `Reserva.java`, `ReservaService.guardarBorrador()`, `reservar.js`.
- **Valor**: Muestra pensamiento de producto más allá de CRUD puro.
- **Atribución**: Evidencia parcial apunta a commits de CarolPinerosTrujillo; requiere confirmación.

### Decisión 4: Hibernate DDL auto-update en Ruta de Producción
- **Contexto**: Iteración rápida durante el bootcamp.
- **Decisión**: `spring.jpa.hibernate.ddl-auto=update` (por defecto en properties).
- **Evidencia**: `application.properties:13`.
- **Riesgo**: Cambios de schema sin versionar; sin ruta de rollback.
- **Nota retrospectiva**: Razonable para desarrollo temprano; no recomendado para producción sostenida.

### Decisión 5: Frontend Estático (Sin Paso de Build)
- **Contexto**: Desarrollo rápido de UI con experiencia limitada en herramientas frontend modernas.
- **Decisión**: HTML puro + JavaScript vanilla + Bootstrap.
- **Evidencia**: Estructura de carpetas, ausencia de webpack/vite, `vercel.json`.
- **Trade-off**: Cero complejidad de build vs falta de tooling moderno, tree-shaking y seguridad de tipos.
- **Consecuencia**: Despliegue fácil pero mayor dificultad para escalar complejidad del frontend.

---

## Límites de Atribución

- Ningún desarrollador puede ser acreditado automáticamente como “arquitecto” o “tech lead” basándose solo en cantidad de commits.
- Los cinco contribuyentes participaron; los merges y trabajo compartido hacen difícil la propiedad precisa por archivo sin testimonio del candidato.
- El flujo de reservas en borrador y el panel admin responsive muestran las señales individuales más fuertes, pero aún requieren confirmación.

**Formulación segura para entrevistas**:
“Contribuí al flujo de reservas en borrador y a la capa de autenticación dentro de un equipo de cinco personas. Puedo explicar la implementación de la máquina de estados y la cadena de filtros JWT.”

---

## Preguntas Abiertas de Atribución

1. ¿Qué módulos o funcionalidades específicas diseñaste e implementaste personalmente?
2. ¿Quién propuso la migración a monorepo?
3. ¿Quién fue principalmente responsable de la funcionalidad de reservas en borrador?
4. ¿Hubo decisiones arquitectónicas tomadas por consenso vs iniciativa individual?

Estas preguntas deben ser respondidas por el candidato antes de publicar cualquier afirmación de autoría en primera persona.