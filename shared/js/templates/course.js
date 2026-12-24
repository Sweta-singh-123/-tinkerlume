(function () {
  const C = window.CATALOG, tutor = (document.body.classList.add("browse"), Tutor.create()), id = new URLSearchParams(location.search).get("c");
  const all = C.flatMap((s) => s.courses.map((c) => ({ ...c, subject: s })));
  const course = all.find((c) => c.id === id) || all[0];
  const done = Engine.Store.get("done:" + course.id, []);
  const current = course.lessons.findIndex((_, i) => !done.includes(i));
  document.body.insertAdjacentHTML("afterbegin", `<nav class="nav"><a href="home.html">← Home</a><a href="../index.html">Java topics</a></nav>
    <main class="page enter" style="--accent:${course.subject.color}">
      <section class="hero"><div class="preview">${Art[course.art]}</div><h1>${UI.esc(course.title)}</h1><p class="muted">${UI.esc(course.subject.name)} · ${UI.esc(course.summary)} · ${course.lessons.length} lessons</p></section>
      <ol class="path">${course.lessons.map((name, i) => `${(course.units || []).filter(([, at]) => at === i).map(([unit]) => `<li class="unit"><h2>${UI.esc(unit)}</h2></li>`).join("")}<li style="--x:${[0, -60, 0, 60][i % 4]}px"><button type="button" class="node ${done.includes(i) ? "done" : i === current ? "current" : ""}" aria-pressed="false" data-i="${i}"><i>${done.includes(i) ? "✓" : i === current ? "★" : ""}</i>${UI.esc(name)}</button></li>`).join("")}</ol>
      <div class="start-bar" aria-live="polite"><h2></h2><a class="btn">Start</a></div></main>`);
  const bar = document.querySelector(".start-bar"), nodes = [...document.querySelectorAll(".node")];
  function select(i) {
    nodes.forEach((n, k) => n.setAttribute("aria-pressed", k === i));
    bar.querySelector("h2").textContent = course.lessons[i];
    const a = bar.querySelector("a");
    const ahead = current >= 0 && i > current;
    a.textContent = done.includes(i) ? "Practise again" : ahead ? "Jump here" : "Start";
    a.classList.toggle("ghost", ahead);
    a.href = `lesson.html?c=${course.id}&l=${i}`;
  }
  nodes.forEach((n, i) => n.addEventListener("click", () => select(i)));
  select(current < 0 ? 0 : current);
  tutor.say(current < 0 ? "Course complete! Practise any lesson." : "Follow the trail, one stone at a time.", { state: current < 0 ? "cheer" : "talk" });
})();
