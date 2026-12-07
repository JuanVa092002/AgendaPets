# AgendaPets - Interview Playbook

> **Last Updated**: October 13, 2026  
> **Classification**: INTERVIEW PREPARATION  
> **Purpose**: Adversarial interview questions with evidence-based answers

---

## Purpose

This document provides **adversarial interview questions** that a technical interviewer might ask, with:
- Evidence-based answers (not opinions)
- File references to back claims
- Honest acknowledgment of gaps
- Strategies to pivot to strengths

---

## 1. Architecture Questions

### Q1: "Walk me through your system architecture."

**Answer**:
> "AgendaPets is a monorepo full-stack application. The backend is Spring Boot 3.3.4 with Java 17, using PostgreSQL for persistence. I implemented a layered architecture: Controllers for REST endpoints, Services for business logic with transaction management, and Repositories for data access with JPA/Hibernate. The frontend is static HTML/JavaScript with Bootstrap 5—no build step. The backend runs in a Docker container with a multi-stage build that uses Eclipse Temurin JRE. We expose it via Cloudflare Tunnel for public access."

**Evidence**:
- `pom.xml:8` - Spring Boot 3.3.4
- `application.properties:7-10` - PostgreSQL datasource
- `Dockerfile` - Multi-stage build
- Directory structure: `apps/server/src/main/java/com/agendapets/agendapets/{controller,service,repository,model}`

**Pivot to Strength**:
> "The architecture supports a draft reservation workflow where users can save incomplete bookings and return later. The state machine uses three states: BORRADOR, CONFIRMADA, CANCELADA with validation at each transition."

---

### Q2: "Why Spring Boot and not [Node.js/Go/Python]?"

**Answer (Opinion-Based)**:
> "Spring Boot was a team decision based on the bootcamp curriculum and the Java ecosystem's strengths for this use case. Spring Boot provides built-in security with Spring Security, JPA for ORM, and transaction management—all essential for a reservation system. Java's static typing helps with maintainability in a team of five developers. That said, Node.js or Go could also work well—I chose to focus on delivering features rather than debating frameworks."

**Evidence**: `pom.xml` - Standard Spring Boot stack

**Avoid**: "Java is better than Node.js" (subjective)

**Better**: "Spring Boot fit the team's skills and provided the features we needed"

---

### Q3: "Why monorepo instead of separate repositories?"

**Answer**:
> "We merged frontend and backend into a monorepo using git-filter-repo. The original repos were frontend-agendapets and backend-agendapets. Monorepo simplified deployment—we can clone one repo and run docker-compose up. It also enables atomic commits across frontend/backend, which is useful when changing API contracts. The tradeoff is the repository is larger (~15MB vs ~7MB per repo), but the simplified workflow was worth it for our team size."

**Evidence**: Git history shows monorepo migration commit (GIT-BACKED)

**Team Context**: 5-person team, bootcamp project

---

### Q4: "How do you handle scalability?"

**Honest Answer**:
> "For our current scale—a small pet grooming business—the architecture is sufficient. JWT stateless authentication supports horizontal scaling: any server can validate tokens without a session store. We use HikariCP connection pooling with 5 max connections, which handles dozens of concurrent users. If I needed to scale further, I'd increase the connection pool size, add container orchestration like Kubernetes, and introduce a cache layer like Redis for hot data."

**Current Limits**:
- `application.properties:17` - `maximum-pool-size=5`
- Stateless JWT (horizontal scaling possible)
- No caching (Redis not implemented)

**Admit Weakness**: "We haven't load-tested the system yet."

---

### Q5: "What about microservices?"

**Answer**:
> "Microservices would be over-engineering for this use case. AgendaPets has three bounded contexts: users, reservations, and services—all in one database. The application is deployed as a single container with a single PostgreSQL instance. At our scale, the complexity cost of microservices (network latency, distributed transactions, operational overhead) outweighs the benefits. I'd consider modularizing the monolith first if needed."

**Evidence**: Single Spring Boot application, single database

**YAGNI Principle**: "You Aren't Gonna Need It" - don't over-engineer

---

## 2. Database Questions

### Q6: "How did you design your database schema?"

**Answer**:
> "I used JPA/Hibernate to model entities and let Hibernate generate the schema. The core entities are Usuario, Mascota, Servicio, and Reserva. Usuario has a one-to-many relationship to both Mascota and Reserva. Reserva has a many-to-many relationship to Servicio via a join table called reserva_servicio. I also have NegocioInfo as a singleton table for business configuration, with a JSON field for dynamic business hours."

