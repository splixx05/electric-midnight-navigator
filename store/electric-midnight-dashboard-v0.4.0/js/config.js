// Electric Midnight developer configuration.
// User-editable data (shortcuts/tools/preferences) lives in chrome.storage.

const DASHBOARD = {
  calendar: {
    icsUrl:
      "https://calendar.google.com/calendar/ical/patrick.fernandez%40bexio.com/private-2dce91de14d86409c0e915c4a2349616/basic.ics",
  },
  search: {
    confluence: {
      url: "https://easysys.atlassian.net/wiki/search?text=",
    },
    bookmarks: "chrome://bookmarks/?q=",
    gdrive: "https://drive.google.com/drive/search?q=",
    web: "https://www.google.com/search?q=",
  },

  defaults: {
    shortcuts: [
      {
        name: "Jira",
        icon: "",
        url: "https://easysys.atlassian.net/jira/software/projects/ISP/list?jql=project%20%3D%20ISP%20ORDER%20BY%20cf%5B10011%5D%20ASC",
      },
      {
        name: "Salesforce",
        icon: "",
        url: "https://bexio.my.salesforce.com/",
      },
      { name: "AirCall", icon: "", url: "https://dashboard.aircall.io/home" },
      {
        name: "Helpcenter",
        icon: "󰛵",
        url: "https://help.bexio.com/s/?language=en_US",
      },
      { name: "bexio", icon: "b", url: "https://auth.bexio.com/" },
      { name: "Kontera", icon: "", url: "https://app.kontera.ch/auth/login" },
    ],
    tools: [
      {
        name: "Google Mail",
        icon: "",
        url: "https://mail.google.com/",
        description: "",
      },
      {
        name: "Google Calendar",
        icon: "",
        url: "https://calendar.google.com/",
        description: "",
      },
      {
        name: "Google Drive",
        icon: "󰊶",
        url: "https://drive.google.com/",
        description: "",
      },
      {
        name: "Personio",
        icon: "",
        url: "https://login.personio.com/u/login/identifier?state=hqFo2SBaS25Rb1lLbW00WTd4QkRvYzcwcGtLNGIzSXZOMEVrUqFur3VuaXZlcnNhbC1sb2dpbqN0aWTZIGdXUUxoazNRMW9uY0xMNFlBTzAwYWtROC1MUUo2aUVZo2NpZNkgR2RLMUl3anFKNW8zN0piYmJqMzFCU2sxUGRMTlV1UDalb3JnaWS0b3JnX2h2empJRUE4TzNONTlrd3Gnb3JnbmFtZahiZXhpby1hZw",
        description: "",
      },
    ],
  },

  commands: [
    { id: "focus-search", name: "Focus search" },
    { id: "dashboard", name: "Search dashboard" },
    { id: "confluence", name: "Search Confluence" },
    { id: "bookmarks", name: "Search Bookmarks" },
    { id: "gdrive", name: "Search Google Drive" },
    { id: "web", name: "Search web" },
    { id: "customize", name: "Customize dashboard" },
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
};
