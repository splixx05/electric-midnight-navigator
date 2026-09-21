const $ = (s) => document.querySelector(s);
let shortcuts = [];
let tools = [];

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function load() {
  const data = await chrome.storage.local.get({
    shortcuts: DASHBOARD.defaults.shortcuts,
    tools: DASHBOARD.defaults.tools,
  });
  shortcuts = data.shortcuts;
  tools = data.tools;
  render("shortcuts", shortcuts, "shortcut");
  render("tools", tools, "tool");
}

function render(containerId, items, type) {
  const container = document.getElementById(containerId);
  container.innerHTML = items
    .map(
      (item, index) => `
    <div class="editor-row" draggable="true" data-index="${index}">
      <button class="drag" title="Drag to reorder">☷</button>
      <input class="icon" maxlength="2" value="${esc(item.icon || "↗")}" aria-label="Icon">
      <input class="name" value="${esc(item.name)}" placeholder="Name" aria-label="Name">
      <input class="url" value="${esc(item.url)}" placeholder="https://…" aria-label="URL">
      ${
        type === "tool"
          ? `<input class="description" value="${esc(item.description || "")}" placeholder="Description" aria-label="Description">`
          : `<span class="description-spacer"></span>`
      }
      <button class="delete" title="Delete">×</button>
    </div>`,
    )
    .join("");

  container.querySelectorAll(".editor-row").forEach((row) => {
    row.addEventListener("dragstart", () => row.classList.add("dragging"));
    row.addEventListener("dragend", () => {
      row.classList.remove("dragging");
      sync(containerId, items, type);
      render(containerId, items, type);
    });
    row.addEventListener("dragover", (e) => {
      e.preventDefault();
      const dragging = container.querySelector(".dragging");
      if (!dragging || dragging === row) return;
      const rect = row.getBoundingClientRect();
      const before = e.clientY < rect.top + rect.height / 2;
      container.insertBefore(dragging, before ? row : row.nextSibling);
    });
    row
      .querySelectorAll("input")
      .forEach((input) =>
        input.addEventListener("change", () => sync(containerId, items, type)),
      );
    row.querySelector(".delete").addEventListener("click", () => {
      const i = Number(row.dataset.index);
      items.splice(i, 1);
      saveAndRender(containerId, items, type);
    });
  });
}

function sync(containerId, items, type) {
  const rows = [...document.querySelectorAll(`#${containerId} .editor-row`)];
  const updated = rows.map((row) => ({
    name: row.querySelector(".name").value.trim(),
    icon: row.querySelector(".icon").value.trim() || "↗",
    url: row.querySelector(".url").value.trim(),
    ...(type === "tool"
      ? { description: row.querySelector(".description").value.trim() }
      : {}),
  }));
  items.splice(0, items.length, ...updated);
  save();
}

async function save() {
  await chrome.storage.local.set({ shortcuts, tools });
  const saved = $("#saved");
  saved.textContent = "Saved";
  saved.classList.add("show");
  setTimeout(() => saved.classList.remove("show"), 900);
}

function saveAndRender(containerId, items, type) {
  save().then(() => render(containerId, items, type));
}

function add(type) {
  const items = type === "shortcut" ? shortcuts : tools;
  items.push(
    type === "tool"
      ? {
          name: "New tool",
          icon: "↗",
          url: "https://",
          description: "Description",
        }
      : { name: "New shortcut", icon: "↗", url: "https://" },
  );
  saveAndRender(type === "tool" ? "tools" : "shortcuts", items, type);
}

$("#back-to-main").addEventListener("click", () => {
  window.location.href = chrome.runtime.getURL("dashboard.html");
});

$("#add-shortcut").addEventListener("click", () => add("shortcut"));
$("#add-tool").addEventListener("click", () => add("tool"));

$("#reset").addEventListener("click", async () => {
  if (!confirm("Reset shortcuts and tools to the built-in defaults?")) return;
  shortcuts = structuredClone(DASHBOARD.defaults.shortcuts);
  tools = structuredClone(DASHBOARD.defaults.tools);
  await save();
  render("shortcuts", shortcuts, "shortcut");
  render("tools", tools, "tool");
});

load();