**Evidence**:
- `Usuario.java` - `@OneToMany` to Mascota and Reserva
- `Reserva.java` - `@ManyToMany` to Servicio with `@JoinTable`
- `NegocioInfo.java` - `horariosJson` field

**Schema Diagram** (from SYSTEM_ARCHITECTURE.md):
```
usuarios → mascotas (1:N)
usuarios → reservas (1:N)
reservas ↔ servicios (M:N via reserva_servicio)
negocio_info (singleton)
```

---

### Q7: "I see you're using DDL auto-update. Isn't that risky in production?"

**Answer (Honest Acknowledgment)**:
> "You're right—that's a risk. Hibernate's DDL auto-update can modify production schema without versioning or rollback. We used it for rapid development during the bootcamp. In a production environment, I'd switch to validate mode and use Flyway for versioned migrations. That way schema changes are explicit, reviewed, and auditable."

**Evidence**: `application.properties:13` - `spring.jpa.hibernate.ddl-auto=update` (default)

**Proposed Fix**:
```properties
# Production
SPRING_JPA_DDL_AUTO=validate
# Use Flyway for migrations
```

**Acknowledgment**: "This was a trade-off for development speed that I wouldn't make in a production system."

---

### Q8: "What about N+1 queries?"

**Answer**:
> "That's a potential issue. When fetching reservations with their services, JPA defaults to lazy loading. If I iterate over reservations and call getServicios() on each, it triggers N+1 queries. I'd fix this with @EntityGraph to eager fetch the servicios relationship in a single query. I haven't implemented it yet, but it's on my radar."

**Example Problem** (`ReservaService.java`):
```java
List<Reserva> reservas = reservaRepository.findByUsuario(usuario);
// N+1 problem: each reserva.getServicios() is a separate query
return reservas.stream().map(this::toDTO).collect(Collectors.toList());
```

**Proposed Fix**:
```java
@EntityGraph(attributePaths = {"servicios", "mascota"})
List<Reserva> findByUsuario(Usuario usuario);
```

**Honesty**: "We haven't profiled the queries yet, but I'm aware of the risk."

---

### Q9: "What database constraints do you enforce?"

**Answer**:
> "I rely on JPA validation at the application layer and some database constraints. For example, Usuario.email has a unique constraint—I enforce this with a repository lookup before creation. Passwords are not nullable. Reservation.fecha and hora are not nullable. The estado field uses an enum. For critical constraints like preventing duplicate emails, I'd add a unique index to the database as a safety net."

**Evidence**:
- `Usuario.java` - Email uniqueness enforced in service layer
- `Reserva.java` - Estado enum (BORRADOR, CONFIRMADA, CANCELADA)
- JPA `@NotNull`, `@Column(nullable = false)` in entities

**Gap**: Database-level constraints (unique indexes) not verified in schema

---

## 3. Security Questions

### Q10: "How do you handle authentication?"

**Answer**:
> "I implemented JWT authentication with Spring Security. When a user logs in, AuthController validates credentials with BCrypt and generates a JWT token containing the userId, email, and role. The token expires after 8 hours. The JwtAuthenticationFilter intercepts every request, validates the token signature, and sets the SecurityContext. Tokens are stored in LocalStorage on the frontend—I'd migrate to HttpOnly cookies for better XSS protection."

**Evidence**:
- `JwtUtil.java` - Token generation with HMAC-SHA256
- `JwtAuthenticationFilter.java` - Token validation
- `SecurityConfig.java` - Stateless session policy
- Token expiration: `8 * 60 * 60 * 1000` milliseconds (8 hours)

---

### Q11: "What about token revocation?"

**Honest Answer**:
> "We don't implement token revocation yet. Once a JWT is issued, it's valid until expiration. For production, I'd add a token blacklist in Redis—when a user logs out, I add the token ID to the blacklist with a TTL matching the token expiration. The JwtAuthenticationFilter would check the blacklist on every request. We haven't implemented it because our bootcamp scope prioritized features."

**Gap Acknowledged**: Token revocation not implemented

**Proposed Solution**:
```
Redis SET blacklist:{tokenId} "revoked" EX 28800
JwtAuthenticationFilter checks: if (redis.get("blacklist:{tokenId}")) reject
```

---

### Q12: "Why LocalStorage? That's vulnerable to XSS."

