# AGENDA PETS — FULL-STACK ENGINEERING EVIDENCE

> **Alcance**: Demostración de código, patrones y abstracciones implementadas directamente por Juan Carlos Pastas en Frontend, Backend y sus conexiones.

---

## 1. Frontend Engineering

### A. Capa de Abstracción de Red (`apps/client/js/api.js`)
Juan Carlos diseñó el cliente HTTP centralizado para toda la aplicación. No se realizan llamadas `fetch` dispersas sin control.

```javascript
// Evidencia: apps/client/js/api.js
const AgendaApi = {
  async request(endpoint, options = {}) {
    const sesion = window.AgendaAuth?.sesion?.();
    const token = sesion?.token;
    const headers = {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {}),
      ...(options.headers || {})
    };
    const response = await fetch(`${window.AGENDA_PETS_CONFIG.apiUrl}${endpoint}`, {
      ...options,
      headers
    });
    if (response.status === 401 || response.status === 403) {
      // Manejo de expiración de sesión
      window.AgendaAuth?.cerrarSesionSilenciosa?.();
    }
    return response;
  },
  // Endpoints tipados de alto nivel
  crearReserva: (datos) => AgendaApi.request("/api/reservas", { method: "POST", body: JSON.stringify(datos) }),
  ocupadas: () => AgendaApi.request("/api/reservas/ocupadas").then(r => r.json())
};
```

### B. Snapshots de Estado en la Interfaz de Reserva (`apps/client/js/reservar.js`)
Implementó una técnica de snapshots para aislar mutaciones temporales en el formulario de citas:

```javascript
// Evidencia: apps/client/js/reservar.js:105-120 (Commit 4c7adcf)
let snapshot = null;
function guardarSnapshot() {
  snapshot = JSON.parse(JSON.stringify(estado));
}
function restaurarSnapshot() {
  if (snapshot) {
    estado = JSON.parse(JSON.stringify(snapshot));
    snapshot = null;
    pintarResumen();
  }
}
function irAEditar(paso) {
  guardarSnapshot();
  mostrarPaso(paso);
}
```

---

## 2. Backend Engineering

### A. Layering y Controlador de Salud (`HealthController.java`)
Juan Carlos implementó el controlador de salud de producción para el sondeo del pipeline de despliegue:

```java
// Evidencia: apps/server/src/main/java/com/agendapets/agendapets/controller/HealthController.java
package com.agendapets.agendapets.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
public class HealthController {
    @GetMapping({"/api/health", "/health"})
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of(
                "status", "ok",
                "service", "agendapets-api"
        ));
    }
}
```

### B. Configuración de Seguridad en Producción (`SecurityConfig.java`)
Parametrizó CORS y RBAC para permitir conexiones seguras desde el frontend en Firebase / Vercel sin violar la política de mismo origen:

```java
// Evidencia: apps/server/src/main/java/com/agendapets/agendapets/config/SecurityConfig.java
@Bean
public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http
        .cors(cors -> cors.configurationSource(corsConfigurationSource()))
        .csrf(AbstractHttpConfigurer::disable)
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/auth/**", "/api/servicios/**", "/api/negocio/**", "/health", "/api/health").permitAll()
            .requestMatchers("/api/reservas/ocupadas").permitAll()
            .requestMatchers("/api/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated()
        )
        .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
    return http.build();
}
```

---

## 3. Conexiones Full-Stack Demostrables

1. **Flujo de Autenticación Completo:**  
   `iniciarSesion.html` -> `iniciarSesion.js` captura inputs -> invoca `AgendaApi.login()` -> `POST /api/auth/login` -> `AuthController` -> `UsuarioService` valida con BCrypt -> `JwtUtil` genera token HMAC-SHA256 -> Respuesta JSON recibida en cliente -> `auth.js` almacena en `localStorage` -> decodifica claims -> actualiza UI de navbar con el nombre del usuario y redirige por rol.
2. **Cálculo Financiero Autorizado:**  
   El cliente selecciona los checkboxes de servicios en `reservar.html`. Al confirmar, el frontend envía únicamente los IDs numéricos (`servicioIds: [1, 3]`). `ReservaService.java` en el backend consulta el catálogo real en la base de datos PostgreSQL, calcula la sumatoria mediante `BigDecimal` y persiste el `precioTotal` autorizado, impidiendo cualquier manipulación de precios desde la consola del navegador.

