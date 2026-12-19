# Electric Midnight Navigator ⚡

**Your workflow. One place.**

Electric Midnight Navigator is a lightweight browser extension that turns your new tab into a customizable workspace and gives you quick access to the tools, websites and resources you use every day.

![Screenshot new tab](preview.jpg)

Use it as a compact popup launcher or as your browser's New Tab page. Keep your shortcuts, apps and search tools together in one clean dashboard.

## ✨ Features

### Dashboard & Quick Launcher

- Customizable dashboard with shortcuts and app links
- Quick launcher accessible from the browser toolbar
- New Tab page replacement
- Automatic website favicons
- Searchable shortcuts and apps

### Unified Search

Switch between different search targets without leaving your dashboard:

- **Dashboard** – Find your configured shortcuts and apps
- **Confluence** – Search your Confluence workspace
- **Bookmarks** – Search your browser bookmarks
- **Google Drive** – Search your Drive content
- **AI Prompt** - Creates a prompt that is passed to Claude AI
- **Web** – Search the web with Google

### Command Palette

Quickly switch between search modes and access dashboard actions.

Open the command palette with `Ctrl + K` and select the command you need. Each command has also its shortcut.

Search mode aliases are also available - just type the following in the searchbar:

| Alias | Action              |
| ----- | ------------------- |
| `!d`  | Dashboard           |
| `!b`  | Bookmarks           |
| `!c`  | Confluence          |
| `!g`  | Google Drive        |
| `!a`  | Prompt to Claude.ai |
| `!w`  | Web search          |

### Customization

![Screenshot options](prev_options.jpg)

Manage your personal workspace through the Options page:

- Add, edit and remove shortcuts
- Add, edit and remove apps
- Reorder entries with drag and drop
- Configure your Confluence search URL
- Reset shortcuts and apps to their defaults

Your personal settings are stored locally in the browser using Chrome Storage.

### 🌤️ Weather Widget Setup

The weather widget uses the OpenWeatherMap API.

To enable it:

1. Create a free account at [OpenWeatherMap](https://openweathermap.org/api).
2. Generate an API key.
3. Open Electric Midnight Navigator → Options.
4. Enter your API key in the Weather Configuration section.
5. Save your settings.

The API key is stored locally in your browser using Chrome Storage.

**Note:** Each user must provide their own API key. API usage is subject to OpenWeatherMap's pricing and usage limits.

---

## 🚀 Installation

Electric Midnight Navigator can currently be installed as an unpacked browser extension.

1. Clone the repository:

   ```bash
   git clone https://github.com/splixx05/electric-midnight-navigator.git
   ```

2. Open your browser's extension management page:

   `chrome://extensions/`

3. Enable **Developer mode**.

4. Select **Load unpacked**.

5. Choose the `electric-midnight-navigator` project directory.

That's it! Electric Midnight Navigator is ready to use.

## 🧭 Usage

**Quick Launcher**

Click the Electric Midnight Navigator icon in your browser toolbar to open the popup launcher.

**New Tab Dashboard**

Open a new browser tab to access your full dashboard.

**Customize**

Open the Options page using the dashboard's settings control to configure your shortcuts, apps and Confluence URL.

## ⚙️ Requirements

- Google Chrome or a compatible Chromium-based browser
- Manifest V3 extension support
- Developer mode for manual installation
- An OpenWeatherMap API key for the weather widget

Some browser-specific features may behave differently depending on the browser.

## 🔐 Permissions & Privacy

Electric Midnight Navigator uses browser permissions to provide its functionality.

- `tabs` – Open websites and manage browser tabs
- `storage` – Store personal shortcuts, apps and settings
- `bookmarks` – Search browser bookmarks
- `favicon` – Display website favicons
- `management` – Access browser extension management features

Personal configuration is stored locally in the browser.

External services are only contacted when their corresponding features are used, such as web searches or weather data retrieval.

---

## Export local storage from extension (backup)

Open the extension popup, click on the options and open a dev console via "inspect".
Switch to the tab "Console", paste this code and hit enter:

```js
chrome.storage.local.get(null, (data) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "extension-backup.json";
  a.click();
  URL.revokeObjectURL(url);
});
```

This will downlaod a backup as json to ~/Downloads/ (unix) or C:\Users\<YourUsername>\Downloads (windows).

## Import backup to local storage

Open the extension popup, click on the options and open a dev console via "inspect".
Switch to the tab "Console", paste this code (don't forget to prefill the json data) and hit enter:

```js
const backupData = /* put the content of json here */;

chrome.storage.local.set(backupData, () => {
  console.log("Import in chrome.storage.local abgeschlossen!");
});
```

After import close the dev console, close the popup and reload the site.

---

## 📃 License

This project is released under the **MIT License**.

Feel free to use, fork, modify and share it.

See [LICENSE](LICENSE) for details.

## ❌ Uninstallation

1. Open `chrome://extensions/`.
2. Find **Electric Midnight Navigator**.
3. Select **Remove**.
4. Confirm the removal.

You can also delete the cloned repository from your computer.

---

Made with ⚡ by **r!cky**
