(() => {
  const decodeEmails = () => {
    const nodes = document.querySelectorAll(".email-obfuscate");
    for (const el of nodes) {
      const p1 = el.dataset.p1;
      const p2 = el.dataset.p2;
      if (!p1 || !p2) continue;
      try {
        const addr = atob(p1) + "@" + atob(p2);
        el.href = "mailto:" + addr;
        el.textContent = addr;
        el.classList.add("is-decoded");
        el.style.removeProperty("--email-ch");
      } catch {
        /* leave placeholder intact on invalid base64 */
      }
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", decodeEmails, { once: true });
  } else {
    decodeEmails();
  }
})();
