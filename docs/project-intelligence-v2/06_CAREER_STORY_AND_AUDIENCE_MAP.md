# AgendaPets — Career Story and Audience Map (V2)

> **Classification**: Professional positioning evidence map  
> **Source of truth**: `03_CLAIM_EVIDENCE_LEDGER.md` + `05_CONTRIBUTION_AND_ENGINEERING_DECISIONS.md`

---

## Demonstrated Capabilities (With Evidence IDs)

| Capability | Evidence (Ledger ID) | Confidence | Interview Strength |
|------------|----------------------|------------|--------------------|
| Backend API design & layering | C001, C005 | HIGH | ⭐⭐⭐⭐⭐ |
| JWT authentication + RBAC | C001, C005 | HIGH | ⭐⭐⭐⭐⭐ |
| Product-aware engineering (draft workflow) | C002 | HIGH | ⭐⭐⭐⭐⭐ |
| Docker containerization | C003 | HIGH | ⭐⭐⭐⭐ |
| Git monorepo migration | C004 | HIGH | ⭐⭐⭐⭐ |
| Database modeling (JPA relationships) | C002, C005 | HIGH | ⭐⭐⭐⭐ |
| Security implementation with acknowledged gaps | C010, C011 | HIGH | ⭐⭐⭐ |
| CI/CD basics | C013 | HIGH | ⭐⭐⭐ |

---

## Strongest Technical Examples for Portfolio / Interviews

1. **Draft Reservation State Machine** — Most compelling signal of product + engineering thinking.
2. **JWT + Spring Security implementation** with secret validation and ownership checks.
3. **Docker multi-stage build** with non-root user.
4. **Monorepo migration** using `git-filter-repo`.

---

## Narrative Core Hypothesis (For Candidate Review)

**Possible positioning**:
“Full-stack engineer who delivered a production-configured reservation system with a non-trivial draft workflow during a 5-person bootcamp project. I care about usable product flows, clean backend architecture, and pragmatic DevOps.”

This is presented as a **hypothesis** to be validated or refined by the candidate.

---

## Audience-Specific Views

### G1. YC-style Founder
- **What they evaluate**: Problem-solution fit, iteration speed, pragmatic decisions, understanding of what’s missing.
- **Strongest signal**: Draft workflow shows awareness of real user behavior.
- **Gap**: No user interviews, no usage metrics, no validation evidence.
- **Safe claim**: “We built a working reservation system with a draft-saving feature to reduce abandonment. We have not yet measured its impact on completion rates.”
- **Dangerous claim**: “We validated strong demand and achieved product-market fit.”

### G2. CTO
- **What they evaluate**: Technical depth, trade-off reasoning, security awareness, maintainability.
- **Strongest signal**: Layered architecture, JWT implementation details, acknowledged risks (DDL auto-update, localStorage).
- **Gap**: Limited test coverage and observability.
- **Safe claim**: “I can explain the JWT filter chain, the state machine validation, and why we chose stateless auth.”

### G3. VP of Engineering
- **What they evaluate**: Delivery reliability, risk management, collaboration, operational thinking.
- **Strongest signal**: Docker + CI setup, honest documentation of technical debt.
- **Gap**: No evidence of production incident handling or on-call experience.
- **Safe claim**: “Within a small team we shipped a deployable system and identified clear operational risks.”

### G4. Recruiter / Hiring Manager
- **What they evaluate**: Clear role, relevant technologies, concise achievements, credible attribution.
- **Recommended focus**: Backend + Docker + JWT + draft workflow.
- **Attribution rule**: Always mention “5-person bootcamp team”.

### G5. Freelance Client
- **What they evaluate**: End-to-end delivery, scope management, communication of risks, maintenance capability.
- **Signal**: Full working system with deployment configuration exists.
- **Gap**: No evidence of client communication or iterative delivery to external stakeholders.

### G6. Investor / Potential Cofounder
- **What they evaluate**: Business judgment, learning from users, commitment, traction signals.
- **Honest statement**: “This was a bootcamp project. We have not yet gathered usage metrics or customer interviews. The draft workflow is our strongest hypothesis for user value.”

---

## Assets Worth Showing Publicly (If Permissions Allow)

- Architecture diagram (from `02_SYSTEM_ARCHITECTURE_E2E.md`)
- Screenshot of reservation flow with draft button
- Short video demo of BORRADOR → CONFIRMADA transition
- Dockerfile and CI workflow (already public in repo)

---

## Claims That Must Not Be Used

- Any numerical user, conversion, or revenue metric
- “I architected the entire system”
- “Production-hardened” or “enterprise-grade” without qualifying the gaps
- “High test coverage”

---

## Material Still Needed to Strengthen the Story

- Candidate confirmation of personal contributions (see `07_CANDIDATE_CONFIRMATIONS_AND_ASSET_PLAN.md`)
- Any existing user feedback or pilot results
- Live deployment verification (optional but powerful)
- Written reflection on what the candidate would do differently today

This document provides the raw material for a coherent career narrative while respecting evidence limits.