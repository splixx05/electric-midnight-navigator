function renderWidget(id, items, calendar = false) {
  $(id).innerHTML = items
    .map((item) =>
      calendar
        ? `
    <div class="widget-row">
      <span class="event-time">${escapeHtml(item.time)}</span>
      <span><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.meta)}</small></span>
    </div>`
        : `
    <div class="widget-row">
      <span class="status-dot"></span>
      <span><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.meta)}</small></span>
    </div>`,
    )
    .join("");
}