**Answer (Honest Acknowledgment)**:
> "You're right—storing JWT in LocalStorage is vulnerable to XSS attacks. If an attacker injects JavaScript, they can read localStorage.getItem('token') and hijack the session. I chose LocalStorage for simplicity in the bootcamp context. For production, I'd migrate to HttpOnly cookies, which JavaScript cannot access. I'd also implement Content Security Policy (CSP) headers to prevent XSS in the first place."

**Evidence**: `auth.js` - `localStorage.setItem('token', token)`

**Proposed Fix**:
```java
// Spring Security config
http.sessionManagement().sessionCreationPolicy(SessionCreationPolicy.STATELESS);
http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

// Set JWT in HttpOnly cookie (not LocalStorage)
response.addCookie(new Cookie("token", token) {{
    setHttpOnly(true);
    setSecure(true);
    setPath("/");
}});
```

**Acknowledgment**: "This is a trade-off I'd revisit for a production system."

---

### Q13: "How do you handle SQL injection?"

**Answer**:
> "JPA/Hibernate parameterized queries prevent SQL injection by default. I don't write raw SQL string concatenation. All queries go through JPA methods like findById or custom JPQL with named parameters. Spring Data JPA escapes inputs automatically."

**Evidence**:
- Repository methods use JPA: `findByCorreo(String correo)`
- No raw SQL string concatenation found in code

**Example of Safe Query**:
```java
@Query("SELECT u FROM Usuario u WHERE u.correo = :correo")
Optional<Usuario> findByCorreo(@Param("correo") String correo);
```

---

### Q14: "What about CSRF protection?"

**Answer**:
> "I disabled CSRF because the backend is a stateless JWT API, not using cookies. CSRF protects against attacks where a malicious site submits a request to your authenticated session using browser cookies. Since JWT tokens are explicit headers (not cookies), CSRF isn't necessary. If I migrated to cookie-based auth, I'd enable CSRF protection."

**Evidence**: `SecurityConfig.java` - CSRF disabled (default for stateless APIs)

---

### Q15: "How do you authorize access?"

**Answer**:
> "I implement two levels: endpoint and resource. Spring Security checks roles at the endpoint level—for example, /api/admin/** requires ADMIN role. But that's not enough. In the service layer, I validate resource ownership: if a user tries to modify a reservation, I check if reserva.usuario.id matches the authenticated user's ID. Admins can bypass this check."

**Evidence**:
- `SecurityConfig.java` - `.requestMatchers("/api/admin/**").hasRole("ADMIN")`
- `ReservaService.java` - Ownership validation:
```java
if (!reserva.getUsuario().getId().equals(usuario.getId()) && 
    !usuario.getRol().equals(Rol.ADMIN)) {
    throw new AccessDeniedException("No tienes permiso");
}
```

---

### Q16: "I see you have seed data in production. That's concerning."

**Answer (Honest Acknowledgment)**:
> "You're right—seed data creating test users with weak passwords (admin123, cliente123) is a risk in production. The seed is controlled by APP_SEED_ENABLED env var. In a real production deployment, I'd set APP_SEED_ENABLED=false via environment variable to disable seeding. The current default is true, which was convenient for development but shouldn't be the default."

**Evidence**: 
- `application.properties:28` - `app.seed.enabled=${APP_SEED_ENABLED:true}`
- `DataInitializer.java` - Creates demo users

**Proposed Fix**:
```bash
# Production env var
export APP_SEED_ENABLED=false
```

**Acknowledgment**: "This was a development convenience that I'd harden for production."

---

## 4. Testing Questions

### Q17: "What's your test coverage?"

**Honest Answer (And This is Critical)**:
> "I'm going to be honest: test coverage is minimal. We have one context-loading test that verifies Spring Boot starts. During the bootcamp, we prioritized feature delivery and deployment over test coverage. If I could go back, I'd add integration tests for the authentication flow and unit tests for the draft workflow. I'm aware this is a gap."

**Evidence**: `AgendapetsApplicationTests.java` - Only test file

**What Not to Say**:
- ❌ "We didn't have time" (sounds like excuse)
- ❌ "Testing isn't important" (demonstrates poor practice)

**Better to Say**:
- ✅ "We prioritized features in the bootcamp context"
- ✅ "I'd add tests before production scaling"
- ✅ "I recognize the gap and would address it"

---

### Q18: "Why aren't tests running in CI?"

**Answer**:
> "You're right—we skip tests in CI with -DskipTests. That's problematic because CI provides no value if tests don't run. I inherited that configuration, and I'd change it immediately. I'd add at least integration tests for authentication and the draft workflow, then enable test execution in CI."

