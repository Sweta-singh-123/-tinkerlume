Engine.types.choice = (q, area, api) => {
  let pick = null, locked = false;
  area.innerHTML = `<div class="options invite" role="radiogroup" aria-labelledby="prompt">${q.options.map((o, i) => `<button type="button" class="option" role="radio" aria-checked="false" data-i="${i}">${(window.Shapes || {})[o.shape] || ""}${UI.esc(o.label)}</button>`).join("")}</div>`;
  const group = area.firstElementChild, opts = [...group.children];
  const paint = () => {
    group.classList.toggle("has-pick", pick !== null);
    opts.forEach((o, i) => o.setAttribute("aria-checked", i === pick));
  };
  const clear = () => { pick = null; opts.forEach((o) => o.classList.remove("right", "wrong", "weigh")); paint(); };
  opts.forEach((o, i) => o.addEventListener("click", () => { pick = i; paint(); api.changed(); }));
  return {
    filled: () => pick !== null,
    check: () => pick === q.answer,
    lock(on) { locked = on; group.classList.remove("invite"); opts.forEach((o) => (o.disabled = on || o.classList.contains("out"))); if (on && pick !== null) opts[pick].classList.add("weigh"); },
    mark(ok) { opts[pick].classList.remove("weigh"); opts[pick].classList.add(ok ? "right" : "wrong"); },
    retry() { const bad = pick; clear(); this.lock(false); opts[bad].classList.add("out"); opts[bad].disabled = true; },
    reset() { opts.forEach((o) => o.classList.remove("out")); clear(); this.lock(false); },
    reveal() { clear(); this.lock(true); opts[q.answer].classList.add("right"); },
    hint() {
      const wrong = opts.find((o, i) => i !== q.answer && i !== pick && !o.classList.contains("out"));
      if (wrong && !locked) { wrong.classList.add("out"); wrong.disabled = true; }
      return q.hint;
    },
  };
};
