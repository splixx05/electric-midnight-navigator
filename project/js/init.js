(async function init() {
  await loadUserData();

  if (typeof renderApps === "function") {
    renderApps();
  }

  if (typeof renderShortcuts === "function") {
    renderShortcuts();
  }

  if (typeof renderWidget === "function") {
    renderWidget("#jira-notifications", DASHBOARD.widgets.jiraNotifications);
    renderWidget("#jira-overdue", DASHBOARD.widgets.jiraOverdue);
  }
})();
