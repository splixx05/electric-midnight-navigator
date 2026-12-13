// Electric Midnight developer configuration.
// User-editable data (shortcuts/tools/preferences) lives in chrome.storage.

const DASHBOARD = {
  search: {
    confluence: {
      url: "",
    },
    bookmarks: "chrome://bookmarks/?q=",
    gdrive: "https://drive.google.com/drive/search?q=",
    ai: "https://claude.ai/new?q=",
    web: "https://google.com/search?q=",
  },

  widget: {
    weatherApiKey: "",
    cityID: "",
  },

  commands: [
    { id: "dashboard", name: "Search dashboard" },
    { id: "confluence", name: "Search Confluence" },
    { id: "bookmarks", name: "Search Bookmarks" },
    { id: "gdrive", name: "Search Google Drive" },
    { id: "ai", name: "Search via AI (Claude)" },
    { id: "web", name: "Search in the web (Google)" },
    { id: "customize", name: "Customize dashboard" },
  ],
};
