(function () {
  const app = UI.shell(document.title), tutor = Tutor.create();
  Engine.run({ app, tutor, rounds: window.LESSON.rounds });
})();
