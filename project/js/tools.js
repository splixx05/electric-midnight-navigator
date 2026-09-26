// ─────────────────────────────────────
// Header Tools
// ─────────────────────────────────────

$("#options").addEventListener("click", () => {
  window.location.href = "options.html";
});
$("#dashboard").addEventListener("click", () => {
  window.location.href = chrome.runtime.getURL("dashboard.html");
});
$("#expand").addEventListener("click", () =>
  chrome.tabs.create({
    url: chrome.runtime.getURL("dashboard.html"),
  }),
);
$("#notify").addEventListener("click", () =>
  chrome.windows.create({
    url: "https://mail.google.com/",
    width: 1800,
    height: 1200,
  }),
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
