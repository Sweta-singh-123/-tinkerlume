/* Runs a list of rounds with one shared Check / Hint / Retry / Show answer / finish flow.
   Activity types register on Engine.types[name] = (round, area, api) => controller.
   Controller: filled() check() mark(ok) lock(bool) retry() reset() reveal() hint?() play?() */
(function () {
  const types = {};
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const shuffle = (n) => { // stable "mixed up" order that is never the original
    const a = [...Array(n).keys()];
    const out = a.filter((i) => i % 2 === 1).concat(a.filter((i) => i % 2 === 0));
    return n > 1 ? out : a;
  };
  const READ = ["explain", "watch", "cards"];
  const snippet = (code) => (code ? `<pre class="snippet">${code.map(UI.esc).join("\n")}</pre>` : "");
  const LANTERN = `<svg class="trophy" viewBox="0 0 200 170" aria-hidden="true"><g class="rays" stroke="#6a3df0" stroke-width="6" stroke-linecap="square"><path d="M100 4v16M34 30l13 13M166 30l-13 13M14 88h19M186 88h-19M34 146l13-13M166 146l-13-13"/></g><path d="M100 34l48 27v54l-48 27-48-27V61z" fill="#c6f24e" stroke="#1b1036" stroke-width="6" stroke-linejoin="round"/><path d="M78 89l16 16 30-32" fill="none" stroke="#1b1036" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function countUp(el, to) {
    let n = 0;
    const step = Math.max(1, Math.round(to / 24));
    const t = setInterval(() => { n = Math.min(to, n + step); el.textContent = n; if (n >= to) clearInterval(t); }, 30);
  }

  /* Shared completion screen. stats: [{value, suffix, label}] */
  async function finishScreen(app, tutor, { title, stats, buttons, say }) {
    app.mood("ok"); tutor.home(); app.panel.classList.remove("review");
    const root = await app.screen(`<div class="done-screen">${LANTERN}<h2>${UI.esc(title)}</h2><div class="stats">${stats.map((s) => `<div class="stat"><b><span data-n="${s.value}">0</span>${UI.esc(s.suffix || "")}</b>${UI.esc(s.label)}</div>`).join("")}</div></div>`);
    root.querySelectorAll("[data-n]").forEach((e) => countUp(e, +e.dataset.n));
    app.buttons(buttons);
    UI.celebrate(root.querySelector(".trophy"));
    tutor.say(say || "Look how far you came!", { state: "cheer", tone: "ok" });
  }

  function run({ app, tutor, rounds, exit = { label: "All templates", href: "../index.html" }, onDone, seconds = 0 }) {
    let queue, pos, first, total, missed, review, clock;

    function start(list, isReview) {
      queue = list || rounds.map((_, i) => i);
      review = !!isReview; pos = 0; first = 0; total = 0; missed = new Set();
      app.sparks(0); show();
    }
    const advance = () => { pos++; pos < queue.length ? show() : finish(); };

    /* Screens that teach instead of asking: explain, watch (code that runs) and cards. */
    async function read(q) {
      const cards = (q.cards || []).map(([front, back]) => `<button type="button" class="mini-card" aria-pressed="false"><span>${UI.esc(front)}</span><span class="back">${UI.esc(back)}</span></button>`).join("");
      const root = await app.screen(`<h2>${UI.esc(q.title)}</h2>${q.text ? `<p>${UI.esc(q.text)}</p>` : ""}${q.visual || ""}${snippet(q.code)}${cards ? `<div class="mini-cards">${cards}</div>` : ""}<div id="area"></div>`);
      root.querySelectorAll(".mini-card").forEach((c) => c.addEventListener("click", () => c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true")));
      if (q.type === "watch") {
        const act = types.run({ ...q, watch: true }, root.querySelector("#area"), { changed() {}, tutor });
        const next = () => app.buttons([{ label: "Run again", kind: "ghost", onClick: play }, { label: "Continue", onClick: advance }]);
        const play = async () => { app.buttons([{ label: "Running…", disabled: true }]); await act.play(); if (root.isConnected) next(); };
        app.buttons([{ label: "Skip", kind: "ghost", onClick: advance }, { label: "▶ Run", onClick: play }]);
      } else app.buttons([{ label: "Continue", onClick: advance }]);
      tutor.say(q.say || q.title);
    }

    async function show() {
      clearInterval(clock);
      const q = rounds[queue[pos]];
      const exam = q.exam && !review;
      app.mood(); app.progress(pos, queue.length); tutor.home();
      app.panel.classList.toggle("review", review);

      if (READ.includes(q.type)) return read(q);

      const label = exam ? "Skill check" : review ? "Review" : `Step ${pos + 1} of ${queue.length}`;
      const root = await app.screen(`<p class="muted">${label}</p><h2 id="prompt">${UI.esc(q.prompt)}</h2>${snippet(q.code)}${seconds ? `<div class="timer" role="timer" aria-label="Time left"><i></i></div>` : ""}<div id="area"></div><div id="why" aria-live="polite"></div>`);
      const area = root.querySelector("#area"), why = root.querySelector("#why"), prompt = root.querySelector("#prompt");
      let check, tries = 0, hinted = false, busy = false;
      const act = types[q.type](q, area, { changed: () => check && !busy && app.enable(check, act.filled()), tutor });

      const explain = () => {
        why.innerHTML = `<div class="why">${UI.esc(q.why || "")}</div>`;
        why.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
      const solvedButtons = () => app.buttons([
        ...(q.why ? [{ label: "Why?", kind: "ghost", onClick: explain }] : []),
        { label: pos === queue.length - 1 ? "Finish" : "Continue", kind: "ok", onClick: advance },
      ]);

      function answering() {
        app.mood();
        const list = exam
          ? [{ label: "I don't know", kind: "ghost", onClick: () => { clearInterval(clock); missed.add(queue[pos]); advance(); } }]
          : [
              { label: "Reset", kind: "ghost", onClick: () => { act.reset(); hinted = false; why.innerHTML = ""; Annotate.clear(); tutor.home(); answering(); tutor.say("Fresh start."); } },
              { label: "? Hint", kind: "ghost", disabled: hinted, onClick: (e) => {
                hinted = true; e.currentTarget.disabled = true;
                const text = (act.hint && act.hint()) || q.hint || "Read the question once more.";
                Annotate.circle(prompt); tutor.pointAt(prompt); tutor.say(text, { state: "point" });
              } },
            ];
        list.push({ label: "Check", disabled: !act.filled(), onClick: submit });
        check = app.buttons(list).at(-1);
      }

      async function submit() {
        if (busy) return;
        busy = true; clearInterval(clock); Annotate.clear(); tutor.home(); act.lock(true);
        app.buttons([{ label: "Checking…", disabled: true }]);
        tutor.say("Let's see…", { state: "think" });
        await (act.play ? act.play() : wait(600));
        if (!area.isConnected) return;
        busy = false; tries++;
        const ok = act.check();
        act.mark(ok);
        if (ok) {
          if (tries === 1) first++; else missed.add(queue[pos]);
          total = app.sparks(tries === 1 ? 10 : 5);
          app.progress(pos + 1, queue.length); app.mood("ok", "Correct!"); UI.celebrate(area);
          tutor.say(tries === 1 ? "Spot on!" : "You got there. Nice persistence.", { state: "cheer", tone: "ok" });
          solvedButtons();
        } else if (exam) {
          missed.add(queue[pos]);
          app.mood("warn", "Incorrect"); tutor.say("We can look at that one afterwards.", { state: "oops", tone: "warn" });
          app.buttons([{ label: "Continue", onClick: advance }]);
        } else {
          app.mood("warn", "Not quite");
          tutor.say(`Not yet. ${q.hint || ""}`, { state: "oops", tone: "warn" });
          app.buttons([
            { label: "Show answer", kind: "ghost", onClick: () => {
              act.reveal(); missed.add(queue[pos]); app.mood("warn", "Here's the answer"); if (q.why) explain();
              tutor.say("Now you've seen it.", { tone: "warn" });
              app.buttons([{ label: "Continue", onClick: advance }]);
            } },
            { label: "Try again", kind: "warn", onClick: () => { act.retry(); answering(); tutor.say("Have another go.", { state: "think" }); } },
          ]);
        }
      }

      answering();
      tutor.say(review ? "What were you thinking last time? Let's look again." : q.say || "Have a go, then press Check.");

      if (seconds) {
        const bar = root.querySelector(".timer i");
        let left = seconds;
        clock = setInterval(() => {
          left -= 0.25;
          bar.style.width = `${Math.max(0, (left / seconds) * 100)}%`;
          if (left <= 0) {
            clearInterval(clock); act.lock(true); missed.add(queue[pos]);
            app.mood("warn", "Time's up"); tutor.say("No worries. We'll review it.", { tone: "warn" });
            app.buttons([{ label: "Continue", onClick: advance }]);
          }
        }, 250);
      }
    }

    async function finish() {
      clearInterval(clock); app.progress(queue.length, queue.length);
      const asked = queue.filter((i) => !READ.includes(rounds[i].type)).length;
      const again = [...missed];
      if (onDone && !review) onDone();
      await finishScreen(app, tutor, {
        title: review ? "Review complete!" : "Trail complete!",
        stats: [{ value: total, suffix: " ⚡", label: "Sparks" }, { value: first, suffix: `/${asked}`, label: "First try" }],
        buttons: [
          ...(again.length ? [{ label: `Review missed (${again.length})`, kind: "warn", onClick: () => start(again, true) }] : []),
          { label: "Restart", kind: "ghost", onClick: () => start() },
          { label: exit.label, kind: "ok", onClick: () => { location.href = exit.href; } },
        ],
      });
    }
    start();
  }

  /* Pointer dragging that also works as a plain tap/keyboard press. */
  function draggable(el, { onTap, onDrop, disabled }) {
    let sx, sy, moved = false, down = false;
    el.style.touchAction = "none";
    el.addEventListener("pointerdown", (e) => {
      if (e.button || (disabled && disabled())) return;
      down = true; moved = false; sx = e.clientX; sy = e.clientY; el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true; el.classList.add("dragging"); el.style.transform = `translate(${dx}px,${dy}px) rotate(2deg)`;
    });
    const end = (e, cancelled) => {
      if (!down) return;
      down = false; el.classList.remove("dragging"); el.style.transform = "";
      if (!moved || cancelled) return;
      el.style.pointerEvents = "none";
      const under = document.elementFromPoint(e.clientX, e.clientY);
      el.style.pointerEvents = "";
      const target = under && under.closest("[data-drop]");
      if (target && onDrop) onDrop(target);
    };
    el.addEventListener("pointerup", (e) => end(e));
    el.addEventListener("pointercancel", (e) => end(e, true));
    el.addEventListener("click", (e) => { e.stopPropagation(); if (moved) { moved = false; return; } if (!(disabled && disabled()) && onTap) onTap(); });
  }

  const Store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("ilt:" + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("ilt:" + k, JSON.stringify(v)); } catch { /* storage blocked: progress just isn't kept */ } },
  };

  window.Engine = { types, run, draggable, shuffle, finishScreen, wait, Store };
})();
