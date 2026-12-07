async function loadUserData() {
  const stored = await chrome.storage.local.get({
    confluence: null,
    shortcuts: null,
    apps: null,
  });

  state.confluence = stored.confluence ?? DASHBOARD.defaults.confluence;
  state.shortcuts = stored.shortcuts ?? DASHBOARD.defaults.shortcuts;
  state.apps = stored.apps ?? DASHBOARD.defaults.apps;

  if (
    stored.confluence === null ||
    stored.shortcuts === null ||
    stored.apps === null
  ) {
    await chrome.storage.local.set({
      confluence: state.confluence,
      shortcuts: state.shortcuts,
      apps: state.apps,
    });
  }
}
