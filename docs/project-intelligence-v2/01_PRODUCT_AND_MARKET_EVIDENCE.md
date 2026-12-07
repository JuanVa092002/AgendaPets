# AgendaPets — Product and Market Evidence (V2)

> **Classification**: Evidence-based product audit  
> **Source of truth**: `00_EXECUTIVE_TRUTH_BRIEF.md`

---

## Problem Hypothesis (DOCUMENTED, NOT VERIFIED WITH USERS)

The project documentation states the goal is to replace manual phone calls and paper calendars for pet grooming appointment booking in small businesses in Colombia.

**No evidence found in repository of**:
- User interviews
- Observation of current manual processes
- Competitor analysis
- Willingness-to-pay research
- Pilot users or beta feedback

**Status**: `NO_HAY_EVIDENCIA` for problem validation.

---

## Target Users (INFERRED FROM CODE + DOCUMENTATION)

| User Type | Capabilities (VERIFIED IN CODE) | Evidence |
|-----------|----------------------------------|----------|
| CLIENTE | Register, login, manage pets, browse services, create draft reservations, view history | `Usuario.java`, `MascotaController.java`, `ReservaController.java` |
| ADMIN | Full system management + business configuration | `ServicioController.java`, `NegocioInfoController.java`, role checks |

**No evidence** of actual usage by real pet owners or grooming businesses.

---

## Core User Flows (IMPLEMENTED)

1. **Registration & Authentication**
2. **Pet Management** (user-scoped CRUD)
3. **Service Browsing** (public read, admin write)
4. **Reservation Creation** (including BORRADOR state)
5. **Admin Operations** (service management, stats, business info)

These flows are implemented in code. Their usability, conversion impact, or business value has not been measured.

---

## Alternatives the Product Aims to Replace (DOCUMENTED ONLY)

- Phone calls to the grooming shop
- Paper appointment books

**No evidence** in the repository of research showing how painful these alternatives are or how much time/money they cost.

---

## Metrics and Validation (NONE FOUND)

- No analytics, no usage logs, no A/B tests
- No recorded interviews, surveys, or pilot results
- No conversion or retention numbers

**All commercial or user-success claims must be marked** `NO_HAY_EVIDENCIA`.

---

## Founder Perspective — What Can Be Said

The existence of a draft reservation workflow shows **product awareness**: the team recognized that users might start a booking and not finish it in one session. This is a reasonable hypothesis for reducing abandonment.

However, **no measurement** exists to confirm whether this feature actually improves completion rates.

---

## Open Product Questions for Candidate

1. Were any pet grooming business owners interviewed before or during development?
2. Was the draft reservation feature requested by users or invented by the team?
3. Is the application currently used by any real grooming business?
4. Are there any recorded user feedback, complaints, or feature requests?

These questions are required before any product-market or traction claims can be made.