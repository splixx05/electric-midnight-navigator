export async function notifications() {
  return [
    {
      id: "jira-184",
      source: "jira",
      icon: "󰌃",
      title: "PR #184 needs review",
      description: "Electric Midnight Navigator",
      time: "5 min ago",
      unread: true,
      url: "https://jira.example.com",
    },
    {
      id: "calendar-team",
      source: "calendar",
      icon: "󰃶",
      title: "Team meeting in 15 minutes",
      description: "Weekly Product Sync",
      time: "10 min ago",
      unread: true,
      url: "https://calendar.google.com",
    },
    {
      id: "mail-42",
      source: "mail",
      icon: "󰇮",
      title: "3 unread messages",
      description: "Inbox",
      time: "32 min ago",
      unread: false,
      url: "https://mail.google.com",
    },
  ];
}