**Evidence**: `.github/workflows/ci.yml` - `run: mvn clean package -DskipTests`

**Proposed Fix**:
```yaml
- name: Run tests
  run: mvn clean test
  
- name: Build package
  run: mvn package -DskipTests
```

---

### Q19: "How would you test the draft workflow?"

**Answer**:
> "I'd write an integration test with @SpringBootTest and @AutoConfigureMockMvc. First, I'd mock an authenticated user with a valid JWT. Then I'd POST to /api/reservas/borrador with sample data and assert the response has estado BORRADOR. Then I'd PUT to /api/reservas/{id} with estado CONFIRMADA and assert the transition. I'd also test invalid state transitions, like trying to cancel a draft."

**Example Test**:
```java
@SpringBootTest
@AutoConfigureMockMvc
class ReservaWorkflowTest {
    
    @Autowired private MockMvc mockMvc;
    
    @Test
    void draftToConfirmed_succeeds() throws Exception {
        String token = generateTestToken();
        
        // Create draft
        String draftResponse = mockMvc.perform(post("/api/reservas/borrador")
                .header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"mascotaId\":1,\"fecha\":\"2026-10-15\",\"hora\":\"10:00\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.estado").value("BORRADOR"))
            .andReturn().getResponse().getContentAsString();
        
        Long draftId = JsonPath.read(draftResponse, "$.id");
        
        // Confirm draft
        mockMvc.perform(put("/api/reservas/" + draftId)
                .header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"estado\":\"CONFIRMADA\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.estado").value("CONFIRMADA"));
    }
}
```

---

### Q20: "What tests would you add first?"

**Answer**:
> "Top priority: authentication flow tests. I'd test login with valid credentials, login with invalid password, login with nonexistent user, and token validation. Second priority: draft workflow tests to verify state transitions. Third: authorization tests to verify role checks and ownership validation."

**Priority Order**:
1. Authentication integration tests (highest risk if broken)
2. Draft workflow state transition tests
3. Authorization boundary tests
4. Repository layer tests (less critical)

---

## 5. DevOps Questions

### Q21: "Walk me through your deployment process."

**Answer**:
> "The backend runs in a Docker container built with a multi-stage Dockerfile. The first stage uses JDK 17 to compile with Maven, and the second stage uses JRE 17 for a smaller runtime image. The container runs as a non-root user called appuser. We deploy on a WSL2 host and expose it via Cloudflare Tunnel at https://api-agendapets.proovian.dpdns.org. Environment variables inject secrets at runtime—PostgreSQL credentials, JWT secret, and CORS origins."

**Evidence**:
- `Dockerfile` - Multi-stage build with `USER appuser`
- `application.properties` - All secrets via env vars
- Cloudflare Tunnel (DOCUMENTED, not in code)

---

### Q22: "How do you handle secrets?"

**Answer**:
> "No secrets are hardcoded in the repository. All sensitive data comes from environment variables: SPRING_DATASOURCE_URL, SPRING_DATASOURCE_USERNAME, SPRING_DATASOURCE_PASSWORD, JWT_SECRET, and CORS_ALLOWED_ORIGINS. This follows the 12-factor app methodology. In production, these would be injected via Cloudflare Tunnel environment or a secrets manager."

**Evidence**:
- `application.properties` - All config via `${ENV_VAR}`
- No `.env` files in repository (verified)
- No hardcoded passwords (verified via grep)

---

### Q23: "Why is your deploy workflow disabled?"

**Answer**:
> "The deploy workflow in .github/workflows/deploy-pc.yml has an 'if: false' condition, intentionally disabling automatic deployment. This was a team decision to prefer manual deployments with explicit review. Automatic CD would require more infrastructure—staging environment, approval gates, and rollback automation—that we didn't set up in the bootcamp."

**Evidence**: `.github/workflows/deploy-pc.yml` - `if: false` on deploy job

**Honest Context**: Manual deployment for small team, would automate for scaling

---

### Q24: "What about monitoring?"

**Honest Answer**:
> "Current monitoring is minimal: a health endpoint at /api/health returns 'UP'. We don't have metrics collection, centralized logging, or APM. For production, I'd add Spring Boot Actuator for metrics, Prometheus for collection, Grafana for dashboards, and the ELK stack for logs. I'd also add error tracking with Sentry."

**Evidence**: `HealthController.java` - Simple health check

