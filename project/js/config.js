// Electric Midnight developer configuration.
// User-editable data (shortcuts/tools/preferences) lives in chrome.storage.

const DASHBOARD = {
  search: {
    confluence: {
      url: "https://easysys.atlassian.net/wiki/search?text=",
    },
    bookmarks: "chrome://bookmarks/?q=",
    gdrive: "https://drive.google.com/drive/search?q=",
  },

  defaults: {
    shortcuts: [
      {
        name: "Jira",
        url: "https://easysys.atlassian.net/jira/software/projects/ISP/list?jql=project%20%3D%20ISP%20ORDER%20BY%20cf%5B10011%5D%20ASC",
      },
      {
        name: "Salesforce",
        url: "https://bexio.my.salesforce.com/",
      },
      { name: "AirCall", url: "https://dashboard.aircall.io/home" },
      {
        name: "Helpcenter",
        url: "https://help.bexio.com/s/?language=en_US",
      },
      { name: "bexio", url: "https://auth.bexio.com/" },
      { name: "Kontera", url: "https://app.kontera.ch/auth/login" },
    ],
    apps: [
      {
        name: "Gmail",
        url: "https://mail.google.com/",
      },
      {
        name: "G-Calendar",
        url: "https://calendar.google.com/",
      },
      {
        name: "G-Drive",
        url: "https://drive.google.com/",
      },
      {
        name: "G-Docs",
        url: "https://docs.google.com/document/u/0/?tgif=d",
      },
      {
        name: "G-Sheets",
        url: "https://docs.google.com/spreadsheets/u/0/?tgif=d",
      },
      {
        name: "G-Slides",
        url: "https://docs.google.com/presentation/u/0/?tgif=d",
      },
      {
        name: "AirCall",
        url: "https://dashboard.aircall.io/home",
      },
      {
        name: "Gemini",
        url: "https://gemini.google.com/app",
      },
      {
        name: "G-Notes",
        url: "https://notebook.google.com/?pli=1",
      },
      {
        name: "G-Meet",
        url: "https://meet.google.com/home?lfhs=2",
      },
      {
        name: "G-Tasks",
        url: "https://tasks.google.com/tasks/",
      },
      {
        name: "Personio",
        url: "https://login.personio.com/u/login/identifier?state=hqFo2SBDNVlPdW93blB1YUJZbnR5VGxfU1VxUnhYU3BQMVZuWqFur3VuaXZlcnNhbC1sb2dpbqN0aWTZIF9OcDVZR3VZTWZtU0lQbXI0ZEw2dndBYjhrVnU2d1Nqo2NpZNkgR2RLMUl3anFKNW8zN0piYmJqMzFCU2sxUGRMTlV1UDalb3JnaWS0b3JnX2h2empJRUE4TzNONTlrd3Gnb3JnbmFtZahiZXhpby1hZw",
      },
      {
        name: "YouTube",
        url: "https://www.youtube.com/",
      },
    ],
  },

  commands: [
    { id: "dashboard", name: "Search dashboard" },
    { id: "confluence", name: "Search Confluence" },
    { id: "bookmarks", name: "Search Bookmarks" },
    { id: "gdrive", name: "Search Google Drive" },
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
