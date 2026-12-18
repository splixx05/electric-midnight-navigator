function setMode(mode) {
  state.mode = mode;
  const m = state.modes[mode];
  $("#search-results").classList.add("hidden");
  $("#search-icon").textContent = m?.icon ?? "";
  $("#search").placeholder =
    mode === "dashboard"
      ? "Search your dashboard…"
      : mode === "confluence"
        ? "Search in Confluence…"
        : mode === "bookmarks"
          ? "Search in your bookmarks…"
          : mode === "gdrive"
            ? "Search in your Google Drive…"
            : mode === "ai"
              ? "Search via AI (Claude)…"
              : mode === "web"
                ? "Search in google…"
                : "What are you looking for?…";
  $("#search").focus();
}

function dashboardMatches(query) {
  const q = query.toLowerCase();
  return [...state.shortcuts, ...state.apps]
    .filter((item) => item.name.toLowerCase().includes(q))
    .filter(
      (item, index, arr) => arr.findIndex((x) => x.url === item.url) === index,
    )
    .slice(0, 8);
}

function renderSearchResults(query) {
  const box = $("#search-results");

  if (state.mode !== "dashboard" || !query.trim()) {
    box.classList.add("hidden");
    return;
  }

  const matches = dashboardMatches(query.trim());

  box.innerHTML = matches.length
    ? matches
        .map(
          (item, i) => `
      <button class="search-result" data-result="${i}">
        <span class="shortcut-icon">${escapeHtml(item.icon)}</span>
        <span><b>${escapeHtml(item.name)}</b></span>
        <span class="arrow">↗</span>
      </button>`,
        )
        .join("")
    : `<div class="empty">No matching shortcuts or apps.</div>`;

  box.classList.remove("hidden");

  box.querySelectorAll("[data-result]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = matches[Number(btn.dataset.result)];
      openUrl(item.url);
    });
  });
}

function submitSearch() {
  const q = $("#search").value.trim();
  if (!q) return;

  if (state.mode === "dashboard") {
    const matches = dashboardMatches(q);
    if (matches[0]) {
      openUrl(matches[0].url);
      return;
    }
    return;
  }

  let target;
  if (state.mode === "confluence")
    target = state.confluence + encodeURIComponent(q);
  else if (state.mode === "bookmarks")
    target = DASHBOARD.search.bookmarks + encodeURIComponent(q);
  else if (state.mode === "gdrive")
    target = DASHBOARD.search.gdrive + encodeURIComponent(q);
  else if (state.mode === "ai")
    target = DASHBOARD.search.ai + encodeURIComponent(q);
  else target = DASHBOARD.search.web + encodeURIComponent(q);

  openUrl(target);
}

// ─────────────────────────────────────
// Search Events
// ─────────────────────────────────────

$("#search").addEventListener("input", (e) =>
  renderSearchResults(e.target.value),
);

$("#search").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    submitSearch();
  }

  if (e.key === "Escape") {
    $("#search-results").classList.add("hidden");
  }
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrap")) {
    $("#search-results").classList.add("hidden");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key.toLowerCase() === "d") {
    e.preventDefault();
    executeCommand("dashboard");
  }
});

// Search aliases
const MODE_ALIASES = {
  "!d": "dashboard",
  "!b": "bookmarks",
  "!c": "confluence",
  "!g": "gdrive",
  "!a": "ai",
  "!w": "web",
};

$("#search").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;

  const commandId = MODE_ALIASES[e.target.value.trim().toLowerCase()];

  if (!commandId) return;

  e.preventDefault();
  e.target.value = "";
  executeCommand(commandId);
});
