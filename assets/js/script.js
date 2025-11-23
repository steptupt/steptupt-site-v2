/* ===================================================================
   STEPTUPT | Site Script (global)
   File: /assets/js/script.js
   Purpose: Nav, smooth scroll, footer year, basic form guard.
   Owner: STEPTUPT LLC
   Version: v2.0.0
   Last-Touched: 2025-11-22
   =================================================================== */

// Tiny DOM helpers
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// ===== Mobile Nav =====
(function wireNav() {
  const navToggle = $(".nav-toggle");
  const navLinks = $(".nav-links");
  if (!navToggle || !navLinks) return;

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
})();

// ===== Smooth in-page scroll =====
$$("a[data-link]").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ===== Footer year =====
(function setYear() {
  const el = $("#year");
  if (el) el.textContent = new Date().getFullYear();
})();

// ===== Basic contact-form guard =====
(function wireContact() {
  const form = $("#contact-form");
  const statusEl = $("#form-status");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    const required = form.querySelectorAll("[required]");
    for (const field of required) {
      if (!field.value.trim()) {
        e.preventDefault();
        if (statusEl) {
          statusEl.textContent =
            "Quick check: please complete all required fields.";
        } else {
          alert("Quick check: please complete all required fields.");
        }
        return;
      }
    }
    if (statusEl) {
      statusEl.textContent = "Sending…";
    }
    // forms.js (if present) can enhance this further.
  });
})();
