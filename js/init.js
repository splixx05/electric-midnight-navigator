(async function init() {
  await loadUserData();

  if (typeof renderApps === "function") {
    renderApps();
  }

  if (typeof renderShortcuts === "function") {
    renderShortcuts();
  }
})();
