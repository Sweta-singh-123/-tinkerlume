(function () {
  const app = UI.shell(document.title), tutor = Tutor.create(), cards = window.LESSON.cards;
  let queue, known, repeats;
  function start(list) { queue = list || cards.map((_, i) => i); known = 0; repeats = new Set(); app.sparks(0); total = queue.length; show(); }
  let total;
  async function show() {
    if (!queue.length) return finish();
    const c = cards[queue[0]];
    app.mood(); app.progress(known, total);
    const root = await app.screen(`<p class="muted">${queue.length} card${queue.length > 1 ? "s" : ""} to go</p>
      <button type="button" class="flip" aria-pressed="false" aria-label="Flashcard: ${UI.esc(c.front)}. Press to flip">
        <span class="flip-inner"><span class="face">${UI.esc(c.front)}<small>Tap to flip</small></span><span class="face back" aria-hidden="true">${UI.esc(c.back)}</span></span></button>
      <p class="sr-only" aria-live="polite" id="answer"></p>`);
    const card = root.querySelector(".flip");
    const [flipBtn, again, knew] = app.buttons([
      { label: "Flip", kind: "ghost", onClick: () => card.click() },
      { label: "Show me again", kind: "warn", disabled: true, onClick: () => { repeats.add(queue[0]); queue.push(queue.shift()); tutor.say("It'll come round again."); show(); } },
      { label: "I knew it", kind: "ok", disabled: true, onClick: () => { queue.shift(); known++; app.sparks(5); tutor.say("Great.", { state: "cheer", tone: "ok" }); show(); } },
    ]);
    card.addEventListener("click", () => {
      const flipped = card.getAttribute("aria-pressed") !== "true";
      card.setAttribute("aria-pressed", flipped);
      root.querySelector("#answer").textContent = flipped ? c.back : "";
      app.enable(again); app.enable(knew);
    });
    tutor.say("Say the answer to yourself, then flip.");
  }
  function finish() {
    app.progress(total, total);
    Engine.finishScreen(app, tutor, {
      title: "Deck complete!",
      stats: [{ value: known, label: "Cards known" }, { value: repeats.size, label: "Needed another look" }],
      buttons: [
        ...(repeats.size ? [{ label: "Practise the tricky ones", kind: "warn", onClick: () => start([...repeats]) }] : []),
        { label: "Restart", kind: "ghost", onClick: () => start() },
        { label: "All templates", kind: "ok", onClick: () => { location.href = "../index.html"; } },
      ],
    });
  }
  start();
})();
