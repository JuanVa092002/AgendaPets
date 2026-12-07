# Design System: AgendaPets

## 1. Visual Theme & Atmosphere
AgendaPets follows an **Editorial cálido y boutique** aesthetic: a calm, tactile, and trustworthy digital sanctuary for pet care and appointment booking.
- **Density:** `4/10` (Balanced-Airy) — Generous breathing room on marketing and booking flows; structured clarity without clutter in `VAdmin`.
- **Variance:** `6/10` (Offset Asymmetric) — Editorial asymmetry on landing pages (`index.html`, `home.html`, `sobre-nosotros.html`); disciplined alignment in booking (`reservar.html`) and admin (`VAdmin`).
- **Motion:** `6/10` (Fluid CSS) — Fast, physical, sub-300ms transitions with natural deceleration. Never sluggish or theatrical.

---

## 2. Color Palette & Roles
All surfaces share a unified warm stone/alabaster undertone. Pure black (`#000000`) and oversaturated neon accents are strictly banned.

### Neutrals & Surfaces
- **Warm Alabaster** (`#F7F5F0`) — Primary canvas background.
- **Pure Linen** (`#FFFDF9`) — Elevated surfaces, cards, modals, and drawers.
- **Soft Stone** (`#EDEAE2`) — Muted containers, secondary pills, and subtle input fills.
- **Deep Botanical Ink** (`#1C2119`) — Primary headings and high-contrast ink.
- **Charcoal Moss** (`#363D32`) — Body copy and primary UI labels.
- **Muted Sage Slate** (`#636B5E`) — Secondary labels, metadata, timestamps, and captions.
- **Whisper Border** (`rgba(28, 33, 25, 0.10)`) — Default `1px` structural dividers and card outlines.
- **Strong Border** (`rgba(28, 33, 25, 0.20)`) — Hover borders, active inputs, and emphasized separators.

### Brand Accent & Semantic States
- **Deep Olive** (`#3A4F33`) — Single primary brand accent (CTAs, active states, focus rings). Saturation kept restrained (`< 80%`).
- **Deep Olive Hover** (`#2D3E27`) — Hover and pressed state for primary actions.
- **Success Forest** (`#2E6B46`) — Confirmed appointments, completed states, positive feedback.
- **Warning Amber** (`#A66B1F`) — Pending confirmations, upcoming reminders.
- **Danger Clay** (`#A83D32`) — Cancellations, destructive actions, inline validation errors.
- **Soft Terracotta** (`#B86B5A`) — Subtle editorial warmth only (tags, small highlights); never used as a competing primary CTA.

---

## 3. Typography Rules
- **Editorial Display (Landing & Marketing):** `Fraunces` — Optical sizing, tight tracking (`-0.025em`), hierarchy driven by weight and contrast rather than oversized text.
- **UI & Body (App, Booking, Admin):** `Plus Jakarta Sans` — Relaxed line-height (`1.6`), max `65ch` measure for readable prose. **Dashboards and `VAdmin` use sans-serif exclusively** (no serif in admin tables or forms).
- **Mono (Prices, Appointment Times, IDs):** `JetBrains Mono` — Paired with `font-variant-numeric: tabular-nums` so numbers align cleanly in schedules and pricing.
- **Banned Fonts:** `Inter`, `Original Surfer`, and generic system serifs (`Georgia`, `Times New Roman`, `Garamond`).

---

## 4. Component Stylings
- **Buttons:** Flat, no outer neon glow. Tactile press feedback (`translateY(1px)` or `scale(0.98)` on `:active`). Minimum `44px` touch target height. Primary uses **Deep Olive** (`#3A4F33`); secondary uses **Pure Linen** with **Whisper Border**.
- **Cards:** Generously rounded corners (`1.25rem` / `20px`) with warm-tinted whisper shadows (`rgba(28, 33, 25, 0.06)`). Used only when elevation communicates hierarchy. High-density lists and `VAdmin` views replace cards with `1px` top/bottom dividers and negative space.
- **Inputs & Forms:** Label always above the input, optional helper text, inline error below in **Danger Clay** (`#A83D32`). Focus ring in **Deep Olive** (`#3A4F33`). No floating labels.
- **Loading States:** Dimension-matched skeletal shimmer (`Soft Stone` `#EDEAE2` base) — no generic circular spinners.
- **Empty & Error States:** Composed, calm, and actionable (clear next step or CTA, never raw "No data" text).

