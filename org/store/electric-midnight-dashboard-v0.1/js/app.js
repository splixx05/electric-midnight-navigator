const $ = (selector) => document.querySelector(selector);

function updateClock() {
  const now = new Date();
  $("#time").textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  $("#date").textContent = now.toLocaleDateString([], {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const hour = now.getHours();
  $("#greeting").textContent =
    hour < 5
      ? "Still awake?"
      : hour < 12
        ? "Good morning Patrick"
        : hour < 18
          ? "Good afternoon Patrick"
          : hour < 23
            ? "Good evening Patrick"
            : "Still awake?";
}

function renderGroups() {
  const container = $("#groups");
  container.innerHTML = DASHBOARD.groups
    .map(
      (group) => `
    <section>
      <div class="eyebrow">${group.title}</div>
      <div class="cards">
        ${group.links
          .map(
            (link) => `
          <a class="link-card card" href="${link.url}">
            <span class="link-icon">${link.icon}</span>
            <span>${link.name}</span>
            <span class="arrow">↗</span>
          </a>
        `,
          )
          .join("")}
      </div>
    </section>
  `,
    )
    .join("");
}

function doSearch() {
  const input = $("#search");
  const value = input.value.trim();
  if (!value) return;

  const shortcut = DASHBOARD.groups
    .flatMap((g) => g.links)
    .find((link) => link.name.toLowerCase() === value.toLowerCase());

  window.location.href = shortcut
    ? shortcut.url
    : DASHBOARD.searchEngine + encodeURIComponent(value);
}

$("#search").addEventListener("keydown", (event) => {
  if (event.key === "Enter") doSearch();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== $("#search")) {
    event.preventDefault();
    $("#search").focus();
  }
});

updateClock();
setInterval(updateClock, 1000);
renderGroups();
