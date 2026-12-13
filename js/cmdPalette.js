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

    case "ai":
      setMode("ai");
      break;

    case "web":
      setMode("web");
      break;

    case "customize":
      window.location.href = "options.html";
      break;

    default:
      console.warn(`Unknown command: ${id}`);
  }
}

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

  if (e.ctrlKey && e.key.toLowerCase() === "d") {
    e.preventDefault();
    executeCommand("dashboard");
  }
  if (e.ctrlKey && e.key.toLowerCase() === "b") {
    e.preventDefault();
    executeCommand("bookmarks");
  }
  if (e.ctrlKey && e.key.toLowerCase() === "c") {
    e.preventDefault();
    executeCommand("confluence");
  }
  if (e.ctrlKey && e.key.toLowerCase() === "g") {
    e.preventDefault();
    executeCommand("gdrive");
  }
  if (e.ctrlKey && e.key.toLowerCase() === "a") {
    e.preventDefault();
    executeCommand("ai");
  }
  if (e.ctrlKey && e.key.toLowerCase() === "w") {
    e.preventDefault();
    executeCommand("web");
  }
});
