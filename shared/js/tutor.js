/* Kiro, the tutor. Usage: const t = Tutor.create(); t.say("Hi", {state:"wave"}); t.pointAt(el) */
(function () {
  /* Kiro is rendered in Blender (blender/buddy.py): one picture per pose, CSS shows the right one. */
  const base = new URL("../../assets/buddy/", document.currentScript.src).href;
  const POSES = ["idle", "blink", "talk", "wave", "cheer", "point", "think", "oops", "cover", "peek"];
  const SVG = `<span class="lumi" aria-hidden="true"><span class="all"><span class="pupils">${POSES.map((p) => `<img class="p-${p}" src="${base}${p}.png" alt="" draggable="false">`).join("")}</span></span></span>`;

  function create() {
    const root = document.createElement("div");
    root.className = "tutor";
    root.innerHTML = `<div class="tutor-fig">${SVG}</div><div class="tutor-bubble" aria-hidden="true"></div><p class="sr-only" aria-live="polite"></p>`;
    document.body.appendChild(root);
    const fig = root.querySelector(".tutor-fig"), bubble = root.querySelector(".tutor-bubble"),
      live = root.querySelector("[aria-live]"), pupils = root.querySelector(".pupils");
    let typing, settle, hush, target = null, mouthState = "idle", last = "";

    function place() {
      const vw = document.documentElement.clientWidth, vh = window.innerHeight;
      const dock = document.querySelector(".dock");
      const floor = vh - (dock ? dock.offsetHeight : 0) - 8;
      let x = 12, y = floor - root.offsetHeight, flip = false;
      if (target && document.contains(target)) {
        const r = target.getBoundingClientRect(), w = root.offsetWidth, h = root.offsetHeight;
        if (r.left > w + 8) { x = r.left - w - 8; flip = true; y = r.top + r.height / 2 - h / 2; }
        else if (vw - r.right > w + 8) { x = r.right + 8; y = r.top + r.height / 2 - h / 2; }
        else y = r.bottom + 4;
        y = Math.max(70, Math.min(y, floor - h));
      }
      root.classList.toggle("flip", flip);
      root.style.transform = `translate(${x}px,${y}px)`;
    }
    function state(name) {
      clearTimeout(settle);
      root.dataset.state = "idle"; void root.offsetWidth; // restart one-shot animations
      root.dataset.state = mouthState = name;
    }
    function say(text, opts = {}) {
      last = text;
      clearInterval(typing);
      clearTimeout(hush);
      root.classList.remove("ok", "warn", "quiet");
      if (opts.tone) root.classList.add(opts.tone);
      live.textContent = text;
      state(opts.state || "talk");
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let i = reduced ? text.length : 0;
      bubble.textContent = text.slice(0, i);
      typing = setInterval(() => {
        bubble.textContent = text.slice(0, ++i);
        if (i >= text.length) {
          clearInterval(typing);
          settle = setTimeout(() => { if (mouthState === "talk") state("idle"); }, 150);
        }
        place();
      }, 18);
      // Small screens: tuck the bubble away so it doesn't cover the activity. Tap Kiro to hear it again.
      if (matchMedia("(max-width: 640px)").matches || document.body.classList.contains("browse")) hush = setTimeout(() => { root.classList.add("quiet"); place(); }, 3500 + text.length * 30);
      place();
    }
    addEventListener("pointermove", (e) => {
      const r = fig.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1;
      pupils.style.transform = `translate(${(dx / d) * 3.5}px,${(dy / d) * 3}px)`;
    });
    addEventListener("resize", place);
    addEventListener("scroll", place, { passive: true });
    fig.addEventListener("click", () => { if (last) say(last); });
    requestAnimationFrame(place);
    return {
      say, state, el: root,
      pointAt(el) { target = el; place(); state("point"); },
      home() { target = null; place(); },
      refresh: place,
    };
  }
  window.Tutor = { create, SVG };
})();
