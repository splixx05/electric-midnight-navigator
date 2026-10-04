export function normalizeNotification({
  id,
  source,
  title,
  description = "",
  time = "",
  unread = false,
  icon = "",
  type = "info",
  url = null,
}) {
  return {
    id: String(id),
    source,
    title,
    description,
    time,
    unread: Boolean(unread),
    icon,
    type,
    url,
  };
}

export function normalizeNotifications(notifications = []) {
  return notifications.filter(Boolean).map(normalizeNotification);
}
