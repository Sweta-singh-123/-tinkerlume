Engine.types.truefalse = (q, area, api) => {
  let pick = null, locked = false;
  area.innerHTML = `<div class="swipe" tabindex="-1"><span class="stamp yes">True</span><span class="stamp no">False</span><p>${UI.esc(q.statement)}</p><small class="muted">Swipe right for true, left for false</small></div>
    <div class="options two" role="radiogroup" aria-label="Your answer"><button type="button" class="option" role="radio" aria-checked="false" data-v="true">✓ True</button><button type="button" class="option" role="radio" aria-checked="false" data-v="false">✕ False</button></div>`;
  const card = area.querySelector(".swipe"), group = area.querySelector(".options"), opts = [...group.children];
  const button = (v) => opts[v ? 0 : 1];
  const paint = () => {
    group.classList.toggle("has-pick", pick !== null);
    opts.forEach((o) => o.setAttribute("aria-checked", String(pick) === o.dataset.v));
    card.dataset.pick = pick === null ? "" : pick;
  };
  const choose = (v) => { if (locked) return; pick = v; paint(); api.changed(); };
  const clear = () => { pick = null; opts.forEach((o) => o.classList.remove("right", "wrong")); card.classList.remove("right", "wrong"); paint(); };
  opts.forEach((o) => o.addEventListener("click", () => choose(o.dataset.v === "true")));
  let sx = null;
  card.style.touchAction = "pan-y";
  card.addEventListener("pointerdown", (e) => { if (!locked) { sx = e.clientX; card.setPointerCapture(e.pointerId); card.classList.add("dragging"); } });
  card.addEventListener("pointermove", (e) => { if (sx !== null) card.style.transform = `translateX(${e.clientX - sx}px) rotate(${(e.clientX - sx) / 18}deg)`; });
  const up = (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null; card.classList.remove("dragging"); card.style.transform = "";
    if (Math.abs(dx) > 70) choose(dx > 0);
  };
  card.addEventListener("pointerup", up);
  card.addEventListener("pointercancel", up);
  return {
    filled: () => pick !== null,
    check: () => pick === q.answer,
    lock(on) { locked = on; opts.forEach((o) => (o.disabled = on)); },
    mark(ok) { button(pick).classList.add(ok ? "right" : "wrong"); card.classList.add(ok ? "right" : "wrong"); },
    retry() { this.reset(); },
    reset() { clear(); this.lock(false); },
    reveal() { clear(); pick = q.answer; paint(); this.lock(true); button(q.answer).classList.add("right"); card.classList.add("right"); },
    hint: () => q.hint,
  };
};
