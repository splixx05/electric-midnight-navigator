const $ = (s) => document.querySelector(s);
const state = {
  mode: "dashboard",
  modes: {
    dashboard: { label: "Dashboard", icon: "⌘" },
    confluence: { label: "Confluence", icon: "◈" },
    gemini: { label: "Gemini", icon: "✦" },
    web: { label: "Web", icon: "⌕" },
  },
};

function greeting() {
  const h = new Date().getHours();
  $("#greeting").textContent =
    h < 5
      ? "Still awake?"
      : h < 12
        ? "Good morning Patrick"
        : h < 18
          ? "Good afternoon Patrick"
          : "Good evening Patrick";
}

function renderLinks() {
  $("#shortcuts").innerHTML = DASHBOARD.shortcuts
    .map(
      (link) => `
    <a class="shortcut card" href="${link.url}" data-recent='${escapeAttr(JSON.stringify(link))}'>
      <span class="shortcut-icon">${link.icon}</span>
      <span>${link.name}</span><span class="arrow">↗</span>
    </a>`,
    )
    .join("");

  document.querySelectorAll("[data-recent]").forEach((a) => {
    a.addEventListener("click", () => addRecent(JSON.parse(a.dataset.recent)));
  });
}

function escapeAttr(s) {
  return s.replaceAll("&", "&amp;").replaceAll("'", "&#39;");
}

async function addRecent(item) {
  const data = await chrome.storage.local.get({ recentlyViewed: [] });
  const recent = [
    item,
    ...data.recentlyViewed.filter((x) => x.url !== item.url),
  ].slice(0, 8);
  await chrome.storage.local.set({ recentlyViewed: recent });
}

async function renderRecent() {
  const { recentlyViewed = [] } = await chrome.storage.local.get({
    recentlyViewed: [],
  });
  $("#recent").innerHTML = recentlyViewed.length
    ? recentlyViewed
        .map(
          (link) => `
      <a class="shortcut card" href="${link.url}">
        <span class="shortcut-icon">${link.icon || "↗"}</span>
        <span>${link.name}</span><span class="arrow">↗</span>
      </a>`,
        )
        .join("")
    : `<div class="empty">Nothing here yet. Open a shortcut and it will appear here.</div>`;
}

function renderWidget(id, items, calendar = false) {
  $(id).innerHTML = items
    .map((item) =>
      calendar
        ? `
    <div class="widget-row">
      <span class="event-time">${item.time}</span>
      <span><b>${item.title}</b><small>${item.meta}</small></span>
    </div>`
        : `
    <div class="widget-row">
      <span class="status-dot"></span>
      <span><b>${item.title}</b><small>${item.meta}</small></span>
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
  $("#search").focus();
}

function submitSearch() {
  const q = $("#search").value.trim();
  if (!q) return;

  const local = [...DASHBOARD.shortcuts, ...DASHBOARD.objects].find(
    (x) => x.name.toLowerCase() === q.toLowerCase(),
  );

  let target;
  if (state.mode === "dashboard" && local) target = local.url;
  else if (state.mode === "confluence")
    target = DASHBOARD.search.confluence.url + encodeURIComponent(q);
  else if (state.mode === "gemini")
    target = DASHBOARD.search.gemini + encodeURIComponent(q);
  else target = DASHBOARD.search.web + encodeURIComponent(q);

  window.location.href = target;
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
  const commands = DASHBOARD.commands.filter((c) =>
    c.name.toLowerCase().includes(filter.toLowerCase()),
  );
  $("#palette-list").innerHTML = commands
    .map(
      (c, i) => `
    <button class="palette-row" data-command="${i}">
      <span>${c.name}</span><kbd>${c.shortcut}</kbd>
    </button>`,
    )
    .join("");
}

$("#search-mode").addEventListener("click", (e) => {
  e.stopPropagation();
  $("#mode-menu").classList.toggle("hidden");
});
$("#search-submit").addEventListener("click", submitSearch);
$("#search").addEventListener("keydown", (e) => {
  if (e.key === "Enter") submitSearch();
});
document
  .querySelectorAll("#mode-menu button")
  .forEach((btn) =>
    btn.addEventListener("click", () => setMode(btn.dataset.mode)),
  );

$("#clear-recent").addEventListener("click", async () => {
  await chrome.storage.local.set({ recentlyViewed: [] });
  renderRecent();
});
$("#command-palette").addEventListener("click", openPalette);
$("#palette").addEventListener("click", (e) => {
  if (e.target === $("#palette")) closePalette();
});
$("#palette-input").addEventListener("input", (e) =>
  renderPalette(e.target.value),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePalette();
  if (e.key === "/" && document.activeElement !== $("#search")) {
    e.preventDefault();
    $("#search").focus();
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openPalette();
  }
});
$("#settings").addEventListener("click", () => {
  chrome.runtime.openOptionsPage?.();
});
$("#customize-chrome").addEventListener("click", () => {
  chrome.tabs.create({ url: "chrome://settings/appearance" });
});
$("#edit-shortcuts").addEventListener("click", () => {
  alert(
    "Shortcut editor is next: v0.3 will make this config-driven UI editable.",
  );
});

greeting();
renderLinks();
renderRecent();
renderWidget("#jira-notifications", DASHBOARD.widgets.jiraNotifications);
renderWidget("#jira-overdue", DASHBOARD.widgets.jiraOverdue);
renderWidget("#calendar", DASHBOARD.widgets.calendar, true);
