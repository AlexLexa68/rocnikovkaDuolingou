const score = (() => {
  const KEY = "eduScore";
  let value = 0;

  function load() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved !== null && Number.isFinite(Number(saved))) value = Number(saved);
    } catch {
    }
  }

  function show() {
    const label =
      document.getElementById("score") ||
      document.querySelector(".userStats .statItem span");
    if (label) label.textContent = value.toLocaleString("cs-CZ");
  }

  function refresh() {
    load();
    show();
  }

  function add(points) {
    value = Math.max(0, value + points);
    show();
    try {
      localStorage.setItem(KEY, value);
    } catch {}
  }

  refresh();
  document.addEventListener("DOMContentLoaded", refresh);
  window.addEventListener("pageshow", refresh);
  window.addEventListener("storage", refresh);

  return { add };
})();
