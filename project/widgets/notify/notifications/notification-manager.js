import { normalizeNotification, normalizeNotifications } from "./normalize.js";

class NotificationManager {
  constructor() {
    this.notifications = [];
    this.sources = new Map();
  }

  registerSource(name, loader) {
    if (typeof loader !== "function") {
      throw new TypeError(
        `Notification source "${name}" must provide a loader function.`,
      );
    }

    this.sources.set(name, loader);
  }

  async loadSource(name) {
    const loader = this.sources.get(name);

    if (!loader) {
      throw new Error(`Unknown notification source: ${name}`);
    }

    try {
      const notifications = await loader();

      return normalizeNotifications(notifications);
    } catch (error) {
      console.error(`[Notifications] Failed to load ${name}:`, error);

      return [];
    }
  }

  async loadAll() {
    const results = await Promise.all(
      [...this.sources.keys()].map((source) => this.loadSource(source)),
    );

    this.notifications = results.flat();

    return this.notifications;
  }

  getAll() {
    return [...this.notifications];
  }

  getUnreadCount() {
    return this.notifications.filter((notification) => notification.unread)
      .length;
  }

  markAsRead(id) {
    const notification = this.notifications.find(
      (notification) => notification.id === id,
    );

    if (notification) {
      notification.unread = false;
    }

    return notification;
  }

  markAllAsRead() {
    this.notifications.forEach((notification) => {
      notification.unread = false;
    });
  }
}

export const notificationManager = new NotificationManager();
