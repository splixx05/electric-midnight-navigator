const $ = (s) => document.querySelector(s);

const state = {
  mode: "dashboard",
  shortcuts: [],
  apps: [],
  modes: {
    dashboard: { label: "Dashboard", icon: "󰘳" },
    confluence: { label: "Confluence", icon: "" },
    bookmarks: { label: "Bookmarks", icon: "" },
    gdrive: { label: "G-Drive", icon: "" },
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

function getTargetIcon(url) {
  const faviconUrl = new URL(chrome.runtime.getURL("_favicon/"));

  faviconUrl.searchParams.set("pageUrl", url);
  faviconUrl.searchParams.set("size", "32");

  return faviconUrl.toString();
}

function renderShortcuts() {
  $("#shortcuts").innerHTML = state.shortcuts.length
    ? state.shortcuts
        .map((link) => {
          const url = safeUrl(link.url);
          return `
              <a class="shortcut card" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
                <span class="shortcut-icon">
                  <img src="${getTargetIcon(url)}" alt="" loading="lazy" > </span>
                <span>${escapeHtml(link.name)}</span>
              </a>
            `;
        })
        .join("")
    : `<div class="empty">No shortcuts yet. Click Customize to add one.</div>`;
}

function renderApps() {
  $("#apps").innerHTML = state.apps.length
    ? state.apps
        .map((app) => {
          const url = safeUrl(app.url);
          return `
            <a class="app" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
              <span class="app-icon"> <img src="${getTargetIcon(url)}" alt="" loading="lazy"> </span>
            </a>
          `;
        })
        .join("")
    : `<div class="empty">No apps configured.</div>`;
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
  $("#search-results").classList.add("hidden");
  $("#search").placeholder =
    mode === "dashboard"
      ? "Search your dashboard…"
      : mode === "confluence"
        ? "Search Confluence…"
        : mode === "bookmarks"
          ? "Search in your bookmarks…"
          : mode === "gdrive"
            ? "Search in your Google Drive…"
            : "What are you looking for?…";
  $("#search").focus();
}

function openUrl(url) {
  if (url && url !== "#") chrome.tabs.create({ url });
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
        <span class="shortcut-icon">${escapeHtml(item.icon || "↗")}</span>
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

// function submitSearch() {
//   const q = $("#search").value.trim();
//   if (!q) return;
//
//   if (state.mode === "dashboard") {
//     const matches = dashboardMatches(q);
//     if (matches[0]) {
//       openUrl(matches[0].url);
//       return;
//     }
//     return;
//   }
//
//   let target;
//   if (state.mode === "confluence")
//     target = DASHBOARD.search.confluence.url + encodeURIComponent(q);
//   else if (state.mode === "bookmarks")
//     target = DASHBOARD.search.bookmarks + encodeURIComponent(q);
//   else if (state.mode === "gdrive")
//     target = DASHBOARD.search.gdrive + encodeURIComponent(q);
//   else target = DASHBOARD.search.web + encodeURIComponent(q);
//
//   openUrl(target);
// }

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
    case "customize":
      window.location.href = "options.html";
      break;
    default:
      console.warn(`Unknown command: ${id}`);
  }
}

async function loadUserData() {
  const stored = await chrome.storage.local.get({
    shortcuts: null,
    apps: null,
  });

  state.shortcuts = stored.shortcuts ?? DASHBOARD.defaults.shortcuts;
  state.apps = stored.apps ?? DASHBOARD.defaults.apps;

  if (stored.shortcuts === null || stored.apps === null) {
    await chrome.storage.local.set({
      shortcuts: state.shortcuts,
      apps: state.apps,
    });
  }
}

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
$("#options").addEventListener("click", () => {
  window.location.href = "options.html";
});
$("#notify").addEventListener("click", () =>
  chrome.windows.create({
    url: "https://mail.google.com/",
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

// Dashboard sidebar
const sidebar = $("#sidebar");
const sidebarToggle = $("#sidebar-toggle");

function setSidebar(open) {
  sidebar.classList.toggle("expanded", open);
  sidebar.classList.toggle("collapsed", !open);
  sidebarToggle.setAttribute("aria-expanded", String(open));
  sidebarToggle.setAttribute(
    "aria-label",
    open ? "Close shortcuts and apps" : "Open shortcuts and apps",
  );
}

sidebarToggle.addEventListener("click", () => {
  setSidebar(!sidebar.classList.contains("expanded"));
});

document.querySelectorAll(".sidebar-head").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.dataset.target);
    const open = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!open));
    panel.classList.toggle("collapsed", open);

    const chevron = button.querySelector(".sidebar-chevron");
    if (chevron) chevron.textContent = open ? "⌄" : "⌃";
  });
});

// Close the expanded rail with Escape, but don't interfere with the command palette.
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sidebar.classList.contains("expanded")) {
    setSidebar(false);
  }
});

(async function init() {
  await loadUserData();
  renderShortcuts();
  renderApps();
  renderWidget("#jira-notifications", DASHBOARD.widgets.jiraNotifications);
  renderWidget("#jira-overdue", DASHBOARD.widgets.jiraOverdue);
})();
