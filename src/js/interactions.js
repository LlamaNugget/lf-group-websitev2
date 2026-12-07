import {
  renderHoldingStructure,
  renderServiceCards,
  renderCompanyModal
} from "./renderers.js";

/**
 * Wires up multi-page hash routing, per-page mouse-reactive canvas flair,
 * cursor-tracking card sheen, and all interactive controls.
 */
export function initInteractions(content) {
  const validRoutes = new Set(content.navigation.map((n) => n.id));
  const state = {
    currentRoute: "home",
    demoMode: content.meta.demoModeDefault,
    selectedEntityId: content.holdingStructure.parent.id,
    serviceCategory: "All",
    serviceQuery: "",
    lastFocusedElement: null
  };

  const flairEngine = createPageFlairEngine();
  const navigateTo = initRouter(content, validRoutes, state, flairEngine);

  initCardSheenTracking();
  initDemoModeToggle(state);
  initHeaderAndDrawer();
  initHoldingStructureEvents(content, state, flairEngine);
  initServiceExplorerEvents(content, state);
  initCompanyModalEvents(content, state, navigateTo);
  initFaqEvents();
  initInquiryForm(content);
}

/* --------------------------------------------------------------------------
   Multi-Page Hash Router (Dedicated Pages)
   -------------------------------------------------------------------------- */
