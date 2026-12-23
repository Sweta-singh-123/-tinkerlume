(function () {
  const app = UI.shell(document.title), tutor = Tutor.create(), L = window.LESSON;
  let id, history;
  const depth = (k) => { const n = L.nodes[k]; return n.choices ? 1 + Math.max(...n.choices.map((c) => depth(c.next))) : 0; };
  const steps = depth(L.start);
  const restart = () => { id = L.start; history = []; app.sparks(0); show(); };
  const back = () => { const last = history.pop(); id = last.from; app.sparks(0); history.forEach((h) => app.sparks(h.points)); show(); };
  async function show() {
    const node = L.nodes[id];
    app.mood(); app.progress(history.length, steps);
    const log = history.map((h) => `<li><b>${UI.esc(h.label)}</b>: ${UI.esc(h.note)}</li>`).join("");
    if (!node.choices) {
      const score = history.reduce((a, h) => a + h.points, 0), best = steps * 2;
      app.progress(steps, steps);
      await app.screen(`<div class="done-screen"><h2>${UI.esc(node.title)}</h2><p>${UI.esc(node.text)}</p><div class="stats"><div class="stat"><b>${score}/${best}</b>Decision score</div></div></div><h3>Your path</h3><ol>${log}</ol>`);
      app.buttons([{ label: "Change last choice", kind: "ghost", onClick: back }, { label: "Play again", kind: "ok", onClick: restart }]);
      app.mood(score >= best - 1 ? "ok" : "warn");
      if (score >= best - 1) UI.celebrate();
      tutor.say(score >= best - 1 ? "Thoughtful choices!" : "Want to try another path?", { state: score >= best - 1 ? "cheer" : "think" });
      return;
    }
    const last = history[history.length - 1];
    const root = await app.screen(`${last ? `<div class="why">${UI.esc(last.note)}</div>` : ""}<h2>${UI.esc(node.title)}</h2><p>${UI.esc(node.text)}</p><div class="lines">${node.choices.map((c, i) => `<button type="button" class="line"><span>${String.fromCharCode(65 + i)}</span>${UI.esc(c.label)}</button>`).join("")}</div>`);
    root.querySelectorAll(".line").forEach((b, i) => b.addEventListener("click", () => {
      const c = node.choices[i];
      history.push({ from: id, label: c.label, note: c.note, points: c.points });
      app.sparks(c.points); id = c.next; show();
    }));
    app.buttons([{ label: "Back", kind: "ghost", disabled: !history.length, onClick: back }, { label: "Restart", kind: "ghost", disabled: !history.length, onClick: restart }]);
    tutor.say(last ? "Here's what happened. What next?" : "There's no timer. Think it through.");
  }
  restart();
})();
