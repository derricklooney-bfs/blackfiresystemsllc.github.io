"use strict";
(() => {
  const root = document.querySelector(".demo-shell");
  if (!root) return;
  const navButtons = Array.from(root.querySelectorAll(".demo-nav button[data-panel]"));
  const panels = Array.from(root.querySelectorAll(".demo-panel"));
  const panelIds = new Set(panels.map(panel => panel.id.slice("panel-".length)));
  function activate(key, focusPanel = false) {
    if (!panelIds.has(key)) return false;
    navButtons.forEach(button => {
      const selected = button.dataset.panel === key;
      button.setAttribute("aria-pressed", String(selected));
      button.setAttribute("aria-controls", "panel-" + button.dataset.panel);
    });
    panels.forEach(panel => {
      panel.hidden = panel.id !== "panel-" + key;
    });
    if (focusPanel) {
      const title = document.querySelector("#panel-" + key + " h3");
      if (title) {
        title.setAttribute("tabindex", "-1");
        title.focus({ preventScroll: true });
        if (title.getBoundingClientRect().top < 90) title.scrollIntoView({ block: "start", behavior: "auto" });
      }
    }
    return true;
  }
  const initial = location.hash.startsWith("#panel-") ? location.hash.slice("#panel-".length) : "command";
  if (!activate(initial)) activate("command");
  document.body.classList.add("demo-ready");

  root.addEventListener("click", event => {
    const control = event.target.closest("button[data-panel]");
    if (control) activate(control.dataset.panel, !navButtons.includes(control));
  });

  document.querySelectorAll("[data-show-workspace]").forEach(link => {
    link.addEventListener("click", event => {
      if (!activate(link.dataset.showWorkspace)) return;
      event.preventDefault();
      document.getElementById("demo").scrollIntoView({ block: "start" });
      history.replaceState(null, "", "#demo");
      const button = navButtons.find(button => button.dataset.panel === link.dataset.showWorkspace);
      if (button) button.focus({ preventScroll: true });
    });
  });

  window.addEventListener("hashchange", () => {
    if (location.hash.startsWith("#panel-")) activate(location.hash.slice("#panel-".length));
  });
})();
