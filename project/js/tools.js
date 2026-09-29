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

// ─────────────────────────────────────
// Notifications
// ─────────────────────────────────────

// function showNotification(title, message) {
//   const options = {
//     type: "basic",
//     iconUrl: "../icons/favicon.png", // Path to your extension's icon
//     title: title,
//     message: message,
//     priority: 2,
//   };
//
//   // 'notifyId' can be a unique string, or empty for an auto-generated one
//   chrome.notifications.create("notifyId", options, function (notificationId) {
//     if (chrome.runtime.lastError) {
//       console.error("Notification error:", chrome.runtime.lastError.message);
//     } else {
//       console.log("Notification shown with ID:", notificationId);
//     }
//   });
// }
//
//   // Example usage
//   showNotification("CMD Accepted");
