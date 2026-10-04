import { notifications } from "./notifications-data.js";

const notify = $("#notify");
const notificationOverlay = $("#notifications");
const notificationList = $("#notifications-list");
const markAllRead = $("#notifications-read");

function renderNotifications() {
  const unreadCount = notifications.filter((n) => n.unread).length;

  notify.classList.toggle("has-notifications", unreadCount > 0);

  notificationList.innerHTML = notifications.length
    ? notifications
        .map(
          (notification) => `
            <button
              class="notification-row ${notification.unread ? "unread" : ""}"
              data-notification="${notification.id}"
            >
              <span class="notification-icon">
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

function openNotifications() {
  renderNotifications();
  notificationOverlay.classList.remove("hidden");
}

function closeNotifications() {
  notificationOverlay.classList.add("hidden");
}

function openNotification(id) {
  const notification = notifications.find((n) => n.id === id);

  if (!notification) return;

  notification.unread = false;

  renderNotifications();
  closeNotifications();

  if (notification.url) {
    window.open(notification.url, "_blank");
  }
}

function markNotificationsAsRead() {
  notifications.forEach((notification) => {
    notification.unread = false;
  });

  renderNotifications();
}

notify.addEventListener("click", openNotifications);

notificationOverlay.addEventListener("click", (e) => {
  if (e.target === notificationOverlay) {
    closeNotifications();
  }
});

markAllRead.addEventListener("click", markNotificationsAsRead);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeNotifications();
  }
});

renderNotifications();
