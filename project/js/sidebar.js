const sidebar = $("#sidebar");
const sidebarToggle = $("#sidebar-toggle");

function setSidebar(open) {
  sidebar.classList.toggle("expanded", open);
  sidebar.classList.toggle("collapsed", !open);
  sidebarToggle.setAttribute("aria-expanded", String(open));
  sidebarToggle.setAttribute(
    "aria-label",
    open ? "Close shortcuts and apps" : "Open shortcuts and apps",
  );
}

sidebarToggle.addEventListener("click", () => {
  setSidebar(!sidebar.classList.contains("expanded"));
});

document.querySelectorAll(".sidebar-head").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.dataset.target);
    const open = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!open));
    panel.classList.toggle("collapsed", open);

    const chevron = button.querySelector(".sidebar-chevron");
    if (chevron) chevron.textContent = open ? "⌄" : "⌃";
  });
});

// Close the expanded rail with Escape, but don't interfere with the command palette.
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sidebar.classList.contains("expanded")) {
    setSidebar(false);
  }
});
