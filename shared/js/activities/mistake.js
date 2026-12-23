/* parts: lines of work, one is wrong. Tap it, then choose the fix. */
Engine.types.mistake = (q, area, api) => {
  let part = null, fix = null, locked = false;
  area.innerHTML = `<p class="muted">Tap the line that is wrong.</p><div class="lines">${q.parts.map((t, i) => `<button type="button" class="line" aria-pressed="false" data-i="${i}"><span>${i + 1}</span>${UI.esc(t)}</button>`).join("")}</div>
    <div class="fixes" hidden><h3>What should it say?</h3><div class="options" role="radiogroup">${q.fixes.map((t) => `<button type="button" class="option" role="radio" aria-checked="false">${UI.esc(t)}</button>`).join("")}</div></div>`;
  const lines = [...area.querySelectorAll(".line")], box = area.querySelector(".fixes"), fixes = [...box.querySelectorAll(".option")];
  const paint = () => {
    lines.forEach((l, i) => l.setAttribute("aria-pressed", i === part));
    fixes.forEach((f, i) => f.setAttribute("aria-checked", i === fix));
    box.hidden = part === null;
    box.querySelector(".options").classList.toggle("has-pick", fix !== null);
  };
  const unmark = () => [...lines, ...fixes].forEach((e) => e.classList.remove("right", "wrong"));
  lines.forEach((l, i) => l.addEventListener("click", () => { part = i; unmark(); paint(); api.changed(); }));
  fixes.forEach((f, i) => f.addEventListener("click", () => { fix = i; unmark(); paint(); api.changed(); }));
  return {
    filled: () => part !== null && fix !== null,
    check: () => part === q.wrong && fix === q.fix,
    lock(on) { locked = on; [...lines, ...fixes].forEach((e) => (e.disabled = on)); },
    mark() { lines[part].classList.add(part === q.wrong ? "right" : "wrong"); fixes[fix].classList.add(part === q.wrong && fix === q.fix ? "right" : "wrong"); },
    retry() { this.lock(false); if (part !== q.wrong) part = null; fix = null; unmark(); paint(); },
    reset() { this.lock(false); part = fix = null; unmark(); lines.forEach((l) => l.classList.remove("out")); paint(); },
    reveal() { part = q.wrong; fix = q.fix; unmark(); paint(); this.lock(true); this.mark(); },
    hint() {
      lines.filter((l, i) => i !== q.wrong && i !== part).slice(0, Math.ceil((lines.length - 1) / 2)).forEach((l) => { l.classList.add("out"); if (!locked) l.disabled = true; });
      return q.hint;
    },
  };
};
