const $ = (s) => document.querySelector(s);

const state = {
  mode: "dashboard",
  shortcuts: [],
  tools: [],
  modes: {
    dashboard: { label: "Dashboard", icon: "󰘳" },
    confluence: { label: "Confluence", icon: "" },
    bookmarks: { label: "Bookmarks", icon: "" },
    gdrive: { label: "G-Drive", icon: "" },
    web: { label: "Web", icon: "" },
  },
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeUrl(url) {
  try {
    const u = new URL(url);
    return ["http:", "https:"].includes(u.protocol) ? u.href : "#";
  } catch {
    return "#";
  }
}

function renderShortcuts() {
  $("#shortcuts").innerHTML = state.shortcuts.length
    ? state.shortcuts
        .map(
          (link) => `
      <a class="shortcut card" href="${escapeHtml(safeUrl(link.url))}" target="_blank" rel="noopener noreferrer">
        <span class="shortcut-icon">${escapeHtml(link.icon || "↗")}</span>
        <span>${escapeHtml(link.name)}</span><span class="arrow">↗</span>
      </a>`,
        )
        .join("")
    : `<div class="empty">No shortcuts yet. Click Customize to add one.</div>`;
}

function renderTools() {
  $("#tools").innerHTML = state.tools.length
    ? state.tools
        .slice(0, 4)
        .map(
          (tool) => `
      <a class="tool card" href="${escapeHtml(safeUrl(tool.url))}" target="_blank" rel="noopener noreferrer">
        <span class="tool-icon">${escapeHtml(tool.icon || "↗")}</span>
        <span class="tool-copy">
          <b>${escapeHtml(tool.name)}</b>
          <small>${escapeHtml(tool.description || "")}</small>
        </span>
        <span class="arrow">↗</span>
      </a>`,
        )
        .join("")
    : `<div class="empty">No tools configured.</div>`;
}

function renderWidget(id, items, calendar = false) {
  $(id).innerHTML = items
    .map((item) =>
      calendar
        ? `
    <div class="widget-row">
      <span class="event-time">${escapeHtml(item.time)}</span>
      <span><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.meta)}</small></span>
    </div>`
        : `
    <div class="widget-row">
      <span class="status-dot"></span>
      <span><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.meta)}</small></span>
    </div>`,
    )
    .join("");
}

function setMode(mode) {
  state.mode = mode;
  const m = state.modes[mode];
  $("#mode-icon").textContent = m.icon;
  $("#mode-label").textContent = m.label;
  $("#mode-menu").classList.add("hidden");
  $("#search-results").classList.add("hidden");
  $("#search").placeholder =
    mode === "dashboard"
      ? "Search your dashboard…"
      : mode === "confluence"
        ? "Search Confluence + Jira…"
        : mode === "bookmarks"
          ? "Search in your bookmarks…"
          : mode === "gdrive"
            ? "Search in your Google Drive…"
            : "Search the web…";
  $("#search").focus();
}

function openUrl(url) {
  if (url && url !== "#") chrome.tabs.create({ url });
}

function dashboardMatches(query) {
  const q = query.toLowerCase();
  return [...state.shortcuts, ...state.tools]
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
        <span class="shortcut-icon">${escapeHtml(item.icon || "↗")}</span>
        <span><b>${escapeHtml(item.name)}</b></span>
        <span class="arrow">↗</span>
      </button>`,
        )
        .join("")
    : `<div class="empty">No matching shortcuts or tools.</div>`;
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
    target = DASHBOARD.search.confluence.url + encodeURIComponent(q);
  else if (state.mode === "bookmarks")
    target = DASHBOARD.search.bookmarks + encodeURIComponent(q);
  else if (state.mode === "gdrive")
    target = DASHBOARD.search.gdrive + encodeURIComponent(q);
  else target = DASHBOARD.search.web + encodeURIComponent(q);

  openUrl(target);
}

function openPalette() {
  $("#palette").classList.remove("hidden");
  $("#palette-input").value = "";
  renderPalette("");
  $("#palette-input").focus();
}

function closePalette() {
  $("#palette").classList.add("hidden");
}

function renderPalette(filter) {
  const commands = (DASHBOARD.commands || []).filter((c) =>
    c.name.toLowerCase().includes(filter.toLowerCase()),
  );
  $("#palette-list").innerHTML = commands.length
    ? commands
        .map(
          (c, i) => `
      <button class="palette-row" data-command="${i}">
        <span>${escapeHtml(c.name)}</span><kbd>↵</kbd>
      </button>`,
        )
        .join("")
    : `<div class="empty">No commands found.</div>`;

  $("#palette-list")
    .querySelectorAll("[data-command]")
    .forEach((btn) => {
      btn.addEventListener("click", () =>
        executeCommand(commands[Number(btn.dataset.command)].id),
      );
    });
}

function executeCommand(id) {
  closePalette();
  switch (id) {
    case "focus-search":
      $("#search").focus();
      break;
    case "dashboard":
      setMode("dashboard");
      $("#search").focus();
      break;
    case "confluence":
      setMode("confluence");
      break;
    case "bookmarks":
      setMode("bookmarks");
      break;
    case "gdrive":
      setMode("gdrive");
      break;
    case "web":
      setMode("web");
      break;
    case "customize":
      chrome.runtime.openOptionsPage();
      break;
    default:
      console.warn(`Unknown command: ${id}`);
  }
}

async function loadUserData() {
  const stored = await chrome.storage.local.get({
    shortcuts: null,
    tools: null,
  });

  state.shortcuts = stored.shortcuts ?? DASHBOARD.defaults.shortcuts;
  state.tools = stored.tools ?? DASHBOARD.defaults.tools;

  if (stored.shortcuts === null || stored.tools === null) {
    await chrome.storage.local.set({
      shortcuts: state.shortcuts,
      tools: state.tools,
    });
  }
}

$("#search-mode").addEventListener("click", (e) => {
  e.stopPropagation();
  $("#mode-menu").classList.toggle("hidden");
  $("#search-results").classList.add("hidden");
});

$("#search-submit").addEventListener("click", submitSearch);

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

document
  .querySelectorAll("#mode-menu button")
  .forEach((btn) =>
    btn.addEventListener("click", () => setMode(btn.dataset.mode)),
  );

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrap")) {
    $("#mode-menu").classList.add("hidden");
    $("#search-results").classList.add("hidden");
  }
});

$("#command-palette").addEventListener("click", openPalette);
$("#palette").addEventListener("click", (e) => {
  if (e.target === $("#palette")) closePalette();
});
$("#palette-input").addEventListener("input", (e) =>
  renderPalette(e.target.value),
);
$("#palette-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const first = $("#palette-list [data-command]");
    if (first) first.click();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePalette();
  if (
    e.key === "/" &&
    document.activeElement !== $("#search") &&
    !$("#palette").classList.contains("hidden")
  )
    return;
  if (e.key === "/" && document.activeElement !== $("#search")) {
    e.preventDefault();
    $("#search").focus();
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openPalette();
  }
});
// tool section in the header //
$("#edit-shortcuts").addEventListener("click", () => {
  window.location.href = "options.html";
});
$("#notify").addEventListener("click", () =>
  chrome.windows.create({
    url: "https://mail.google.com/",
    width: 1800,
    height: 1200,
  }),
);
$("#gmail").addEventListener("click", () =>
  chrome.windows.create({
    url: "https://mail.google.com/",
    width: 1800,
    height: 1200,
  }),
);
$("#gcal").addEventListener("click", () =>
  chrome.windows.create({
    url: "https://calendar.google.com/",
    width: 1800,
    height: 1200,
  }),
);
$("#gdrive").addEventListener("click", () =>
  chrome.windows.create({
    url: "https://drive.google.com/",
    width: 1800,
    height: 1200,
  }),
);
$("#personio").addEventListener("click", () =>
  chrome.windows.create({
    url: "https://login.personio.com/u/login/identifier?state=hqFo2SBaS25Rb1lLbW00WTd4QkRvYzcwcGtLNGIzSXZOMEVrUqFur3VuaXZlcnNhbC1sb2dpbqN0aWTZIGdXUUxoazNRMW9uY0xMNFlBTzAwYWtROC1MUUo2aUVZo2NpZNkgR2RLMUl3anFKNW8zN0piYmJqMzFCU2sxUGRMTlV1UDalb3JnaWS0b3JnX2h2empJRUE4TzNONTlrd3Gnb3JnbmFtZahiZXhpby1hZw",
    width: 1800,
    height: 1200,
  }),
);

// buttons in the footer //
$("#settings").addEventListener("click", () =>
  chrome.tabs.create({ url: "chrome://extensions" }),
);
$("#customize-chrome").addEventListener("click", () =>
  chrome.tabs.create({ url: "chrome://settings/appearance" }),
);

(async function init() {
  await loadUserData();
  renderShortcuts();
  renderTools();
  renderWidget("#jira-notifications", DASHBOARD.widgets.jiraNotifications);
  renderWidget("#jira-overdue", DASHBOARD.widgets.jiraOverdue);
  try {
    const events = await loadCalendarEvents();
    renderCalendar(todaysEvents(events || DASHBOARD.widgets.calendar));
    $("#calendar")
      .closest(".widget")
      .querySelector(".widget-badge").textContent = events ? "ICS" : "DEMO";
  } catch (error) {
    console.warn("Calendar feed unavailable; using demo events.", error);
    renderCalendar(todaysEvents(DASHBOARD.widgets.calendar));
  }
})();
