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

    // Click-to-zoom lightbox for technical plots, diagrams, and gallery visuals
    const zoomTargets = document.querySelectorAll(
      ".visual-hook-stage img, .media-card img, .gallery-grid img"
    );
    if (zoomTargets.length > 0) {
      const backdrop = document.createElement("div");
      backdrop.className = "lightbox-backdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      backdrop.setAttribute("aria-label", "Expanded image view");

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "lightbox-close";
      closeBtn.setAttribute("aria-label", "Close zoomed image");
      closeBtn.textContent = "×";

      const modalImg = document.createElement("img");
      modalImg.className = "lightbox-img";
      modalImg.alt = "";

      const modalCaption = document.createElement("p");
      modalCaption.className = "lightbox-caption";

      backdrop.appendChild(closeBtn);
      backdrop.appendChild(modalImg);
      backdrop.appendChild(modalCaption);
      document.body.appendChild(backdrop);

      let lastFocused = null;

      function closeLightbox() {
        backdrop.classList.remove("is-open");
        document.body.style.overflow = "";
        if (lastFocused) {
          lastFocused.focus();
          lastFocused = null;
        }
      }

      function openLightbox(img) {
        lastFocused = document.activeElement;
        modalImg.src = img.currentSrc || img.src;
        modalImg.alt = img.alt || "";

        let caption = "";
        const fig = img.closest("figure");
        if (fig) {
          const fc = fig.querySelector("figcaption");
          if (fc) caption = fc.textContent.trim();
        }
        if (!caption) {
          const vh = img.closest(".visual-hook");
          if (vh) {
            const vc = vh.querySelector(".visual-hook-caption");
            if (vc) caption = vc.textContent.trim();
          }
        }
        if (!caption) caption = img.alt || "";
        modalCaption.textContent = caption;
        modalCaption.hidden = !caption;

        backdrop.classList.add("is-open");
        document.body.style.overflow = "hidden";
        closeBtn.focus();
      }

      closeBtn.addEventListener("click", closeLightbox);
      modalImg.addEventListener("click", closeLightbox);
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) closeLightbox();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
          closeLightbox();
        }
      });

      zoomTargets.forEach(function (img) {
        if (img.closest("a")) return;
        img.classList.add("zoomable-img");
        img.setAttribute("tabindex", "0");
        img.setAttribute("role", "button");
        img.setAttribute("title", "Click to zoom");
        img.addEventListener("click", function () {
          openLightbox(img);
        });
        img.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox(img);
          }
        });
      });
    }
  });
})();
