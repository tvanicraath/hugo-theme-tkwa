(() => {
  const root = document.documentElement;
  const btn = document.querySelector(".theme-toggle");
  if (!btn) return;

  const mqDark = window.matchMedia("(prefers-color-scheme: dark)");
  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  const getStored = () => {
    try {
      return localStorage.getItem("theme");
    } catch {
      return null;
    }
  };

  const setStored = (val) => {
    try {
      localStorage.setItem("theme", val);
    } catch {
      /* ignore private mode / storage errors */
    }
  };

  const currentTheme = () => {
    const attr = root.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return mqDark.matches ? "dark" : "light";
  };

  const syncButton = (theme) => {
    const isDark = theme === "dark";
    btn.setAttribute("aria-checked", isDark ? "true" : "false");
    btn.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
  };

  let transitionTimer = 0;

  const applyTheme = (theme, animate) => {
    if (animate && !mqReduce.matches) {
      root.classList.add("is-theme-transitioning");
      window.clearTimeout(transitionTimer);
      transitionTimer = window.setTimeout(() => {
        root.classList.remove("is-theme-transitioning");
      }, 300);
    }
    root.setAttribute("data-theme", theme);
    syncButton(theme);
  };

  syncButton(currentTheme());

  btn.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    setStored(next);
    applyTheme(next, true);
  });

  mqDark.addEventListener("change", (e) => {
    if (getStored()) return;
    applyTheme(e.matches ? "dark" : "light", false);
  });
})();
