// Electric Midnight configuration.
// v0.2 keeps external integrations configurable; widgets use demo data until APIs are connected.

const DASHBOARD = {
  searchEngine: "https://www.google.com/search?q=",

  search: {
    confluence: {
      url: "https://easysys.atlassian.net/wiki/search?text=",
    },
    gemini: "https://gemini.google.com/app?q=",
    web: "https://www.google.com/search?q=",
  },

  shortcuts: [
    { name: "Jira", icon: "J", url: "https://www.google.com/" },
    { name: "Salesforce", icon: "S", url: "https://www.google.com/" },
    { name: "Slack", icon: "↗", url: "https://www.google.com/" },
    { name: "Obsidian", icon: "O", url: "https://obsidian.md/" },
    { name: "Confluence", icon: "C", url: "https://www.google.com/" },
    { name: "Calendar", icon: "C", url: "https://calendar.google.com/" },
    { name: "Drive", icon: "D", url: "https://drive.google.com/" },
  ],

  // Searchable local objects. Add anything you want the Dashboard search to find.
  objects: [
    { name: "Work Dashboard", type: "object", url: "https://www.google.com/" },
    { name: "Knowledge Base", type: "object", url: "https://www.google.com/" },
  ],

  widgets: {
    jiraNotifications: [
      { title: "3 new mentions", meta: "Project Alpha" },
      { title: "Issue assigned to you", meta: "PROJ-1842" },
      { title: "Comment on your issue", meta: "PROJ-1819" },
    ],
    jiraOverdue: [
      { title: "Update customer documentation", meta: "2 days overdue" },
      { title: "Review sprint tickets", meta: "1 day overdue" },
    ],
    calendar: [
      { time: "10:00", title: "Team sync", meta: "30 min" },
      { time: "13:30", title: "Project meeting", meta: "45 min" },
      { time: "15:00", title: "Customer call", meta: "30 min" },
    ],
  },

  commands: [
    { name: "Focus search", shortcut: "/" },
    { name: "Search Confluence", shortcut: "⌘ C" },
    { name: "Ask Gemini", shortcut: "⌘ G" },
    { name: "Search web", shortcut: "⌘ W" },
  ],
};
