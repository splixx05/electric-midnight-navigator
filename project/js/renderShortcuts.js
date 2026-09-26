function renderShortcuts() {
  $("#shortcuts").innerHTML = state.shortcuts.length
    ? state.shortcuts
        .map((link) => {
          const url = safeUrl(link.url);
          return `
              <a class="shortcut card" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
                <span class="shortcut-icon">
                  <img src="${getTargetIcon(url)}" alt="" loading="lazy" > </span>
                <span>${escapeHtml(link.name)}</span>
              </a>
            `;
        })
        .join("")
    : `<div class="empty">No shortcuts yet. Click Customize to add one.</div>`;
}
