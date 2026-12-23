/* Applies the saved colour theme and shows the theme switcher. */
(function () {
  const themes = [["sunset", "", "Violet"], ["ocean", "", "Teal"], ["berry", "", "Coral"]];
  const root = document.documentElement;
  const read = () => { try { return localStorage.getItem("ilt:theme"); } catch { return null; } };
  const apply = (id) => {
    if (id === "sunset") delete root.dataset.theme; else root.dataset.theme = id;
    document.querySelectorAll(".themes button[data-t]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.t === id));
  };
  addEventListener("DOMContentLoaded", () => {
    if (window.self !== window.top || document.querySelector(".topbar, .flow-top")) return; // keep lessons uncluttered
    const box = document.createElement("div");
    box.className = "themes"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Colour theme");
    box.innerHTML = themes.map(([id, icon, name]) => `<button type="button" data-t="${id}" title="${name}" aria-label="${name} theme">${icon}</button>`).join("");
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      try { localStorage.setItem("ilt:theme", b.dataset.t); } catch { /* not saved */ }
      apply(b.dataset.t);
    });
    document.body.appendChild(box);
    apply(read() || "sunset");
  });
  apply(read() || "sunset");
})();
