const toggle = document.getElementById("theme-toggle");

chrome.storage.local.get("darkMode", ({ darkMode }) => {
  toggle.checked = darkMode ?? true;
  applyTheme(toggle.checked);
});

toggle.addEventListener("change", () => {
  const darkMode = toggle.checked;

  chrome.storage.local.set({ darkMode });
  applyTheme(darkMode);
});

function applyTheme(darkMode) {
  document.documentElement.dataset.theme = darkMode ? "night" : "day";
}
