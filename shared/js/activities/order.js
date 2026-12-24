/* items are listed in the correct order; the learner sees them mixed up. */
Engine.types.order = (q, area, api) => {
  let locked = false;
  area.innerHTML = `<p class="muted">Drag the rows, or use the arrows.</p><ol class="order"></ol>`;
  const list = area.querySelector("ol");
  const rows = q.items.map((text, i) => {
    const li = document.createElement("li");
    li.className = "row"; li.dataset.i = i;
    li.innerHTML = `<span class="grip" aria-hidden="true">⠿</span><span class="text">${UI.esc(text)}</span><button type="button" aria-label="Move ${UI.esc(text)} up">▲</button><button type="button" aria-label="Move ${UI.esc(text)} down">▼</button>`;
    const [up, down] = li.querySelectorAll("button");
    up.addEventListener("click", () => { if (li.previousElementSibling) list.insertBefore(li, li.previousElementSibling); up.focus(); clean(); });
    down.addEventListener("click", () => { if (li.nextElementSibling) list.insertBefore(li.nextElementSibling, li); down.focus(); clean(); });
    li.style.touchAction = "none";
    let dragging = false;
    li.addEventListener("pointerdown", (e) => { if (locked || e.button || e.target.closest("button")) return; dragging = true; li.setPointerCapture(e.pointerId); li.classList.add("dragging"); });
    li.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const after = [...list.children].filter((r) => r !== li).find((r) => { const b = r.getBoundingClientRect(); return e.clientY < b.top + b.height / 2; });
      if (after !== li.nextElementSibling) {
        // moving a captured element drops pointer capture, so move the neighbours around it instead
        const others = [...list.children].filter((r) => r !== li);
        const at = after ? others.indexOf(after) : others.length;
        others.slice(0, at).forEach((r) => list.insertBefore(r, li));
        others.slice(at).reverse().forEach((r) => list.insertBefore(r, li.nextSibling));
        clean();
      }
    });
    const stop = () => { dragging = false; li.classList.remove("dragging"); };
    li.addEventListener("pointerup", stop);
    li.addEventListener("pointercancel", stop);
    return li;
  });
  const clean = () => { rows.forEach((r) => r.classList.remove("right", "wrong", "glow")); api.changed(); };
  Engine.shuffle(rows.length).forEach((i) => list.appendChild(rows[i]));
  const current = () => [...list.children];
  const good = (r, k) => q.items[+r.dataset.i] === q.items[k]; // identical lines can swap places
  return {
    filled: () => true,
    check: () => current().every(good),
    lock(on) { locked = on; list.classList.toggle("locked", on); list.querySelectorAll("button").forEach((b) => (b.disabled = on)); },
    async play() { // run the learner's order step by step before judging it
      for (const r of current()) { r.classList.add("playing"); await Engine.wait(450); r.classList.remove("playing"); }
    },
    mark() { current().forEach((r, k) => r.classList.add(good(r, k) ? "right" : "wrong")); },
    retry() { this.lock(false); clean(); },
    reset() { this.lock(false); Engine.shuffle(rows.length).forEach((i) => list.appendChild(rows[i])); clean(); },
    reveal() { rows.forEach((r) => list.appendChild(r)); clean(); this.lock(true); this.mark(); },
    hint() {
      const k = current().findIndex((r, i) => !good(r, i));
      if (k < 0) return "That order looks right. Press Check.";
      rows[k].classList.add("glow");
      return `Position ${k + 1} should be “${q.items[k]}”.`;
    },
  };
};
