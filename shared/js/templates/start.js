/* Demo login: checks the fields on screen only. Nothing is sent, and the password is never stored. */
(function () {
  const $ = (s) => document.querySelector(s);
  const guide = $(".guide"), talk = $(".talk"), form = $(".form"), email = $("#email"), pass = $("#password"), nick = $("#nick");
  let mode = "login";
  $(".guide .tutor-fig").innerHTML = Tutor.SVG;
  const pupils = guide.querySelector(".pupils");

  function say(text, state = "idle") {
    talk.textContent = text;
    guide.dataset.state = "idle"; void guide.offsetWidth; guide.dataset.state = state;
  }
  function look() { // follow the text as it is typed
    const x = Math.min(1, email.value.length / 26) * 8 - 4;
    pupils.style.transform = `translate(${x}px,3px)`;
  }
  const cover = () => {
    const typing = document.activeElement === pass || document.activeElement === $(".eye");
    guide.classList.toggle("hide", typing && pass.type === "password");
    guide.classList.toggle("peeking", typing && pass.type === "text");
  };

  email.addEventListener("focus", () => { say("I'm watching. No typos yet!"); look(); });
  email.addEventListener("input", look);
  email.addEventListener("blur", () => (pupils.style.transform = ""));
  pass.addEventListener("focus", () => { say("Eyes closed. Promise!"); cover(); });
  form.addEventListener("focusout", () => setTimeout(cover, 0));
  $(".eye").addEventListener("click", () => {
    const show = pass.type === "password";
    pass.type = show ? "text" : "password";
    $(".eye").textContent = show ? "Hide" : "Show";
    $(".eye").setAttribute("aria-pressed", show);
    pass.focus(); cover();
    say(show ? "Okay, just a little peek." : "Eyes closed again.");
  });

  document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => {
    mode = b.dataset.mode;
    document.querySelectorAll(".tabs button").forEach((o) => o.setAttribute("aria-pressed", o === b));
    $("#nickRow").hidden = mode === "login";
    pass.autocomplete = mode === "login" ? "current-password" : "new-password";
    $("#go").textContent = mode === "login" ? "Log in" : "Create my trail";
    form.querySelectorAll(".err").forEach((e) => (e.textContent = ""));
    form.querySelectorAll("input").forEach((i) => i.removeAttribute("aria-invalid"));
    say(mode === "login" ? "Welcome back!" : "A new explorer! Hello.", "wave");
  }));

  function check(input, message) {
    input.setAttribute("aria-invalid", !!message);
    $(`#${input.id}-err`).textContent = message;
    return !message;
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const results = [
      mode === "login" || check(nick, nick.value.trim() ? "" : "Tell me what to call you."),
      check(email, /^\S+@\S+\.\S+$/.test(email.value) ? "" : "That email looks incomplete."),
      check(pass, pass.value.length >= 6 ? "" : "Use at least 6 characters."),
    ];
    if (results.includes(false)) {
      $(".auth").classList.remove("shake"); void form.offsetWidth; $(".auth").classList.add("shake");
      say("Nearly! Check the highlighted box.", "oops");
      return;
    }
    const next = mode === "login" ? "home.html" : "onboarding.html";
    pass.value = ""; guide.classList.remove("hide", "peeking");
    $("#go").disabled = true;
    say(mode === "login" ? "In you go!" : "Lovely. Let's set up your trail.", "cheer");
    UI.celebrate($("#go"));
    setTimeout(() => (location.href = next), 1400);
  });
  say("Hey, I’m Kiro!", "wave");
})();
