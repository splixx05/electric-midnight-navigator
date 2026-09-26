function renderApps() {
  $("#apps").innerHTML = state.apps.length
    ? state.apps
        .map((app) => {
          const url = safeUrl(app.url);
          return `
            <a class="app" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
              <span class="app-icon"> <img src="${getTargetIcon(url)}" alt="" loading="lazy"> </span>
            </a>
          `;
        })
        .join("")
    : `<div class="empty">No apps configured.</div>`;
}
