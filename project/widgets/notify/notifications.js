// -----------------------------------------------------------------------------
// Import manager and sources
// -----------------------------------------------------------------------------

import { notificationManager } from "./notifications/notification-manager.js";
// import { loadGmailNotifications } from "./services/google/gmail.js";

console.log("[Notifications] Module loaded");

// -----------------------------------------------------------------------------
// DOM
// -----------------------------------------------------------------------------

const notify = $("#notify");
const notificationOverlay = $("#notifications");
const notificationList = $("#notifications-list");
const markAllRead = $("#notifications-read");

console.log("[Notifications] DOM:", {
  notify,
  notificationOverlay,
  notificationList,
  markAllRead,
});

// -----------------------------------------------------------------------------
// Notification sources
// -----------------------------------------------------------------------------

notificationManager.registerSource("gmail", loadGmailNotifications);

// -----------------------------------------------------------------------------
// DOM validation
// -----------------------------------------------------------------------------

if (!notify || !notificationOverlay || !notificationList || !markAllRead) {
  console.error("[Notifications] Required DOM elements are missing.");
}

// -----------------------------------------------------------------------------
// Rendering
// -----------------------------------------------------------------------------

function renderNotifications() {
  const notifications = notificationManager.getAll();
  const unreadCount = notificationManager.getUnreadCount();

  notify.classList.toggle("has-notifications", unreadCount > 0);

  notificationList.innerHTML = notifications.length
    ? notifications
        .map(
          (notification) => `
            <button
              class="notification-row ${notification.unread ? "unread" : ""}"
              data-notification="${notification.id}"
            >
              <span class="notification-icon ${notification.type}">
                ${notification.icon}
              </span>

              <span class="notification-content">
                <strong>${escapeHtml(notification.title)}</strong>
                <small>${escapeHtml(notification.description)}</small>
              </span>

              <span class="notification-time">
                ${escapeHtml(notification.time)}
              </span>
            </button>
          `,
        )
        .join("")
    : `<div class="empty">No notifications.</div>`;

  notificationList.querySelectorAll("[data-notification]").forEach((row) => {
    row.addEventListener("click", () => {
      openNotification(row.dataset.notification);
    });
  });
}

// -----------------------------------------------------------------------------
// Overlay
// -----------------------------------------------------------------------------

function openNotifications() {
  renderNotifications();
  notificationOverlay.classList.remove("hidden");
}

function closeNotifications() {
  notificationOverlay.classList.add("hidden");
}

// -----------------------------------------------------------------------------
// Notification actions
// -----------------------------------------------------------------------------

function openNotification(id) {
  const notification = notificationManager
    .getAll()
    .find((notification) => notification.id === id);

  if (!notification) return;

  notificationManager.markAsRead(id);

  renderNotifications();
  closeNotifications();

  if (notification.url) {
    window.open(notification.url, "_blank");
  }
}

function markNotificationsAsRead() {
  notificationManager.markAllAsRead();
  renderNotifications();
}

// -----------------------------------------------------------------------------
// Event listeners
// -----------------------------------------------------------------------------

notify.addEventListener("click", openNotifications);

notificationOverlay.addEventListener("click", (event) => {
  if (event.target === notificationOverlay) {
    closeNotifications();
  }
});

markAllRead.addEventListener("click", markNotificationsAsRead);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNotifications();
  }
});

// -----------------------------------------------------------------------------
// Initialization
// -----------------------------------------------------------------------------

async function initNotifications() {
  try {
    await notificationManager.loadAll();
    renderNotifications();
  } catch (error) {
    console.error("[Notifications] Initialization failed:", error);
  }
}

initNotifications();
