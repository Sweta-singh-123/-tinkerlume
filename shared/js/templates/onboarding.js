(function () {
  const L = window.LESSON, answers = {};
  let index = 0, voice = null, voiceOn = true, typing;
  document.body.innerHTML = `<div class="flow-top"><button type="button" class="iconbtn" id="back" aria-label="Back">‹</button>
    ${[0, 1, 2].map((n) => `<div class="seg" role="progressbar" aria-label="Part ${n + 1} of 3" aria-valuemax="100"><i></i></div>`).join("")}
    <a class="iconbtn" href="../index.html" aria-label="Close">✕</a></div>
    <main class="flow"><div class="tutor host" data-state="idle"><div class="tutor-fig">${Tutor.SVG}</div><div class="tutor-bubble" aria-hidden="true"></div></div>
    <h1 class="sr-only" aria-live="polite"></h1><div id="body"></div></main>
    <div class="flow-dock"><button type="button" class="btn" id="next">Continue</button></div>`;
  const $ = (s) => document.querySelector(s);
  const host = $(".host"), bubble = $(".tutor-bubble"), body = $("#body"), next = $("#next"), back = $("#back");

  function mood(state) { host.dataset.state = "idle"; void host.offsetWidth; host.dataset.state = state; }
  function speak(text) {
    if (!voice || !voiceOn || !window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.pitch = voice.pitch; u.rate = voice.rate; speechSynthesis.speak(u);
  }
  function say(text, state = "talk") {
    clearInterval(typing); let i = 0; mood(state); bubble.textContent = ""; $("h1").textContent = text; speak(text);
    typing = setInterval(() => { bubble.textContent = text.slice(0, ++i); if (i >= text.length) { clearInterval(typing); if (state === "talk") mood("idle"); } }, 20);
  }
  function progress() {
    const step = L.steps[index];
    document.querySelectorAll(".seg i").forEach((bar, n) => {
      const all = L.steps.map((s, i) => [s.section, i]).filter(([s]) => s === n);
      const done = all.filter(([, i]) => i <= index).length;
      const value = n < step.section ? 100 : n > step.section ? 0 : (done / all.length) * 100;
      bar.style.width = value + "%"; bar.parentElement.setAttribute("aria-valuenow", Math.round(value));
    });
  }

  /* Mark the language picked from a card pile and name it on the front card. */
  function markLanguage(el, item) {
    const n = item.branches.findIndex((b) => b.label === answers.start);
    if (n < 0) return;
    el.querySelectorAll("[data-branch]").forEach((s) => s.classList.toggle("chosen", Number(s.dataset.branch) === n));
    el.querySelector(".front em").textContent = `Starting with ${answers.start}`;
  }

  /* A trail of topic cards. The guide hops along it; clicking a card marks it as known. */
  function skillMap(view, s) {
    const topics = s.topics[answers.start] || s.topics.Java;
    const spots = [[3, 58], [27, 16], [52, 62], [73, 20]];
    const known = new Set(answers.knows || []);
    view.innerHTML = `<div class="skills">
      <svg class="trail-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M14 66C22 60 27 30 38 26S52 68 63 70S75 34 84 29"/></svg>
      ${s.more.map((t, n) => `<span class="faint" style="--n:${n}" aria-hidden="true">${t}</span>`).join("")}
      ${topics.map(([name, level], n) => `<button type="button" class="skill" style="left:${spots[n][0]}%;top:${spots[n][1]}%;--n:${n};--level:${level}%" aria-pressed="${known.has(name)}" data-name="${name}"><i><b></b></i><span>${name}</span></button>`).join("")}
      <div class="tutor roamer" data-state="idle" aria-hidden="true"><div class="tutor-fig">${Tutor.SVG}</div></div></div>
      <p class="muted">Tap anything you already know (optional)</p>`;
    const stage = view.querySelector(".skills"), cards = [...stage.querySelectorAll(".skill")], buddy = stage.querySelector(".roamer");
    let at = 0, timer;
    function visit(n, state = "point") {
      at = n; const card = cards[n];
      cards.forEach((c) => c.classList.toggle("lit", c === card));
      buddy.style.left = `${card.offsetLeft - 46}px`; buddy.style.top = `${card.offsetTop - 62}px`;
      buddy.dataset.state = "idle"; void buddy.offsetWidth; buddy.dataset.state = state;
    }
    cards.forEach((card, n) => card.addEventListener("click", () => {
      clearInterval(timer);
      const on = card.getAttribute("aria-pressed") !== "true";
      card.setAttribute("aria-pressed", on);
      on ? known.add(card.dataset.name) : known.delete(card.dataset.name);
      answers.knows = [...known];
      visit(n, on ? "cheer" : "idle");
      if (on) UI.celebrate(card);
    }));
    requestAnimationFrame(() => visit(0));
    timer = setInterval(() => (stage.isConnected ? visit((at + 1) % cards.length) : clearInterval(timer)), 2200);
  }

  /* A tiny lesson: a pointer shows the move, or the learner taps an answer first. */
  function miniLesson(view, s) {
    const lines = s.code[answers.start] || s.code.Java;
    view.innerHTML = `<div class="mini">
      <p class="mini-out"><span>▶ Output</span><b></b></p>
      <pre class="mini-code">${lines.map((l, n) => `<code style="--n:${n}">${UI.esc(l).replace("___", '<span class="slot">stars</span>')}</code>`).join("")}</pre>
      <div class="mini-opts">${s.options.map((o) => `<button type="button" class="opt">${o}</button>`).join("")}</div>
      <p class="chat ask">${s.ask}</p><p class="chat reply" role="status"></p>
      <div class="tutor roamer" data-state="point" aria-hidden="true"><div class="tutor-fig">${Tutor.SVG}</div></div>
      <svg class="pointer" viewBox="0 0 28 32" aria-hidden="true"><path d="M3 2l22 14-11 2-6 11z"/></svg></div>`;
    const box = view.querySelector(".mini"), buddy = box.querySelector(".roamer"), pointer = box.querySelector(".pointer");
    const slot = box.querySelector(".slot"), out = box.querySelector(".mini-out b"), reply = box.querySelector(".reply");
    const opts = [...box.querySelectorAll(".opt")], timers = [];
    function choose(btn) {
      const ok = btn.textContent === s.answer;
      opts.forEach((o) => { o.classList.remove("good", "bad"); });
      btn.classList.add(ok ? "good" : "bad");
      slot.textContent = btn.textContent; slot.classList.add("filled");
      out.textContent = ok ? btn.textContent : "";
      reply.textContent = ok ? s.right : s.wrong; reply.classList.remove("show"); void reply.offsetWidth; reply.classList.add("show");
      buddy.dataset.state = "idle"; void buddy.offsetWidth; buddy.dataset.state = ok ? "cheer" : "think";
      if (ok) UI.celebrate(btn);
    }
    opts.forEach((btn) => btn.addEventListener("click", (e) => {
      if (e.isTrusted) { timers.forEach(clearTimeout); pointer.remove(); }
      choose(btn);
    }));
    const target = opts.find((o) => o.textContent === s.answer);
    timers.push(setTimeout(() => {
      if (!box.isConnected) return;
      const t = target.getBoundingClientRect(), r = box.getBoundingClientRect();
      pointer.style.left = `${t.left - r.left + t.width / 2}px`;
      pointer.style.top = `${t.top - r.top + t.height / 2}px`;
    }, 2200));
    timers.push(setTimeout(() => box.isConnected && choose(target), 3400));
  }

  function show(i) {
    index = i; const s = L.steps[i];
    progress(); back.disabled = i === 0; next.textContent = s.type === "profile" ? "Start learning" : "Continue"; next.disabled = false;
    host.classList.toggle("solo", s.type === "hello");
    host.classList.toggle("mute", s.type === "map" || s.type === "try");
    body.innerHTML = ""; const view = document.createElement("div"); view.className = "enter"; body.appendChild(view);
    if (s.sub) view.innerHTML = `<p class="tagline">${s.sub}</p>`;

    if (s.type === "pick" || s.type === "voice") {
      const box = document.createElement("div"); box.setAttribute("aria-label", s.say); view.appendChild(box);
      next.disabled = answers[s.key] === undefined;
      UI.cards(box, s.options, { selected: answers[s.key], onSelect(item, el, branch) {
        answers[s.key] = item.id; next.disabled = false;
        if (s.type === "voice") { voice = item; say(`Hello! This is my ${item.title.toLowerCase()} voice.`); }
        else mood("cheer");
        const lang = item.branches && branch !== undefined ? item.branches[branch] : null;
        if (item.branches) answers.start = lang && !lang.soon ? lang.label : item.branches[0].label;
        if (lang && lang.soon) say(`${lang.label} is coming soon. Let's start with Java!`);
        if (item.branches) markLanguage(el, item);
        UI.celebrate(el);
      } });
      s.options.filter((o) => o.branches).forEach((o) => markLanguage(box.querySelector(`[data-id="${o.id}"]`), o));
      if (s.type === "voice") {
        view.insertAdjacentHTML("beforeend", `<label class="switch"><input type="checkbox" id="voiceOn" ${voiceOn ? "checked" : ""}> 🔊 Voice on</label>`);
        view.querySelector("#voiceOn").addEventListener("change", (e) => { voiceOn = e.target.checked; if (!voiceOn && window.speechSynthesis) speechSynthesis.cancel(); });
      }
    }
    if (s.type === "map") skillMap(view, s);
    if (s.type === "try") miniLesson(view, s);
    if (s.type === "show") view.innerHTML = `<div class="demo">${s.demo}</div>`;
    if (s.type === "profile") {
      view.innerHTML = `<p><input class="field" id="name" maxlength="20" autocomplete="off" aria-label="Nickname" placeholder="A nickname (optional)"></p><p class="muted">No email or password needed. This stays on your device.</p>`;
    }
    say(s.say, s.type === "hello" ? "wave" : "talk");
  }

  next.addEventListener("click", () => {
    if (index < L.steps.length - 1) return show(index + 1);
    const name = $("#name").value.trim();
    try { localStorage.setItem("ilt:profile", JSON.stringify({ name, ...answers })); } catch { /* not saved */ }
    next.disabled = true; back.disabled = true;
    body.innerHTML = `<div class="enter"><p style="font-size:70px;margin:20px">⚡✨</p></div>`;
    UI.celebrate(); say(name ? `All set, ${name}. Let's go!` : "All set. Let's go!", "cheer");
    setTimeout(() => { location.href = L.next; }, 2200);
  });
  back.addEventListener("click", () => show(index - 1));
  show(0);
})();
