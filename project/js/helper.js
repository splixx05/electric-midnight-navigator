const $ = (s) => document.querySelector(s);

// ─────────────────────────────────────
// State
// ─────────────────────────────────────

const state = {
  mode: "dashboard",
  shortcuts: [],
  apps: [],
  modes: {
    dashboard: { label: "Dashboard", icon: "󰘳" },
    confluence: { label: "Confluence", icon: "" },
    bookmarks: { label: "Bookmarks", icon: "" },
    gdrive: { label: "G-Drive", icon: "" },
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

function openUrl(url) {
  if (url && url !== "#") chrome.tabs.create({ url });
}

// chrome.notifications.onClicked.addListener(function (notificationId) {
//   if (notificationId === "notifyId") {
//     // Open the dashboard when clicked
//     chrome.tabs.create({ url: chrome.runtime.getURL("dashboard.html") });
//
//     // Clear the notification after clicking
//     chrome.notifications.clear(notificationId);
//   }
// });
