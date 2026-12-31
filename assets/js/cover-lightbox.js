(() => {
  const init = () => {
    const triggers = document.querySelectorAll(".spotlight-cover-trigger[data-lightbox-trigger]");
    if (!triggers.length || typeof HTMLDialogElement === "undefined") return;

    let dialog = null;
    let dialogImg = null;
    let activeTrigger = null;

    const ensureDialog = () => {
      if (dialog) return dialog;

      dialog = document.createElement("dialog");
      dialog.className = "tkwa-lightbox";
      dialog.setAttribute("aria-label", "Full-size cover image");

      const frame = document.createElement("div");
      frame.className = "tkwa-lightbox-frame";

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "tkwa-lightbox-close";
      closeBtn.setAttribute("aria-label", "Close image preview");
      closeBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';

      dialogImg = document.createElement("img");
      dialogImg.className = "tkwa-lightbox-img";
      dialogImg.decoding = "async";
      dialogImg.alt = "";

      frame.append(closeBtn, dialogImg);
      dialog.append(frame);
      document.body.append(dialog);

      closeBtn.addEventListener("click", () => {
        dialog.close();
      });

      dialog.addEventListener("click", (e) => {
        if (e.target === dialog) {
          dialog.close();
        }
      });

      dialog.addEventListener("close", () => {
        if (activeTrigger && activeTrigger.isConnected) {
          activeTrigger.focus({ preventScroll: true });
        }
        activeTrigger = null;
      });

      return dialog;
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();

        const dlg = ensureDialog();
        const thumb = trigger.querySelector("img");
        const w = Number.parseInt(trigger.dataset.fullWidth || "", 10);
        const h = Number.parseInt(trigger.dataset.fullHeight || "", 10);

        dialogImg.alt = thumb ? thumb.alt : "";
        if (w > 0 && h > 0) {
          dialogImg.width = w;
          dialogImg.height = h;
        } else {
          dialogImg.removeAttribute("width");
          dialogImg.removeAttribute("height");
        }
        dialogImg.src = trigger.href;

        activeTrigger = trigger;
        dlg.showModal();
      });
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
