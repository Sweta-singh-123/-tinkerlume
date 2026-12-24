/* Hands-on question types: robot, memory (be the computer), tapline, build (blocks) and letters. */
(function () {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; if (tag === "button") e.type = "button"; return e; };
  const marks = (list, on) => list.forEach((e) => { e.classList.remove("right", "wrong"); if (on !== undefined) e.classList.add(on ? "right" : "wrong"); });

  /* Robot path. grid rows: S start, * star, # wall, . floor. dir: 0 up, 1 right, 2 down, 3 left. */
  const STEP = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  function walk(q, program) {
    let r = q.grid.findIndex((row) => row.includes("S")), c = q.grid[r].indexOf("S"), d = q.dir;
    const left = new Set();
    q.grid.forEach((row, y) => [...row].forEach((ch, x) => ch === "*" && left.add(`${y},${x}`)));
    const frames = [];
    let crashed = false;
    for (const cmd of program) {
      if (cmd === "turnLeft();") d = (d + 3) % 4;
      else if (cmd === "turnRight();") d = (d + 1) % 4;
      else {
        const y = r + STEP[d][0], x = c + STEP[d][1];
        if (!q.grid[y] || !q.grid[y][x] || q.grid[y][x] === "#") crashed = true;
        else { r = y; c = x; left.delete(`${y},${x}`); }
      }
      frames.push({ r, c, d, got: `${r},${c}`, crashed });
      if (crashed) break;
    }
    return { frames, solved: !crashed && !left.size };
  }

  Engine.types.robot = (q, area, api) => {
    let locked = false, program = [];
    const wide = q.grid[0].length;
    area.innerHTML = `<div class="robot"><div class="field" style="grid-template-columns:repeat(${wide},54px)"></div>
      <div><p class="label">Your commands (tap one to remove it)</p><div class="tray" aria-live="polite"></div></div></div><div class="bank"></div>`;
    const field = area.querySelector(".field"), tray = area.querySelector(".tray"), bank = area.querySelector(".bank");
    const start = { r: q.grid.findIndex((row) => row.includes("S")), d: q.dir };
    start.c = q.grid[start.r].indexOf("S");
    const cells = q.grid.map((row) => [...row].map((ch) => { const s = el("span", ch === "#" ? "cell wall" : "cell"); field.appendChild(s); return s; }));
    const bot = el("i", "bot", "▲");
    const place = (f) => { cells[f.r][f.c].appendChild(bot); bot.style.transform = `rotate(${f.d * 90}deg)`; };
    function home() {
      q.grid.forEach((row, r) => [...row].forEach((ch, c) => { cells[r][c].textContent = ch === "*" ? "★" : ""; }));
      place(start); tray.classList.remove("right", "wrong");
    }
    function draw() {
      tray.innerHTML = "";
      program.forEach((cmd, i) => {
        const b = el("button", "chip", cmd); b.disabled = locked;
        b.addEventListener("click", () => { program.splice(i, 1); home(); draw(); api.changed(); });
        tray.appendChild(b);
      });
    }
    const keys = q.blocks.map((cmd) => {
      const b = el("button", "chip", cmd);
      b.addEventListener("click", () => { if (locked || program.length >= q.max) return; program.push(cmd); home(); draw(); api.changed(); });
      bank.appendChild(b); return b;
    });
    home();
    async function play() {
      home();
      for (const f of walk(q, program).frames) {
        if (!area.isConnected) return;
        await Engine.wait(420);
        place(f);
        if (cells[f.r][f.c].textContent.includes("★")) { cells[f.r][f.c].textContent = ""; cells[f.r][f.c].appendChild(bot); }
        if (f.crashed) bot.textContent = "✕";
      }
      await Engine.wait(300);
      bot.textContent = "▲";
    }
    return {
      filled: () => program.length > 0,
      check: () => walk(q, program).solved,
      play,
      lock(on) { locked = on; keys.forEach((k) => (k.disabled = on)); draw(); },
      mark(ok) { marks([tray], ok); },
      retry() { this.lock(false); home(); },
      reset() { program = []; this.lock(false); home(); api.changed(); },
      async reveal() { program = q.solution.slice(); this.lock(true); await play(); this.mark(true); },
      hint: () => q.hint,
    };
  };

  /* Be the computer: read the code, type what each box holds at the end. */
  Engine.types.memory = (q, area, api) => {
    area.innerHTML = `<pre class="snippet">${q.lines.map(UI.esc).join("\n")}</pre><p class="muted">You are the computer. What is in each box at the end?</p><div class="boxes"></div>`;
    const inputs = Object.keys(q.answers).map((name) => {
      const label = el("label", "box"), input = el("input");
      label.appendChild(el("small", "", name)); label.appendChild(input);
      input.autocomplete = "off"; input.spellcheck = false; input.dataset.name = name;
      input.addEventListener("input", () => { marks([label]); api.changed(); });
      area.querySelector(".boxes").appendChild(label);
      return input;
    });
    const tidy = (v) => v.trim().replace(/^"(.*)"$/, "$1");
    const good = (i) => tidy(i.value) === q.answers[i.dataset.name];
    return {
      filled: () => inputs.every((i) => i.value.trim()),
      check: () => inputs.every(good),
      lock(on) { inputs.forEach((i) => (i.disabled = on)); },
      mark() { inputs.forEach((i) => marks([i.parentElement], good(i))); },
      retry() { this.lock(false); inputs.forEach((i) => { if (!good(i)) i.value = ""; marks([i.parentElement]); }); api.changed(); },
      reset() { this.lock(false); inputs.forEach((i) => { i.value = ""; marks([i.parentElement]); }); api.changed(); },
      reveal() { inputs.forEach((i) => (i.value = q.answers[i.dataset.name])); this.lock(true); this.mark(); },
      hint: () => q.hint,
    };
  };

  /* Tap the line. answer is the index of the right line. */
  Engine.types.tapline = (q, area, api) => {
    let picked = null;
    area.innerHTML = `<div class="tapcode"></div>`;
    const lines = q.lines.map((text, i) => {
      const b = el("button", "codeline", text); b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => { picked = i; show(); api.changed(); });
      area.firstChild.appendChild(b); return b;
    });
    const show = () => lines.forEach((b, i) => { marks([b]); b.setAttribute("aria-pressed", i === picked); });
    return {
      filled: () => picked !== null,
      check: () => picked === q.answer,
      lock(on) { lines.forEach((b) => (b.disabled = on)); },
      mark(ok) { if (lines[picked]) marks([lines[picked]], ok); },
      retry() { this.reset(); },
      reset() { this.lock(false); picked = null; show(); api.changed(); },
      reveal() { picked = q.answer; show(); this.lock(true); this.mark(true); },
      hint: () => q.hint,
    };
  };

  /* Build a small program from blocks. Any program that prints the goal is accepted. */
  Engine.types.build = (q, area, api) => {
    let locked = false, program = [];
    area.innerHTML = `<p class="muted">Make the screen show <b class="goal">${UI.esc(q.goal)}</b></p>
      <div class="builder"><div class="tray tall" aria-live="polite"></div><div class="screen"></div></div><p class="label">Blocks</p><div class="bank"></div>`;
    const tray = area.querySelector(".tray"), screen = area.querySelector(".screen");
    const order = Engine.shuffle(q.bank.length);
    const blocks = order.map((k) => {
      const b = el("button", "chip", q.bank[k]);
      b.addEventListener("click", () => { if (!locked) { program.push(k); draw(); api.changed(); } });
      area.querySelector(".bank").appendChild(b); return { b, k };
    });
    const code = () => program.map((k) => q.bank[k]);
    function draw() {
      marks([tray]); screen.textContent = ""; tray.innerHTML = "";
      program.forEach((k, i) => {
        const b = el("button", "codeline", q.bank[k]); b.disabled = locked;
        b.addEventListener("click", () => { program.splice(i, 1); draw(); api.changed(); });
        tray.appendChild(b);
      });
      blocks.forEach((x) => { x.b.hidden = program.includes(x.k); });
    }
    const output = () => JavaMini.run(code());
    async function play() { await Engine.wait(400); const r = output(); screen.textContent = r.error ? "Error: " + r.error : r.output; }
    draw();
    return {
      filled: () => program.length > 0,
      check: () => { const r = output(); return !r.error && r.output === q.goal; },
      play,
      lock(on) { locked = on; blocks.forEach((x) => (x.b.disabled = on)); tray.querySelectorAll("button").forEach((b) => (b.disabled = on)); },
      mark(ok) { marks([tray], ok); },
      retry() { this.lock(false); marks([tray]); },
      reset() { program = []; this.lock(false); draw(); api.changed(); },
      async reveal() { program = q.answer.map((line) => q.bank.indexOf(line)); draw(); this.lock(true); await play(); this.mark(true); },
      hint: () => q.hint,
    };
  };

  /* Tap the letters that a command picks. answer lists the positions, counted from 0. */
  Engine.types.letters = (q, area, api) => {
    const picked = new Set();
    area.innerHTML = `<pre class="snippet">${UI.esc(q.command)}</pre><div class="beads"></div>`;
    const beads = [...q.word].map((ch, i) => {
      const b = el("button", "bead", ch === " " ? "␣" : ch); b.setAttribute("aria-label", ch === " " ? "space" : ch); b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => { picked.has(i) ? picked.delete(i) : picked.add(i); show(); api.changed(); });
      area.querySelector(".beads").appendChild(b); return b;
    });
    const show = () => beads.forEach((b, i) => { marks([b]); b.setAttribute("aria-pressed", picked.has(i)); });
    return {
      filled: () => picked.size > 0,
      check: () => picked.size === q.answer.length && q.answer.every((i) => picked.has(i)),
      lock(on) { beads.forEach((b) => (b.disabled = on)); },
      mark(ok) { picked.forEach((i) => marks([beads[i]], ok)); },
      retry() { this.reset(); },
      reset() { this.lock(false); picked.clear(); show(); api.changed(); },
      reveal() { picked.clear(); q.answer.forEach((i) => picked.add(i)); show(); this.lock(true); this.mark(true); },
      hint: () => q.hint,
    };
  };
})();
