Engine.types.dragdrop = (q, area, api) => {
  let locked = false, held = null;
  area.innerHTML = `<p class="muted">Drag each item into a group, or tap an item and then a group.</p>
    <div class="bank" data-drop="bank"></div>
    <div class="zones">${q.zones.map((z) => `<div class="zone" data-drop="${z.id}"><button type="button" class="zone-head">${UI.esc(z.label)}<span class="count">0</span></button><div class="zone-items"></div><div class="meter"><i></i></div></div>`).join("")}</div>`;
  const bank = area.querySelector(".bank"), zones = [...area.querySelectorAll(".zone")];
  const chips = q.items.map((item) => {
    const chip = document.createElement("button");
    chip.type = "button"; chip.className = "chip"; chip.textContent = item.label; chip.dataset.zone = item.zone;
    Engine.draggable(chip, {
      disabled: () => locked,
      onTap: () => {
        if (chip.parentElement !== bank) return place(chip, "bank");
        held = held === chip ? null : chip;
        chips.forEach((c) => c.classList.toggle("held", c === held));
      },
      onDrop: (t) => place(chip, t.dataset.drop),
    });
    return chip;
  });
  function place(chip, id) {
    const zone = zones.find((z) => z.dataset.drop === id);
    (zone ? zone.querySelector(".zone-items") : bank).appendChild(chip);
    held = null; chips.forEach((c) => c.classList.remove("held", "right", "wrong", "glow"));
    zones.forEach((z) => {
      const n = z.querySelector(".zone-items").children.length;
      z.querySelector(".count").textContent = n;
      z.querySelector(".meter i").style.width = `${(n / chips.length) * 100}%`;
    });
    api.changed();
  }
  zones.forEach((z) => z.addEventListener("click", () => { if (held && !locked) place(held, z.dataset.drop); }));
  Engine.shuffle(chips.length).forEach((i) => bank.appendChild(chips[i]));
  const zoneOf = (c) => c.closest(".zone")?.dataset.drop;
  return {
    filled: () => !bank.children.length,
    check: () => chips.every((c) => zoneOf(c) === c.dataset.zone),
    lock(on) { locked = on; chips.forEach((c) => (c.disabled = on)); },
    mark() { chips.forEach((c) => c.classList.add(zoneOf(c) === c.dataset.zone ? "right" : "wrong")); },
    retry() { this.lock(false); chips.filter((c) => zoneOf(c) !== c.dataset.zone).forEach((c) => place(c, "bank")); },
    reset() { this.lock(false); Engine.shuffle(chips.length).forEach((i) => place(chips[i], "bank")); },
    reveal() { chips.forEach((c) => place(c, c.dataset.zone)); this.lock(true); this.mark(); },
    hint() {
      const c = chips.find((x) => zoneOf(x) !== x.dataset.zone);
      if (!c) return "Everything looks in place. Press Check.";
      c.classList.add("glow");
      return `Think about “${c.textContent}”. It belongs in “${q.zones.find((z) => z.id === c.dataset.zone).label}”.`;
    },
  };
};
