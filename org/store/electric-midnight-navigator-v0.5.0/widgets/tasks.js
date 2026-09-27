import { marked } from "./lib/marked.esm.js";

export async function loadMarkdown(path) {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`Could not load ${path}`);
  }

  const markdown = await response.text();
  return marked.parse(markdown);
}
