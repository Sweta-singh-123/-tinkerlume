/* text uses ___ for each blank. Give `bank` for word tiles, or leave it out to type. */
Engine.types.blank = (q, area, api) => {
  let locked = false;
  const typed = !q.bank;
  const parts = q.text.split("___");
  area.innerHTML = `<p class="sentence${q.mono ? " mono" : ""}">${parts.map((t, i) => UI.esc(t) + (i < parts.length - 1 ? (typed ? `<input class="blank" data-k="${i}" aria-label="Blank ${i + 1}" autocomplete="off" size="8">` : `<button type="button" class="blank" data-drop="${i}" aria-label="Blank ${i + 1}, empty"></button>`) : "")).join("")}</p><div class="bank"></div>`;
  const blanks = [...area.querySelectorAll(".blank")], bank = area.querySelector(".bank");
  const val = (b) => (typed ? b.value.trim() : b.textContent);
  const tiles = (q.bank || []).map((word) => {
    const t = document.createElement("button");
    t.type = "button"; t.className = "chip"; t.textContent = word;
    Engine.draggable(t, { disabled: () => locked, onTap: () => fill(blanks.find((b) => !b.textContent), t), onDrop: (d) => fill(blanks[+d.dataset.drop], t) });
    bank.appendChild(t);
    return t;
  });
  function set(b, tile) {
    if (b.tile) b.tile.hidden = false;
    b.tile = tile || null; b.textContent = tile ? tile.textContent : "";
    if (tile) tile.hidden = true;
    b.setAttribute("aria-label", `Blank ${blanks.indexOf(b) + 1}, ${tile ? tile.textContent : "empty"}`);
    b.classList.remove("right", "wrong");
    api.changed();
  }
  const fill = (b, tile) => b && set(b, tile);
  blanks.forEach((b) => {
    if (typed) b.addEventListener("input", () => { b.classList.remove("right", "wrong"); api.changed(); });
    else b.addEventListener("click", () => { if (!locked) set(b, null); });
  });
  const good = (b, i) => val(b).toLowerCase() === q.answers[i].toLowerCase();
  const empty = (b) => { if (typed) { b.value = ""; b.classList.remove("right", "wrong"); } else set(b, null); };
  return {
    filled: () => blanks.every(val),
    check: () => blanks.every(good),
    lock(on) { locked = on; [...blanks, ...tiles].forEach((e) => (e.disabled = on)); },
    mark() { blanks.forEach((b, i) => b.classList.add(good(b, i) ? "right" : "wrong")); },
    retry() { this.lock(false); blanks.forEach((b, i) => { if (!good(b, i)) empty(b); }); api.changed(); },
    reset() { this.lock(false); blanks.forEach(empty); api.changed(); },
    reveal() {
      blanks.forEach(empty);
      blanks.forEach((b, i) => { if (typed) b.value = q.answers[i]; else set(b, tiles.find((t) => !t.hidden && t.textContent === q.answers[i])); });
      this.lock(true); this.mark();
    },
    hint() {
      const i = blanks.findIndex((b, k) => !good(b, k));
      return i < 0 ? "That reads well. Press Check." : `Blank ${i + 1} starts with “${q.answers[i][0]}”.`;
    },
  };
};
