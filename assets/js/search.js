const input = document.getElementById("searchInput");
const resultsEl = document.getElementById("searchResults");
const clearBtn = document.getElementById("searchClear");
const boxEl = input ? input.closest(".search-box") : null;

if (input && resultsEl) {
  const indexUrl = input.dataset.searchIndex || "/index.json";
  let docs = null;
  let loading = null;

  const syncClear = () => {
    if (clearBtn) clearBtn.hidden = !input.value;
  };

  const loadIndex = async () => {
    if (docs) return docs;
    if (!loading) {
      loading = fetch(indexUrl, { credentials: "same-origin" })
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => {
          docs = Array.isArray(data) ? data : [];
          return docs;
        })
        .catch(() => {
          docs = [];
          return docs;
        });
    }
    return loading;
  };

  const render = (items) => {
    resultsEl.textContent = "";
    if (!items.length) {
      const li = document.createElement("li");
      li.className = "search-status";
      li.textContent = "No matching pages.";
      resultsEl.appendChild(li);
      return;
    }

    const frag = document.createDocumentFragment();
    for (const item of items) {
      const li = document.createElement("li");
      li.className = "search-result-item";

      const a = document.createElement("a");
      a.className = "search-result-link";
      a.href = item.permalink;

      const title = document.createElement("span");
      title.className = "search-result-title";
      title.textContent = item.title || item.permalink;
      a.appendChild(title);

      const snippetText = item.summary || item.section || "";
      if (snippetText) {
        const snippet = document.createElement("span");
        snippet.className = "search-result-snippet";
        snippet.textContent = snippetText;
        a.appendChild(snippet);
      }

      li.appendChild(a);
      frag.appendChild(li);
    }
    resultsEl.appendChild(frag);
  };

  const search = async (rawQuery) => {
    const query = rawQuery.trim();
    if (!query) {
      resultsEl.textContent = "";
      return;
    }
    const list = await loadIndex();
    const seen = new Set();
    const matches = [];
    const q = query.toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    const scored = [];

    for (const item of list) {
      if (!item || seen.has(item.permalink)) continue;
      const title = (item.title || "").toLowerCase();
      const section = (item.section || "").toLowerCase();
      const tags = Array.isArray(item.tags) ? item.tags.join(" ").toLowerCase() : "";
      const body = (item.contents || "").toLowerCase();
      let score = 0;
      let matchedAll = true;

      for (const term of terms) {
        let termScore = 0;
        if (title.includes(term)) termScore += title.startsWith(term) ? 10 : 6;
        if (tags.includes(term)) termScore += 3;
        if (section.includes(term)) termScore += 2;
        if (body.includes(term)) termScore += 1;
        if (termScore === 0) {
          matchedAll = false;
          break;
        }
        score += termScore;
      }

      if (matchedAll) {
        if (terms.length > 1 && title.includes(q)) score += 6;
        seen.add(item.permalink);
        scored.push({ score, item });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    for (const entry of scored.slice(0, 5)) matches.push(entry.item);

    render(matches);
  };

  input.addEventListener("focus", () => {
    loadIndex();
    if (input.value.trim()) search(input.value);
  });

  input.addEventListener("input", (e) => {
    syncClear();
    search(e.target.value);
  });

  const escTarget = boxEl || input;
  escTarget.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      input.value = "";
      syncClear();
      resultsEl.textContent = "";
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      return;
    }

    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const links = Array.from(resultsEl.querySelectorAll(".search-result-link"));
      if (!links.length) return;
      e.preventDefault();
      const idx = links.indexOf(document.activeElement);
      if (e.key === "ArrowDown") {
        const next = idx < 0 || idx === links.length - 1 ? links[0] : links[idx + 1];
        next.focus();
      } else if (idx === 0) {
        input.focus();
      } else {
        const prev = idx < 0 ? links[links.length - 1] : links[idx - 1];
        prev.focus();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) {
      return;
    }
    const target = e.target;
    if (
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT")
    ) {
      return;
    }
    e.preventDefault();
    input.focus();
    input.select();
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      syncClear();
      resultsEl.textContent = "";
      input.focus();
    });
  }

  document.addEventListener("click", (e) => {
    if (boxEl && e.target instanceof Node && !boxEl.contains(e.target)) {
      resultsEl.textContent = "";
    }
  });

  syncClear();
}
