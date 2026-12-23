/* Watch code run. lines use ___ for a gap filled from `bank`; goal is what the screen should show.
   With `options` instead of gaps, the learner predicts the output. With `watch`, it only plays.
   Running is done by shared/js/java-mini.js. */
(function () {
  const escLines = (l) => l.split("___").map(UI.esc).join('<button type="button" class="blank" aria-label="Empty gap"></button>');
  const machine = (lines) => `<div class="machine"><pre class="program">${lines.map((l) => `<code>${escLines(l)}</code>`).join("")}</pre>
      <div class="side"><p class="label">Memory</p><div class="memory"></div><p class="label">Screen</p><div class="screen" aria-live="polite"></div></div></div>`;

  /* Plays a program inside a machine; resolves to its output, or null if it failed. */
  async function playback(area, lines) {
    const rows = [...area.querySelectorAll("code")], memory = area.querySelector(".memory"), screen = area.querySelector(".screen");
    const result = JavaMini.run(lines);
    const pace = Math.max(140, Math.min(620, 5200 / (result.steps.length || 1)));
    const seen = {};
    for (const s of result.steps) {
      if (!area.isConnected) break;
      rows.forEach((r) => r.classList.remove("running"));
      rows[s.line].classList.add("running");
      for (const name of Object.keys(seen)) if (!(name in s.vars)) { memory.querySelector(`[data-name="${name}"]`)?.remove(); delete seen[name]; }
      for (const [name, val] of Object.entries(s.vars)) {
        if (seen[name] === val) continue;
        seen[name] = val;
        let el = memory.querySelector(`[data-name="${name}"]`);
        if (!el) { el = document.createElement("div"); el.className = "var"; el.dataset.name = name; el.innerHTML = "<small></small><b></b>"; el.firstChild.textContent = name; memory.appendChild(el); }
        el.lastChild.textContent = val;
        el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
      }
      screen.textContent = s.out;
      await Engine.wait(pace);
      rows[s.line].classList.add("ran");
    }
    rows.forEach((r) => r.classList.remove("running"));
    if (result.error) { rows[result.errorLine]?.classList.add("broken"); screen.textContent = "Error: " + result.error; }
    return result.output;
  }
  const wipe = (area) => {
    area.querySelector(".memory").innerHTML = ""; area.querySelector(".screen").textContent = "";
    area.querySelectorAll("code").forEach((r) => r.classList.remove("running", "ran", "broken"));
  };

  Engine.types.run = (q, area, api) => {
    let locked = false, picked = null, output = null;
    const gaps = !q.options && !q.watch;
    area.innerHTML = machine(q.lines) + (q.watch ? "" : gaps ? `<p class="muted">Make the screen show <b class="goal">${UI.esc(q.goal)}</b></p><div class="bank"></div>` : `<p class="muted">What will appear on the screen?</p><div class="choices"></div>`);
    const rows = [...area.querySelectorAll("code")], slots = [...area.querySelectorAll(".program .blank")];
    slots.forEach((s, i) => (s.dataset.drop = i));
    function clear() {
      wipe(area); output = null;
      [...slots, ...area.querySelectorAll(".choices button")].forEach((e) => e.classList.remove("right", "wrong"));
    }
    function set(slot, tile) {
      if (locked || !slot) return;
      clear();
      if (slot.tile) slot.tile.hidden = false;
      slot.tile = tile; slot.textContent = tile ? tile.textContent : "";
      if (tile) tile.hidden = true;
      slot.setAttribute("aria-label", tile ? tile.textContent : "Empty gap");
      api.changed();
    }
    const tiles = (q.bank || []).map((word) => {
      const t = document.createElement("button");
      t.type = "button"; t.className = "chip"; t.textContent = word;
      Engine.draggable(t, { disabled: () => locked, onTap: () => set(slots.find((s) => !s.textContent), t), onDrop: (d) => set(slots[+d.dataset.drop], t) });
      area.querySelector(".bank").appendChild(t);
      return t;
    });
    slots.forEach((s) => s.addEventListener("click", () => set(s, null)));
    const choices = (q.options || []).map((label, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = label; b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        if (locked) return;
        clear(); picked = i; choices.forEach((c) => c.setAttribute("aria-pressed", c === b)); api.changed();
      });
      area.querySelector(".choices").appendChild(b);
      return b;
    });

    async function play() {
      clear();
      // read once: a gap's text is whatever tile sits in it
      output = await playback(area, rows.map((r) => r.textContent));
    }
    const right = () => output === q.goal;
    const good = () => (gaps ? right() : q.options[picked] === q.goal);

    return {
      filled: () => (gaps ? slots.every((s) => s.textContent) : picked !== null),
      check: good,
      play,
      lock(on) { locked = on; [...slots, ...tiles, ...choices].forEach((e) => (e.disabled = on)); },
      mark(ok) { (gaps ? slots : [choices[picked]]).forEach((e) => e && e.classList.add(ok ? "right" : "wrong")); },
      retry() { this.reset(); },
      reset() {
        this.lock(false); slots.forEach((s) => set(s, null));
        picked = null; choices.forEach((c) => c.setAttribute("aria-pressed", "false")); clear(); api.changed();
      },
      async reveal() {
        this.reset();
        if (gaps) q.answer.forEach((word, i) => set(slots[i], tiles.find((t) => !t.hidden && t.textContent === word)));
        else { picked = q.options.indexOf(q.goal); choices[picked].setAttribute("aria-pressed", "true"); }
        this.lock(true); await play(); this.mark(true);
      },
      hint: () => q.hint,
    };
  };

  /* Slide a number and see what the program does with it. lines use {n}. */
  Engine.types.slider = (q, area, api) => {
    let locked = false, output = null;
    area.innerHTML = machine(q.lines.map((l) => l.replace("{n}", "§"))) +
      `<p class="muted">Slide until the screen shows <b class="goal">${UI.esc(q.goal)}</b></p>
       <label class="slide"><span>${UI.esc(q.label)}</span><input type="range" min="${q.min}" max="${q.max}" value="${q.start}"><b></b></label>`;
    const rows = [...area.querySelectorAll("code")], input = area.querySelector("input"), shown = area.querySelector(".slide b");
    rows.forEach((r, i) => { if (q.lines[i].includes("{n}")) r.innerHTML = r.innerHTML.replace("§", '<mark class="knob"></mark>'); });
    const set = (v) => {
      input.value = v; shown.textContent = input.value; output = null; wipe(area);
      area.querySelectorAll(".knob").forEach((k) => (k.textContent = input.value));
      input.classList.remove("right", "wrong");
    };
    set(q.start);
    input.addEventListener("input", () => { set(input.value); api.changed(); });
    const play = async () => { wipe(area); output = await playback(area, q.lines.map((l) => l.replace("{n}", input.value))); };
    return {
      filled: () => true,
      check: () => output === q.goal,
      play,
      lock(on) { locked = on; input.disabled = on; },
      mark(ok) { area.querySelector(".slide").classList.toggle("right", ok); },
      retry() { this.lock(false); area.querySelector(".slide").classList.remove("right"); wipe(area); },
      reset() { this.lock(false); area.querySelector(".slide").classList.remove("right"); set(q.start); api.changed(); },
      async reveal() { set(q.answer); this.lock(true); await play(); this.mark(true); },
      hint: () => q.hint,
    };
  };
})();
