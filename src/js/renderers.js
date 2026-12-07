/**
 * Pure rendering helpers that build each dedicated page from SITE_CONTENT.
 * Keeping templates separate from data ensures content edits never break markup.
 */

export function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function placeholderBadge(isPlaceholder, label = "Placeholder") {
  if (!isPlaceholder) return "";
  return `<span class="placeholder-tag" title="Replace this demo value in src/data/siteContent.js">${escapeHtml(label)}</span>`;
}

/**
 * Renders either the real photograph (once `image.src` is provided)
 * or a sleek architectural placeholder slot with dimensions and swap-in instructions.
 */
function renderMediaSlot(image = {}) {
  if (image.src) {
    return `<img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt || "")}" loading="lazy" />`;
  }

  const slotCode = image.slotCode || "MEDIA";
  const dims = image.dimensions || "1200 × 750px";
  const title = image.placeholderTitle || "Image Placeholder";
  const hint = image.placeholderHint || "Add your real photo to src/assets/ and set image.src in src/data/siteContent.js";

  return `
    <div class="media-placeholder" role="img" aria-label="${escapeHtml(title)}">
      <div class="media-placeholder__corners" aria-hidden="true"></div>
      <span class="media-placeholder__meta">${escapeHtml(slotCode)} • ${escapeHtml(dims)}</span>
      <span class="media-placeholder__icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
      </span>
      <span class="media-placeholder__title">${escapeHtml(title)}</span>
      <span class="media-placeholder__hint">${escapeHtml(hint)}</span>
    </div>
  `;
}

export function renderNavigation(content) {
  const desktopList = document.getElementById("desktop-nav-list");
  const mobileList = document.getElementById("mobile-nav-list");
  const brandFull = document.getElementById("header-brand-full");
  const demoMsg = document.getElementById("demo-bar-message");

  if (brandFull) brandFull.textContent = content.meta.brandFull;
  if (demoMsg) demoMsg.textContent = content.meta.demoBannerText;

  const desktopHtml = content.navigation
    .map(
      (item) =>
        `<li><a class="nav-link" href="${escapeHtml(item.href)}" data-route="${escapeHtml(item.id)}">${escapeHtml(item.label)}</a></li>`
    )
    .join("");

  const mobileHtml = content.navigation
    .map(
      (item) =>
        `<li><a href="${escapeHtml(item.href)}" data-route="${escapeHtml(item.id)}" data-close-drawer>${escapeHtml(item.label)}</a></li>`
    )
    .join("");

  if (desktopList) desktopList.innerHTML = desktopHtml;
  if (mobileList) mobileList.innerHTML = mobileHtml;
}

export function renderHero(content) {
  const container = document.getElementById("home");
  if (!container) return;

  const { hero } = content;
  const bgMarkup = hero.heroImage?.src
    ? `<div class="hero__bg" aria-hidden="true"><img src="${escapeHtml(hero.heroImage.src)}" alt="${escapeHtml(hero.heroImage.alt)}" /></div>`
    : `<div class="hero__grid-bg" aria-hidden="true"></div>`;

  const quickLinksHtml = (hero.quickLinks || [])
    .map(
      (item) => `
        <a class="directory-card interactive-card" href="${escapeHtml(item.href)}">
          <div>
            <span class="directory-card__code">${escapeHtml(item.code)}</span>
            <span class="directory-card__title">${escapeHtml(item.title)}</span>
            <span class="directory-card__desc">${escapeHtml(item.description)}</span>
          </div>
          <span class="directory-card__arrow" aria-hidden="true">&rarr;</span>
        </a>
      `
    )
    .join("");

  container.classList.add("flair-section");
  container.innerHTML = `
    ${bgMarkup}
    <canvas class="page-flair-canvas" data-flair="home" aria-hidden="true"></canvas>
    <div class="page-spotlight" aria-hidden="true"></div>

    <div class="container hero__content">
      <div class="hero__layout">
        <div>
          <div class="eyebrow">${escapeHtml(hero.eyebrow)}</div>
          <h1 class="hero__headline" id="hero-heading">${escapeHtml(hero.headline)}</h1>
          <p class="hero__sub">
            ${escapeHtml(hero.subheadline)}
            ${placeholderBadge(hero.subheadlinePlaceholder)}
          </p>
          <div class="hero__actions">
            <a href="${escapeHtml(hero.primaryCta.href)}" class="btn btn--primary">${escapeHtml(hero.primaryCta.label)}</a>
            <a href="${escapeHtml(hero.secondaryCta.href)}" class="btn btn--secondary">${escapeHtml(hero.secondaryCta.label)}</a>
          </div>
        </div>

        <nav class="hero__directory" aria-label="Explore site pages">
          ${quickLinksHtml}
        </nav>
      </div>
    </div>
  `;
}

