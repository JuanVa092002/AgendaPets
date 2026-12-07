# AgendaPets — Fase 10: Tests y Calidad

> **Fecha de auditoría:** 20 de septiembre de 2026  
> **Auditor:** DeepMind Antigravity Agent  
> **Objetivo:** Auditar suites de pruebas automáticas, cobertura de código y pruebas de integración documentadas.

---

## 1. Inventario de Suites de Pruebas en el Repositorio

| Suite / Tipo | Existencia en Código | Herramienta | Archivo / Ubicación | Cantidad |
|---|---|---|---|---|
| **Unit Tests Backend** | NO ENCONTRADO | JUnit 5 / Mockito | No existen clases `*Test.java` para servicios ni controladores | 0 |
| **Spring Boot Context Test** | VERIFICADO | Spring Boot Test | `server/src/test/java/.../AgendapetsApplicationTests.java` | 1 (método vacío `contextLoads()`) |
| **Frontend Unit / Component Tests** | NO ENCONTRADO | Jest / Vitest / Testing Library | No existe carpeta `__tests__` ni runner de pruebas | 0 |
| **E2E Tests** | NO ENCONTRADO | Playwright / Cypress | No hay configuración ni scripts de pruebas E2E | 0 |
| **Linters / Typecheck** | NO ENCONTRADO | ESLint / Prettier / TypeScript | No configurados en frontend | 0 |
| **Contract / API Tests Automatizados** | NO ENCONTRADO | RestAssured / Pact | No incluidos en el árbol de dependencias de Maven | 0 |

---

## 2. Batería Histórica de Pruebas de Integración HTTP (Documentada en `documentacion.md` §15)

El equipo ejecutó previamente una auditoría manual exhaustiva de **57 pruebas HTTP** contra el backend en ejecución (puerto 8081) validando autenticación, autorización por roles, validación DTO y ownership de recursos.

### Resumen de Resultados Históricos:

| Batería de Pruebas | Total Casos | PASS | FAIL | Tasa de Éxito | Gaps Detectados |
|---|:---:|:---:|:---:|:---:|---|
| **1. Autenticación (Auth)** | 6 | 6 | 0 | 100% | Ninguno (Login admin/cliente ok, error 401 en passwords erróneos o usuario inactivo). |
| **2. Registro de Usuarios** | 8 | 7 | 1 | 87.5% | **Bug T14:** Fallaba al enviar alias `email`/`password` en registro debido a `@Valid` antes de lógica custom. |
| **3. Usuarios CRUD** | 8 | 8 | 0 | 100% | Restricción estricta de ADMIN; clientes reciben 403 Forbidden al intentar listar usuarios. |
| **4. Mascotas CRUD** | 10 | 10 | 0 | 100% | Validación estricta de ownership: clientes no pueden crear ni editar mascotas de terceros. |
| **5. Servicios CRUD** | 8 | 8 | 0 | 100% | Catálogo público para lectura; solo ADMIN puede crear, editar o borrar servicios. |
| **6. Reservas CRUD** | 10 | 10 | 0 | 100% | Validación de pertenencia: clientes solo pueden crear o actualizar reservas con mascotas propias. |
| **7. Casos Límite (Edge Cases)** | 7 | 6 | 1 | 85.7% | **Bug T55:** JSON malformado en login devolvía 401 en vez de 400 por intercepción temprana del filtro de Spring Security. |
| **TOTAL** | **57** | **55** | **2** | **96.5%** | Gran solidez en reglas de negocio y autorización. |

---

## 3. Matriz de Cobertura por Área

| Área Funcional | Tests en Código (Automáticos) | Tests Ejecutables Localmente sin BD | Resultado Verificado | Gaps Identificados |
|---|:---:|:---:|---|---|
| **Autenticación (JWT / BCrypt)** | 0 | 0 | Sin tests unitarios | Requiere tests mockeando `UsuarioRepository` y `JwtService` |
| **Entidad Mascota (Ownership)** | 0 | 0 | Sin tests unitarios | Falta cobertura de aislamiento de dueños |
| **Catálogo de Servicios** | 0 | 0 | Sin tests unitarios | Falta testear visibilidad (`visible: false`) para clientes |
| **Reserva / Citas de Grooming** | 0 | 0 | Sin tests unitarios | Falta test de cálculo de `precioTotal` y control de horarios |
| **Integraciones Externas** | 0 | 0 | Sin tests | Formspree no tiene mocking de tests |
| **Permisos / Spring Security** | 0 | 0 | Sin tests | No hay `@WithMockUser` tests automáticos en suite Maven |

---

## 4. Estado de Ejecución de Comandos Locales de Calidad

- **Comando `mvn test`:**
  - El único test existente (`AgendapetsApplicationTests`) requiere que el contexto de Spring cargue completamente, lo cual busca resolver `${SPRING_DATASOURCE_URL}` hacia PostgreSQL en Neon.
  - La carpeta `server/target` existente en el workspace tiene restricciones de permisos de lectura heredados de compilaciones previas.
  - No existen herramientas de análisis estático como SonarQube, SpotBugs o Checkstyle integradas en `pom.xml`.