---

## 5. Layout & Responsive Principles
- **Grid-First Architecture:** `max-width: 80rem` (`1280px`) container with generous internal padding.
- **Asymmetric Hero:** Landing hero sections use split or left-aligned asymmetric layouts — centered generic hero sections are banned.
- **No 3-Equal-Card Clichés:** Feature sections use 2-column zig-zag, asymmetric bento, or editorial lists instead of 3 identical horizontal cards.
- **Viewport & Mobile Collapse:** Use `min-height: 100dvh` instead of `100vh`. Strict single-column collapse below `768px`. Zero horizontal overflow. Minimum `44px` tap targets on all interactive controls.

---

## 6. Motion & Interaction Philosophy
- **Physical Easing:**
  - Entrances / reveals: `cubic-bezier(0.22, 1, 0.36, 1)`
  - Drawers / sheets / modals: `cubic-bezier(0.32, 0.72, 0, 1)`
  - Micro-interactions: `150ms`–`280ms` (never sluggish `> 350ms` for standard UI controls).
- **Performance:** Animate exclusively via `transform` and `opacity`. Never animate `top`, `left`, `width`, or `height`.
- **Accessibility:** Always respect `@media (prefers-reduced-motion: reduce)`.

---

## 7. Anti-Patterns (Explicitly Banned)
- **No emojis** in UI chrome, buttons, badges, or headings.
- **No `Inter` font** or `Original Surfer`.
- **No pure black** (`#000000`) or pure cold gray (`#808080`).
- **No AI purple/blue neon gradients** or outer glow shadows.
- **No fake stats or fabricated metrics** (e.g., invented "99.98% uptime" or fake counters).
- **No generic placeholder names** ("John Doe", "Acme", "Nexus").
- **No AI copywriting clichés** ("Eleva", "Sin fisuras", "Próxima generación", "Revoluciona").
- **No filler UI text** ("Scroll to explore", bouncing chevrons).

---

## 8. World-Class Product Patterns & Laws of UX
- **Show, Don't Just Tell (Product-in-Hero):** Interactive booking/product preview above the fold (Calendly / Factory pattern) so users experience the product before scrolling.
- **Hick's Law & Progressive Disclosure:** Segmented tabs and step-by-step pill choices instead of walls of text or cluttered forms.
- **Doherty Threshold (<400ms):** Instantaneous client-side state updates (`<50ms`) on all interactive selectors, price calculators, and tab switches.
- **Fitts's Law & Von Restorff Effect:** One high-contrast primary CTA per viewport (`>= 44px` height) visually distinct from secondary actions.
- **Peak-End Rule:** Frictionless transition from discovery to pre-filled booking (`reservar.html` receives selected service, size, and slot).

---

## 9. Landing v2 "Bosque" (`index.html`)
La nueva landing adopta la arquitectura visual y de movimiento de clase mundial (inspirada en Yuno) bajo la paleta **Bosque**:
- **Paleta:** `--lp-paper` (`#FBFAF7`), `--lp-white` (`#FFFFFF`), `--lp-ink` (`#0C0D0B`), `--lp-brand` (`#1E4D3A`), `--lp-brand-2` (`#2F6E52`), `--lp-glow` (`#7FD8A6`), `--lp-honey` (`#E9B949` solo estrellas).
- **Tipografía:** `Geist` (display y UI, peso 400 en titulares grandes), `Geist Mono` (eyebrows, índices `01–04`, datos) e `Instrument Serif` italic (máximo 1 palabra de énfasis por titular).
- **Ritmo y grilla:** Superficies alternadas (`paper` / `brand` / `ink`) atravesadas por rieles arquitectónicos continuos de 4 columnas (`1px` hairline).
- **Mecanismos de motion:** Canvas 2D de campo de flujo en Hero y CTA final, titulares con *block-wipe* (`[data-br]`), ticket en vivo con progresión por pasos, marquees horizontales y verticales con `mask-image`, sección Plataforma con navegación sticky sincronizada, diagrama isométrico SVG con capas que respiran y haces de luz (`<animateMotion>`), acordeón horizontal glass y rotación de filas en el mock B2B.
- **Regla de veracidad (sin métricas inventadas):** Prohibido inventar cifras (`+500`, `4.9/5`, `280 reseñas`, precios ficticios). El impacto se comunica con capacidades reales verificadas del producto. Las páginas internas migrarán a esta paleta en fases siguientes.