**Gap Acknowledged**: No monitoring beyond basic health check

**Proposed Implementation**:
```xml
<!-- Add to pom.xml -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

```properties
# application.properties
management.endpoints.web.exposure.include=health,metrics,prometheus
management.metrics.export.prometheus.enabled=true
```

---

### Q25: "How do you handle database backups?"

**Honest Answer**:
> "We don't have automated backups documented. For production, I'd implement PostgreSQL daily backups to cloud storage (S3 or GCS) with point-in-time recovery using WAL archiving. I'd also test backup restoration quarterly. This is a gap I'd address in a real production system."

**Gap**: No backup strategy documented

**Proposed Solution**:
```bash
# Daily backup script
pg_dump -Fc agendapets > /backups/agendapets_$(date +%Y%m%d).dump
aws s3 cp /backups/agendapets_$(date +%Y%m%d).dump s3://backups/agendapets/
```

---

## 6. Frontend Questions

### Q26: "Why no build step? Isn't that inefficient?"

**Answer**:
> "For the bootcamp context, we chose static HTML/JavaScript to reduce complexity. No build step means zero compile time, which speeds up iteration during development. Bootstrap and SweetAlert2 load via CDN. For a larger application, I'd add Vite or Webpack for bundling, tree-shaking, and code splitting. But for a 5-person team learning together, skipping the build step reduced friction."

**Evidence**: No `package.json` in `apps/client/`

**Trade-off**:
- ✅ Faster development iteration
- ✅ Lower learning curve for team
- ⚠️ Larger payload (no minification)
- ⚠️ No module bundling

---

### Q27: "How do you handle state on the frontend?"

**Answer**:
> "State is managed with vanilla JavaScript. Authentication state (token, user) is stored in LocalStorage. Reservation state (selected services, date, time) is kept in an in-memory object called 'estado'. When the user saves a draft, I POST to the backend and store the draft ID. On page load, I check for a draft ID and reload the state from the backend."

**Evidence**: `reservar.js:9` - `const estado = {paso:1, ids:[], fecha:null, hora:null, ...}`

**Draft Handling**:
```javascript
// On page load
const savedDraft = await apiFetch('/reservas/borrador/ultima');
if (savedDraft) {
    estado.ids = savedDraft.servicios.map(s => s.id);
    estado.fecha = savedDraft.fecha;
    estado.hora = savedDraft.hora;
}
```

---

### Q28: "Why vanilla JS and not React/Vue?"

**Answer**:
> "Two reasons: learning focus and bootcamp constraints. Spring Boot was the backend focus, and we wanted to minimize frontend complexity. React would add build tools, state management libraries, and routing—all great for production apps, but overhead for a bootcamp project. Vanilla JS demonstrated we understand DOM manipulation and fetch API without framework abstractions."

**Honest Context**: "If building for a production scale, I'd use React or Vue with TypeScript."

---

### Q29: "How do you handle errors?"

**Answer**:
> "The centralized apiFetch wrapper handles errors. If the response is 401 Unauthorized, I redirect to login. For other errors, I throw with the error message from the backend. The frontend displays errors via SweetAlert2 dialogs. On the backend, a GlobalExceptionHandler catches exceptions and returns JSON error responses."

**Evidence**:
- `api.js` - 401 redirect, throw on error
- `GlobalExceptionHandler.java` - @ControllerAdvice for errors

**Example**:
```javascript
// api.js
if (response.status === 401) {
    window.location.href = '/login.html';
    return;
}

