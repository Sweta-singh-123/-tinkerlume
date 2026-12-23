(function () {
  const C = window.CATALOG, tutor = (document.body.classList.add("browse"), Tutor.create()), all = C.flatMap((s) => s.courses.map((c) => ({ ...c, subject: s })));
  const done = (c) => Engine.Store.get("done:" + c.id, []).filter((i) => i < c.lessons.length);
  const last = all.find((c) => c.id === Engine.Store.get("last", "")) ;
  const current = last && done(last).length < last.lessons.length ? last : all.find((c) => done(c).length < c.lessons.length) || all[0];
  const next = current.lessons.findIndex((_, i) => !done(current).includes(i));
  document.body.insertAdjacentHTML("afterbegin", `<nav class="nav"><a href="home.html">⬢ Tinkerlume</a><a href="../index.html">Java topics</a></nav>
    <main class="page enter"><h1>What shall we do today?</h1>
      <section class="hero" style="--accent:${current.subject.color}"><p class="muted">${done(current).length ? "Continue learning" : "Start here"}</p>
        <div class="preview">${Art[current.art]}</div><h2>${UI.esc(current.title)}</h2>
        <div class="meter" role="progressbar" aria-label="Course progress" aria-valuenow="${done(current).length}" aria-valuemax="${current.lessons.length}"><i style="width:${(done(current).length / current.lessons.length) * 100}%"></i></div>
        <p class="muted">Next up: ${UI.esc(current.lessons[Math.max(next, 0)])}</p>
        <a class="btn" href="lesson.html?c=${current.id}&l=${Math.max(next, 0)}">Start</a></section>
      <h2 style="margin-top:36px">Explore subjects</h2>
      <div class="filters">${[{ id: "all", name: "All" }, ...C].map((s, i) => `<button type="button" aria-pressed="${i === 0}" data-s="${s.id}">${UI.esc(s.name)}</button>`).join("")}</div>
      <div id="list"></div></main>`);
  function list(id) {
    document.getElementById("list").innerHTML = `<div class="enter">${all.filter((c) => id === "all" || c.subject.id === id).map((c) => `<a class="course" style="--accent:${c.subject.color}" href="course.html?c=${c.id}"><span class="preview">${Art[c.art]}</span><span class="grow"><b>${UI.esc(c.title)}</b><br><span class="muted">${UI.esc(c.summary)} · ${done(c).length}/${c.lessons.length} lessons</span></span><span class="btn go">Open</span></a>`).join("")}</div>`;
  }
  document.querySelectorAll(".filters button").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((o) => o.setAttribute("aria-pressed", o === b));
    list(b.dataset.s);
  }));
  list("all");
  tutor.say("Welcome! Start the next lesson, or explore a subject.", { state: "wave" });
})();
