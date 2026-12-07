# AgendaPets — Historia de Carrera y Mapa de Audiencias (V2)

> **Clasificación**: Mapa de evidencia para posicionamiento profesional  
> **Fuente de verdad**: `03_REGISTRO_EVIDENCIA_AFIRMACIONES.md` + `05_CONTRIBUCION_DECISIONES_INGENIERIA.md`

---

## Capacidades Demostradas (Con IDs del Registro)

| Capacidad | Evidencia (ID del Registro) | Confianza | Fortaleza en Entrevista |
|-----------|-----------------------------|-----------|-------------------------|
| Diseño de API backend y layering | C001, C005 | ALTA | ⭐⭐⭐⭐⭐ |
| Autenticación JWT + RBAC | C001, C005 | ALTA | ⭐⭐⭐⭐⭐ |
| Ingeniería con conciencia de producto (flujo de borradores) | C002 | ALTA | ⭐⭐⭐⭐⭐ |
| Containerización con Docker | C003 | ALTA | ⭐⭐⭐⭐ |
| Migración a monorepo con Git | C004 | ALTA | ⭐⭐⭐⭐ |
| Modelado de base de datos (relaciones JPA) | C002, C005 | ALTA | ⭐⭐⭐⭐ |
| Implementación de seguridad con gaps reconocidos | C010, C011 | ALTA | ⭐⭐⭐ |
| CI/CD básico | C013 | ALTA | ⭐⭐⭐ |

---

## Ejemplos Técnicos Más Fuertes para Portafolio / Entrevistas

1. **Máquina de Estados para Reservas en Borrador** — Señal más convincente de pensamiento de producto + ingeniería.
2. **Implementación de JWT + Spring Security** con validación de secreto y verificaciones de ownership.
3. **Build multi-stage de Docker** con usuario no root.
4. **Migración a monorepo** usando `git-filter-repo`.

---

## Núcleo Narrativo Hipotético (Para Revisión del Candidato)

**Posicionamiento posible**:
“Ingeniero full-stack que entregó un sistema de reservas configurado para producción con un flujo de borrador no trivial durante un proyecto de bootcamp de 5 personas. Me importa crear flujos de producto utilizables, arquitectura backend limpia y DevOps pragmático.”

Esto se presenta como una **hipótesis** que debe ser validada o refinada por el candidato.

---

## Vistas Específicas por Audiencia

### G1. Founder de startup tipo YC
- **Qué evalúa**: Problem-solution fit, velocidad de iteración, decisiones pragmáticas, comprensión de qué falta para validar el producto.
- **Señal más fuerte**: El flujo de borradores muestra conciencia de comportamiento real de usuarios.
- **Gap**: No hay entrevistas con usuarios, ni métricas de uso, ni evidencia de validación.
- **Afirmación segura**: “Construimos un sistema de reservas funcional con una funcionalidad de guardado de borradores para reducir el abandono. Aún no hemos medido su impacto en las tasas de finalización.”
- **Afirmación peligrosa**: “Validamos una demanda fuerte y logramos product-market fit.”

### G2. CTO
- **Qué evalúa**: Profundidad técnica, razonamiento de trade-offs, conciencia de seguridad, mantenibilidad.
- **Señal más fuerte**: Arquitectura en capas, detalles de implementación de JWT, riesgos reconocidos (DDL auto-update, localStorage).
- **Gap**: Cobertura de pruebas y observabilidad limitadas.
- **Afirmación segura**: “Puedo explicar la cadena de filtros JWT, la máquina de estados y por qué elegimos autenticación stateless.”

### G3. VP of Engineering
- **Qué evalúa**: Confiabilidad en la entrega, gestión de riesgos, colaboración, pensamiento operativo.
- **Señal más fuerte**: Setup de Docker + CI, documentación honesta de deuda técnica.
- **Gap**: No hay evidencia de manejo de incidentes en producción ni experiencia en on-call.
- **Afirmación segura**: “Dentro de un equipo pequeño entregamos un sistema desplegable e identificamos riesgos operativos claros.”

### G4. Recruiter / Hiring Manager
- **Qué evalúa**: Claridad de rol, tecnologías relevantes, logros concisos, atribución individual creíble.
- **Enfoque recomendado**: Backend + Docker + JWT + flujo de borradores.
- **Regla de atribución**: Siempre mencionar “equipo de 5 personas del bootcamp”.

### G5. Cliente freelance
- **Qué evalúa**: Entrega end-to-end, gestión de alcance, comunicación de riesgos, capacidad de mantenimiento.
- **Señal**: Existe un sistema completo funcional con configuración de despliegue.
- **Gap**: No hay evidencia de comunicación con clientes ni entrega iterativa a stakeholders externos.

### G6. Inversor o posible cofounder
- **Qué evalúa**: Criterio de negocio, aprendizaje de usuarios, compromiso, comprensión del mercado.
- **Afirmación honesta**: “Este fue un proyecto de bootcamp. Aún no hemos recopilado métricas de uso ni realizado entrevistas con clientes. El flujo de borradores es nuestra hipótesis más fuerte de valor para el usuario.”

---

## Activos que Vale la Pena Mostrar Públicamente (Si se Tienen Permisos)

- Diagrama de arquitectura (de `02_ARQUITECTURA_SISTEMA_E2E.md`)
- Captura de pantalla del flujo de reservas con botón de borrador
- Video corto demostrando la transición BORRADOR → CONFIRMADA
- Dockerfile y workflow de CI (ya públicos en el repo)

---

## Afirmaciones que NO Deben Usarse

- Cualquier métrica numérica de usuarios, conversión o ingresos
- “Arquitecté todo el sistema”
- “Production-hardened” o “enterprise-grade” sin calificar los gaps
- “Alta cobertura de pruebas”

---

## Material Aún Necesario para Fortalecer la Historia

- Confirmación del candidato sobre contribuciones personales (ver `07_PLAN_CONFIRMACIONES_ACTIVOS.md`)
- Cualquier feedback de usuarios o resultados de piloto existente
- Verificación de despliegue en vivo (opcional pero poderoso)
- Reflexión escrita sobre qué haría diferente el candidato hoy

Este documento proporciona la materia prima para una narrativa de carrera coherente respetando los límites de evidencia.