# AgendaPets — Evidencia de Producto y Mercado (V2)

> **Clasificación**: Auditoría de producto basada en evidencia  
> **Fuente de verdad**: `00_RESUMEN_EJECUTIVO_VERDAD.md`

---

## Hipótesis del Problema (DOCUMENTADO, NO VERIFICADO CON USUARIOS)

La documentación del proyecto establece que el objetivo es reemplazar las llamadas telefónicas manuales y las agendas de papel para la reserva de citas de peluquería de mascotas en pequeños negocios de Colombia.

**No se encontró evidencia en el repositorio de**:
- Entrevistas con usuarios
- Observación de procesos manuales actuales
- Análisis de competidores
- Investigación de disposición a pagar
- Usuarios piloto o feedback beta

**Estado**: `NO_HAY_EVIDENCIA` para validación del problema.

---

## Usuarios Objetivo (INFERIDO DEL CÓDIGO + DOCUMENTACIÓN)

| Tipo de Usuario | Capacidades (VERIFICADO EN CÓDIGO) | Evidencia |
|-----------------|------------------------------------|-----------|
| CLIENTE | Registrarse, iniciar sesión, gestionar mascotas, explorar servicios, crear reservas en borrador, ver historial | `Usuario.java`, `MascotaController.java`, `ReservaController.java` |
| ADMIN | Gestión completa del sistema + configuración del negocio | `ServicioController.java`, `NegocioInfoController.java`, verificaciones de rol |

**No hay evidencia** de uso real por dueños de mascotas o negocios de grooming.

---

## Flujos Principales del Usuario (IMPLEMENTADOS)

1. **Registro e Autenticación**
2. **Gestión de Mascotas** (CRUD con alcance por usuario)
3. **Exploración de Servicios** (lectura pública, escritura solo admin)
4. **Creación de Reservas** (incluyendo estado BORRADOR)
5. **Operaciones de Administrador** (gestión de servicios, estadísticas, información del negocio)

Estos flujos están implementados en código. Su usabilidad, impacto en conversión o valor de negocio **no ha sido medido**.

---

## Alternativas que el Producto Busca Reemplazar (SOLO DOCUMENTADO)

- Llamadas telefónicas al negocio de grooming
- Agendas de papel para citas

**No existe evidencia** en el repositorio de investigación que demuestre qué tan dolorosas son estas alternativas ni cuánto tiempo/dinero cuestan.

---

## Métricas y Validación (NINGUNA ENCONTRADA)

- No hay analytics, logs de uso, ni pruebas A/B
- No hay entrevistas, encuestas o resultados de piloto registrados
- No hay números de conversión ni retención

**Todas las afirmaciones comerciales o de éxito de usuarios deben marcarse** como `NO_HAY_EVIDENCIA`.

---

## Perspectiva de Founder — Lo que se Puede Decir

La existencia del flujo de reservas en borrador muestra **conciencia de producto**: el equipo reconoció que los usuarios podrían iniciar una reserva y no terminarla en una sola sesión. Esta es una hipótesis razonable para reducir el abandono.

Sin embargo, **no existe medición** que confirme si esta funcionalidad realmente mejora las tasas de finalización.

---

## Preguntas Abiertas de Producto para el Candidato

1. ¿Se realizaron entrevistas con dueños de negocios de peluquería de mascotas antes o durante el desarrollo?
2. ¿La funcionalidad de reservas en borrador fue solicitada por usuarios o inventada por el equipo?
3. ¿La aplicación está siendo utilizada actualmente por algún negocio de grooming real?
4. ¿Existe algún feedback registrado de usuarios, quejas o solicitudes de funcionalidades?

Estas preguntas son necesarias antes de realizar cualquier afirmación sobre product-market fit o tracción.