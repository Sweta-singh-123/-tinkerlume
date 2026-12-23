(function () {
  const params = new URLSearchParams(location.search);
  const course = (window.CATALOG || []).flatMap((s) => s.courses).find((c) => c.id === params.get("c"));
  const index = Number(params.get("l")) || 0;
  const app = UI.shell(course ? `${course.title}: ${course.lessons[index]}` : "Full lesson"), tutor = Tutor.create();
  const back = course ? `course.html?c=${course.id}` : "../index.html";
  if (course) document.querySelector(".topbar .iconbtn").href = back;
  Engine.run({
    app, tutor, rounds: (course && window[course.lesson]) ? window[course.lesson].lessons[index].rounds : window.LESSON.rounds,
    exit: { label: course ? "Back to course" : "All templates", href: back },
    onDone() {
      if (!course) return;
      const done = Engine.Store.get("done:" + course.id, []);
      if (!done.includes(index)) Engine.Store.set("done:" + course.id, done.concat(index));
      Engine.Store.set("last", course.id);
    },
  });
})();
