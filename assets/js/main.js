/* Theme toggle, category filtering, and progressive asset loading */
(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  function updateToggleIcon(btn) {
    if (!btn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "☀" : "☾";
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
  }

  document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.querySelector("[data-theme-toggle]");
    updateToggleIcon(toggleBtn);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("portfolio-theme", next);
        updateToggleIcon(toggleBtn);
      });
    }

    // Category / Priority filtering on Home & Projects pages
    const filterBars = document.querySelectorAll("[data-filter-bar]");
    filterBars.forEach(function (bar) {
      const targetId = bar.getAttribute("data-filter-target");
      const grid = document.getElementById(targetId);
      if (!grid) return;

      const buttons = bar.querySelectorAll("[data-filter]");
      const cards = grid.querySelectorAll("[data-category]");

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const filter = btn.getAttribute("data-filter");
          buttons.forEach(function (b) {
            b.classList.toggle("is-active", b === btn);
          });

          cards.forEach(function (card) {
            const cat = card.getAttribute("data-category");
            const tier = card.getAttribute("data-tier") || "";
            const show =
              filter === "all" ||
              cat === filter ||
              tier === filter;
            card.hidden = !show;
          });
        });
      });
    });

    // Progressive visual asset check: if a placeholder specifies data-asset-src
    // and that file exists in assets/images/, automatically render the image!
    const assetStages = document.querySelectorAll("[data-asset-src]");
    assetStages.forEach(function (stage) {
      const src = stage.getAttribute("data-asset-src");
      const alt = stage.getAttribute("data-asset-alt") || "Project visual";
      if (!src) return;

      const probe = new Image();
      probe.onload = function () {
        stage.innerHTML = "";
        const img = document.createElement("img");
        img.src = src;
        img.alt = alt;
        stage.appendChild(img);
      };
      probe.src = src;
    });
  });
})();
