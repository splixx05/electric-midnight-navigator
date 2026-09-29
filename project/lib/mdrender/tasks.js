import { loadMarkdown } from "../lib/markdown.js";

export async function initMarkdownWidget() {
  const container = document.querySelector("#content");

  if (!container) {
    return;
  }

  try {
    const html = await loadMarkdown("../lib/tasks.md");
    container.innerHTML = html;
  } catch (error) {
    console.error("Failed to load markdown:", error);
    container.textContent = "Could not load notes.";
  }
}
