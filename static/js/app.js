/**
 * Geovani Misael Hernández — Portafolio Personal
 * Controlador de vista tipo índice tabular suizo (sin frameworks)
 */

(function () {
  const state = {
    activePage: window.location.hash === "#contacto" ? "contacto" : "inicio"
  };

  function init() {
    if (!window.PORTFOLIO_DATA) return;
    document.documentElement.setAttribute("data-design", "index");
    renderHeader();
    renderAllSections();
    bindEvents();

    window.addEventListener("hashchange", () => {
      const nextPage = window.location.hash === "#contacto" ? "contacto" : "inicio";
      if (nextPage !== state.activePage) {
        state.activePage = nextPage;
        renderHeader();
        renderAllSections();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  function buildSiteNavHtml(p) {
    return (p.siteNav || [])
      .map((item) => {
        if (item.type === "external") {
          return `<a href="${item.url}" target="_blank" rel="noopener" class="site-nav-item">${item.label} ↗</a>`;
        }
        const isActive = state.activePage === item.id;
        return `<a href="${item.id === "contacto" ? "#contacto" : "#"}" data-page-nav="${item.id}" class="site-nav-item ${
          isActive ? "active-page" : ""
        }">${item.label}</a>`;
      })
      .join("");
  }

  function renderHeader() {
    const p = window.PORTFOLIO_DATA.profile;
    const introEl = document.getElementById("site-intro");
    if (!introEl || !p) return;

    const siteNavHtml = buildSiteNavHtml(p);

    if (state.activePage === "contacto") {
      introEl.innerHTML = `
        <div class="subpage-topbar">
          <h1 class="author-title"><a href="#" data-page-nav="inicio">${p.name}</a></h1>
          <nav class="site-top-nav" aria-label="Navegación principal">
            ${siteNavHtml}
          </nav>
        </div>
      `;
      return;
    }

    const ledgerHtml = (p.ledgerRows || [])
      .map(
        (r) => `
      <div class="ledger-row ${r.primary ? "ledger-primary" : "ledger-secondary"}">
        <span class="ledger-inst">${r.label}</span>
        <span class="ledger-role">${r.value}</span>
      </div>
    `
      )
      .join("");

    const bioHtml = (p.bioParagraphs || [])
      .map((para) => `<p>${para}</p>`)
      .join("");

    const featuredLinesHtml = (p.featuredLines || [])
      .map((line) => `<div class="featured-line-item">${line}</div>`)
      .join("");

    const contactLineHtml = p.contactLine
      ? `<p class="contact-line">${p.contactLine}</p>`
      : "";

    const navLinksHtml = window.PORTFOLIO_DATA.sections
      .map(
        (s) => `<a href="#${s.id}"><span class="nav-num">${s.num}</span>${s.shortLabel || s.title}</a>`
      )
      .join("");

    introEl.innerHTML = `
      <div class="profile-grid">
        <img src="${p.portrait}" alt="${p.name}" class="profile-portrait" />
        <div class="profile-meta">
          <div class="name-contact-row">
            <h1 class="author-title">${p.name}</h1>
            <nav class="site-top-nav" aria-label="Navegación principal">
              ${siteNavHtml}
            </nav>
          </div>
          <div class="swiss-ledger">${ledgerHtml}</div>
        </div>
      </div>

      <div class="bio-block">
        <div class="bio-prose">${bioHtml}</div>
        ${featuredLinesHtml ? `<div class="featured-lines">${featuredLinesHtml}</div>` : ""}
        ${contactLineHtml}
      </div>

      <nav class="minimal-nav" aria-label="Secciones">
        ${navLinksHtml}
      </nav>
    `;
  }

  function renderItem(item) {
    const hasAbstract = Boolean(item.abstract);
    const drawerTitle = item.drawerLabel || "Resumen";

    const badgesHtml = (item.badges || [])
      .map((b) => `<span class="item-badge">${b}</span>`)
      .join("");

    const primaryLinksHtml = (item.links || [])
      .map(
        (l) =>
          `<a href="${l.url}" target="_blank" rel="noopener" class="inline-link" onclick="event.stopPropagation();">${l.label} ↗</a>`
      )
      .join("");

    const tagsHtml =
      item.tags && item.tags.length
        ? `<span class="tags-inline">${item.tags.join(" · ")}</span>`
        : "";

    const abstractToggleHtml = hasAbstract
      ? `<button type="button" class="abstract-toggle-btn">[${drawerTitle} ▾]</button>`
      : "";

    let abstractContent = "";
    if (hasAbstract) {
      if (item.isVerse) {
        abstractContent = `<p class="verse-excerpt">${item.abstract}</p>`;
      } else {
        abstractContent = item.abstract
          .split("\n\n")
          .map((p) => `<p>${p}</p>`)
          .join("");
      }
    }

    return `
      <article class="writing-row" data-row-id="${item.id}">
        <div class="writing-main item-grid ${hasAbstract ? "has-abstract toggle-drawer-trigger" : ""}">
          <div class="writing-title-col">
            <div class="writing-title">
              <span>${item.title}</span>
              ${badgesHtml}
            </div>
            <div class="inline-links-bar">
              ${abstractToggleHtml}
              ${primaryLinksHtml}
              ${tagsHtml}
            </div>
          </div>
          <div class="writing-context">${item.context || "—"}</div>
          <div class="writing-venue">${item.venue || ""}</div>
        </div>
        ${hasAbstract ? `<div class="writing-drawer">${abstractContent}</div>` : ""}
      </article>
    `;
  }

  function renderContactPage() {
    const c = window.PORTFOLIO_DATA.contactPage;
    if (!c) return "";

    const contactRowsHtml = (c.contactRows || [])
      .map((row) => {
        const isMail = row.url.startsWith("mailto:");
        const targetAttr = isMail ? "" : 'target="_blank" rel="noopener"';
        return `
          <article class="writing-row">
            <div class="writing-main item-grid">
              <div class="writing-title">${row.channel}</div>
              <div class="writing-context">${row.detail}</div>
              <div class="writing-venue">
                <a href="${row.url}" ${targetAttr} class="inline-link">${row.actionLabel}${isMail ? "" : " ↗"}</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const topicsRowsHtml = (c.topicsRows || [])
      .map(
        (row) => `
          <article class="writing-row">
            <div class="writing-main item-grid">
              <div class="writing-title">${row.area}</div>
              <div class="writing-context">${row.detail}</div>
              <div class="writing-venue">${row.place}</div>
            </div>
          </article>
        `
      )
      .join("");

    return `
      <section class="minimal-section" id="contacto">
        <div class="section-head">
          <h2 class="section-label">${c.title}</h2>
          <span class="section-meta">${c.subtitle}</span>
        </div>

        <div class="subhead-mono">Canales de contacto</div>
        <div class="writing-table-head item-grid">
          <div>Medio</div>
          <div>Descripción</div>
          <div>Enlace</div>
        </div>
        <div class="writing-list">
          ${contactRowsHtml}
        </div>

        <div class="subhead-mono">Líneas de trabajo e interés</div>
        <div class="writing-table-head item-grid">
          <div>Área</div>
          <div>Temas</div>
          <div>Referencia</div>
        </div>
        <div class="writing-list">
          ${topicsRowsHtml}
        </div>

        <p class="about-note">${c.licenseNoteHtml}</p>
      </section>
    `;
  }

  function renderAllSections() {
    const container = document.getElementById("sections-container");
    if (!container) return;

    if (state.activePage === "contacto") {
      container.innerHTML = renderContactPage();
      return;
    }

    const htmlParts = window.PORTFOLIO_DATA.sections.map((sec) => {
      const n = sec.items.length;
      const singular = sec.unitSingular || "entrada";
      const plural = sec.unitPlural || "entradas";
      const countLabel = `${n} ${n === 1 ? singular : plural}`;
      const cols = sec.columns || ["Título y materiales", "Contexto", "Fecha"];

      return `
        <section class="minimal-section" id="${sec.id}">
          <div class="section-head">
            <h2 class="section-label">${sec.num} · ${sec.title}</h2>
            <span class="section-meta">${countLabel}</span>
          </div>
          <div class="writing-table-head item-grid">
            <div>${cols[0]}</div>
            <div>${cols[1]}</div>
            <div>${cols[2]}</div>
          </div>
          <div class="writing-list">
            ${sec.items.map(renderItem).join("")}
          </div>
          ${sec.note ? `<p class="section-license-note">${sec.note}</p>` : ""}
        </section>
      `;
    });

    container.innerHTML = htmlParts.join("");
  }

  function bindEvents() {
    document.body.addEventListener("click", (e) => {
      const pageNavBtn = e.target.closest("[data-page-nav]");
      if (pageNavBtn) {
        e.preventDefault();
        const targetPage = pageNavBtn.getAttribute("data-page-nav");
        state.activePage = targetPage;
        if (targetPage === "contacto") {
          history.pushState(null, "", "#contacto");
        } else {
          history.pushState(null, "", window.location.pathname);
        }
        renderHeader();
        renderAllSections();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (e.target.closest("a")) return;

      const drawerTrigger = e.target.closest(".toggle-drawer-trigger");
      if (drawerTrigger) {
        const row = drawerTrigger.closest(".writing-row");
        if (row) row.classList.toggle("expanded");
      }
    });
  }

  if (document.getElementById("site-intro") && document.getElementById("sections-container")) {
    init();
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