function initRouter(content, validRoutes, state, flairEngine) {
  const views = Array.from(document.querySelectorAll(".page-view[data-page]"));

  const parseRoute = () => {
    const raw = (window.location.hash || "").replace(/^#\/?/, "").trim().toLowerCase();
    return validRoutes.has(raw) ? raw : "home";
  };

  const renderRoute = (routeId, { scrollTop = true } = {}) => {
    state.currentRoute = routeId;

    views.forEach((view) => {
      const active = view.dataset.page === routeId;
      view.hidden = !active;
      view.classList.toggle("is-active", active);
    });

    document.querySelectorAll("[data-route]").forEach((link) => {
      const active = link.dataset.route === routeId;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    const navItem = content.navigation.find((n) => n.id === routeId);
    document.title =
      routeId === "home" || !navItem
        ? content.meta.siteTitle
        : `${navItem.label} | ${content.meta.brandFull} (${content.meta.brandShort})`;

    flairEngine.activate(routeId);

    if (scrollTop) {
      window.scrollTo(0, 0);
    }
  };

  const navigateTo = (routeId) => {
    const target = validRoutes.has(routeId) ? routeId : "home";
    const expectedHash = `#${target}`;
    if (window.location.hash !== expectedHash) {
      window.location.hash = expectedHash;
    } else {
      renderRoute(target);
    }
  };

  window.addEventListener("hashchange", () => {
    renderRoute(parseRoute());
  });

  renderRoute(parseRoute(), { scrollTop: false });
  return navigateTo;
}

/* --------------------------------------------------------------------------
   Cursor-Tracking Specular Glow on Interactive Cards
   -------------------------------------------------------------------------- */
function initCardSheenTracking() {
  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest(".interactive-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--cx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--cy", `${event.clientY - rect.top}px`);
  });
}

/* --------------------------------------------------------------------------
   Per-Page Mouse-Reactive Flair Engine
   Runs ONLY the active page's canvas so every page feels alive with zero waste:
   - home:       Corridor Network Mesh + crimson freight pulses + cursor links
   - structure:  Architectural Blueprint Grid + sliding axis signals + cursor crosshair
   - companies:  Diagonal Corridor Tracks + subtle crimson scanner sweep
   - services:   Light-mode Floating Route Mesh + crimson node links
   - governance: Rotating Concentric Compliance Radar Rings + cursor parallax
   - contact:    Radiating Dispatch Beacon Waves tracking cursor
   -------------------------------------------------------------------------- */
function createPageFlairEngine() {
  let rafId = null;
  let activeRoute = null;
  let activeSection = null;
  let activeCanvas = null;
  let width = 0;
  let height = 0;
  let tick = 0;
  let nodes = [];
  let pulses = [];
  let signals = [];
  const pointer = { x: -9999, y: -9999, active: false };

  const stop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const seedForRoute = (route) => {
    nodes = [];
    pulses = [];
    signals = [];

    if (route === "home" || route === "services") {
      const count = width < 700 ? 22 : route === "home" ? 44 : 34;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: idx % 5 === 0 ? 3.1 : 2.0,
        isHub: idx % 5 === 0
      }));
    } else if (route === "structure") {
      const step = 64;
      signals = Array.from({ length: 12 }, (_, idx) => ({
        horizontal: idx % 2 === 0,
        pos: Math.floor(Math.random() * 14) * step,
        offset: Math.random() * (idx % 2 === 0 ? width : height),
        speed: 0.7 + Math.random() * 0.9,
        length: 55 + Math.random() * 65
      }));
    } else if (route === "companies") {
      nodes = Array.from({ length: 18 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: 0.35 + Math.random() * 0.45,
        length: 70 + Math.random() * 110
      }));
    }
  };

  const resize = () => {
    if (!activeSection || !activeCanvas) return;
    const rect = activeSection.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(rect.width, 320);
    height = Math.max(rect.height, 360);
    activeCanvas.width = Math.floor(width * dpr);
    activeCanvas.height = Math.floor(height * dpr);
    const ctx = activeCanvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const drawNetwork = (ctx, animate, isLight) => {
    const maxLinkDist = width < 700 ? 135 : 175;
    const mouseDist = 210;

    if (animate) {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 18 && dist < mouseDist) {
            const pull = ((mouseDist - dist) / mouseDist) * 0.018;
            n.x += dx * pull;
            n.y += dy * pull;
          }
        }
      }
    }

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist > maxLinkDist) continue;

        const baseAlpha = (1 - dist / maxLinkDist) * (isLight ? 0.16 : 0.24);
        const nearMouse =
          pointer.active &&
          (Math.hypot(a.x - pointer.x, a.y - pointer.y) < mouseDist ||
            Math.hypot(b.x - pointer.x, b.y - pointer.y) < mouseDist);

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = nearMouse
          ? `rgba(200, 30, 43, ${Math.min(baseAlpha * 2.4, isLight ? 0.36 : 0.55)})`
          : isLight
            ? `rgba(107, 114, 128, ${baseAlpha})`
            : `rgba(180, 190, 205, ${baseAlpha})`;
        ctx.lineWidth = nearMouse ? 1.2 : 0.85;
        ctx.stroke();

        if (animate && pulses.length < 14 && Math.random() < 0.0018) {
          pulses.push({ a, b, t: 0, speed: 0.012 + Math.random() * 0.014 });
        }
      }

      if (pointer.active) {
        const md = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (md < mouseDist) {
          const alpha = (1 - md / mouseDist) * (isLight ? 0.34 : 0.52);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(200, 30, 43, ${alpha})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }
    }

    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.t += p.speed;
      if (p.t >= 1) {
        pulses.splice(i, 1);
        continue;
      }
      const px = p.a.x + (p.b.x - p.a.x) * p.t;
      const py = p.a.y + (p.b.y - p.a.y) * p.t;
      ctx.beginPath();
      ctx.arc(px, py, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(224, 45, 60, 0.88)";
      ctx.fill();
    }

    for (const n of nodes) {
      const nearMouse =
        pointer.active && Math.hypot(n.x - pointer.x, n.y - pointer.y) < mouseDist;
      ctx.beginPath();
      ctx.arc(n.x, n.y, nearMouse ? n.radius + 1.2 : n.radius, 0, Math.PI * 2);
      ctx.fillStyle =
        n.isHub || nearMouse
          ? "rgba(224, 45, 60, 0.85)"
          : isLight
            ? "rgba(75, 85, 99, 0.38)"
            : "rgba(209, 213, 219, 0.58)";
      ctx.fill();
    }
  };

  const drawStructureBlueprint = (ctx, animate) => {
    const step = 64;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.035)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y <= height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Illuminate grid intersections near pointer.
    if (pointer.active) {
      const startX = Math.max(0, Math.floor((pointer.x - 200) / step) * step);
      const endX = Math.min(width, pointer.x + 200);
      const startY = Math.max(0, Math.floor((pointer.y - 200) / step) * step);
      const endY = Math.min(height, pointer.y + 200);

      for (let x = startX; x <= endX; x += step) {
        for (let y = startY; y <= endY; y += step) {
          const dist = Math.hypot(x - pointer.x, y - pointer.y);
          if (dist > 200) continue;
          const alpha = (1 - dist / 200) * 0.75;
          ctx.fillStyle = `rgba(224, 45, 60, ${alpha})`;
          ctx.fillRect(x - 2, y - 2, 4, 4);
        }
      }
    }

    // Sliding telemetry signals along architectural axes.
    for (const s of signals) {
      if (animate) {
        s.offset += s.speed;
        const limit = s.horizontal ? width + s.length : height + s.length;
        if (s.offset > limit) {
          s.offset = -s.length;
          s.pos = Math.floor(Math.random() * Math.max(4, Math.floor((s.horizontal ? height : width) / step))) * step;
        }
      }
      const grad = s.horizontal
        ? ctx.createLinearGradient(s.offset - s.length, s.pos, s.offset, s.pos)
        : ctx.createLinearGradient(s.pos, s.offset - s.length, s.pos, s.offset);
      grad.addColorStop(0, "rgba(224, 45, 60, 0)");
      grad.addColorStop(1, "rgba(224, 45, 60, 0.55)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      if (s.horizontal) {
        ctx.moveTo(s.offset - s.length, s.pos);
        ctx.lineTo(s.offset, s.pos);
      } else {
        ctx.moveTo(s.pos, s.offset - s.length);
        ctx.lineTo(s.pos, s.offset);
      }
      ctx.stroke();
    }
  };

  const drawCompaniesCorridors = (ctx, animate) => {
    // Subtle diagonal corridor lanes + moving red/grey freight ticks on light grey backdrop.
    ctx.strokeStyle = "rgba(17, 24, 39, 0.045)";
    ctx.lineWidth = 1;
    const spacing = 90;
    for (let x = -height; x < width + height; x += spacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.45, height);
      ctx.stroke();
    }

    for (const seg of nodes) {
      if (animate) {
        seg.x += seg.speed * 0.45;
        seg.y += seg.speed;
        if (seg.y > height + seg.length) {
          seg.y = -seg.length;
          seg.x = Math.random() * width;
        }
      }
      const nearMouse =
        pointer.active && Math.hypot(seg.x - pointer.x, seg.y - pointer.y) < 220;
      ctx.strokeStyle = nearMouse
        ? "rgba(200, 30, 43, 0.45)"
        : "rgba(200, 30, 43, 0.16)";
      ctx.lineWidth = nearMouse ? 2 : 1.3;
      ctx.beginPath();
      ctx.moveTo(seg.x, seg.y);
      ctx.lineTo(seg.x + seg.length * 0.45, seg.y + seg.length);
      ctx.stroke();
    }
  };

  const drawGovernanceRadar = (ctx, animate) => {
    if (animate) tick += 0.006;
    const parallaxX = pointer.active ? (pointer.x - width / 2) * 0.04 : 0;
    const parallaxY = pointer.active ? (pointer.y - height / 2) * 0.04 : 0;
    const cx = width * 0.82 + parallaxX;
    const cy = height * 0.34 + parallaxY;
    const radii = [110, 190, 275, 360];

    radii.forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = idx === 1 ? "rgba(224, 45, 60, 0.18)" : "rgba(255, 255, 255, 0.055)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Rotating precision arc segment.
      const dir = idx % 2 === 0 ? 1 : -1;
      const startAngle = tick * dir * (1 + idx * 0.25) + idx * 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, r, startAngle, startAngle + 0.75);
      ctx.strokeStyle = "rgba(224, 45, 60, 0.45)";
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  };

  const drawContactBeacon = (ctx, animate) => {
    // Contact beacon ripple speed: lower values = slower, calmer pulse (~0.0025 is ~6.5s per full ring).
    if (animate) tick += 0.0025;
    const targetX = pointer.active ? width * 0.22 + (pointer.x - width * 0.22) * 0.18 : width * 0.22;
    const targetY = pointer.active ? height * 0.3 + (pointer.y - height * 0.3) * 0.18 : height * 0.3;

    for (let i = 0; i < 5; i++) {
      const phase = (tick + i * 0.2) % 1;
      const radius = 36 + phase * 360;
      const alpha = (1 - phase) * 0.22;
      ctx.beginPath();
      ctx.arc(targetX, targetY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = i % 2 === 0 ? `rgba(200, 30, 43, ${alpha})` : `rgba(75, 85, 99, ${alpha})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(targetX, targetY, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(200, 30, 43, 0.55)";
    ctx.fill();
  };

  const renderFrame = (animate) => {
    if (!activeCanvas) return;
    const ctx = activeCanvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    if (activeRoute === "home") drawNetwork(ctx, animate, false);
    else if (activeRoute === "structure") drawStructureBlueprint(ctx, animate);
    else if (activeRoute === "companies") drawCompaniesCorridors(ctx, animate);
    else if (activeRoute === "services") drawNetwork(ctx, animate, true);
    else if (activeRoute === "governance") drawGovernanceRadar(ctx, animate);
    else if (activeRoute === "contact") drawContactBeacon(ctx, animate);
  };

  const loop = () => {
    renderFrame(true);
    rafId = requestAnimationFrame(loop);
  };

  // Global pointer tracking for whichever flair section is currently active.
  document.addEventListener("pointermove", (event) => {
    if (!activeSection) return;
    const rect = activeSection.getBoundingClientRect();
    if (
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom
    ) {
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      activeSection.style.setProperty("--mx", `${pointer.x}px`);
      activeSection.style.setProperty("--my", `${pointer.y}px`);
    } else {
      pointer.active = false;
    }
  });

  window.addEventListener("resize", () => {
    if (!activeSection || !activeCanvas) return;
    resize();
    renderFrame(false);
  });

  return {
    activate(routeId) {
      stop();
      activeRoute = routeId;
      pointer.active = false;

      requestAnimationFrame(() => {
        activeCanvas = document.querySelector(`.page-flair-canvas[data-flair="${routeId}"]`);
        activeSection = activeCanvas ? activeCanvas.closest(".flair-section") : null;
        if (!activeCanvas || !activeSection) return;

        resize();
        seedForRoute(routeId);

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) {
          renderFrame(false);
          return;
        }
        loop();
      });
    },
    stop
  };
}

/* --------------------------------------------------------------------------
   Demo Placeholder Marker Toggle
   -------------------------------------------------------------------------- */
function initDemoModeToggle(state) {
  const toggleBtn = document.getElementById("demo-mode-toggle");
  const labelEl = document.getElementById("demo-toggle-label");

  try {
    const saved = window.localStorage.getItem("lf_demo_mode");
    if (saved === "off") state.demoMode = false;
    if (saved === "on") state.demoMode = true;
  } catch {
    // Ignore storage errors in restricted browser contexts.
  }

  const apply = () => {
    document.body.classList.toggle("demo-mode", state.demoMode);
    if (toggleBtn) toggleBtn.setAttribute("aria-pressed", String(state.demoMode));
    if (labelEl) {
      labelEl.textContent = state.demoMode
        ? "Placeholder Markers: ON"
        : "Placeholder Markers: OFF";
    }
  };

  apply();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      state.demoMode = !state.demoMode;
      apply();
      try {
        window.localStorage.setItem("lf_demo_mode", state.demoMode ? "on" : "off");
      } catch {
        // Ignore storage errors.
      }
      showToast(
        state.demoMode
          ? "Placeholder markers shown for review."
          : "Clean client preview mode enabled."
      );
    });
  }
}

/* --------------------------------------------------------------------------
   Sticky Header Elevation & Mobile Drawer
   -------------------------------------------------------------------------- */
function initHeaderAndDrawer() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");

  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const openDrawer = () => {
    if (!drawer || !menuToggle) return;
    drawer.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (drawerClose) drawerClose.focus();
  };

  const closeDrawer = () => {
    if (!drawer || !menuToggle) return;
    drawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    menuToggle.focus();
  };

  if (menuToggle) menuToggle.addEventListener("click", openDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);

  if (drawer) {
    drawer.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-drawer]")) {
        closeDrawer();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer && !drawer.hidden) {
      closeDrawer();
    }
  });
}

/* --------------------------------------------------------------------------
   Interactive Holding Structure Diagram
   -------------------------------------------------------------------------- */
function initHoldingStructureEvents(content, state, flairEngine) {
  const section = document.getElementById("holding-structure");
  if (!section) return;

  section.addEventListener("click", (event) => {
    const nodeBtn = event.target.closest("[data-entity-id]");
    if (!nodeBtn) return;

    state.selectedEntityId = nodeBtn.dataset.entityId;
    renderHoldingStructure(content, state.selectedEntityId);
    // Re-attach the Structure blueprint canvas after section re-render.
    flairEngine.activate("structure");

    const nextNode = section.querySelector(`[data-entity-id="${CSS.escape(state.selectedEntityId)}"]`);
    if (nextNode) nextNode.focus();
  });
}

/* --------------------------------------------------------------------------
   Service Explorer Search & Category Filter
   -------------------------------------------------------------------------- */
function initServiceExplorerEvents(content, state) {
  const section = document.getElementById("services");
  if (!section) return;

  const searchInput = document.getElementById("service-search-input");
  const resetBtn = document.getElementById("service-reset-btn");

  const update = () => {
    renderServiceCards(content, {
      category: state.serviceCategory,
      query: state.serviceQuery
    });
  };

  section.addEventListener("click", (event) => {
    const pill = event.target.closest("[data-service-filter]");
    if (!pill) return;

    state.serviceCategory = pill.dataset.serviceFilter;
    section.querySelectorAll("[data-service-filter]").forEach((btn) => {
      const active = btn.dataset.serviceFilter === state.serviceCategory;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    update();
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.serviceQuery = searchInput.value;
      update();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.serviceCategory = "All";
      state.serviceQuery = "";
      if (searchInput) searchInput.value = "";
      section.querySelectorAll("[data-service-filter]").forEach((btn) => {
        const active = btn.dataset.serviceFilter === "All";
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      update();
    });
  }
}

/* --------------------------------------------------------------------------
   Subsidiary Dossier Modal & Inquiry Pre-fill Delegation
   -------------------------------------------------------------------------- */
function initCompanyModalEvents(content, state, navigateTo) {
  const modal = document.getElementById("company-modal");
  const dialog = modal ? modal.querySelector(".modal__dialog") : null;
  const closeBtn = document.getElementById("modal-close");

  const openModal = (companyId) => {
    const company = content.companies.find((c) => c.id === companyId);
    if (!company || !modal) return;
    state.lastFocusedElement = document.activeElement;
    renderCompanyModal(company);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (dialog) dialog.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  };

  const jumpToInquiry = (companyId, serviceName = "") => {
    closeModal();
    navigateTo("contact");

    const company = content.companies.find((c) => c.id === companyId);
    const select = document.getElementById("inq-entity");
    const textarea = document.getElementById("inq-service");

    if (select && company) {
      select.value = company.name;
    }
    if (textarea && serviceName) {
      textarea.value = `Hello LF team, we would like to discuss "${serviceName}" via ${company ? company.name : "Logistic Facilitators (LF)"}.`;
    }
    const nameInput = document.getElementById("inq-name");
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 120);
    }
  };

  document.addEventListener("click", (event) => {
    const openTrigger = event.target.closest("[data-open-company]");
    if (openTrigger) {
      event.preventDefault();
      openModal(openTrigger.dataset.openCompany);
      return;
    }

    const inquireTrigger = event.target.closest("[data-inquire-company]");
    if (inquireTrigger) {
      event.preventDefault();
      jumpToInquiry(
        inquireTrigger.dataset.inquireCompany,
        inquireTrigger.dataset.inquireService || ""
      );
      return;
    }

    if (event.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaqEvents() {
  const faqSection = document.getElementById("faq");
  if (!faqSection) return;

  faqSection.addEventListener("click", (event) => {
    const trigger = event.target.closest(".faq-trigger");
    if (!trigger) return;

    const expanded = trigger.getAttribute("aria-expanded") === "true";
    const panelId = trigger.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;

    trigger.setAttribute("aria-expanded", String(!expanded));
    if (panel) panel.hidden = expanded;
  });
}

/* --------------------------------------------------------------------------
   Front-End Inquiry Composer (Copy + mailto)
   -------------------------------------------------------------------------- */
function initInquiryForm(content) {
  const form = document.getElementById("inquiry-form");
  const resultBox = document.getElementById("inquiry-result");
  const previewEl = document.getElementById("inquiry-preview-text");
  const copyBtn = document.getElementById("copy-inquiry-btn");
  const mailtoBtn = document.getElementById("mailto-inquiry-btn");

  if (!form) return;

  let latestBrief = "";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const org = String(data.get("organization") || "").trim();
    const email = String(data.get("email") || "").trim();
    const entity = String(data.get("entity") || "").trim();
    const message = String(data.get("message") || "").trim();

    latestBrief = [
      `TO: ${content.contact.recipientEmail}`,
      `TARGET ENTITY: ${entity}`,
      `FROM: ${name} (${org})`,
      `EMAIL: ${email}`,
      "",
      "REQUIREMENT:",
      message
    ].join("\n");

    if (previewEl) previewEl.textContent = latestBrief;
    if (resultBox) resultBox.hidden = false;

    if (mailtoBtn) {
      const subject = encodeURIComponent(`LF Group Inquiry — ${entity}`);
      const body = encodeURIComponent(latestBrief);
      mailtoBtn.setAttribute(
        "href",
        `mailto:${encodeURIComponent(content.contact.recipientEmail)}?subject=${subject}&body=${body}`
      );
    }

    showToast("Inquiry brief generated. Copy it or launch your email client.");
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!latestBrief) return;
      try {
        await navigator.clipboard.writeText(latestBrief);
        showToast("Inquiry brief copied to clipboard.");
      } catch {
        const temp = document.createElement("textarea");
        temp.value = latestBrief;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast("Inquiry brief copied to clipboard.");
      }
    });
  }
}

/* --------------------------------------------------------------------------
   Accessible Toast Notification
   -------------------------------------------------------------------------- */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}
