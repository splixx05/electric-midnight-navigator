async function loadUserData() {
  const stored = await chrome.storage.local.get({
    shortcuts: null,
    apps: null,
  });

  state.shortcuts = stored.shortcuts ?? DASHBOARD.defaults.shortcuts;
  state.apps = stored.apps ?? DASHBOARD.defaults.apps;

  if (stored.shortcuts === null || stored.apps === null) {
    await chrome.storage.local.set({
      shortcuts: state.shortcuts,
      apps: state.apps,
    });
  }
}
