// ?example=<id> on the guide: open that file in the editor, as the server-rendered
// guide would have. A classic script, placed before the note boots, so a kept
// note still wins over the example the way it does on the server-rendered page.
// The files come from static/examples.js, which the export writes.
(function openExample() {
  const id = new URLSearchParams(location.search).get("example");
  const item = window.questExamples?.find((example) => example.id === id);
  if (!item) return;
  const form = document.querySelector("form[data-file]");
  if (!form) return;
  form.querySelector("textarea").value = item.script;
  form.querySelector('input[name="filename"]').value = item.file;
  const name = form.querySelector("[data-file-name]");
  if (name) name.textContent = item.file;
  for (const tab of document.querySelectorAll("[data-example]")) {
    if (tab.dataset.example === id) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  }
})();
