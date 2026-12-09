/* Titan Training Club · interacciones */
(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const nav = document.getElementById("main-nav");
  const toggle = document.querySelector(".nav-toggle");
  const waFloat = document.querySelector(".wa-float");
  const hero = document.querySelector(".hero");

  /* ---- Menú móvil ---- */
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("nav-locked", open);
  }
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });

  /* ---- Cabecera sólida al hacer scroll + botón WhatsApp ---- */
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    waFloat.classList.toggle("is-visible", y > hero.offsetHeight * 0.6);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Enlace activo en el menú ---- */
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => navObs.observe(s));
  }

  /* ---- Horario: resaltar hoy ---- */
  const table = document.querySelector(".schedule");
  const today = new Date().getDay(); // 0 = domingo
  if (today >= 1 && today <= 6) {
    const th = table.querySelector(`thead th[data-day="${today}"]`);
    if (th) {
      th.classList.add("is-today");
      th.insertAdjacentHTML("beforeend", '<span class="visually-hidden"> (hoy)</span>');
      table.querySelectorAll("tbody tr:not(.gap)").forEach((tr) => {
        const cell = tr.children[today];
        if (cell) cell.classList.add("is-today");
      });
    }
  }

  /* ---- Horario: filtros ---- */
  const chips = document.querySelectorAll(".chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => { const on = c === chip; c.classList.toggle("is-active", on); c.setAttribute("aria-pressed", String(on)); });
      table.classList.toggle("is-filtered", f !== "all");
      table.querySelectorAll("td[data-c]").forEach((td) => td.classList.toggle("is-match", td.dataset.c === f));
    });
  });

  /* ---- Galería: lightbox ---- */
  const lb = document.querySelector(".lightbox");
  if (lb && typeof lb.showModal === "function") {
    const lbImg = lb.querySelector("img");
    document.querySelectorAll(".g-item").forEach((btn) => {
      const img = btn.querySelector("img");
      btn.setAttribute("aria-label", "Ampliar foto: " + img.alt);
      btn.addEventListener("click", () => {
        lbImg.src = btn.dataset.full;
        lbImg.alt = img.alt;
        lb.showModal();
      });
    });
    lb.querySelector(".lightbox-close").addEventListener("click", () => lb.close());
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  }

  /* ---- Animación de entrada ---- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    const items = document.querySelectorAll(".section-head, .split-text, .split-media, .pillar, .class-card, .class-extra > div, .price-card, .extra-box, .comp-card, .event, .faq details, .contact-info, .map");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); obs.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      obs.observe(el);
    });
  }

  /* ---- Año en el pie ---- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
