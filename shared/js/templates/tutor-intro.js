(function () {
  const app = UI.shell("Tutor introduction"), tutor = Tutor.create(), L = window.LESSON;
  let index = 0;
  const done = new Set();

  async function show(i) {
    index = i; const scene = L.scenes[i];
    app.mood(); app.progress(i, L.scenes.length); tutor.home();
    let body = "";
    if (scene.task === "point") body = `<div class="options">${["circle", "triangle", "square"].map((s) => `<button type="button" class="option" data-shape="${s}">${Shapes[s]}${s}</button>`).join("")}</div>`;
    if (scene.task === "hint") body = `<p><button type="button" class="btn ghost" id="hint">? Hint</button></p><div id="out" aria-live="polite"></div>`;
    if (scene.task === "switch") body = `<p><button type="button" class="btn ghost" role="switch" aria-checked="true" id="sw">Lantern: on</button></p>`;
    const root = await app.screen(`<h2>${UI.esc(scene.title)}</h2><p>${UI.esc(scene.text)}</p>${body}`);
    const last = i === L.scenes.length - 1;
    const [, , next] = app.buttons([
      { label: "Skip intro", kind: "ghost", onClick: finish },
      { label: "Back", kind: "ghost", disabled: i === 0, onClick: () => show(i - 1) },
      { label: last ? "Finish" : "Continue", disabled: !!scene.task && !done.has(i), onClick: () => (last ? finish() : show(i + 1)) },
    ]);
    const complete = (line, el) => {
      done.add(i); Annotate.clear(); app.enable(next); app.mood("ok", "Nicely done");
      UI.celebrate(el); tutor.say(line, { state: "cheer", tone: "ok" });
    };
    tutor.say(scene.say, { state: scene.state });

    if (scene.task === "point") {
      const goal = root.querySelector(`[data-shape=${scene.target}]`);
      setTimeout(() => { if (index === i && goal.isConnected) { Annotate.circle(goal); tutor.pointAt(root.querySelector(".options")); } }, 900);
      root.querySelectorAll(".option").forEach((b) => b.addEventListener("click", () => {
        root.querySelectorAll(".option").forEach((o) => o.classList.remove("wrong", "right"));
        if (b === goal) { b.classList.add("right"); tutor.home(); complete("That's the one!", b); }
        else { b.classList.add("wrong"); tutor.say("Close. Look inside the ring.", { state: "oops", tone: "warn" }); }
      }));
    }
    if (scene.task === "hint") {
      const b = root.querySelector("#hint");
      b.addEventListener("click", () => {
        root.querySelector("#out").innerHTML = `<div class="why">Hints appear here, one small step at a time.</div>`;
        complete("Just like that.", b);
      });
    }
    if (scene.task === "switch") {
      const b = root.querySelector("#sw"); let turnedOff = false;
      b.addEventListener("click", () => {
        const on = b.getAttribute("aria-checked") !== "true";
        b.setAttribute("aria-checked", on); b.textContent = `Lantern: ${on ? "on" : "off"}`;
        if (!on) { turnedOff = true; tutor.say("Oh! Lights out. Flip it back.", { state: "oops", tone: "warn" }); }
        else if (turnedOff) complete("And we're back. See? Easy to fix.", b);
      });
    }
  }

  async function finish() {
    app.mood("ok"); app.progress(L.scenes.length, L.scenes.length); tutor.home();
    await app.screen(`<div class="done-screen"><div class="medal">⚡</div><h2>You're ready</h2><p class="muted">You know how hints, pointing and retries work.</p></div>`);
    app.buttons([
      { label: "Replay", kind: "ghost", onClick: () => { done.clear(); show(0); } },
      { label: "Continue to setup", kind: "ok", onClick: () => { location.href = L.next; } },
    ]);
    UI.celebrate(); tutor.say("Let's set up your trail.", { state: "cheer", tone: "ok" });
  }
  show(0);
})();
