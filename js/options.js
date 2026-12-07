const $ = (s) => document.querySelector(s);
let confluence = "";
let shortcuts = [];
let apps = [];
let weatherApiKey = "";
let cityID = "";

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
async function load() {
  const data = await chrome.storage.local.get(null);

  confluence = data.confluence || "";
  $("#confluence").value = confluence;

  weatherApiKey = data.weatherApiKey || "";
  $("#weatherApiKey").value = weatherApiKey;

  cityID = data.cityID || "";
  $("#cityID").value = cityID;

  shortcuts = data.shortcuts || USERDATA.defaults.shortcuts;
  apps = data.apps || USERDATA.defaults.apps;

  render("shortcuts", shortcuts, "shortcut");
  render("apps", apps, "app");
}

function render(containerId, items, type) {
  const container = document.getElementById(containerId);
  container.innerHTML = items
    .map(
      (item, index) => `
    <div class="editor-row" draggable="true" data-index="${index}">
      <button class="drag" title="Drag to reorder">☷</button>
      <input class="name" value="${esc(item.name)}" placeholder="Name" aria-label="Name">
      <input class="url" value="${esc(item.url)}" placeholder="https://…" aria-label="URL">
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

function sync(containerId, items) {
  const rows = [...document.querySelectorAll(`#${containerId} .editor-row`)];
  const updated = rows.map((row) => ({
    name: row.querySelector(".name").value.trim(),
    url: row.querySelector(".url").value.trim(),
  }));
  items.splice(0, items.length, ...updated);
  save();
}
async function save() {
  await chrome.storage.local.set({
    shortcuts,
    apps,
    confluence,
    weatherApiKey,
    cityID,
  });

  const saved = $("#saved");
  saved.textContent = "Saved";
  saved.classList.add("show");
  setTimeout(() => saved.classList.remove("show"), 900);
}

function saveAndRender(containerId, items, type) {
  save().then(() => render(containerId, items, type));
}

function add(type) {
  const items = type === "shortcut" ? shortcuts : apps;
  items.push(
    type === "app"
      ? {
          url: "https://",
        }
      : { name: "New shortcut", url: "https://" },
  );
  saveAndRender(type === "app" ? "apps" : "shortcuts", items, type);
}

function addConfluence() {
  confluence = $("#confluence").value.trim();
  save();
}
$("#confluence").addEventListener("input", () => {
  confluence = $("#confluence").value.trim();
  save();
});

$("#weatherApiKey").addEventListener("input", () => {
  weatherApiKey = $("#weatherApiKey").value.trim();
  save();
});

$("#cityID").addEventListener("input", () => {
  cityID = $("#cityID").value.trim();
  save();
});

$("#new-tab").addEventListener("click", () => {
  window.location.href = chrome.runtime.getURL("newtab.html");
});

$("#add-shortcut").addEventListener("click", () => add("shortcut"));
$("#add-app").addEventListener("click", () => add("app"));

$("#reset").addEventListener("click", async () => {
  if (
    !confirm(
      "Reset shortcuts and apps to the built-in defaults?\nNOTE: This can NOT be undone!",
    )
  )
    return;
  shortcuts = structuredClone(USERDATA.defaults.shortcuts);
  apps = structuredClone(USERDATA.defaults.apps);
  await save();
  render("shortcuts", shortcuts, "shortcut");
  render("apps", apps, "app");
});

load();
