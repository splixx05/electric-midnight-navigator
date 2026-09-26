fetch("../lib/tasks.md")
  .then((response) => response.text())
  .then((markdown) => {
    document.getElementById("content").textContent = markdown;
  });
