(function () {
  const app = UI.shell("Welcome"), tutor = Tutor.create(), L = window.LESSON;
  let go, chosen;
  async function start() {
    chosen = null; app.mood(); app.progress(0, 3);
    const root = await app.screen(`<h2>${UI.esc(L.heading)}</h2><p class="muted">${UI.esc(L.intro)}</p><div id="topics"></div>`);
    [, go] = app.buttons([
      { label: "Reset", kind: "ghost", onClick: start },
      { label: "Let's go", disabled: true, onClick: () => { location.href = L.next; } },
    ]);
    UI.cards(root.querySelector("#topics"), L.topics, {
      onSelect(item, card) {
        chosen = item; app.enable(go); app.progress(1, 3); UI.celebrate(card);
        app.mood("ok", `${item.title} selected`);
        tutor.say(`${item.title}, lovely choice. Press “Let's go” when you're ready.`, { state: "cheer", tone: "ok" });
      },
    });
    tutor.say(L.greeting, { state: "wave" });
  }
  start();
})();