export function renderGroupOverview(content) {
  const section = document.getElementById("group-overview");
  if (!section) return;

  const { groupOverview } = content;
  const metricsHtml = (groupOverview.metrics || [])
    .map(
      (m) => `
        <div class="metric-card interactive-card">
          <div class="metric-card__value">${escapeHtml(m.value)}</div>
          <div class="metric-card__label">
            ${escapeHtml(m.label)}
            ${placeholderBadge(m.placeholder)}
          </div>
          <div class="metric-card__note">${escapeHtml(m.note)}</div>
        </div>
      `
    )
    .join("");

  const pillarsHtml = groupOverview.pillars
    .map(
      (pillar) => `
        <article class="pillar-card interactive-card">
          <span class="pillar-card__num">${escapeHtml(pillar.number)}</span>
          <h3 class="pillar-card__title">
            ${escapeHtml(pillar.title)}
            ${placeholderBadge(pillar.placeholder)}
          </h3>
          <p class="pillar-card__desc">${escapeHtml(pillar.description)}</p>
        </article>
      `
    )
    .join("");

  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">${escapeHtml(groupOverview.eyebrow)}</div>
        <h2 class="section-title" id="overview-heading">${escapeHtml(groupOverview.heading)}</h2>
        <p class="section-lead">
          ${escapeHtml(groupOverview.lead)}
          ${placeholderBadge(groupOverview.leadPlaceholder)}
        </p>
      </div>
      <div class="metrics-strip" aria-label="Group snapshot figures">${metricsHtml}</div>
      <div class="pillars-grid">${pillarsHtml}</div>
    </div>
  `;
}

export function renderHoldingStructure(content, selectedEntityId) {
  const section = document.getElementById("holding-structure");
  if (!section) return;

  const { holdingStructure, companies } = content;
  const parent = holdingStructure.parent;
  const activeId = selectedEntityId || parent.id;
  const selectedCompany = companies.find((c) => c.id === activeId);

  const childNodesHtml = companies
    .map((company) => {
      const selected = activeId === company.id;
      return `
        <button
          type="button"
          class="org-node ${selected ? "is-selected" : ""}"
          data-entity-id="${escapeHtml(company.id)}"
          aria-pressed="${selected}"
        >
          <span class="org-node__code">${escapeHtml(company.code)}</span>
          <span class="org-node__title">${escapeHtml(company.shortName)}</span>
          <span class="org-node__role">${escapeHtml(company.sector)}</span>
        </button>
      `;
    })
    .join("");

  const detailHtml = selectedCompany
    ? `
      <span class="structure-panel__badge">Operating Subsidiary • ${escapeHtml(selectedCompany.code)}</span>
      <h3 class="structure-panel__title">
        ${escapeHtml(selectedCompany.name)}
        ${placeholderBadge(selectedCompany.placeholder)}
      </h3>
      <p class="structure-panel__tagline">${escapeHtml(selectedCompany.tagline)}</p>
      <p class="structure-panel__summary">${escapeHtml(selectedCompany.summary)}</p>
      <ul class="structure-panel__list">
        ${selectedCompany.services.map((s) => `<li>${escapeHtml(s.name)}</li>`).join("")}
      </ul>
      <div class="structure-panel__actions">
        <button type="button" class="btn btn--primary btn--sm" data-open-company="${escapeHtml(selectedCompany.id)}">
          View Full Dossier
        </button>
        <button type="button" class="btn btn--secondary btn--sm" data-inquire-company="${escapeHtml(selectedCompany.id)}">
          Inquire About ${escapeHtml(selectedCompany.shortName)}
        </button>
      </div>
    `
    : `
      <span class="structure-panel__badge">${escapeHtml(parent.role)} • ${escapeHtml(parent.code)}</span>
      <h3 class="structure-panel__title">
        ${escapeHtml(parent.name)}
        ${placeholderBadge(parent.placeholder)}
      </h3>
      <p class="structure-panel__tagline">${escapeHtml(parent.tagline)}</p>
      <p class="structure-panel__summary">${escapeHtml(parent.summary)}</p>
      <ul class="structure-panel__list">
        ${parent.responsibilities.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
      <div class="structure-panel__actions">
        <a href="#companies" class="btn btn--primary btn--sm">Inspect Operating Companies</a>
        <a href="#contact" class="btn btn--secondary btn--sm">Group-Level Partnership</a>
      </div>
    `;

  section.classList.add("flair-section");
  section.innerHTML = `
    <canvas class="page-flair-canvas" data-flair="structure" aria-hidden="true"></canvas>
    <div class="page-spotlight" aria-hidden="true"></div>
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">${escapeHtml(holdingStructure.eyebrow)}</div>
        <h2 class="section-title" id="structure-heading">${escapeHtml(holdingStructure.heading)}</h2>
        <p class="section-lead">${escapeHtml(holdingStructure.description)}</p>
      </div>

      <div class="structure-layout">
        <div class="org-diagram" role="region" aria-label="Interactive holding company structure">
          <button
            type="button"
            class="org-node org-node--parent ${activeId === parent.id ? "is-selected" : ""}"
            data-entity-id="${escapeHtml(parent.id)}"
            aria-pressed="${activeId === parent.id}"
          >
            <div>
              <span class="org-node__code">${escapeHtml(parent.code)} • PARENT ENTITY</span>
              <span class="org-node__title">${escapeHtml(parent.name)}</span>
              <span class="org-node__role">${escapeHtml(parent.role)}</span>
            </div>
            <span aria-hidden="true" style="font-weight:800;color:#f87171;">HQ</span>
          </button>

          <div class="org-connector" aria-hidden="true"></div>

          <div class="org-children">
            ${childNodesHtml}
          </div>
        </div>

        <aside class="structure-panel" aria-live="polite">
          ${detailHtml}
        </aside>
      </div>
    </div>
  `;
}

export function renderCompanies(content) {
  const section = document.getElementById("companies");
  if (!section) return;

  const cardsHtml = content.companies
    .map(
      (company) => `
        <article class="company-card interactive-card">
          <div class="company-card__media">
            ${renderMediaSlot(company.image)}
            <span class="company-card__code">${escapeHtml(company.code)}</span>
            <span class="company-card__cat">${escapeHtml(company.category)}</span>
          </div>
          <div class="company-card__body">
            <h3 class="company-card__title">
              ${escapeHtml(company.name)}
              ${placeholderBadge(company.placeholder)}
            </h3>
            <div class="company-card__sector">${escapeHtml(company.sector)}</div>
            <p class="company-card__summary">${escapeHtml(company.summary)}</p>
            <ul class="company-card__highlights">
              ${company.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            <div class="company-card__footer">
              <button type="button" class="btn btn--primary btn--sm" data-open-company="${escapeHtml(company.id)}">
                Explore Services (${company.services.length})
              </button>
              <button type="button" class="btn btn--outline-dark btn--sm" data-inquire-company="${escapeHtml(company.id)}">
                Request Quote
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  section.classList.add("flair-section");
  section.innerHTML = `
    <canvas class="page-flair-canvas" data-flair="companies" aria-hidden="true"></canvas>
    <div class="page-spotlight" aria-hidden="true"></div>
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">OPERATING PORTFOLIO</div>
        <h2 class="section-title" id="companies-heading">Specialist companies under Logistic Facilitators (LF).</h2>
        <p class="section-lead">
          Each operating company focuses on a distinct pillar of logistics while drawing on the strength, compliance, and governance of the LF group.
        </p>
      </div>
      <div class="companies-grid">${cardsHtml}</div>
    </div>
  `;
}

export function renderServicesSection(content) {
  const section = document.getElementById("services");
  if (!section) return;

  const categories = ["All", ...new Set(content.companies.map((c) => c.category))];
  const pillsHtml = categories
    .map(
      (cat, idx) => `
        <button
          type="button"
          class="filter-pill ${idx === 0 ? "is-active" : ""}"
          data-service-filter="${escapeHtml(cat)}"
          aria-pressed="${idx === 0}"
        >
          ${escapeHtml(cat)}
        </button>
      `
    )
    .join("");

  section.classList.add("flair-section");
  section.innerHTML = `
    <canvas class="page-flair-canvas" data-flair="services" aria-hidden="true"></canvas>
    <div class="page-spotlight" aria-hidden="true"></div>
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">SERVICE EXPLORER</div>
        <h2 class="section-title" id="services-heading">Find the right LF company for your requirement.</h2>
        <p class="section-lead">
          Filter by capability or search by keyword (such as customs, warehousing, haulage, or leasing) to see which operating company delivers it.
        </p>
      </div>

      <div class="service-toolbar">
        <div class="filter-pills" role="group" aria-label="Filter services by capability">
          ${pillsHtml}
        </div>
        <div class="service-search">
          <label class="sr-only" for="service-search-input">Search services</label>
          <input
            type="search"
            id="service-search-input"
            placeholder="Search services (e.g. customs, fleet, bonded)..."
            autocomplete="off"
          />
        </div>
      </div>

      <div class="service-meta-bar">
        <span id="service-count" aria-live="polite"></span>
        <button type="button" class="service-card__action" id="service-reset-btn" hidden>Reset filters</button>
      </div>

      <div class="services-grid" id="services-grid"></div>
    </div>
  `;
}

export function renderServiceCards(content, { category = "All", query = "" } = {}) {
  const grid = document.getElementById("services-grid");
  const countEl = document.getElementById("service-count");
  const resetBtn = document.getElementById("service-reset-btn");
  if (!grid) return;

  const normalizedQuery = query.trim().toLowerCase();
  const allServices = content.companies.flatMap((company) =>
    company.services.map((service) => ({
      ...service,
      companyId: company.id,
      companyName: company.name,
      companyPlaceholder: company.placeholder
    }))
  );

  const filtered = allServices.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = `${item.name} ${item.summary} ${item.companyName} ${item.category} ${item.deliverables.join(" ")}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${allServices.length} group services`;
  }
  if (resetBtn) {
    resetBtn.hidden = category === "All" && !normalizedQuery;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p style="margin:0 0 12px;font-weight:600;">No matching services found for "${escapeHtml(query)}".</p>
        <p style="margin:0;">Try clearing your search or selecting "All" capabilities.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (srv) => `
        <article class="service-card interactive-card">
          <div class="service-card__top">
            <span class="service-card__company">${escapeHtml(srv.companyName)}</span>
            <span class="service-card__category">${escapeHtml(srv.category)}</span>
          </div>
          <h3 class="service-card__title">
            ${escapeHtml(srv.name)}
            ${placeholderBadge(srv.companyPlaceholder)}
          </h3>
          <p class="service-card__desc">${escapeHtml(srv.summary)}</p>
          <ul class="service-card__list">
            ${srv.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
          </ul>
          <button
            type="button"
            class="service-card__action"
            data-inquire-company="${escapeHtml(srv.companyId)}"
            data-inquire-service="${escapeHtml(srv.name)}"
          >
            Inquire about this service &rarr;
          </button>
        </article>
      `
    )
    .join("");
}

export function renderGovernance(content) {
  const section = document.getElementById("governance");
  if (!section) return;

  const { governance } = content;
  const standardsHtml = governance.standards
    .map(
      (std) => `
        <article class="standard-card interactive-card">
          <span class="standard-card__code">${escapeHtml(std.code)}</span>
          <h3 class="standard-card__title">
            ${escapeHtml(std.title)}
            ${placeholderBadge(std.placeholder)}
          </h3>
          <p class="standard-card__detail">${escapeHtml(std.detail)}</p>
        </article>
      `
    )
    .join("");

  const leadersHtml = governance.leadership
    .map(
      (person) => `
        <article class="leader-card interactive-card">
          <div class="leader-card__top">
            <span class="leader-card__avatar" aria-hidden="true">${escapeHtml(person.initials)}</span>
            <div>
              <h4 class="leader-card__name">
                ${escapeHtml(person.name)}
                ${placeholderBadge(person.placeholder)}
              </h4>
              <div class="leader-card__role">${escapeHtml(person.role)}</div>
            </div>
          </div>
          <p class="leader-card__bio">${escapeHtml(person.bio)}</p>
        </article>
      `
    )
    .join("");

  section.classList.add("flair-section");
  section.innerHTML = `
    <canvas class="page-flair-canvas" data-flair="governance" aria-hidden="true"></canvas>
    <div class="page-spotlight" aria-hidden="true"></div>
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">${escapeHtml(governance.eyebrow)}</div>
        <h2 class="section-title" id="governance-heading">${escapeHtml(governance.heading)}</h2>
        <p class="section-lead">${escapeHtml(governance.description)}</p>
      </div>

      <div class="standards-grid">${standardsHtml}</div>

      <h3 class="sub-heading">Group Executive Leadership</h3>
      <div class="leadership-grid">${leadersHtml}</div>
    </div>
  `;
}

export function renderFaq(content) {
  const section = document.getElementById("faq");
  if (!section) return;

  const itemsHtml = content.faqs
    .map(
      (faq, idx) => `
        <div class="faq-item">
          <button
            type="button"
            class="faq-trigger"
            id="faq-btn-${idx}"
            aria-expanded="${idx === 0 ? "true" : "false"}"
            aria-controls="faq-panel-${idx}"
          >
            <span>
              ${escapeHtml(faq.question)}
              ${placeholderBadge(faq.placeholder)}
            </span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div
            class="faq-panel"
            id="faq-panel-${idx}"
            role="region"
            aria-labelledby="faq-btn-${idx}"
            ${idx === 0 ? "" : "hidden"}
          >
            ${escapeHtml(faq.answer)}
          </div>
        </div>
      `
    )
    .join("");

  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">COMMON QUESTIONS</div>
        <h2 class="section-title" id="faq-heading">Working with Logistic Facilitators (LF).</h2>
      </div>
      <div class="faq-list">${itemsHtml}</div>
    </div>
  `;
}

export function renderContact(content) {
  const section = document.getElementById("contact");
  if (!section) return;

  const { contact, companies } = content;
  const detailsHtml = contact.details
    .map((item) => {
      const valueMarkup = item.href
        ? `<a class="contact-detail-card__value" href="${escapeHtml(item.href)}">${escapeHtml(item.value)}</a>`
        : `<span class="contact-detail-card__value">${escapeHtml(item.value)}</span>`;
      return `
        <div class="contact-detail-card interactive-card">
          <span class="contact-detail-card__label">
            ${escapeHtml(item.label)}
            ${placeholderBadge(item.placeholder)}
          </span>
          ${valueMarkup}
        </div>
      `;
    })
    .join("");

  const companyOptions = [
    `<option value="Logistic Facilitators (LF) — Group / Multi-Company">Logistic Facilitators (LF) — Group / Multi-Company</option>`,
    ...companies.map(
      (c) => `<option value="${escapeHtml(c.name)}" data-company-id="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`
    )
  ].join("");

  section.classList.add("flair-section");
  section.innerHTML = `
    <canvas class="page-flair-canvas" data-flair="contact" aria-hidden="true"></canvas>
    <div class="page-spotlight" aria-hidden="true"></div>
    <div class="container">
      <div class="contact-grid">
        <div>
          <div class="eyebrow">${escapeHtml(contact.eyebrow)}</div>
          <h2 class="section-title" id="contact-heading">${escapeHtml(contact.heading)}</h2>
          <p class="section-lead">${escapeHtml(contact.description)}</p>
          <div class="contact-details">${detailsHtml}</div>
        </div>

        <div class="inquiry-card">
          <form id="inquiry-form" novalidate>
            <div class="form-grid">
              <div class="form-field">
                <label for="inq-name">Full Name *</label>
                <input id="inq-name" name="name" type="text" required placeholder="e.g. Jane Banda" />
              </div>
              <div class="form-field">
                <label for="inq-org">Company / Organization *</label>
                <input id="inq-org" name="organization" type="text" required placeholder="e.g. Copperbelt Minerals Ltd" />
              </div>
              <div class="form-field">
                <label for="inq-email">Work Email *</label>
                <input id="inq-email" name="email" type="email" required placeholder="name@company.com" />
              </div>
              <div class="form-field">
                <label for="inq-entity">Target LF Entity</label>
                <select id="inq-entity" name="entity">${companyOptions}</select>
              </div>
              <div class="form-field form-field--full">
                <label for="inq-service">Service or Requirement *</label>
                <textarea
                  id="inq-service"
                  name="message"
                  rows="4"
                  required
                  placeholder="Share corridor, cargo type, storage volume, or partnership inquiry..."
                ></textarea>
              </div>
            </div>
            <p class="form-note">
              Front-end only: submitting generates a clean, ready-to-send inquiry brief for your clipboard or email app—no server or database is required.
            </p>
            <button type="submit" class="btn btn--primary btn--full">Prepare Inquiry Brief</button>
          </form>

          <div class="inquiry-result" id="inquiry-result" hidden aria-live="polite">
            <h3 class="inquiry-result__title">Your Inquiry Brief Is Ready</h3>
            <pre class="inquiry-result__preview" id="inquiry-preview-text"></pre>
            <div class="inquiry-result__actions">
              <button type="button" class="btn btn--primary btn--sm" id="copy-inquiry-btn">Copy Summary</button>
              <a href="#" class="btn btn--secondary btn--sm" id="mailto-inquiry-btn">Open in Email Client</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderFooter(content) {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  const year = new Date().getFullYear();
  footer.innerHTML = `
    <div class="container">
      <div class="footer__grid">
        <div>
          <strong style="color:#fff;font-size:1.1rem;display:block;margin-bottom:10px;">
            ${escapeHtml(content.meta.brandFull)} (${escapeHtml(content.meta.brandShort)})
          </strong>
          <p style="margin:0;max-width:380px;font-size:0.9rem;line-height:1.65;">
            ${escapeHtml(content.footer.tagline)}
          </p>
        </div>

        <div>
          <h3 class="footer__heading">Operating Companies</h3>
          <ul class="footer__links">
            ${content.companies
              .map(
                (c) =>
                  `<li><a href="#companies" data-open-company="${escapeHtml(c.id)}">${escapeHtml(c.name)}</a></li>`
              )
              .join("")}
          </ul>
        </div>

        <div>
          <h3 class="footer__heading">Pages</h3>
          <ul class="footer__links">
            ${content.navigation
              .map((n) => `<li><a href="${escapeHtml(n.href)}">${escapeHtml(n.label)}</a></li>`)
              .join("")}
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <span>&copy; ${year} ${escapeHtml(content.footer.copyrightHolder)}. All rights reserved.</span>
        <span>${escapeHtml(content.footer.placeholderNote)}</span>
      </div>
    </div>
  `;
}

export function renderCompanyModal(company) {
  const codeEl = document.getElementById("modal-company-code");
  const titleEl = document.getElementById("modal-company-title");
  const bodyEl = document.getElementById("modal-company-body");
  if (!codeEl || !titleEl || !bodyEl) return;

  codeEl.textContent = `${company.code} • ${company.sector}`;
  titleEl.innerHTML = `${escapeHtml(company.name)} ${placeholderBadge(company.placeholder)}`;

  bodyEl.innerHTML = `
    <div class="modal__hero">
      ${renderMediaSlot(company.image)}
    </div>
    <p style="margin:0 0 18px;font-size:1rem;color:#374151;">${escapeHtml(company.summary)}</p>
    <div class="modal__sla">
      Target Benchmark: ${escapeHtml(company.slaHighlight)} ${placeholderBadge(company.placeholder)}
    </div>

    <h3 style="margin:0 0 12px;font-size:1.05rem;">Core Services</h3>
    <div class="modal__services">
      ${company.services
        .map(
          (s) => `
            <div class="modal__service-item">
              <h4>${escapeHtml(s.name)}</h4>
              <p>${escapeHtml(s.summary)}</p>
              <div style="font-size:0.8rem;color:#4b5563;">
                <strong>Includes:</strong> ${s.deliverables.map(escapeHtml).join(" • ")}
              </div>
            </div>
          `
        )
        .join("")}
    </div>

    <h3 style="margin:0 0 10px;font-size:0.95rem;">Primary Industries Served</h3>
    <div class="tag-row">
      ${company.targetSectors.map((sector) => `<span class="sector-tag">${escapeHtml(sector)}</span>`).join("")}
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:12px;">
      <button type="button" class="btn btn--primary" data-inquire-company="${escapeHtml(company.id)}">
        Inquire About ${escapeHtml(company.shortName)}
      </button>
      <button type="button" class="btn btn--outline-dark" data-close-modal>Close</button>
    </div>
  `;
}
