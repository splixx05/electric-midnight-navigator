import { googleFetch } from "./auth.js";

// -----------------------------------------------------------------------------
// Gmail
// -----------------------------------------------------------------------------

const GMAIL_API = "https://gmail.googleapis.com/gmail/v1/users/me";

const MAX_MESSAGES = 10;

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function getHeader(headers, name) {
  return (
    headers.find((header) => header.name.toLowerCase() === name.toLowerCase())
      ?.value || ""
  );
}

function formatTime(dateString) {
  if (!dateString) return "";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}

// -----------------------------------------------------------------------------
// Load Gmail notifications
// -----------------------------------------------------------------------------

export async function loadGmailNotifications() {
  const params = new URLSearchParams({
    maxResults: String(MAX_MESSAGES),
    labelIds: "INBOX",
    q: "is:unread",
  });

  const listResponse = await googleFetch(`${GMAIL_API}/messages?${params}`);

  const listData = await listResponse.json();

  const messages = listData.messages || [];

  if (!messages.length) {
    return [];
  }

  const notifications = await Promise.all(
    messages.map(async ({ id }) => {
      const response = await googleFetch(
        `${GMAIL_API}/messages/${id}?format=metadata&metadataHeaders=From&metadataHeaders=Subject&metadataHeaders=Date`,
      );

      const message = await response.json();

      const headers = message.payload?.headers || [];

      const sender = getHeader(headers, "From");
      const subject = getHeader(headers, "Subject") || "(No subject)";
      const date = getHeader(headers, "Date");

      return {
        id: `gmail-${id}`,
        source: "gmail",
        title: subject,
        description: sender,
        time: formatTime(date),
        unread: true,
        icon: "󰇮",
        type: "info",
        url: `https://mail.google.com/mail/u/0/#inbox/${id}`,
      };
    }),
  );

  return notifications;
}
