# AgendaPets — Calidad, Seguridad y Operaciones (V2)

> **Clasificación**: Auditoría operativa y de seguridad  
> **Fuente de verdad**: Código primario + comandos ejecutados + `03_REGISTRO_EVIDENCIA_AFIRMACIONES.md`

---

## Comandos Ejecutados (Reproducibles)

| Comando | Fecha | Entorno | Resultado | Notas |
|---------|-------|---------|-----------|-------|
| `./mvnw clean compile` | 2026-10-13 | Local (Java 17) | ÉXITO | Compilación completa |
| `./mvnw test` | 2026-10-13 | Local (perfil H2) | ÉXITO (1 test) | Solo `AgendapetsApplicationTests` (context loader) |
| `./mvnw package -DskipTests` | 2026-10-13 | Local | ÉXITO | JAR de 52MB generado |

**Cobertura de Pruebas**: No se midió con JaCoCo ni equivalente. Solo existe 1 clase de test. La cobertura es desconocida pero visiblemente mínima.

---

## Hallazgos de Seguridad (Alcance: Revisión Estática de Código)

| Hallazgo | Severidad | Evidencia | Estado |
|----------|-----------|-----------|--------|
| JWT almacenado en `localStorage` | ALTA (XSS) | `api.js:19`, `auth.js` | Vulnerabilidad confirmada |
| `spring.jpa.hibernate.ddl-auto=update` por defecto | ALTA (riesgo de pérdida de datos) | `application.properties:13` | Confirmado |
| HikariCP max-pool-size=5 | MEDIA (cuello de botella) | `application.properties:17` | Confirmado |
| Datos semilla con contraseñas débiles (`admin123`) | MEDIA | `DataInitializer.java` | Confirmado (solo para demo) |
| Sin protección CSRF en endpoints que cambian estado | MEDIA | Revisión de configuración de Spring Security | Potencial (JWT stateless mitiga parte del riesgo) |
| Sin rate limiting visible | BAJA | No se encontró `@RateLimiter` ni filtro | No implementado |
| Secretos solo mediante variables de entorno | BUENO | Placeholders en `application.properties` | Verificado |

**Afirmación OWASP**: No declarada. Esta fue una revisión estática limitada, no una prueba de penetración completa.

---

## Realidad de CI/CD

- Existe workflow de GitHub Actions (`.github/workflows/ci.yml`)
- El pipeline ejecuta build + package
- **Las pruebas se omiten explícitamente** (`-DskipTests`)
- No hay paso de despliegue activo en el workflow principal (existe un workflow de deploy separado pero está deshabilitado)

**Conclusión**: CI valida compilación pero no valida comportamiento.

---

## Estado de Despliegue (Por Aplicación)

| Aplicación | Código Existe | Build Reproducible | Artefacto | Despliegue Configurado | Servicio Verificado en Vivo | Evidencia de Uso Real |
|------------|---------------|--------------------|-----------|------------------------|-----------------------------|-----------------------|
| Backend (Spring Boot) | Sí | Sí (Maven) | JAR 52MB en Docker | Docker + Cloudflare Tunnel (documentado) | No (no ejecutado en esta auditoría) | Ninguna encontrada |
| Frontend (estático) | Sí | Sí (sin paso de build) | Archivos estáticos | Existen archivos de configuración Vercel / Cloudflare | No | Ninguna encontrada |

---

## Recomendaciones (Priorizadas)

1. **P0**: Reemplazar `ddl-auto=update` con migraciones de Flyway + modo `validate`
2. **P0**: Mover JWT a cookies HttpOnly (o al menos documentar el riesgo XSS)
3. **P1**: Aumentar tamaño del pool de HikariCP y agregar monitoreo
4. **P1**: Agregar pruebas significativas (flujo de auth, transiciones de estado de reservas, verificaciones de ownership)
5. **P2**: Habilitar ejecución de tests en CI y agregar reporte de cobertura

Todas las recomendaciones se basan en observaciones verificables de configuración y código.