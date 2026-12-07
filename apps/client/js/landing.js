/* ==========================================================================
   AgendaPets Landing v2 ("Bosque") — Motion, Canvas & Interactive Sync
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Navbar scroll state (navbar is injected asynchronously by nav-footer.js)
  const syncNavbar = () => {
    const navbar = document.querySelector(".navbar");
    if (navbar) navbar.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", syncNavbar, { passive: true });
  syncNavbar();

  // 2. Block-Wipe & Generic Reveals
  const revealEls = document.querySelectorAll("[data-br], [data-reveal]");
  if (reduced) {
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else {
    const heroEls = document.querySelectorAll(".lp-hero [data-br], .lp-hero [data-reveal]");
    heroEls.forEach((el) => el.classList.add("is-in"));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    revealEls.forEach((el) => {
      if (!el.closest(".lp-hero")) io.observe(el);
    });
  }

  // 3. Flow-Field Canvas (Hero + Final CTA)
  function initFlow(canvas, density) {
    if (!canvas || reduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let active = true;
    let particles = [];
    const isMobile = window.innerWidth < 768;
    const count = Math.round(density / (isMobile ? 2 : 1));

    const resetParticle = (p) => {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
      p.life = 40 + Math.random() * 80;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#1E4D3A";
      ctx.fillRect(0, 0, w, h);
      particles = Array.from({ length: count }, () => {
        const p = { x: 0, y: 0, life: 0 };
        resetParticle(p);
        return p;
      });
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let t = 0;
    const draw = () => {
      if (!active || document.hidden) {
        raf = 0;
        return;
      }
      t += 0.004;
      ctx.fillStyle = "rgba(30, 77, 58, 0.08)";
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const angle = Math.sin(p.x * 0.0016 + t) * Math.cos(p.y * 0.0019 - t) * Math.PI * 2;
        const nx = p.x + Math.cos(angle) * 1.4;
        const ny = p.y + Math.sin(angle) * 1.4;

        ctx.strokeStyle = i % 3 === 0 ? "rgba(127, 216, 166, 0.22)" : "rgba(255, 255, 255, 0.10)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        p.x = nx;
        p.y = ny;
        p.life -= 1;
        if (p.life <= 0 || p.x < 0 || p.x > w || p.y < 0 || p.y > h) {
          resetParticle(p);
        }
      }
      raf = requestAnimationFrame(draw);
    };

    const visIo = new IntersectionObserver((entries) => {
      active = entries[0].isIntersecting;
      if (active && !raf) raf = requestAnimationFrame(draw);
    });
    visIo.observe(canvas);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && active && !raf) raf = requestAnimationFrame(draw);
    });

    raf = requestAnimationFrame(draw);
  }

  initFlow(document.getElementById("lp-flow-hero"), 650);
  initFlow(document.getElementById("lp-flow-cta"), 320);

  const demo = document.getElementById("demo-controles");
  if (demo) {
    const service = document.getElementById("demo-servicio");
    const summary = document.getElementById("demo-resumen");
    const confirm = document.getElementById("demo-confirmar");
    const agenda = document.getElementById("demo-agenda");
    const appointment = document.getElementById("demo-cita");
    const pesos = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
    const update = () => {
      const option = service.selectedOptions[0];
      const time = demo.querySelector('input[name="demo-hora"]:checked').value;
      summary.textContent = `${option.dataset.duration} min · ${pesos.format(Number(option.dataset.price))}`;
      if (!agenda.hidden) {
        appointment.textContent = `Jueves · ${time} · Luna · ${option.textContent} · ${summary.textContent}`;
      }
    };
    demo.addEventListener("change", update);
    confirm.addEventListener("click", () => {
      agenda.hidden = !agenda.hidden;
      confirm.setAttribute("aria-expanded", String(!agenda.hidden));
      confirm.textContent = agenda.hidden ? "Ver cita en la agenda" : "Ocultar cita de ejemplo";
      update();
    });
    demo.hidden = false;
    update();
  }

  // 5. Platform Sticky Nav Sync
  const pinBtns = document.querySelectorAll(".lp-pin__btn");
  const features = document.querySelectorAll(".lp-feature");
  if (pinBtns.length && features.length) {
    pinBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.querySelector(`.lp-feature[data-feature="${btn.dataset.target}"]`);
        if (target) target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
      });
    });

    const featIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.dataset.feature;
            pinBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.target === id));
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    features.forEach((f) => featIo.observe(f));
  }

  // 6. Ecosystem Lit Cells & Reduced Motion SVG Freeze
  const isoSvg = document.querySelector(".lp-iso-svg");
  const litCells = document.querySelectorAll(".lit-cell");
  if (reduced && isoSvg && typeof isoSvg.pauseAnimations === "function") {
    isoSvg.pauseAnimations();
  } else if (litCells.length) {
    setInterval(() => {
      litCells.forEach((c) => c.classList.remove("is-lit"));
      const a = Math.floor(Math.random() * litCells.length);
      const b = (a + 3) % litCells.length;
      litCells[a].classList.add("is-lit");
      litCells[b].classList.add("is-lit");
    }, 1200);
  }

  // 7. Horizontal Glass Accordion
  const accItems = document.querySelectorAll(".lp-acc__item");
  const openAcc = (target) => {
    accItems.forEach((item) => {
      const open = item === target;
      item.classList.toggle("is-open", open);
      const btn = item.querySelector(".lp-acc__trigger");
      if (btn) btn.setAttribute("aria-expanded", String(open));
    });
  };
  accItems.forEach((item) => {
    const btn = item.querySelector(".lp-acc__trigger");
    if (btn) btn.addEventListener("click", () => openAcc(item));
    item.addEventListener("mouseenter", () => {
      if (window.innerWidth > 768) openAcc(item);
    });
  });

  // 8. B2B Dashboard Live Row Rotation
  const dashRows = document.getElementById("lp-dash-rows");
  if (dashRows && !reduced) {
    setInterval(() => {
      const first = dashRows.firstElementChild;
      if (!first) return;
      first.classList.add("is-entering");
      dashRows.appendChild(first);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => first.classList.remove("is-entering"));
      });
    }, 3500);
  }
});

// ==========================================================================
// Home v3 ("Bosque Ultra"): 4-Tab Stage, Scroll-Scrub, Floating Dock
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 9. Hero 4-Tab Interactive Product Showcase Stage
  const stage = document.getElementById("lp-hero-stage");
  const stageTabs = document.querySelectorAll("[data-stage-tab]");
  const stagePanes = document.querySelectorAll("[data-stage-pane]");
  if (stage && stageTabs.length && stagePanes.length) {
    let idx = 0;
    let hovered = false;

    const setStage = (next) => {
      idx = next;
      stageTabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.remove("is-active");
        if (active) {
          void t.offsetWidth; // restart progress bar animation
          t.classList.add("is-active");
        }
        t.setAttribute("aria-selected", String(active));
      });
      stagePanes.forEach((p, i) => p.classList.toggle("is-active", i === idx));
    };

    stageTabs.forEach((tab) => {
      tab.addEventListener("click", () => setStage(Number(tab.dataset.stageTab)));
    });

    stage.addEventListener("mouseenter", () => { hovered = true; });
    stage.addEventListener("mouseleave", () => { hovered = false; });

    if (!reduced) {
      setInterval(() => {
        if (!hovered && !stage.contains(document.activeElement) && !document.hidden) setStage((idx + 1) % stageTabs.length);
      }, 5000);
    }
  }

  // 10. Scroll-Scrubbed Transformation (#transformacion)
  const scrubEl = document.getElementById("transformacion");
  const scrubSteps = document.querySelectorAll("[data-scrub-step]");
  if (scrubEl && scrubSteps.length) {
    let ticking = false;
    const updateScrub = () => {
      ticking = false;
      if (reduced || window.innerWidth <= 960) {
        scrubEl.style.setProperty("--p", "1");
        return;
      }
      const rect = scrubEl.getBoundingClientRect();
      const max = Math.max(1, scrubEl.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / max));
      scrubEl.style.setProperty("--p", p.toFixed(4));

      const activeIdx = p < 0.35 ? 0 : p < 0.7 ? 1 : 2;
      scrubSteps.forEach((s, i) => s.classList.toggle("is-active", i === activeIdx));
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateScrub);
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateScrub, { passive: true });
    updateScrub();
  }

  // 11. Floating Bottom Conversion Dock (#lp-dock)
  const dock = document.getElementById("lp-dock");
  const ctaWrap = document.querySelector(".lp-cta-wrap");
  const footerWrap = document.getElementById("footer-container");
  if (dock) {
    let endVisible = false;
    const syncDock = () => {
      const show = window.scrollY > 560 && !endVisible;
      dock.classList.toggle("is-visible", show);
    };

    const endIo = new IntersectionObserver(
      (entries) => {
        endVisible = entries.some((e) => e.isIntersecting);
        syncDock();
      },
      { threshold: 0.05 }
    );
    if (ctaWrap) endIo.observe(ctaWrap);
    if (footerWrap) endIo.observe(footerWrap);

    window.addEventListener("scroll", syncDock, { passive: true });
    syncDock();
  }
});
