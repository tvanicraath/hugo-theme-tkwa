(() => {
  if (
    typeof CSS !== "undefined" &&
    CSS.supports &&
    CSS.supports("animation-timeline", "scroll()")
  ) {
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const init = () => {
    if (!document.querySelector("[data-scroll-driven]")) return;

    const root = document.documentElement;
    let scheduled = false;

    const update = () => {
      scheduled = false;
      const maxScroll = root.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      root.style.setProperty("--tkwa-scroll-p", progress.toFixed(4));
    };

    const onEvent = () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onEvent, { passive: true });
    window.addEventListener("resize", onEvent, { passive: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