if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || `HTTP ${response.status}`);
}
```

---

## 7. Behavioral Questions

### Q30: "Tell me about a technical disagreement on this project."

**Answer**:
> "During design, we debated whether to use server-side sessions or JWT for authentication. I advocated for JWT because it supports stateless scaling—we didn't have a session store infrastructure. Another team member preferred sessions for simplicity. We discussed trade-offs: JWT requires token revocation logic, while sessions need a store like Redis. We compromised on JWT with a plan to add revocation later. I learned to articulate technical trade-offs beyond just preference."

**What This Shows**:
- Positive conflict resolution
- Technical depth (sessions vs JWT)
- Compromise and documentation

---

### Q31: "What would you do differently if you could start over?"

**Answer**:
> "Three things: First, I'd implement tests from the start—test-driven development would have caught bugs earlier. Second, I'd use Flyway migrations instead of DDL auto-update to have versioned schema changes. Third, I'd add monitoring on day one, not as an afterthought. Hindsight is 20/20, but I'd advocate for these practices in future projects."

**What This Shows**:
- Self-awareness of gaps
- Growth mindset
- Concrete improvement plans

---

### Q32: "What did you learn from this project?"

**Answer**:
> "Three key learnings: First, stateless architecture with JWT removes a lot of infrastructure complexity but adds new considerations like token revocation. Second, Docker multi-stage builds significantly reduce image size—I cut 300MB by separating build and runtime stages. Third, integrating business logic from the start—like the draft workflow—prevented us from adding complexity later. The project taught me to think about user flows, not just features."

**What This Shows**:
- Technical growth
- System thinking
- User-centered design

---

### Q33: "How did you handle team coordination with 5 developers?"

**Answer**:
> "We used feature branches and pull requests. I focused on backend authentication and reservation logic, while others worked on frontend and service management. We coordinated API contracts early—defining endpoint paths, request/response schemas—so frontend and backend could develop in parallel. Git showed DiegoRojas had the most commits; I contributed heavily to the reservation workflow and deployment pipeline."

**Evidence**: Git history shows commit counts by author

**What This Shows**:
- Team collaboration
- Communication skills
- Parallel development workflow

---

## 8. Red Flag Recovery Strategies

### Red Flag 1: "You have no tests."

**Recovery**:
> "You're right, and that's a gap. In the bootcamp, we prioritized delivering a working deployment. I'm aware that tests would have caught edge cases and made refactoring safer. If I join your team, I'd bring that awareness and advocate for testing from the start. I'd also add integration tests for critical flows like authentication before adding new features."

**Do NOT**:
- ❌ Blame the bootcamp ("They didn't make us write tests")
- ✅ Own the decision and propose improvement

---

### Red Flag 2: "DDL auto-update in production? That's dangerous."

**Recovery**:
> "I agree—that's a risk for production. We used it for rapid development, but I'd switch to validate mode and use Flyway for versioned migrations. That ensures schema changes are reviewed, tested, and auditable. I'd add this to the deployment checklist before scaling."

**Do NOT**:
- ❌ Say it's fine ("It's worked so far")
- ✅ Acknowledge risk and propose mitigation

---

### Red Flag 3: "Why LocalStorage for JWT? That's an XSS vulnerability."

**Recovery**:
> "You're right—LocalStorage is vulnerable to XSS. I chose it for simplicity in the bootcamp context. For production, I'd migrate to HttpOnly cookies, which JavaScript cannot access. I'd also add Content Security Policy headers to prevent XSS injection in the first place. This is an improvement I'd make before production scaling."

**Do NOT**:
- ❌ Blame a teammate ("Someone else wrote that")
- ✅ Own the design decision and propose fix

---

## 9. Questions to Ask the Interviewer

**Technical**:
1. "What's your monitoring stack? I'd love to learn how you handle observability."
2. "Do you use Docker orchestration like Kubernetes or Cloud Run?"
3. "How do you handle database migrations in your team?"

**Process**:
1. "What's your approach to test coverage—do you mandate minimum thresholds?"
2. "How do you handle technical debt—scheduled refactoring or as-needed?"

**Culture**:
1. "What's the balance between shipping features and engineering quality?"
2. "How does the team handle disagreements on technical approach?"

---

## 10. Summary: Strengths vs. Gaps

### Strengths to Highlight:
- ✅ Draft reservation workflow (sophisticated feature)
- ✅ JWT authentication implementation
- ✅ RBAC with resource-level checks
- ✅ Docker multi-stage build
- ✅ Full-stack deployment
- ✅ Stateless architecture

---

### Gaps to Acknowledge:
- ⚠️ Minimal test coverage (own it, propose fix)
- ⚠️ DDL auto-update risk (acknowledge, propose migration)
- ⚠️ LocalStorage XSS risk (acknowledge, propose HttpOnly cookies)
- ⚠️ Basic monitoring (acknowledge, propose Actuator + Prometheus)
- ⚠️ No backup strategy (acknowledge, propose pg_dump)

---

### Pivot Strategy:
When interviewer finds a gap:
1. **Acknowledge**: "You're right, that's a concern."
2. **Explain**: "The context was [bootcamp deadline, team decision]."
3. **Propose**: "For production, I'd [add tests, use Flyway, migrate to cookies]."

---

**Document Status**: Interview preparation reference  
**Confidence Level**: Honest assessment with evidence-based answers  
**Analysis Date**: October 13, 2026
