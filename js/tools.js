// ─────────────────────────────────────
// Header Tools
// ─────────────────────────────────────

$("#options").addEventListener("click", () => {
  window.location.href = "options.html";
});

$("#myapps").addEventListener("click", () =>
  chrome.tabs.create({ url: "chrome://apps" }),
);

// ─────────────────────────────────────
// Footer Tools
// ─────────────────────────────────────

$("#settings").addEventListener("click", () =>
  chrome.tabs.create({ url: "chrome://extensions" }),
);

$("#customize-chrome").addEventListener("click", () =>
  chrome.tabs.create({ url: "chrome://settings/appearance" }),
);

$("#help").addEventListener("click", () =>
  chrome.tabs.create({
    url: "https://github.com/splixx05/electric-midnight-navigator",
  }),
);
