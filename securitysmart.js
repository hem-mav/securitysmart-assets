/* Security Smart - carga el look nuevo y activa las animaciones de entrada. */
(function () {
  "use strict";
  if (window.__ssLoaded) return;
  window.__ssLoaded = true;

  var BASE = (document.currentScript && document.currentScript.src || "").replace(/[^\/]*$/, "");
  function addCss() {
    if (!BASE || document.getElementById("ss-css")) return;
    var l = document.createElement("link");
    l.id = "ss-css"; l.rel = "stylesheet"; l.href = BASE + "securitysmart.css";
    document.head.appendChild(l);
  }

  function reveal() {
    var sel = [".section-brands-home", "footer", ".item", ".js-item-product", ".category-controls", ".page-header", ".contact-form", ".box"];
    var els = document.querySelectorAll(sel.join(","));
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("ss-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { el.classList.add("ss-reveal"); io.observe(el); });
  }

  addCss();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", reveal);
  else reveal();
})();
