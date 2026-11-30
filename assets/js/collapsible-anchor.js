(() => {
  const root = document.documentElement;
  root.dataset.js = "1";

  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (min, max, val) => Math.max(min, Math.min(max, val));

  const durations = (height) => {
    const open = Math.round(clamp(180, 520, 115 + 12 * Math.sqrt(Math.max(0, height))));
    const close = Math.round(clamp(135, 375, open * 0.72));
    return { open, close };
  };

  const states = new WeakMap();

  const setupDetails = (details) => {
    const summary = details.querySelector(":scope > summary");
    const panel = details.querySelector(":scope > .collapsible-content, :scope > .spoiler-content");
    if (!summary || !panel || typeof panel.animate !== "function") return;

    summary.addEventListener("click", (e) => {
      if (mqReduce.matches) return;
      e.preventDefault();

      const state = states.get(details) || { anim: null, closing: false, opening: false };
      const isCurrentlyOpen = details.open && !state.closing;

      const startHeight = state.anim
        ? panel.getBoundingClientRect().height
        : isCurrentlyOpen
          ? panel.scrollHeight
          : 0;

      if (state.anim) {
        state.anim.cancel();
        state.anim = null;
      }

      if (isCurrentlyOpen) {
        // Close animation
        const fullHeight = Math.max(panel.scrollHeight, startHeight, 1);
        const { close } = durations(fullHeight);
        const ratio = clamp(0.15, 1, startHeight / fullHeight);
        const dur = Math.round(close * ratio);

        state.closing = true;
        state.opening = false;
        details.classList.remove("is-opening");
        details.classList.add("is-closing");

        const anim = panel.animate(
          [
            { height: `${startHeight}px`, opacity: 1 },
            { height: "0px", opacity: 0 },
          ],
          { duration: dur, easing: "cubic-bezier(0.32, 0, 0.24, 1)", fill: "forwards" }
        );
        state.anim = anim;
        states.set(details, state);

        anim.onfinish = () => {
          details.open = false;
          details.classList.remove("is-closing");
          anim.cancel();
          state.anim = null;
          state.closing = false;
        };
      } else {
        // Open animation
        details.open = true;
        const targetHeight = Math.max(panel.scrollHeight, 1);
        const { open } = durations(targetHeight);
        const remaining = clamp(0.15, 1, (targetHeight - startHeight) / targetHeight);
        const dur = Math.round(open * remaining);

        state.opening = true;
        state.closing = false;
        details.classList.remove("is-closing");
        details.classList.add("is-opening");

        const anim = panel.animate(
          [
            { height: `${startHeight}px`, opacity: startHeight > 0 ? 0.4 : 0 },
            { height: `${targetHeight}px`, opacity: 1 },
          ],
          { duration: dur, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
        );
        state.anim = anim;
        states.set(details, state);

        anim.onfinish = () => {
          details.classList.remove("is-opening");
          anim.cancel();
          state.anim = null;
          state.opening = false;
        };
      }
    });
  };

  const revealAnchor = (hash, shouldScroll) => {
    if (!hash || hash.length < 2) return;
    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      id = hash.slice(1);
    }
    const target = document.getElementById(id);
    if (!target) return;

    // Open all ancestor <details>
    let parent = target.parentElement;
    while (parent) {
      if (parent.tagName === "DETAILS") parent.open = true;
      parent = parent.parentElement;
    }

    // If the target itself is a <details> or wraps one directly, open it
    if (target.tagName === "DETAILS") {
      target.open = true;
    } else if (target.matches(".entry-card, .wrap-collapsible")) {
      const inner = target.querySelector(":scope > details");
      if (inner) inner.open = true;
    }

    if (shouldScroll) {
      target.scrollIntoView({
        behavior: mqReduce.matches ? "auto" : "smooth",
        block: "start",
      });
    }

    if (target.tagName !== "MAIN") {
      target.classList.remove("is-anchor-target");
      void target.offsetWidth;
      target.classList.add("is-anchor-target");
    }

    if (!target.hasAttribute("tabindex")) {
      target.setAttribute("tabindex", "-1");
    }
    target.focus({ preventScroll: true });
  };

  const init = () => {
    document
      .querySelectorAll("details.collapsible-details, details.spoiler")
      .forEach(setupDetails);

    document.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (!(e.target instanceof Element)) return;
      const link = e.target.closest('a[href^="#"]');
      if (!link || link.classList.contains("skip-link")) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      let id;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        id = hash.slice(1);
      }
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      if (window.location.hash !== hash) {
        history.pushState(null, "", hash);
      }
      revealAnchor(hash, true);
    });

    window.addEventListener("hashchange", () => revealAnchor(window.location.hash, true));
    if (window.location.hash) {
      revealAnchor(window.location.hash, true);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
