Engine.types.match = (q, area, api) => {
  let locked = false, held = null;
  const links = new Map(); // left index -> right index (same index = correct)
  const order = Engine.shuffle(q.pairs.length);
  area.innerHTML = `<p class="muted">Tap an item on the left, then its partner on the right.</p><div class="match"><svg aria-hidden="true"></svg>
    <div>${q.pairs.map((p, i) => `<button type="button" class="chip" data-l="${i}">${UI.esc(p.left)}</button>`).join("")}</div>
    <div>${order.map((i) => `<button type="button" class="chip" data-r="${i}">${UI.esc(p(i))}</button>`).join("")}</div></div>`;
  function p(i) { return q.pairs[i].right; }
  const box = area.querySelector(".match"), svg = box.querySelector("svg");
  const L = (i) => box.querySelector(`[data-l="${i}"]`), R = (i) => box.querySelector(`[data-r="${i}"]`);
  const chips = [...box.querySelectorAll(".chip")];
  function draw(result) {
    if (!box.isConnected) return;
    const base = box.getBoundingClientRect();
    chips.forEach((c) => c.classList.remove("linked", "right", "wrong"));
    svg.innerHTML = [...links].map(([l, r]) => {
      const a = L(l).getBoundingClientRect(), b = R(r).getBoundingClientRect();
      const x1 = a.right - base.left, y1 = a.top + a.height / 2 - base.top, x2 = b.left - base.left, y2 = b.top + b.height / 2 - base.top, m = (x1 + x2) / 2;
      const cls = result ? (l === r ? "right" : "wrong") : "linked";
      L(l).classList.add(cls); R(r).classList.add(cls);
      return `<path class="${cls}" pathLength="1" d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}"/>`;
    }).join("");
  }
  const hold = (i) => { held = i; chips.forEach((c) => c.classList.toggle("held", c.dataset.l !== undefined && +c.dataset.l === i)); };
  chips.forEach((c) => c.addEventListener("click", () => {
    if (locked) return;
    if (c.dataset.l !== undefined) {
      const i = +c.dataset.l;
      links.delete(i); hold(held === i ? null : i);
    } else if (held !== null) {
      const r = +c.dataset.r;
      for (const [l, v] of links) if (v === r) links.delete(l);
      links.set(held, r); hold(null);
    }
    draw(); api.changed();
  }));
  const onResize = () => (box.isConnected ? draw() : removeEventListener("resize", onResize));
  addEventListener("resize", onResize);
  return {
    filled: () => links.size === q.pairs.length,
    check: () => [...links].every(([l, r]) => l === r),
    lock(on) { locked = on; chips.forEach((c) => (c.disabled = on)); },
    mark() { draw(true); },
    retry() { this.lock(false); for (const [l, r] of [...links]) if (l !== r) links.delete(l); draw(); },
    reset() { this.lock(false); links.clear(); hold(null); draw(); },
    reveal() { q.pairs.forEach((_, i) => links.set(i, i)); this.lock(true); draw(true); },
    hint() {
      const i = q.pairs.findIndex((_, k) => links.get(k) !== k);
      if (i < 0) return "Those lines look good. Press Check.";
      return `“${q.pairs[i].left}” goes with “${q.pairs[i].right}”.`;
    },
  };
};
