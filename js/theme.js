/* Tema compartit. S'executa al head abans dels fulls d'estil. */
(function () {
  "use strict";

  const key = "carlus-band-theme";
  const root = document.documentElement;
  let theme = "dark";

  try {
    const saved = window.localStorage.getItem(key);
    if (saved === "light" || saved === "dark") theme = saved;
  } catch (error) {
    // El lloc continua funcionant si el navegador bloqueja l'emmagatzematge.
  }

  function applyTheme() {
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "light" ? "#f5f0e5" : "#131314";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      const label = theme === "dark" ? "Activar el tema clar" : "Activar el tema fosc";
      button.setAttribute("aria-label", label);
      button.title = label;
    });
  }

  applyTheme();

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        theme = theme === "dark" ? "light" : "dark";
        applyTheme();
        try {
          window.localStorage.setItem(key, theme);
        } catch (error) {
          // El canvi es manté durant la visita encara que no es pugui desar.
        }
      });
    });
  });

  window.addEventListener("storage", function (event) {
    if (event.key !== key && event.key !== null) return;
    theme = event.newValue === "light" ? "light" : "dark";
    applyTheme();
  });
})();
