function getEventStatus(event, now = new Date()) {
  const start = new Date(event.start);
  const end = new Date(event.end);
  if (end <= now) return "past";
  if (start <= now && now < end) return "current";
  return "future";
}

function formatEventTime(value) {
  return new Date(value).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function parseICSDate(value) {
  const raw = value.trim().replace(/^.*:/, "");
  if (/^\d{8}$/.test(raw))
    return new Date(
      Number(raw.slice(0, 4)),
      Number(raw.slice(4, 6)) - 1,
      Number(raw.slice(6, 8)),
    );
  if (/^\d{8}T\d{6}Z$/.test(raw))
    return new Date(
      Date.UTC(
        Number(raw.slice(0, 4)),
        Number(raw.slice(4, 6)) - 1,
        Number(raw.slice(6, 8)),
        Number(raw.slice(9, 11)),
        Number(raw.slice(11, 13)),
        Number(raw.slice(13, 15)),
      ),
    );
  if (/^\d{8}T\d{6}$/.test(raw))
    return new Date(
      Number(raw.slice(0, 4)),
      Number(raw.slice(4, 6)) - 1,
      Number(raw.slice(6, 8)),
      Number(raw.slice(9, 11)),
      Number(raw.slice(11, 13)),
      Number(raw.slice(13, 15)),
    );
  return new Date(raw);
}

function parseICS(text) {
  const events = [];
  const unfolded = text.replace(/\r?\n[ \t]/g, "");
  for (const block of unfolded.split("BEGIN:VEVENT").slice(1)) {
    const get = (name) => {
      const match = block.match(
        new RegExp(`(?:^|\\n)${name}(?:;[^:]*)?:([^\\n]*)`),
      );
      return match
        ? match[1]
            .replace(/\\n/g, "\n")
            .replace(/\\,/g, ",")
            .replace(/\\;/g, ";")
            .replace(/\\\\/g, "\\")
            .trim()
        : "";
    };
    const start = parseICSDate(get("DTSTART"));
    const end = parseICSDate(get("DTEND"));
    if (!Number.isFinite(start.getTime())) continue;
    const safeEnd = Number.isFinite(end.getTime())
      ? end
      : new Date(start.getTime() + 1800000);
    const location = get("LOCATION");
    const notes = get("DESCRIPTION");
    const links = `${location}\n${notes}`;
    events.push({
      title: get("SUMMARY") || "Untitled event",
      start: start.toISOString(),
      end: safeEnd.toISOString(),
      calendar: get("X-WR-CALNAME"),
      location,
      notes,
      meetingLinks: {
        zoom: (links.match(/https?:\/\/[^\s<>"]*zoom\.us[^\s<>"]*/i) || [
          null,
        ])[0],
        meet: (links.match(/https?:\/\/meet\.google\.com\/[^\s<>"]+/i) || [
          null,
        ])[0],
        teams: (links.match(/https?:\/\/teams\.microsoft\.com\/[^\s<>"]+/i) || [
          null,
        ])[0],
      },
    });
  }
  return events;
}

// Use localStorage to persist cache across page reloads
const CACHE_KEY = "calendar_cache_data";
const CACHE_TIME_KEY = "calendar_cache_timestamp";
const CACHE_DURATION = 5 * 60 * 1000;

async function loadCalendarEvents() {
  const url = DASHBOARD.calendar?.icsUrl?.trim();
  if (!url) return null;

  const now = Date.now();
  const cachedData = localStorage.getItem(CACHE_KEY);
  const lastFetched = parseInt(localStorage.getItem(CACHE_TIME_KEY) || "0", 10);

  // Return persisted cache if still fresh
  if (cachedData && now - lastFetched < CACHE_DURATION) {
    return JSON.parse(cachedData);
  }

  try {
    const response = await fetch(url);

    if (response.status === 429) {
      console.warn("Rate limited by Google. Using persisted cache.");
      return cachedData ? JSON.parse(cachedData) : null;
    }

    if (!response.ok) throw new Error(`ICS request failed: ${response.status}`);

    const rawText = await response.text();
    const events = parseICS(rawText);

    // Persist to localStorage
    localStorage.setItem(CACHE_KEY, JSON.stringify(events));
    localStorage.setItem(CACHE_TIME_KEY, now.toString());

    return events;
  } catch (error) {
    console.error(error);
    return cachedData ? JSON.parse(cachedData) : null;
  }
}
function todaysEvents(events, now = new Date()) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return events
    .filter((e) => new Date(e.start) < end && new Date(e.end) > start)
    .sort((a, b) => new Date(a.start) - new Date(b.start))
    .map((e) => ({ ...e, status: getEventStatus(e, now) }));
}

function renderCalendar(events) {
  $("#calendar").innerHTML = events.length
    ? events
        .map(
          (event) => `
    <div class="widget-row event-${escapeHtml(event.status)}">
      <span class="event-time">${escapeHtml(formatEventTime(event.start))}</span>
      <span><b>${escapeHtml(event.title)}</b><small>${escapeHtml(event.location || event.calendar || "")}</small></span>
    </div>`,
        )
        .join("")
    : `<div class="empty">No meetings today.</div>`;
}

function renderWidget(id, items, calendar = false) {
  if (calendar) return renderCalendar(items);
  $(id).innerHTML = items
    .map(
      (item) => `
    <div class="widget-row"><span class="status-dot"></span>
      <span><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.meta)}</small></span>
    </div>`,
    )
    .join("");
}

(async function init() {
  try {
    const events = await loadCalendarEvents();
    renderCalendar(todaysEvents(events || DASHBOARD.widgets.calendar));
    $("#calendar")
      .closest(".widget")
      .querySelector(".widget-badge").textContent = events
      ? "ICS"
      : "Loading...";
  } catch (error) {
    console.warn("Calendar feed unavailable:", error);
    renderCalendar(todaysEvents(DASHBOARD.widgets.calendar));
  }
})();
