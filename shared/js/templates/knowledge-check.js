(function () {
  const app = UI.shell(document.title), tutor = Tutor.create(), L = window.LESSON;
  async function intro() {
    app.progress(0, L.rounds.length);
    await app.screen(`<h2>Quick knowledge check</h2><p>${L.rounds.length} mixed questions, no hints. Anything you miss can be reviewed afterwards.</p>`);
    const go = (seconds) => Engine.run({ app, tutor, rounds: L.rounds, seconds });
    app.buttons([
      { label: `Timed (${L.seconds}s each)`, kind: "ghost", onClick: () => go(L.seconds) },
      { label: "Relaxed", onClick: () => go(0) },
    ]);
    tutor.say("Choose your pace.", { state: "wave" });
  }
  intro();
})();
